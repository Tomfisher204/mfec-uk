"use server";

import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { currentImage, refreshSite, resolveImageChange, SAVE_FAILED } from "@/lib/admin";
import { deleteImage } from "@/lib/storage";
import { firstError, personSchema, uuidSchema } from "@/lib/validation";
import type { ActionState } from "@/lib/types";

export async function savePerson(id: string | null, _prev: ActionState, formData: FormData): Promise<ActionState> {
  const { supabase } = await requireAdmin();
  if (id !== null && !uuidSchema.safeParse(id).success) return { error: SAVE_FAILED };

  const parsed = personSchema.safeParse({
    name: formData.get("name"),
    role: formData.get("role"),
    email: formData.get("email"),
    bio: formData.get("bio"),
    sort_order: formData.get("sort_order") || 0,
  });
  if (!parsed.success) return { error: firstError(parsed.error) };

  let image;
  try {
    image = await resolveImageChange(supabase, formData, "people", id ? await currentImage(supabase, "people", "id", id) : null);
  } catch (e) {
    return { error: (e as Error).message };
  }

  const row = { ...parsed.data, ...(image.value !== undefined ? { image_path: image.value } : {}) };
  const { error } = id
    ? await supabase.from("people").update(row).eq("id", id)
    : await supabase.from("people").insert(row);

  if (error) {
    await image.onFailure();
    return { error: SAVE_FAILED };
  }
  await image.onSuccess();
  refreshSite();
  redirect(`/admin/people?saved=${id ? "updated" : "added"}`);
}

export async function deletePerson(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = uuidSchema.safeParse(formData.get("id"));
  if (!id.success) return;

  const { data } = await supabase.from("people").delete().eq("id", id.data).select("image_path").maybeSingle();
  if (data?.image_path) await deleteImage(supabase, data.image_path);
  refreshSite();
  redirect("/admin/people?saved=deleted");
}
