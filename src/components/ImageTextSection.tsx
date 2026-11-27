import { Container } from "@/components/Container";
import { MediaImage } from "@/components/MediaImage";
import { Prose } from "@/components/Prose";
import type { Section } from "@/lib/types";

type Props = { id: string; eyebrow: string; section: Section; reverse?: boolean; tinted?: boolean };

/** Reusable "image on one side, text on the other" block (About, Founding story). */
export function ImageTextSection({ id, eyebrow, section, reverse = false, tinted = false }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={tinted ? "bg-sand/60" : ""}>
      <Container className="grid items-center gap-10 py-20 md:grid-cols-2 md:gap-16 md:py-28">
        <div className={`relative aspect-[5/4] overflow-hidden rounded-[var(--radius-card)] ${reverse ? "md:order-2" : ""}`}>
          <MediaImage path={section.image_path} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h2 id={`${id}-heading`} className="mt-3 text-3xl font-semibold sm:text-4xl">{section.heading}</h2>
          <Prose text={section.body} className="mt-6" />
        </div>
      </Container>
    </section>
  );
}
