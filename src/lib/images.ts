import { SUPABASE_URL } from "@/lib/env";

export const PLACEHOLDER_IMAGE = "/placeholder.svg";
export const PLACEHOLDER_AVATAR = "/placeholder-avatar.svg";

/** Public URL for an image stored in the "media" bucket. */
export function mediaUrl(path: string | null | undefined, fallback = PLACEHOLDER_IMAGE) {
  if (!path || !SUPABASE_URL) return fallback;
  const safe = path.split("/").map(encodeURIComponent).join("/");
  return `${SUPABASE_URL}/storage/v1/object/public/media/${safe}`;
}
