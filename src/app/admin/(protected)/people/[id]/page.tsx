import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { mediaUrl } from "@/lib/images";
import { uuidSchema } from "@/lib/validation";
import type { Person } from "@/lib/types";
import { AdminCard } from "@/components/admin/Card";
import { PageHeader } from "@/components/admin/PageHeader";
import { PersonForm } from "../PersonForm";
import { savePerson } from "../actions";

export default async function EditPersonPage({ params }: { params: Promise<{ id: string }> }) {
  const { supabase } = await requireAdmin();
  const { id } = await params;
  if (!uuidSchema.safeParse(id).success) notFound();

  const { data } = await supabase.from("people").select("*").eq("id", id).maybeSingle();
  if (!data) notFound();
  const person = data as Person;

  return (
    <>
      <PageHeader title={`Edit ${person.name}`} back={{ href: "/admin/people", label: "Who we are" }} />
      <AdminCard>
        <PersonForm action={savePerson.bind(null, person.id)} person={person} imageUrl={person.image_path ? mediaUrl(person.image_path) : null} />
      </AdminCard>
    </>
  );
}
