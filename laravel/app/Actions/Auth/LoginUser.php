<?php

namespace App\Actions\Auth;

use App\Models\User;
use Firebase\JWT\JWT;
use Illuminate\Auth\AuthenticationException;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use RuntimeException;

class LoginUser
{
    /**
     * Authenticate credentials and issue a signed JWT token.
     *
     * @param  array{email: string, password: string}  $credentials
     * @return array{user: User, token: string}
     *
     * @throws AuthenticationException
     */
    public function execute(array $credentials): array
    {
        $user = User::where('email', $credentials['email'])->first();

        if (! $user || ! Hash::check($credentials['password'], $user->password)) {
            throw new AuthenticationException('Email atau password salah.');
        }

        $secret = (string) config('jwt.secret');
        if ($secret === '') {
            throw new RuntimeException('JWT_SECRET belum dikonfigurasi.');
        }

        $now = time();
        $ttlMinutes = max(1, (int) config('jwt.ttl', 60));

        $payload = [
            'iss' => config('app.url'),
            'sub' => $user->id,
            'jti' => Str::uuid()->toString(),
            'iat' => $now,
            'exp' => $now + ($ttlMinutes * 60),
        ];

        $token = JWT::encode($payload, $secret, (string) config('jwt.algo', 'HS256'));

        return [
            'user' => $user,
            'token' => $token,
        ];
    }
}
