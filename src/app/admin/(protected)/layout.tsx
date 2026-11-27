import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { AdminNav } from "@/components/admin/AdminNav";
import { logout } from "../login/actions";

export default async function ProtectedAdminLayout({ children }: { children: React.ReactNode }) {
  const { user } = await requireAdmin();

  return (
    <>
      <header className="border-b border-ink/10 bg-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-5 py-3">
          <Link href="/admin" className="flex items-center gap-2 font-display font-semibold">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-mark.svg" alt="" width={28} height={28} />
            MFEC UK · Admin
          </Link>
          <div className="flex items-center gap-3 text-sm">
            <span className="hidden text-ink-soft sm:inline">{user.email}</span>
            <Link href="/" target="_blank" className="btn-secondary px-3.5 py-1.5">View site ↗</Link>
            <form action={logout}>
              <button type="submit" className="btn-secondary px-3.5 py-1.5">Sign out</button>
            </form>
          </div>
        </div>
        <div className="mx-auto max-w-5xl px-5 pb-3">
          <AdminNav />
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-5 py-10">{children}</main>
    </>
  );
}
