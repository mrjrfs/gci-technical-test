import Link from "next/link";
import { logoutAction } from "@/app/actions/auth";
import { getAuthToken } from "@/lib/auth";

export async function Navbar() {
  const isAuthenticated = Boolean(await getAuthToken());

  return (
    <header className="bg-base-100 border-b border-base-300">
      <div className="navbar container mx-auto max-w-3xl px-4 min-h-16 gap-2">
        <div className="flex-1">
          <Link
            href="/"
            className="btn btn-ghost min-h-11 px-2 font-display font-semibold text-lg"
          >
            Simple Post App
          </Link>
        </div>
        <nav aria-label="Navigasi utama" className="flex-none flex items-center gap-2">
          {isAuthenticated ? (
            <>
              <Link href="/posts" className="btn btn-ghost min-h-11">
                Kelola Post
              </Link>
              <form action={logoutAction}>
                <button type="submit" className="btn btn-secondary min-h-11">
                  Sign Out
                </button>
              </form>
            </>
          ) : (
            <>
              <Link href="/login" className="btn btn-ghost min-h-11">
                Sign In
              </Link>
              <Link href="/register" className="btn btn-primary min-h-11">
                Sign Up
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
