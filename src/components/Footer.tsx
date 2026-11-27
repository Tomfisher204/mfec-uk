import Link from "next/link";
import { Container } from "@/components/Container";
import { Logo } from "@/components/Logo";
import { ContactIcon } from "@/components/ContactIcon";
import { ExternalLink } from "@/components/ExternalLink";
import { NAV_LINKS } from "@/components/nav-links";
import { getContactLinks } from "@/lib/data";

export async function Footer() {
  const links = await getContactLinks();
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 bg-ink text-cream/80">
      <Container className="grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-4 max-w-sm text-sm leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt.
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-sun">Explore</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.href}><Link href={l.href} className="hover:text-white">{l.label}</Link></li>
            ))}
            <li><Link href="/contact" className="hover:text-white">Contact us</Link></li>
          </ul>
        </nav>

        <div>
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-sun">Get in touch</h2>
          {links.length > 0 ? (
            <ul className="mt-4 space-y-2.5 text-sm">
              {links.map((l) => (
                <li key={l.id}>
                  <ExternalLink href={l.url} className="inline-flex items-center gap-2.5 hover:text-white">
                    <ContactIcon icon={l.icon} className="h-4 w-4 text-sun" />
                    {l.label}
                  </ExternalLink>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-sm"><Link href="/contact" className="underline hover:text-white">Contact page</Link></p>
          )}
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-2 py-6 text-xs text-cream/60 sm:flex-row sm:justify-between">
          <p>© {year} Music for Every Child UK. Lorem ipsum registered charity no. 0000000.</p>
          <p>Every child deserves music.</p>
        </Container>
      </div>
    </footer>
  );
}
