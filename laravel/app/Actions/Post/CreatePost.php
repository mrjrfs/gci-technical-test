<?php

namespace App\Actions\Post;

use App\Models\Post;
use App\Models\User;

class CreatePost
{
    /**
     * Persist a new post owned by the given user and load its author.
     *
     * @param  array{title: string, content: string}  $data
     */
    public function execute(User $user, array $data): Post
    {
        return $user->posts()->create($data)->load('author');
    }
}
