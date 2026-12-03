<?php

namespace App\Actions\Post;

use App\Models\Post;

class DeletePost
{
    /**
     * Permanently delete the given post.
     */
    public function execute(Post $post): void
    {
        $post->delete();
    }
}
