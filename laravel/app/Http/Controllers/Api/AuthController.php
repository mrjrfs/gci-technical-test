<?php

namespace App\Http\Controllers\Api;

use App\Actions\Auth\LoginUser;
use App\Actions\Auth\LogoutUser;
use App\Actions\Auth\RegisterUser;
use App\Http\Controllers\Controller;
use App\Http\Requests\LoginRequest;
use App\Http\Requests\RegisterRequest;
use App\Http\Resources\UserResource;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AuthController extends Controller
{
    /**
     * Register a new user account.
     */
    public function register(RegisterRequest $request, RegisterUser $registerUser): JsonResponse
    {
        $user = $registerUser->execute($request->validated());

        return response()->json([
            'message' => 'Registrasi berhasil.',
            'user' => new UserResource($user),
        ], 201);
    }

    /**
     * Authenticate a user and issue a signed JWT token.
     */
    public function login(LoginRequest $request, LoginUser $loginUser): JsonResponse
    {
        $result = $loginUser->execute($request->validated());

        return response()->json([
            'message' => 'Login berhasil.',
            'user' => new UserResource($result['user']),
            'token' => $result['token'],
        ], 200);
    }

    /**
     * Revoke the active JWT token.
     */
    public function logout(Request $request, LogoutUser $logoutUser): JsonResponse
    {
        $logoutUser->execute($request->bearerToken());

        return response()->json([
            'message' => 'Logout berhasil.',
        ], 200);
    }
}
