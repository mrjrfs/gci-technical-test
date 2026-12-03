import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { DeletePostButton } from "@/components/DeletePostButton";
import { apiFetch } from "@/lib/api";
import { formatDate } from "@/lib/format";
import type { ApiErrorPayload, Post } from "@/lib/types";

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
        <span>{res.data.message ?? "Post belum bisa dimuat. Coba lagi nanti."}</span>
      </div>
    );
  }

  const post = res.data.data;

  return (
    <div className="flex flex-col gap-4">
      <div>
        <Link href="/posts" className="btn btn-ghost min-h-11 px-2">
          &larr; Kembali ke daftar post
        </Link>
      </div>

      <article className="card bg-base-100 border border-base-300 shadow-sm">
        <div className="card-body p-6 gap-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex flex-col gap-1">
              <h1 className="font-display font-semibold text-2xl">
                {post.title}
              </h1>
              <p className="text-sm text-base-content/70">
                {post.author.name} &middot; {formatDate(post.created_at)}
              </p>
            </div>
            {post.is_owner && (
              <span className="badge badge-accent badge-sm font-medium shrink-0">
                Milik Anda
              </span>
            )}
          </div>

          <div className="border-t border-base-300 pt-4 whitespace-pre-line text-base leading-relaxed">
            {post.content}
          </div>

          {post.is_owner && (
            <div className="card-actions justify-end gap-2 pt-4 border-t border-base-300">
              <Link
                href={`/posts/${post.id}/edit`}
                className="btn btn-secondary min-h-11"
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
