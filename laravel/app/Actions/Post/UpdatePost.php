<?php

namespace App\Actions\Post;

use App\Models\Post;

class UpdatePost
{
    /**
     * Update an existing post with validated data and load its author.
     *
     * @param  array{title: string, content: string}  $data
     */
    public function execute(Post $post, array $data): Post
    {
        $post->update($data);

        return $post->load('author');
    }
}
