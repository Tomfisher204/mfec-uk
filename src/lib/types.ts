export type SectionKey = "hero" | "about" | "story" | "contact";

export type Section = {
  key: SectionKey;
  heading: string;
  body: string;
  image_path: string | null;
  button_label?: string | null;
  button_url?: string | null;
};

export type Person = {
  id: string;
  name: string;
  role: string;
  email: string | null;
  bio: string;
  image_path: string | null;
  sort_order: number;
};

export type EventItem = {
  id: string;
  title: string;
  description: string;
  location: string;
  starts_at: string;
  ends_at: string | null;
  link_url: string | null;
  image_path: string | null;
  published: boolean;
};

export const CONTACT_ICONS = [
  "email",
  "phone",
  "website",
  "instagram",
  "facebook",
  "x",
  "linkedin",
  "youtube",
  "tiktok",
] as const;
export type ContactIcon = (typeof CONTACT_ICONS)[number];

export type ContactLink = {
  id: string;
  icon: ContactIcon;
  label: string;
  url: string;
  sort_order: number;
};

export type ActionState = { error?: string; success?: string } | undefined;
