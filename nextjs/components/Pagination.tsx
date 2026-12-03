import Link from "next/link";

interface PaginationProps {
  basePath: string;
  currentPage: number;
  lastPage: number;
}

export function Pagination({
  basePath,
  currentPage,
  lastPage,
}: PaginationProps) {
  if (lastPage <= 1) {
    return null;
  }

  const pages = Array.from({ length: lastPage }, (_, index) => index + 1);

  return (
    <nav aria-label="Navigasi halaman" className="flex justify-center pt-2">
      <div className="join flex-wrap">
        {currentPage > 1 ? (
          <Link
            href={`${basePath}?page=${currentPage - 1}`}
            className="join-item btn bg-base-100 border-base-300 min-h-11"
          >
            Sebelumnya
          </Link>
        ) : (
          <span
            aria-disabled="true"
            className="join-item btn btn-disabled bg-base-100 border-base-300 min-h-11"
          >
            Sebelumnya
          </span>
        )}

        {pages.map((page) => (
          <Link
            key={page}
            href={`${basePath}?page=${page}`}
            aria-current={page === currentPage ? "page" : undefined}
            className={`join-item btn min-h-11 ${
              page === currentPage
                ? "btn-primary"
                : "bg-base-100 border-base-300"
            }`}
          >
            {page}
          </Link>
        ))}

        {currentPage < lastPage ? (
          <Link
            href={`${basePath}?page=${currentPage + 1}`}
            className="join-item btn bg-base-100 border-base-300 min-h-11"
          >
            Berikutnya
          </Link>
        ) : (
          <span
            aria-disabled="true"
            className="join-item btn btn-disabled bg-base-100 border-base-300 min-h-11"
          >
            Berikutnya
          </span>
        )}
      </div>
    </nav>
  );
}
