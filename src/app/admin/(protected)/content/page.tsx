import { requireAdmin } from "@/lib/auth";
import { mediaUrl } from "@/lib/images";
import type { Section, SectionKey } from "@/lib/types";
import { AdminCard } from "@/components/admin/Card";
import { PageHeader } from "@/components/admin/PageHeader";
import { SectionForm } from "./SectionForm";
import { saveSection } from "./actions";

const SECTIONS: { key: SectionKey; title: string; where: string; image: boolean; hint: string }[] = [
  { key: "hero", title: "Welcome (top of home page)", where: "The first thing visitors see.", image: true, hint: "Keep this short — one or two sentences." },
  { key: "about", title: "About", where: "Home page, About section.", image: true, hint: "Leave a blank line between paragraphs." },
  { key: "story", title: "Founding story", where: "Home page, Founding story section.", image: true, hint: "Leave a blank line between paragraphs." },
  { key: "contact", title: "Contact page intro", where: "Top of the Contact us page.", image: false, hint: "Leave a blank line between paragraphs." },
];

export default async function ContentPage() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase
    .from("site_sections")
    .select("key, heading, body, image_path, button_label, button_url");
  const byKey = new Map((data as Section[] | null)?.map((s) => [s.key, s]));

  return (
    <>
      <PageHeader title="Page text & images" description="Edit the main sections of the website." />
      <div className="space-y-6">
        {SECTIONS.map((s) => {
          const row = byKey.get(s.key);
          return (
            <AdminCard key={s.key}>
              <h2 className="text-xl font-semibold">{s.title}</h2>
              <p className="mb-5 mt-1 text-sm text-ink-soft">{s.where}</p>
              {row ? (
                <SectionForm
                  action={saveSection.bind(null, s.key)}
                  heading={row.heading}
                  body={row.body}
                  imageUrl={row.image_path ? mediaUrl(row.image_path) : null}
                  showImage={s.image}
                  bodyHint={s.hint}
                  button={s.key === "hero" ? { label: row.button_label ?? "", url: row.button_url ?? "" } : undefined}
                />
              ) : (
                <p className="text-sm text-red-700">This section is missing from the database — run supabase/seed.sql.</p>
              )}
            </AdminCard>
          );
        })}
      </div>
    </>
  );
}