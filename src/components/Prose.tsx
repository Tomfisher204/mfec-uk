import { paragraphs } from "@/lib/format";

/** Plain text → paragraphs. Content is always escaped by React (no HTML injection). */
export function Prose({ text, className = "" }: { text: string; className?: string }) {
  return (
    <div className={`space-y-4 text-base leading-relaxed text-ink-soft sm:text-lg ${className}`}>
      {paragraphs(text).map((p, i) => <p key={i} className="whitespace-pre-line">{p}</p>)}
    </div>
  );
}
