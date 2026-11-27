import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { mediaUrl, PLACEHOLDER_AVATAR } from "@/lib/images";
import type { Person } from "@/lib/types";
import { PageHeader } from "@/components/admin/PageHeader";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { Flash } from "@/components/admin/Flash";
import { deletePerson } from "./actions";

const MESSAGES: Record<string, string> = { added: "Person added.", updated: "Changes saved.", deleted: "Person removed." };

export default async function PeopleAdminPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const { supabase } = await requireAdmin();
  const { saved } = await searchParams;
  const { data } = await supabase.from("people").select("*").order("sort_order").order("created_at");
  const people = (data as Person[]) ?? [];

  return (
    <>
      <PageHeader title="Who we are" description="The team members shown on the home page." action={{ href: "/admin/people/new", label: "+ Add person" }} />
      <Flash message={saved ? MESSAGES[saved] : undefined} />
      {people.length === 0 ? (
        <p className="rounded-2xl bg-white p-8 text-center text-ink-soft ring-1 ring-ink/5">No people yet. Add your first team member.</p>
      ) : (
        <ul className="divide-y divide-ink/5 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-ink/5">
          {people.map((p) => (
            <li key={p.id} className="flex items-center gap-4 p-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={mediaUrl(p.image_path, PLACEHOLDER_AVATAR)} alt="" className="h-12 w-12 rounded-full object-cover" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold">{p.name}</p>
                <p className="truncate text-sm text-ink-soft">{[p.role, p.email].filter(Boolean).join(" · ") || "—"}</p>
              </div>
              <span className="hidden text-xs text-ink-soft sm:inline">Order {p.sort_order}</span>
              <Link href={`/admin/people/${p.id}`} className="btn-secondary px-3.5 py-1.5">Edit</Link>
              <DeleteButton action={deletePerson} id={p.id} what={p.name} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
