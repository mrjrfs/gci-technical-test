<?php

namespace App\Http\Controllers\Api;

use App\Actions\Post\CreatePost;
use App\Actions\Post\DeletePost;
use App\Actions\Post\UpdatePost;
use App\Http\Controllers\Controller;
use App\Http\Requests\StorePostRequest;
use App\Http\Requests\UpdatePostRequest;
use App\Http\Resources\PostResource;
use App\Models\Post;
use App\Services\PostService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Support\Facades\Gate;

class PostController extends Controller
{
    /**
     * Display a paginated listing of all posts ordered newest first.
     */
    public function index(PostService $posts): AnonymousResourceCollection
    {
        return PostResource::collection($posts->paginate());
    }

    /**
     * Display the specified post.
     */
    public function show(Post $post, PostService $posts): PostResource
    {
        return new PostResource($posts->detail($post));
    }

    /**
     * Store a newly created post.
     */
    public function store(StorePostRequest $request, CreatePost $createPost): JsonResponse
    {
        $post = $createPost->execute($request->user(), $request->validated());

        return (new PostResource($post))
            ->response()
            ->setStatusCode(201);
    }

    /**
     * Update the specified post (owner only via UpdatePostRequest).
     */
    public function update(UpdatePostRequest $request, Post $post, UpdatePost $updatePost): PostResource
    {
        return new PostResource($updatePost->execute($post, $request->validated()));
    }

    /**
     * Remove the specified post (owner only via PostPolicy).
     */
    public function destroy(Post $post, DeletePost $deletePost): JsonResponse
    {
        Gate::authorize('delete', $post);
        $deletePost->execute($post);

        return response()->json([
            'message' => 'Post berhasil dihapus.',
        ], 200);
    }
}
