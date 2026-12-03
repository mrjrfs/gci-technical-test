<?php

namespace App\Services;

use App\Models\Post;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

class PostService
{
    public const int PER_PAGE = 10;

    /**
     * Return paginated posts ordered newest first with eager-loaded authors.
     *
     * @return LengthAwarePaginator<int, Post>
     */
    public function paginate(): LengthAwarePaginator
    {
        return Post::query()
            ->with('author')
            ->latest()
            ->latest('id')
            ->paginate(self::PER_PAGE);
    }

    /**
     * Load the author relation for a single post detail view.
     */
    public function detail(Post $post): Post
    {
        return $post->load('author');
    }
}
