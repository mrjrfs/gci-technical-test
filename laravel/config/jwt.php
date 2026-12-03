<?php

return [
    /*
    |--------------------------------------------------------------------------
    | JWT Secret Key
    |--------------------------------------------------------------------------
    |
    | Secret key used to sign and verify JSON Web Tokens. Set JWT_SECRET
    | in your .env file (recommended at least 32 random characters).
    |
    */
    'secret' => (string) env('JWT_SECRET', ''),

    /*
    |--------------------------------------------------------------------------
    | JWT Time To Live (Minutes)
    |--------------------------------------------------------------------------
    |
    | Number of minutes a newly issued JWT remains valid before expiring.
    |
    */
    'ttl' => (int) env('JWT_TTL', 60),

    /*
    |--------------------------------------------------------------------------
    | JWT Signing Algorithm
    |--------------------------------------------------------------------------
    |
    | HMAC signing algorithm used to sign and verify JWT payloads.
    |
    */
    'algo' => (string) env('JWT_ALGO', 'HS256'),
];
