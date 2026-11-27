"use server";

import { requireAdmin } from "@/lib/auth";
import { currentImage, refreshSite, resolveImageChange, SAVE_FAILED } from "@/lib/admin";
import { firstError, sectionSchema } from "@/lib/validation";
import type { ActionState, SectionKey } from "@/lib/types";

export async function saveSection(key: SectionKey, _prev: ActionState, formData: FormData): Promise<ActionState> {
  const { supabase } = await requireAdmin();

  const parsed = sectionSchema.safeParse({
    key,
    heading: formData.get("heading"),
    body: formData.get("body"),
    button_label: formData.get("button_label") ?? "",
    button_url: formData.get("button_url") ?? "",
  });
  
  if (!parsed.success) return { error: firstError(parsed.error) };

  let image;
  try {
    image = await resolveImageChange(supabase, formData, "sections", await currentImage(supabase, "site_sections", "key", key));
  } catch (e) {
    return { error: (e as Error).message };
  }

  const { error } = await supabase
    .from("site_sections")
    .update({
      heading: parsed.data.heading,
      body: parsed.data.body,
      ...(parsed.data.key === "hero" ? { button_label: parsed.data.button_label, button_url: parsed.data.button_url } : {}),
      updated_at: new Date().toISOString(),
      ...(image.value !== undefined ? { image_path: image.value } : {}),
    })
    .eq("key", parsed.data.key);

  if (error) {
    await image.onFailure();
    return { error: SAVE_FAILED };
  }
  await image.onSuccess();
  refreshSite();
  return { success: "Saved — the website has been updated." };
}
