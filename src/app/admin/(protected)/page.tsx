import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { PageHeader } from "@/components/admin/PageHeader";

export default async function AdminDashboard() {
  const { supabase } = await requireAdmin();
  const count = async (table: string) => (await supabase.from(table).select("*", { count: "exact", head: true })).count ?? 0;
  const [people, events, links] = await Promise.all([count("people"), count("events"), count("contact_links")]);

  const tiles = [
    { href: "/admin/content", title: "Page text & images", text: "Edit the welcome, About, Founding story and Contact intro." },
    { href: "/admin/people", title: "Who we are", text: `${people} ${people === 1 ? "person" : "people"} on the team page.` },
    { href: "/admin/events", title: "Events", text: `${events} ${events === 1 ? "event" : "events"} (including drafts and past events).` },
    { href: "/admin/contact", title: "Contact links", text: `${links} links shown in the footer and on the Contact page.` },
  ];

  return (
    <>
      <PageHeader title="Welcome back" description="Choose what you'd like to update. Changes appear on the website straight away." />
      <ul className="grid gap-4 sm:grid-cols-2">
        {tiles.map((t) => (
          <li key={t.href}>
            <Link href={t.href} className="block h-full rounded-2xl bg-white p-6 shadow-sm ring-1 ring-ink/5 transition hover:-translate-y-0.5 hover:shadow-md">
              <h2 className="text-xl font-semibold">{t.title}</h2>
              <p className="mt-1.5 text-sm text-ink-soft">{t.text}</p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
