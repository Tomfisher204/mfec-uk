import { MediaImage } from "@/components/MediaImage";
import { PLACEHOLDER_AVATAR } from "@/lib/images";
import type { Person } from "@/lib/types";

export function PersonCard({ person }: { person: Person }) {
  return (
    <article className="group flex h-full flex-col items-center rounded-[var(--radius-card)] bg-white p-7 text-center shadow-sm ring-1 ring-ink/5 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-ink/5">
      <div className="relative h-28 w-28 overflow-hidden rounded-full ring-4 ring-sand transition group-hover:ring-sun">
        <MediaImage path={person.image_path} fallback={PLACEHOLDER_AVATAR} alt={`Photo of ${person.name}`} fill sizes="112px" className="object-cover" />
      </div>
      <h3 className="mt-5 text-xl font-semibold">{person.name}</h3>
      {person.role && (
        <p className="mt-1.5 rounded-full bg-coral/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-coral-dark">{person.role}</p>
      )}
      {person.bio && <p className="mt-4 text-sm leading-relaxed text-ink-soft">{person.bio}</p>}
      {person.email && (
        <a href={`mailto:${person.email}`} className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-teal hover:underline">
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>
          {person.email}
        </a>
      )}
    </article>
  );
}
