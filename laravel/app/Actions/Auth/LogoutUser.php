<?php

namespace App\Actions\Auth;

use Carbon\Carbon;
use Firebase\JWT\JWT;
use Firebase\JWT\Key;
use Illuminate\Support\Facades\DB;

class LogoutUser
{
    /**
     * Revoke the active JWT token by recording its jti until expiration.
     */
    public function execute(?string $token): void
    {
        if (! $token) {
            return;
        }

        $secret = (string) config('jwt.secret');
        $algo = (string) config('jwt.algo', 'HS256');
        $payload = JWT::decode($token, new Key($secret, $algo));

        if (! isset($payload->jti, $payload->exp)) {
            return;
        }

        DB::table('revoked_tokens')->insertOrIgnore([
            'jti' => (string) $payload->jti,
            'expires_at' => Carbon::createFromTimestamp((int) $payload->exp),
            'created_at' => now(),
        ]);
    }
}
