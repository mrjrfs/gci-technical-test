<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\PublicPostResource;
use App\Models\Post;
use App\Services\PostService;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class PublicPostController extends Controller
{
    /**
     * Display a public paginated listing of all posts ordered newest first.
     */
    public function index(PostService $posts): AnonymousResourceCollection
    {
        return PublicPostResource::collection($posts->paginate());
    }

    /**
     * Display the specified post for public readers.
     */
    public function show(Post $post, PostService $posts): PublicPostResource
    {
        return new PublicPostResource($posts->detail($post));
    }
}
