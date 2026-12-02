import { createPostAction } from "@/app/actions/posts";
import { PostForm } from "@/components/PostForm";

export default function NewPostPage() {
  return (
    <PostForm
      heading="Create Post"
      submitLabel="Publish Post"
      pendingLabel="Publishing..."
      cancelHref="/posts"
      action={createPostAction}
    />
  );
}
