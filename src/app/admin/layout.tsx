import { isAdminAuthenticated } from "@/lib/admin";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) redirect("/admin/login");

  return (
    <div className="min-h-screen bg-brand-dark text-white">
      <nav className="flex items-center justify-between border-b border-brand-border bg-brand-surface px-6 py-3">
        <div className="flex items-center gap-6">
          <span className="text-xl font-black">
            <span className="text-brand-primary">authflow</span>.cc
            <span className="ml-2 text-sm font-normal text-brand-muted">Admin</span>
          </span>
          <Link href="/admin" className="text-sm text-brand-muted transition hover:text-white">
            Dashboard
          </Link>
          <Link
            href="/admin/members"
            className="text-sm text-brand-muted transition hover:text-white"
          >
            Members
          </Link>
          <Link
            href="/admin/blacklist"
            className="text-sm text-brand-muted transition hover:text-white"
          >
            Blacklist
          </Link>
        </div>
        <form action="/api/admin/logout" method="POST">
          <button type="submit" className="text-sm text-brand-secondary transition hover:text-white">
            Logout
          </button>
        </form>
      </nav>
      <main className="p-8">{children}</main>
    </div>
  );
}
