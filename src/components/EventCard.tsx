import { MediaImage } from "@/components/MediaImage";
import { ExternalLink } from "@/components/ExternalLink";
import { dateBadge, formatEventDate } from "@/lib/format";
import type { EventItem } from "@/lib/types";

export function EventCard({ event }: { event: EventItem }) {
  const { day, month } = dateBadge(event.starts_at);
  const { date, time } = formatEventDate(event.starts_at, event.ends_at);

  return (
    <article className="grid overflow-hidden rounded-[var(--radius-card)] bg-white shadow-sm ring-1 ring-ink/5 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <div className="relative aspect-[16/10] sm:aspect-auto sm:min-h-56">
        <MediaImage path={event.image_path} alt="" fill sizes="(min-width: 640px) 40vw, 100vw" className="object-cover" />
        <div className="absolute left-4 top-4 rounded-2xl bg-white px-3 py-2 text-center shadow-md">
          <p className="text-2xl font-bold leading-none text-ink">{day}</p>
          <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-coral">{month}</p>
        </div>
      </div>
      <div className="flex flex-col p-6 sm:p-8">
        <h3 className="text-2xl font-semibold">{event.title}</h3>
        <dl className="mt-3 space-y-1.5 text-sm text-ink-soft">
          <div className="flex items-start gap-2">
            <dt className="sr-only">When</dt>
            <svg viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 shrink-0 text-coral" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
            <dd><time dateTime={event.starts_at}>{date}</time> · {time}</dd>
          </div>
          {event.location && (
            <div className="flex items-start gap-2">
              <dt className="sr-only">Where</dt>
              <svg viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 shrink-0 text-coral" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></svg>
              <dd>{event.location}</dd>
            </div>
          )}
        </dl>
        {event.description && <p className="mt-4 whitespace-pre-line leading-relaxed text-ink-soft">{event.description}</p>}
        {event.link_url && (
          <div className="mt-auto pt-6">
            <ExternalLink href={event.link_url} className="btn-primary">
              More info <span aria-hidden="true">→</span>
            </ExternalLink>
          </div>
        )}
      </div>
    </article>
  );
}
