import { requireAdmin } from "@/lib/auth";
import { AdminCard } from "@/components/admin/Card";
import { PageHeader } from "@/components/admin/PageHeader";
import { PersonForm } from "../PersonForm";
import { savePerson } from "../actions";

export default async function NewPersonPage() {
  await requireAdmin();
  return (
    <>
      <PageHeader title="Add a person" back={{ href: "/admin/people", label: "Who we are" }} />
      <AdminCard><PersonForm action={savePerson.bind(null, null)} /></AdminCard>
    </>
  );
}
