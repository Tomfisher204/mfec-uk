"use server";

import { requireAdmin } from "@/lib/auth";
import { refreshSite, SAVE_FAILED } from "@/lib/admin";
import { contactLinkSchema, firstError, uuidSchema } from "@/lib/validation";
import type { ActionState } from "@/lib/types";

export async function saveContactLink(id: string | null, _prev: ActionState, formData: FormData): Promise<ActionState> {
  const { supabase } = await requireAdmin();
  if (id !== null && !uuidSchema.safeParse(id).success) return { error: SAVE_FAILED };

  const parsed = contactLinkSchema.safeParse({
    icon: formData.get("icon"),
    label: formData.get("label"),
    url: formData.get("url"),
    sort_order: formData.get("sort_order") || 0,
  });
  if (!parsed.success) return { error: firstError(parsed.error) };

  const { error } = id
    ? await supabase.from("contact_links").update(parsed.data).eq("id", id)
    : await supabase.from("contact_links").insert(parsed.data);
  if (error) return { error: SAVE_FAILED };

  refreshSite();
  return { success: id ? "Saved." : "Link added." };
}

export async function deleteContactLink(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = uuidSchema.safeParse(formData.get("id"));
  if (!id.success) return;
  await supabase.from("contact_links").delete().eq("id", id.data);
  refreshSite();
}
