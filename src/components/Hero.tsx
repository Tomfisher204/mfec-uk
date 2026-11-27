import Link from "next/link";
import { Container } from "@/components/Container";
import { MediaImage } from "@/components/MediaImage";
import type { Section } from "@/lib/types";
import { ExternalLink } from "@/components/ExternalLink";

export function Hero({ section }: { section: Section }) {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden="true" className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-sun/30 blur-3xl" />
      <div aria-hidden="true" className="absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-coral/15 blur-3xl" />
      <Container className="relative grid items-center gap-12 py-16 md:grid-cols-[1.05fr_1fr] md:py-24">
        <div>
          <p className="eyebrow">Music for Every Child · UK</p>
          <h1 className="mt-4 text-4xl font-semibold leading-[1.05] sm:text-5xl lg:text-6xl">{section.heading}</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">{section.body}</p>
          <div className="mt-8 flex flex-wrap gap-3">
          {section.button_url ? (
              <ExternalLink href={section.button_url} className="btn-primary px-6 py-3 text-base">
                {section.button_label || "Find out more"}
              </ExternalLink>
            ) : (
              <Link href="/#about" className="btn-primary px-6 py-3 text-base">{section.button_label || ""}</Link>
            )}            
            <Link href="/contact" className="btn-secondary px-6 py-3 text-base">Get in touch</Link>
          </div>
        </div>
        <div className="relative">
          <div aria-hidden="true" className="absolute -inset-3 rotate-2 rounded-[2rem] bg-sun" />
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] shadow-xl shadow-ink/10">
            <MediaImage path={section.image_path} alt="" fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </Container>
    </section>
  );
}
