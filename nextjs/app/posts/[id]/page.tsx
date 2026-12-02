import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { DeletePostButton } from "@/components/DeletePostButton";
import { apiFetch } from "@/lib/api";
import type { ApiErrorPayload, Post } from "@/lib/types";

function formatDate(isoString: string): string {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(isoString));
}

export default async function PostDetailPage({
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

  return (
    <div className="flex flex-col gap-4">
      <div>
        <Link href="/posts" className="btn btn-ghost btn-sm">
          &larr; Back to Posts
        </Link>
      </div>

      <article className="card bg-base-100 shadow-sm">
        <div className="card-body gap-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h1 className="card-title text-2xl">{post.title}</h1>
              <p className="text-sm text-base-content/60 mt-1">
                By {post.author.name} &middot; Created{" "}
                {formatDate(post.created_at)}
              </p>
            </div>
            {post.is_owner && (
              <span className="badge badge-primary badge-soft">Mine</span>
            )}
          </div>

          <div className="divider my-0" />

          <div className="whitespace-pre-wrap text-base leading-relaxed">
            {post.content}
          </div>

          {post.is_owner && (
            <div className="card-actions justify-end pt-4 border-t border-base-200">
              <Link
                href={`/posts/${post.id}/edit`}
                className="btn btn-outline btn-sm"
              >
                Edit
              </Link>
              <DeletePostButton postId={post.id} postTitle={post.title} />
            </div>
          )}
        </div>
      </article>
    </div>
  );
}
