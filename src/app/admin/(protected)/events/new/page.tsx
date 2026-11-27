import { requireAdmin } from "@/lib/auth";
import { AdminCard } from "@/components/admin/Card";
import { PageHeader } from "@/components/admin/PageHeader";
import { EventForm } from "../EventForm";
import { saveEvent } from "../actions";

export default async function NewEventPage() {
  await requireAdmin();
  return (
    <>
      <PageHeader title="Add an event" back={{ href: "/admin/events", label: "Events" }} />
      <AdminCard><EventForm action={saveEvent.bind(null, null)} /></AdminCard>
    </>
  );
}
