import Link from "next/link";
import { logoutAction } from "@/app/actions/auth";
import { getAuthToken } from "@/lib/auth";

export async function Navbar() {
  const isAuthenticated = Boolean(await getAuthToken());

  return (
    <header className="navbar bg-base-100 border-b border-base-300 px-4 lg:px-8">
      <div className="flex-1">
        <Link href="/posts" className="btn btn-ghost text-xl font-bold">
          Simple Post App
        </Link>
      </div>
      <nav className="flex-none flex items-center gap-2">
        {isAuthenticated ? (
          <>
            <Link href="/posts" className="btn btn-ghost btn-sm">
              Posts
            </Link>
            <Link href="/posts/new" className="btn btn-primary btn-sm">
              New Post
            </Link>
            <form action={logoutAction}>
              <button type="submit" className="btn btn-outline btn-sm">
                Sign Out
              </button>
            </form>
          </>
        ) : (
          <>
            <Link href="/login" className="btn btn-ghost btn-sm">
              Sign In
            </Link>
            <Link href="/register" className="btn btn-primary btn-sm">
              Sign Up
            </Link>
          </>
        )}
      </nav>
    </header>
  );
}
