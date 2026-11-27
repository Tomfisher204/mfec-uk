import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { formatEventDate } from "@/lib/format";
import type { EventItem } from "@/lib/types";
import { PageHeader } from "@/components/admin/PageHeader";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { Flash } from "@/components/admin/Flash";
import { deleteEvent } from "./actions";

const MESSAGES: Record<string, string> = { added: "Event added.", updated: "Changes saved.", deleted: "Event deleted." };

function status(e: EventItem) {
  const finished = Date.parse(e.ends_at ?? e.starts_at) < Date.now();
  if (finished) return { label: "Past", cls: "bg-ink/5 text-ink-soft" };
  if (!e.published) return { label: "Draft", cls: "bg-sun/20 text-ink" };
  return { label: "Live", cls: "bg-emerald-100 text-emerald-800" };
}

export default async function EventsAdminPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const { supabase } = await requireAdmin();
  const { saved } = await searchParams;
  const { data } = await supabase.from("events").select("*").order("starts_at", { ascending: false });
  const events = (data as EventItem[]) ?? [];

  return (
    <>
      <PageHeader title="Events" description="Only events marked “Show on website” that haven't finished are visible to the public." action={{ href: "/admin/events/new", label: "+ Add event" }} />
      <Flash message={saved ? MESSAGES[saved] : undefined} />
      {events.length === 0 ? (
        <p className="rounded-2xl bg-white p-8 text-center text-ink-soft ring-1 ring-ink/5">No events yet.</p>
      ) : (
        <ul className="divide-y divide-ink/5 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-ink/5">
          {events.map((e) => {
            const s = status(e);
            const { date, time } = formatEventDate(e.starts_at, e.ends_at);
            return (
              <li key={e.id} className="flex flex-wrap items-center gap-4 p-4">
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-2 font-semibold">
                    <span className="truncate">{e.title}</span>
                    <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${s.cls}`}>{s.label}</span>
                  </p>
                  <p className="truncate text-sm text-ink-soft">{date} · {time}{e.location ? ` · ${e.location}` : ""}</p>
                </div>
                <Link href={`/admin/events/${e.id}`} className="btn-secondary px-3.5 py-1.5">Edit</Link>
                <DeleteButton action={deleteEvent} id={e.id} what={`“${e.title}”`} />
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
