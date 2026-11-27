import { Container } from "@/components/Container";
import { Hero } from "@/components/Hero";
import { ImageTextSection } from "@/components/ImageTextSection";
import { SectionHeading } from "@/components/SectionHeading";
import { PersonCard } from "@/components/PersonCard";
import { EventCard } from "@/components/EventCard";
import { getPeople, getSections, getUpcomingEvents } from "@/lib/data";

// Re-check the database at most every 5 minutes; admin edits refresh it instantly.
export const revalidate = 300;

export default async function HomePage() {
  const [sections, people, events] = await Promise.all([getSections(), getPeople(), getUpcomingEvents()]);

  return (
    <>
      <Hero section={sections.hero} />
      <ImageTextSection id="about" eyebrow="About" section={sections.about} tinted />
      <ImageTextSection id="story" eyebrow="Founding story" section={sections.story} reverse />

      <section id="team" aria-labelledby="team-heading" className="bg-sand/60 py-20 md:py-28">
        <Container>
          <SectionHeading eyebrow="Who we are" title="Meet the team" intro="Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod." center />
          {people.length > 0 ? (
            <ul className="mt-14 flex flex-wrap justify-center gap-6">
              {people.map((p) => <li key={p.id} className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"><PersonCard person={p} /></li>)}
            </ul>
          ) : (
            <p className="mt-10 text-center text-ink-soft">Team profiles coming soon.</p>
          )}
        </Container>
      </section>

      <section id="events" aria-labelledby="events-heading" className="py-20 md:py-28">
        <Container>
          <SectionHeading eyebrow="Events" title="What's coming up" intro="Lorem ipsum dolor sit amet, consectetur adipiscing elit." />
          {events.length > 0 ? (
            <ul className="mt-12 space-y-6">
              {events.map((e) => <li key={e.id}><EventCard event={e} /></li>)}
            </ul>
          ) : (
            <div className="mt-12 rounded-[var(--radius-card)] border-2 border-dashed border-ink/10 p-10 text-center">
              <p className="font-display text-xl font-semibold">No upcoming events just yet</p>
              <p className="mt-2 text-ink-soft">Check back soon — or get in touch to hear about events first.</p>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
