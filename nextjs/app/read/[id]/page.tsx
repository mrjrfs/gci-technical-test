import Link from "next/link";
import { notFound } from "next/navigation";
import { apiFetch } from "@/lib/api";
import { formatDate } from "@/lib/format";
import type { ApiErrorPayload, PublicPost } from "@/lib/types";

export default async function PublicPostDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let post: PublicPost | null = null;
  let loadError = false;
  let isNotFound = false;

  try {
    const res = await apiFetch<{ data?: PublicPost } & ApiErrorPayload>(
      `/public/posts/${encodeURIComponent(id)}`,
      { withAuth: false }
    );

    if (res.status === 404) {
      isNotFound = true;
    } else if (res.ok && res.data.data) {
      post = res.data.data;
    } else {
      loadError = true;
    }
  } catch {
    loadError = true;
  }

  if (isNotFound) {
    notFound();
  }

  if (loadError || !post) {
    return (
      <div className="flex flex-col gap-4">
        <div>
          <Link href="/" className="btn btn-ghost min-h-11 px-2">
            &larr; Kembali
          </Link>
        </div>
        <div role="alert" className="alert alert-error">
          <span>Post belum bisa dimuat. Coba lagi nanti.</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div>
        <Link href="/" className="btn btn-ghost min-h-11 px-2">
          &larr; Kembali
        </Link>
      </div>

      <article className="card bg-base-100 border border-base-300 shadow-sm">
        <div className="card-body p-6 gap-4">
          <div className="flex flex-col gap-1">
            <h1 className="font-display font-semibold text-2xl">
              {post.title}
            </h1>
            <p className="text-sm text-base-content/70">
              {post.author.name} &middot; {formatDate(post.created_at)}
            </p>
          </div>

          <div className="border-t border-base-300 pt-4 whitespace-pre-line text-base leading-relaxed">
            {post.content}
          </div>
        </div>
      </article>
    </div>
  );
}
