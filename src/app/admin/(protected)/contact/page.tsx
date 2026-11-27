import { requireAdmin } from "@/lib/auth";
import type { ContactLink } from "@/lib/types";
import { AdminCard } from "@/components/admin/Card";
import { PageHeader } from "@/components/admin/PageHeader";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { ContactLinkForm } from "./ContactLinkForm";
import { deleteContactLink, saveContactLink } from "./actions";

export default async function ContactAdminPage() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("contact_links").select("*").order("sort_order").order("created_at");
  const links = (data as ContactLink[]) ?? [];

  return (
    <>
      <PageHeader title="Contact links" description="Shown in the website footer and on the Contact us page. The intro text is under “Page text & images”." />

      <AdminCard className="mb-6">
        <h2 className="mb-4 text-lg font-semibold">Add a link</h2>
        <ContactLinkForm action={saveContactLink.bind(null, null)} />
      </AdminCard>

      <AdminCard>
        <h2 className="mb-4 text-lg font-semibold">Current links</h2>
        {links.length === 0 ? (
          <p className="text-ink-soft">No contact links yet.</p>
        ) : (
          <ul className="divide-y divide-ink/5">
            {links.map((l) => (
              <li key={l.id} className="py-5 first:pt-0 last:pb-0">
                <ContactLinkForm action={saveContactLink.bind(null, l.id)} link={l}>
                  <DeleteButton action={deleteContactLink} id={l.id} what={`the “${l.label}” link`} />
                </ContactLinkForm>
              </li>
            ))}
          </ul>
        )}
      </AdminCard>
    </>
  );
}
