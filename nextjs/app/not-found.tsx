import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div className="card bg-base-100 shadow-sm mx-auto max-w-md">
      <div className="card-body items-center text-center gap-3">
        <h1 className="card-title text-2xl">404 - Not Found</h1>
        <p className="text-sm text-base-content/70">
          The page or post you are looking for could not be found.
        </p>
        <div className="card-actions mt-2">
          <Link href="/posts" className="btn btn-primary btn-sm">
            Back to Posts
          </Link>
        </div>
      </div>
    </div>
  );
}
