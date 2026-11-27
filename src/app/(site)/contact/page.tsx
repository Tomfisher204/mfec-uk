import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { ContactIcon } from "@/components/ContactIcon";
import { ExternalLink } from "@/components/ExternalLink";
import { Prose } from "@/components/Prose";
import { getContactLinks, getSections } from "@/lib/data";

export const revalidate = 300;
export const metadata: Metadata = { title: "Contact us" };

function display(url: string) {
  return url.replace(/^mailto:|^tel:/, "").replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "");
}

export default async function ContactPage() {
  const [sections, links] = await Promise.all([getSections(), getContactLinks()]);
  const contact = sections.contact;

  return (
    <Container className="py-16 md:py-24">
      <div className="max-w-2xl">
        <p className="eyebrow">Contact us</p>
        <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">{contact.heading}</h1>
        <Prose text={contact.body} className="mt-6" />
      </div>

      {links.length > 0 ? (
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {links.map((l) => (
            <li key={l.id}>
              <ExternalLink
                href={l.url}
                className="group flex h-full items-center gap-4 rounded-[var(--radius-card)] bg-white p-5 shadow-sm ring-1 ring-ink/5 transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-coral/10 text-coral transition group-hover:bg-coral group-hover:text-white">
                  <ContactIcon icon={l.icon} className="h-6 w-6" />
                </span>
                <span className="min-w-0">
                  <span className="block font-semibold text-ink">{l.label}</span>
                  <span className="block truncate text-sm text-ink-soft">{display(l.url)}</span>
                </span>
              </ExternalLink>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-10 text-ink-soft">Contact details coming soon.</p>
      )}
    </Container>
  );
}
