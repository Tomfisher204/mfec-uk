"use server";

import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { currentImage, refreshSite, resolveImageChange, SAVE_FAILED } from "@/lib/admin";
import { londonLocalToIso } from "@/lib/format";
import { deleteImage } from "@/lib/storage";
import { eventSchema, firstError, uuidSchema } from "@/lib/validation";
import type { ActionState } from "@/lib/types";

export async function saveEvent(id: string | null, _prev: ActionState, formData: FormData): Promise<ActionState> {
  const { supabase } = await requireAdmin();
  if (id !== null && !uuidSchema.safeParse(id).success) return { error: SAVE_FAILED };

  // The form sends UK local times; convert to UTC for storage.
  const parsed = eventSchema.safeParse({
    title: formData.get("title"),
    description: formData.get("description"),
    location: formData.get("location"),
    starts_at: londonLocalToIso(String(formData.get("starts_at") ?? "")) ?? "",
    ends_at: londonLocalToIso(String(formData.get("ends_at") ?? "")) ?? "",
    link_url: formData.get("link_url"),
    published: formData.get("published") ?? "",
  });
  if (!parsed.success) return { error: firstError(parsed.error) };

  let image;
  try {
    image = await resolveImageChange(supabase, formData, "events", id ? await currentImage(supabase, "events", "id", id) : null);
  } catch (e) {
    return { error: (e as Error).message };
  }

  const row = { ...parsed.data, ...(image.value !== undefined ? { image_path: image.value } : {}) };
  const { error } = id
    ? await supabase.from("events").update(row).eq("id", id)
    : await supabase.from("events").insert(row);

  if (error) {
    await image.onFailure();
    return { error: SAVE_FAILED };
  }
  await image.onSuccess();
  refreshSite();
  redirect(`/admin/events?saved=${id ? "updated" : "added"}`);
}

export async function deleteEvent(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = uuidSchema.safeParse(formData.get("id"));
  if (!id.success) return;

  const { data } = await supabase.from("events").delete().eq("id", id.data).select("image_path").maybeSingle();
  if (data?.image_path) await deleteImage(supabase, data.image_path);
  refreshSite();
  redirect("/admin/events?saved=deleted");
}
