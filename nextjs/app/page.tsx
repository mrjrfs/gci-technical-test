import Link from "next/link";
import { Pagination } from "@/components/Pagination";
import { apiFetch } from "@/lib/api";
import { getAuthToken } from "@/lib/auth";
import { formatDate, parsePageParam } from "@/lib/format";
import type { ApiErrorPayload, PaginatedPosts, PublicPost } from "@/lib/types";

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const params = await searchParams;
  const currentPage = parsePageParam(params.page);
  const isAuthenticated = Boolean(await getAuthToken());

  let result: PaginatedPosts<PublicPost> | null = null;
  let loadError = false;

  try {
    const res = await apiFetch<PaginatedPosts<PublicPost> & ApiErrorPayload>(
      `/public/posts?page=${currentPage}`,
      { withAuth: false }
    );

    if (res.ok) {
      result = res.data;
    } else {
      loadError = true;
    }
  } catch {
    loadError = true;
  }

  return (
    <div className="flex flex-col gap-6">
      <section className="hero rounded-box bg-base-100 border border-base-300 shadow-sm">
        <div className="hero-content w-full justify-start p-6">
          <div className="flex flex-col gap-3">
            <h1 className="font-display font-semibold text-2xl sm:text-3xl">
              Simple Post App
            </h1>
            <p className="text-base text-base-content/80">
              Baca tulisan terbaru dan bagikan pemikiran Anda secara sederhana.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {isAuthenticated ? (
                <Link
                  href="/posts"
                  className="btn btn-primary min-h-11 w-full sm:w-auto"
                >
                  Kelola post
                </Link>
              ) : (
                <>
                  <Link
                    href="/register"
                    className="btn btn-primary min-h-11 w-full sm:w-auto"
                  >
                    Sign Up
                  </Link>
                  <Link
                    href="/login"
                    className="btn btn-ghost min-h-11 w-full sm:w-auto"
                  >
                    Sign In
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {loadError || !result ? (
        <div role="alert" className="alert alert-error">
          <span>Post belum bisa dimuat. Coba lagi nanti.</span>
        </div>
      ) : result.data.length === 0 ? (
        <div className="card bg-base-100 border border-base-300 shadow-sm">
          <div className="card-body p-6 items-center text-center gap-4">
            <p className="text-base text-base-content/70">Belum ada post.</p>
            {isAuthenticated ? (
              <Link href="/posts/new" className="btn btn-primary min-h-11">
                Buat post
              </Link>
            ) : (
              <Link href="/register" className="btn btn-primary min-h-11">
                Sign Up
              </Link>
            )}
          </div>
        </div>
      ) : (
        <>
          <div className="flex flex-col gap-4">
            {result.data.map((post) => (
              <article
                key={post.id}
                className="card bg-base-100 border border-base-300 shadow-sm"
              >
                <div className="card-body p-6 gap-3">
                  <Link
                    href={`/read/${post.id}`}
                    className="font-display font-semibold text-lg hover:text-primary hover:underline"
                  >
                    {post.title}
                  </Link>

                  <p className="text-sm text-base-content/70">
                    {post.author.name} &middot; {formatDate(post.created_at)}
                  </p>

                  <p className="text-base text-base-content/85 line-clamp-3 whitespace-pre-line">
                    {post.content}
                  </p>

                  <div className="card-actions justify-end pt-1">
                    <Link
                      href={`/read/${post.id}`}
                      className="link link-primary text-sm font-medium py-2"
                    >
                      Baca selengkapnya
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <Pagination
            basePath="/"
            currentPage={result.meta.current_page}
            lastPage={result.meta.last_page}
          />
        </>
      )}
    </div>
  );
}
