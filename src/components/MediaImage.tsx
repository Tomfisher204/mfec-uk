import Image, { type ImageProps } from "next/image";
import { mediaUrl, PLACEHOLDER_IMAGE } from "@/lib/images";

type Props = Omit<ImageProps, "src"> & { path: string | null | undefined; fallback?: string };

/** Renders an image from Supabase storage, or a local placeholder if none is set. */
export function MediaImage({ path, fallback = PLACEHOLDER_IMAGE, ...props }: Props) {
  const src = mediaUrl(path, fallback);
  return <Image src={src} unoptimized={src.endsWith(".svg")} {...props} />;
}
