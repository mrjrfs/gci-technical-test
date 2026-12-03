<?php

namespace App\Providers;

use App\Models\User;
use Firebase\JWT\JWT;
use Firebase\JWT\Key;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\ServiceProvider;
use Throwable;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Auth::viaRequest('jwt', function (Request $request): ?User {
            $token = $request->bearerToken();
            $secret = config('jwt.secret');
            $algo = (string) config('jwt.algo', 'HS256');

            if (! $token || ! is_string($secret) || $secret === '') {
                return null;
            }

            try {
                $payload = JWT::decode($token, new Key($secret, $algo));
            } catch (Throwable) {
                return null;
            }

            if (! isset($payload->sub, $payload->jti)) {
                return null;
            }

            $isRevoked = DB::table('revoked_tokens')
                ->where('jti', (string) $payload->jti)
                ->exists();

            if ($isRevoked) {
                return null;
            }

            return User::find($payload->sub);
        });
    }
}
