import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { createSessionClient } from "@/lib/supabase/server";

/**
 * Returns the signed-in admin, or null. `getUser()` re-validates the session
 * with Supabase (never trust a cookie on its own), then we confirm the user is
 * listed in the admins table.
 */
export const getAdmin = cache(async () => {
  const supabase = await createSessionClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data } = await supabase.from("admins").select("user_id").eq("user_id", user.id).maybeSingle();
  if (!data) return null;

  return { user, supabase };
});

/** Use at the top of every admin page and every admin server action. */
export async function requireAdmin() {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}
