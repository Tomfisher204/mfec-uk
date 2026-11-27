import Link from "next/link";
import { redirect } from "next/navigation";
import { getAdmin } from "@/lib/auth";
import { hasSupabase } from "@/lib/env";
import { LoginForm } from "./LoginForm";

export default async function LoginPage() {
  if (hasSupabase && (await getAdmin())) redirect("/admin");

  return (
    <div className="grid min-h-screen place-items-center px-5">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-mark.svg" alt="" width={48} height={48} className="mx-auto" />
          <h1 className="mt-4 text-2xl font-semibold">Admin sign in</h1>
          <p className="mt-1 text-sm text-ink-soft">For Music for Every Child UK team members.</p>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-ink/5">
          {hasSupabase ? <LoginForm /> : <p className="text-sm text-red-700">Supabase isn&apos;t configured yet — see the README.</p>}
        </div>
        <p className="mt-6 text-center text-sm"><Link href="/" className="text-ink-soft hover:text-ink">← Back to website</Link></p>
      </div>
    </div>
  );
}
