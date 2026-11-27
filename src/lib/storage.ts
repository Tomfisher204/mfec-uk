import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";

const MAX_BYTES = 4 * 1024 * 1024; // 4 MB

const SIGNATURES: { type: string; ext: string; test: (b: Uint8Array) => boolean }[] = [
  { type: "image/jpeg", ext: "jpg", test: (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff },
  { type: "image/png", ext: "png", test: (b) => b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47 },
  {
    type: "image/webp",
    ext: "webp",
    test: (b) =>
      String.fromCharCode(b[0], b[1], b[2], b[3]) === "RIFF" &&
      String.fromCharCode(b[8], b[9], b[10], b[11]) === "WEBP",
  },
];

type Folder = "sections" | "people" | "events";

/**
 * Validates and uploads an image from a form. Returns the new storage path,
 * `undefined` when no file was chosen, or throws a user-friendly Error.
 * The file type is checked from its actual bytes, not the name the browser sent.
 */
export async function uploadImage(supabase: SupabaseClient, file: FormDataEntryValue | null, folder: Folder) {
  if (!(file instanceof File) || file.size === 0) return undefined;
  if (file.size > MAX_BYTES) throw new Error("Image must be 4 MB or smaller");

  const bytes = new Uint8Array(await file.arrayBuffer());
  const kind = SIGNATURES.find((s) => s.test(bytes));
  if (!kind) throw new Error("Image must be a JPG, PNG or WebP file");

  const path = `${folder}/${crypto.randomUUID()}.${kind.ext}`;
  const { error } = await supabase.storage.from("media").upload(path, bytes, {
    contentType: kind.type,
    cacheControl: "31536000",
    upsert: false,
  });
  if (error) throw new Error("Image upload failed, please try again");
  return path;
}

export async function deleteImage(supabase: SupabaseClient, path: string | null | undefined) {
  if (!path) return;
  await supabase.storage.from("media").remove([path]);
}
