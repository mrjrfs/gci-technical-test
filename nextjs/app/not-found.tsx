import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div className="card bg-base-100 border border-base-300 shadow-sm mx-auto max-w-md">
      <div className="card-body p-6 items-center text-center gap-3">
        <h1 className="font-display font-semibold text-2xl">
          404 - Tidak Ditemukan
        </h1>
        <p className="text-sm text-base-content/70">
          Halaman atau post yang Anda cari tidak ditemukan.
        </p>
        <div className="card-actions mt-2">
          <Link href="/" className="btn btn-primary min-h-11">
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    </div>
  );
}
