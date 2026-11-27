import { z } from "zod";
import { CONTACT_ICONS } from "@/lib/types";

const trimmed = (max: number) => z.string().trim().max(max, `Must be ${max} characters or fewer`);
const optionalText = (max: number) =>
  trimmed(max).transform((v) => (v === "" ? null : v));

export const sectionSchema = z.object({
  key: z.enum(["hero", "about", "story", "contact"]),
  heading: trimmed(120),
  body: trimmed(4000),
  button_label: optionalText(40),
  button_url: optionalText(500).refine((v) => v === null || /^https:\/\/[^\s]+$/i.test(v), "Button link must start with https://"),
});

export const personSchema = z.object({
  name: trimmed(100).min(1, "Name is required"),
  role: trimmed(100),
  email: optionalText(254).refine((v) => v === null || z.email().safeParse(v).success, "Enter a valid email address"),
  bio: trimmed(800),
  sort_order: z.coerce.number().int().min(-9999).max(9999).default(0),
});

const isoDate = z.string().refine((v) => !Number.isNaN(Date.parse(v)), "Enter a valid date and time");

export const eventSchema = z
  .object({
    title: trimmed(150).min(1, "Title is required"),
    description: trimmed(2000),
    location: trimmed(200),
    starts_at: isoDate,
    ends_at: z.string().trim().transform((v) => (v === "" ? null : v)).refine((v) => v === null || !Number.isNaN(Date.parse(v)), "Enter a valid end date"),
    link_url: optionalText(500).refine((v) => v === null || /^https:\/\/[^\s]+$/i.test(v), "Link must start with https://"),
    published: z.preprocess((v) => v === "on" || v === "true", z.boolean()),
  })
  .refine((e) => !e.ends_at || Date.parse(e.ends_at) >= Date.parse(e.starts_at), {
    message: "End time must be after the start time",
    path: ["ends_at"],
  });

export const contactLinkSchema = z
  .object({
    icon: z.enum(CONTACT_ICONS),
    label: trimmed(80).min(1, "Label is required"),
    url: trimmed(500).min(1, "Link is required"),
    sort_order: z.coerce.number().int().min(-9999).max(9999).default(0),
  })
  .transform((v) => {
    // Friendly input: let admins type a plain email/phone number.
    if (v.icon === "email" && !v.url.startsWith("mailto:")) return { ...v, url: `mailto:${v.url}` };
    if (v.icon === "phone" && !v.url.startsWith("tel:")) return { ...v, url: `tel:${v.url.replace(/[^\d+]/g, "")}` };
    return v;
  })
  .refine((v) => /^(https:\/\/[^\s]+|mailto:[^\s@]+@[^\s@]+\.[^\s@]+|tel:\+?\d{6,20})$/i.test(v.url), {
    message: "Use an https:// link, an email address, or a phone number",
    path: ["url"],
  });

export const uuidSchema = z.uuid();

/** First error message from a failed parse, for showing in a form. */
export function firstError(error: z.ZodError) {
  return error.issues[0]?.message ?? "Please check the form";
}
