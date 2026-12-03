export default function PostsLoading() {
  return (
    <div className="flex flex-col gap-4" aria-label="Memuat daftar post">
      <div className="skeleton h-8 w-40" />
      <div className="card bg-base-100 border border-base-300 shadow-sm">
        <div className="card-body p-6 gap-3">
          <div className="skeleton h-6 w-2/3" />
          <div className="skeleton h-4 w-1/3" />
          <div className="skeleton h-16 w-full" />
        </div>
      </div>
      <div className="card bg-base-100 border border-base-300 shadow-sm">
        <div className="card-body p-6 gap-3">
          <div className="skeleton h-6 w-1/2" />
          <div className="skeleton h-4 w-1/4" />
          <div className="skeleton h-16 w-full" />
        </div>
      </div>
    </div>
  );
}
