import "server-only";
import { revalidatePath } from "next/cache";
import type { SupabaseClient } from "@supabase/supabase-js";
import { deleteImage, uploadImage } from "@/lib/storage";

type ImageTable = "people" | "events" | "site_sections";
type Folder = "people" | "events" | "sections";

/**
 * Works out what to do with a record's image from a submitted form:
 * upload a new one, remove the current one, or leave it alone.
 * Returns the value to save (undefined = unchanged) plus a cleanup function
 * that deletes the old file only after the database save succeeded.
 */
export async function resolveImageChange(
  supabase: SupabaseClient,
  formData: FormData,
  folder: Folder,
  current: string | null,
) {
  const uploaded = await uploadImage(supabase, formData.get("image"), folder);
  const remove = formData.get("remove_image") === "on";
  const next: string | null | undefined = uploaded ?? (remove ? null : undefined);

  return {
    value: next,
    onSuccess: async () => {
      if (next !== undefined && current && current !== next) await deleteImage(supabase, current);
    },
    onFailure: async () => {
      if (uploaded) await deleteImage(supabase, uploaded);
    },
  };
}

export async function currentImage(supabase: SupabaseClient, table: ImageTable, column: "id" | "key", value: string) {
  const { data } = await supabase.from(table).select("image_path").eq(column, value).maybeSingle();
  return (data?.image_path as string | null) ?? null;
}

/** Refresh every public page after content changes. */
export function refreshSite() {
  revalidatePath("/", "layout");
}

export const SAVE_FAILED = "Sorry, that couldn't be saved. Please try again.";
