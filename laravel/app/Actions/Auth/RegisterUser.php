<?php

namespace App\Actions\Auth;

use App\Models\User;

class RegisterUser
{
    /**
     * Create a new user account from validated registration data.
     *
     * @param  array{name: string, email: string, password: string}  $data
     */
    public function execute(array $data): User
    {
        return User::create($data);
    }
}
