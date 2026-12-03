import { createPostAction } from "@/app/actions/posts";
import { PostForm } from "@/components/PostForm";

export default function NewPostPage() {
  return (
    <PostForm
      heading="Buat Post"
      submitLabel="Simpan Post"
      pendingLabel="Menyimpan..."
      cancelHref="/posts"
      action={createPostAction}
    />
  );
}
