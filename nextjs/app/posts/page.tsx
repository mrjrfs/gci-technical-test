import Link from "next/link";
import { redirect } from "next/navigation";
import { Pagination } from "@/components/Pagination";
import { apiFetch } from "@/lib/api";
import { formatDate, parsePageParam } from "@/lib/format";
import type { ApiErrorPayload, PaginatedPosts } from "@/lib/types";

export default async function PostsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const params = await searchParams;
  const currentPage = parsePageParam(params.page);

  const res = await apiFetch<PaginatedPosts & ApiErrorPayload>(
    `/posts?page=${currentPage}`
  );

  if (res.status === 401) {
    redirect("/api/auth/clear");
  }

  if (!res.ok) {
    return (
      <div role="alert" className="alert alert-error">
        <span>{res.data.message ?? "Post belum bisa dimuat. Coba lagi nanti."}</span>
      </div>
    );
  }

  const { data: posts, meta } = res.data;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-display font-semibold text-2xl">Daftar Post</h1>
          <p className="text-sm text-base-content/70 mt-1">
            Menampilkan {posts.length} dari {meta.total} post
          </p>
        </div>
        <Link
          href="/posts/new"
          className="btn btn-primary min-h-11 w-full sm:w-auto"
        >
          Buat post
        </Link>
      </div>

      {posts.length === 0 ? (
        <div className="card bg-base-100 border border-base-300 shadow-sm">
          <div className="card-body p-6 items-center text-center gap-4">
            <p className="text-base text-base-content/70">Belum ada post.</p>
            <Link href="/posts/new" className="btn btn-primary min-h-11">
              Buat post
            </Link>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {posts.map((post) => (
            <article
              key={post.id}
              className="card bg-base-100 border border-base-300 shadow-sm"
            >
              <div className="card-body p-6 gap-3">
                <div className="flex items-start justify-between gap-3">
                  <Link
                    href={`/posts/${post.id}`}
                    className="font-display font-semibold text-lg hover:text-primary hover:underline"
                  >
                    {post.title}
                  </Link>
                  {post.is_owner && (
                    <span className="badge badge-accent badge-sm shrink-0 font-medium">
                      Milik Anda
                    </span>
                  )}
                </div>

                <p className="text-sm text-base-content/70">
                  {post.author.name} &middot; {formatDate(post.created_at)}
                </p>

                <p className="text-base text-base-content/85 line-clamp-3 whitespace-pre-line">
                  {post.content}
                </p>

                <div className="card-actions justify-end gap-2 pt-2">
                  <Link
                    href={`/posts/${post.id}`}
                    className="btn btn-ghost min-h-11"
                  >
                    Baca selengkapnya
                  </Link>
                  {post.is_owner && (
                    <Link
                      href={`/posts/${post.id}/edit`}
                      className="btn btn-secondary min-h-11"
                    >
                      Edit
                    </Link>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <Pagination
        basePath="/posts"
        currentPage={meta.current_page}
        lastPage={meta.last_page}
      />
    </div>
  );
}
