import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { isoToLondonLocal } from "@/lib/format";
import { mediaUrl } from "@/lib/images";
import { uuidSchema } from "@/lib/validation";
import type { EventItem } from "@/lib/types";
import { AdminCard } from "@/components/admin/Card";
import { PageHeader } from "@/components/admin/PageHeader";
import { EventForm } from "../EventForm";
import { saveEvent } from "../actions";

export default async function EditEventPage({ params }: { params: Promise<{ id: string }> }) {
  const { supabase } = await requireAdmin();
  const { id } = await params;
  if (!uuidSchema.safeParse(id).success) notFound();

  const { data } = await supabase.from("events").select("*").eq("id", id).maybeSingle();
  if (!data) notFound();
  const event = data as EventItem;

  return (
    <>
      <PageHeader title="Edit event" back={{ href: "/admin/events", label: "Events" }} />
      <AdminCard>
        <EventForm
          action={saveEvent.bind(null, event.id)}
          event={event}
          startsLocal={isoToLondonLocal(event.starts_at)}
          endsLocal={isoToLondonLocal(event.ends_at)}
          imageUrl={event.image_path ? mediaUrl(event.image_path) : null}
        />
      </AdminCard>
    </>
  );
}
