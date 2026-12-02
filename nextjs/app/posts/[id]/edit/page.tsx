import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { updatePostAction } from "@/app/actions/posts";
import { PostForm } from "@/components/PostForm";
import { apiFetch } from "@/lib/api";
import type { ApiErrorPayload, Post } from "@/lib/types";

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const res = await apiFetch<{ data?: Post } & ApiErrorPayload>(
    `/posts/${encodeURIComponent(id)}`
  );

  if (res.status === 401) {
    redirect("/api/auth/clear");
  }

  if (res.status === 404) {
    notFound();
  }

  if (!res.ok || !res.data.data) {
    return (
      <div role="alert" className="alert alert-error">
        <span>{res.data.message ?? "Failed to load post."}</span>
      </div>
    );
  }

  const post = res.data.data;

  if (!post.is_owner) {
    return (
      <div className="flex flex-col gap-4">
        <div role="alert" className="alert alert-error">
          <span>
            403 Forbidden: You do not have permission to edit this post.
          </span>
        </div>
        <div>
          <Link href={`/posts/${post.id}`} className="btn btn-ghost btn-sm">
            &larr; Back to Post
          </Link>
        </div>
      </div>
    );
  }

  const boundUpdateAction = updatePostAction.bind(null, post.id);

  return (
    <PostForm
      heading="Edit Post"
      submitLabel="Save Changes"
      pendingLabel="Saving..."
      cancelHref={`/posts/${post.id}`}
      initialTitle={post.title}
      initialContent={post.content}
      action={boundUpdateAction}
    />
  );
}
