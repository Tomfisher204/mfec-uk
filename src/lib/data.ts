import "server-only";
import { createPublicClient } from "@/lib/supabase/public";
import { hasSupabase } from "@/lib/env";
import type { ContactLink, EventItem, Person, Section, SectionKey } from "@/lib/types";

const LOREM = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.";

/** Shown if the database is unreachable, so the site never renders blank. */
const FALLBACK_SECTIONS: Record<SectionKey, Section> = {
  hero: { key: "hero", heading: "Lorem ipsum dolor sit amet", body: LOREM, image_path: null },
  about: { key: "about", heading: "About us", body: `${LOREM}\n\n${LOREM}`, image_path: null },
  story: { key: "story", heading: "Our founding story", body: `${LOREM}\n\n${LOREM}`, image_path: null },
  contact: { key: "contact", heading: "Get in touch", body: LOREM, image_path: null },
};

export async function getSections(): Promise<Record<SectionKey, Section>> {
  if (!hasSupabase) return FALLBACK_SECTIONS;
  const { data, error } = await createPublicClient().from("site_sections").select("key, heading, body, image_path, button_label, button_url")
  if (error || !data) return FALLBACK_SECTIONS;
  const result = { ...FALLBACK_SECTIONS };
  for (const row of data as Section[]) result[row.key] = row;
  return result;
}

export async function getPeople(): Promise<Person[]> {
  if (!hasSupabase) return [];
  const { data } = await createPublicClient()
    .from("people")
    .select("id, name, role, email, bio, image_path, sort_order")
    .order("sort_order")
    .order("created_at");
  return (data as Person[]) ?? [];
}

/** Published events that haven't finished yet, soonest first. */
export async function getUpcomingEvents(): Promise<EventItem[]> {
  if (!hasSupabase) return [];
  const now = new Date().toISOString();
  const { data } = await createPublicClient()
    .from("events")
    .select("id, title, description, location, starts_at, ends_at, link_url, image_path, published")
    .eq("published", true)
    .or(`ends_at.gte."${now}",and(ends_at.is.null,starts_at.gte."${now}")`)
    .order("starts_at");
  return (data as EventItem[]) ?? [];
}

export async function getContactLinks(): Promise<ContactLink[]> {
  if (!hasSupabase) return [];
  const { data } = await createPublicClient()
    .from("contact_links")
    .select("id, icon, label, url, sort_order")
    .order("sort_order")
    .order("created_at");
  return (data as ContactLink[]) ?? [];
}
