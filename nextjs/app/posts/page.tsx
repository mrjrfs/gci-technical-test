import Link from "next/link";
import { redirect } from "next/navigation";
import { apiFetch } from "@/lib/api";
import type { ApiErrorPayload, PaginatedPosts } from "@/lib/types";

function formatDate(isoString: string): string {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(isoString));
}

export default async function PostsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const params = await searchParams;
  const parsedPage = Number(params.page ?? "1");
  const currentPage =
    Number.isInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;

  const res = await apiFetch<PaginatedPosts & ApiErrorPayload>(
    `/posts?page=${currentPage}`
  );

  if (res.status === 401) {
    redirect("/api/auth/clear");
  }

  if (!res.ok) {
    return (
      <div role="alert" className="alert alert-error">
        <span>{res.data.message ?? "Failed to load posts."}</span>
      </div>
    );
  }

  const { data: posts, meta } = res.data;
  const pages = Array.from({ length: meta.last_page }, (_, i) => i + 1);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Posts</h1>
          <p className="text-sm text-base-content/70">
            Showing {posts.length} of {meta.total} posts
          </p>
        </div>
        <Link href="/posts/new" className="btn btn-primary btn-sm">
          New Post
        </Link>
      </div>

      {posts.length === 0 ? (
        <div className="card bg-base-100 shadow-sm">
          <div className="card-body items-center text-center py-12">
            <h2 className="card-title">No posts yet</h2>
            <p className="text-sm text-base-content/70">
              Create your first post to get started.
            </p>
            <div className="card-actions mt-2">
              <Link href="/posts/new" className="btn btn-primary btn-sm">
                Create Post
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {posts.map((post) => (
            <article key={post.id} className="card bg-base-100 shadow-sm">
              <div className="card-body gap-2">
                <div className="flex items-start justify-between gap-3">
                  <Link
                    href={`/posts/${post.id}`}
                    className="card-title hover:underline"
                  >
                    {post.title}
                  </Link>
                  {post.is_owner && (
                    <span className="badge badge-primary badge-soft badge-sm shrink-0">
                      Mine
                    </span>
                  )}
                </div>

                <p className="text-xs text-base-content/60">
                  By {post.author.name} &middot; {formatDate(post.created_at)}
                </p>

                <p className="text-sm text-base-content/80 line-clamp-3 whitespace-pre-line">
                  {post.content}
                </p>

                <div className="card-actions justify-end mt-2">
                  <Link
                    href={`/posts/${post.id}`}
                    className="btn btn-ghost btn-sm"
                  >
                    Read more
                  </Link>
                  {post.is_owner && (
                    <Link
                      href={`/posts/${post.id}/edit`}
                      className="btn btn-outline btn-sm"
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

      {meta.last_page > 1 && (
        <div className="flex justify-center">
          <div className="join">
            {meta.current_page > 1 ? (
              <Link
                href={`/posts?page=${meta.current_page - 1}`}
                className="join-item btn btn-sm"
              >
                Prev
              </Link>
            ) : (
              <button type="button" className="join-item btn btn-sm btn-disabled" disabled>
                Prev
              </button>
            )}

            {pages.map((page) => (
              <Link
                key={page}
                href={`/posts?page=${page}`}
                className={`join-item btn btn-sm ${
                  page === meta.current_page ? "btn-active btn-primary" : ""
                }`}
              >
                {page}
              </Link>
            ))}

            {meta.current_page < meta.last_page ? (
              <Link
                href={`/posts?page=${meta.current_page + 1}`}
                className="join-item btn btn-sm"
              >
                Next
              </Link>
            ) : (
              <button type="button" className="join-item btn btn-sm btn-disabled" disabled>
                Next
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
