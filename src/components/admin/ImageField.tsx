"use client";

import { useEffect, useId, useState } from "react";

type Props = { currentUrl: string | null; label?: string; round?: boolean };

/** File picker with live preview. Sends `image` (file) and `remove_image` (checkbox). */
export function ImageField({ currentUrl, label = "Image", round = false }: Props) {
  const id = useId();
  const [preview, setPreview] = useState<string | null>(null);
  const [remove, setRemove] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);

  const shown = preview ?? (remove ? null : currentUrl);

  return (
    <div>
      <span className="field-label">{label}</span>
      <div className="flex items-center gap-4">
        <div className={`relative h-24 shrink-0 overflow-hidden bg-sand ring-1 ring-ink/10 ${round ? "w-24 rounded-full" : "w-36 rounded-xl"}`}>
          {shown ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={shown} alt="Preview" className="h-full w-full object-cover" />
          ) : (
            <span className="grid h-full place-items-center text-xs text-ink-soft">No image</span>
          )}
        </div>
        <div className="space-y-2">
          <input
            id={id}
            name="image"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="block text-sm file:mr-3 file:rounded-full file:border-0 file:bg-ink file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-ink-soft"
            onChange={(e) => {
              const file = e.target.files?.[0];
              setError(null);
              if (!file) return setPreview(null);
              if (file.size > 4 * 1024 * 1024) {
                setError("That image is over 4 MB — please choose a smaller one.");
                e.target.value = "";
                return setPreview(null);
              }
              setPreview(URL.createObjectURL(file));
              setRemove(false);
            }}
          />
          <p className="field-hint">JPG, PNG or WebP, up to 4 MB.</p>
          {currentUrl && !preview && (
            <label className="flex items-center gap-2 text-sm text-ink-soft">
              <input type="checkbox" name="remove_image" checked={remove} onChange={(e) => setRemove(e.target.checked)} />
              Remove current image
            </label>
          )}
          {error && <p className="text-sm text-red-700">{error}</p>}
        </div>
      </div>
    </div>
  );
}
