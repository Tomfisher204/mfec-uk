-- =============================================================================
-- Music for Every Child UK — database schema
-- Run this once in Supabase: SQL Editor → New query → paste → Run.
--
-- Security model
--   * Everyone (anonymous visitors) can READ public content.
--   * Only signed-in users listed in public.admins can WRITE anything.
--   * Nobody can add themselves to public.admins from the website — admins are
--     added from the Supabase dashboard (SQL editor) only.
--   * Unpublished events are hidden from the public by the database itself.
-- =============================================================================

-- ---------------------------------------------------------------------------
-- Admins
-- ---------------------------------------------------------------------------
create table if not exists public.admins (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.admins enable row level security;

-- A signed-in user may only see whether *they* are an admin. No insert/update/
-- delete policies exist, so the website can never modify this table.
drop policy if exists "admins: read own row" on public.admins;
create policy "admins: read own row" on public.admins
  for select to authenticated
  using (user_id = (select auth.uid()));

-- Helper used by every write policy below.
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.admins where user_id = (select auth.uid()));
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- ---------------------------------------------------------------------------
-- Editable page sections (hero, about, story, contact intro)
-- ---------------------------------------------------------------------------
create table if not exists public.site_sections (
  key        text primary key check (key in ('hero', 'about', 'story', 'contact')),
  heading    text not null default '' check (char_length(heading) <= 120),
  body       text not null default '' check (char_length(body) <= 4000),
  image_path text check (image_path is null or char_length(image_path) <= 300),
  -- Hero only: the main button (e.g. a Google Form for volunteering)
  button_label text check (button_label is null or char_length(button_label) <= 40),
  button_url   text check (button_url is null or (button_url ~ '^https://' and char_length(button_url) <= 500)),
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- People ("Who we are")
-- ---------------------------------------------------------------------------
create table if not exists public.people (
  id         uuid primary key default gen_random_uuid(),
  name       text not null check (char_length(name) between 1 and 100),
  role       text not null default '' check (char_length(role) <= 100),
  email      text check (email is null or char_length(email) <= 254),
  bio        text not null default '' check (char_length(bio) <= 800),
  image_path text check (image_path is null or char_length(image_path) <= 300),
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Events
-- ---------------------------------------------------------------------------
create table if not exists public.events (
  id          uuid primary key default gen_random_uuid(),
  title       text not null check (char_length(title) between 1 and 150),
  description text not null default '' check (char_length(description) <= 2000),
  location    text not null default '' check (char_length(location) <= 200),
  starts_at   timestamptz not null,
  ends_at     timestamptz check (ends_at is null or ends_at >= starts_at),
  link_url    text check (link_url is null or link_url ~ '^https://'),
  image_path  text check (image_path is null or char_length(image_path) <= 300),
  published   boolean not null default false,
  created_at  timestamptz not null default now()
);

create index if not exists events_starts_at_idx on public.events (starts_at);

-- ---------------------------------------------------------------------------
-- Contact links (icon + link, shown in footer and on the contact page)
-- ---------------------------------------------------------------------------
create table if not exists public.contact_links (
  id         uuid primary key default gen_random_uuid(),
  icon       text not null check (icon in ('email','phone','website','instagram','facebook','x','linkedin','youtube','tiktok')),
  label      text not null check (char_length(label) between 1 and 80),
  url        text not null check (url ~ '^(https://|mailto:|tel:)' and char_length(url) <= 500),
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Row Level Security for content tables
-- ---------------------------------------------------------------------------
alter table public.site_sections enable row level security;
alter table public.people        enable row level security;
alter table public.events        enable row level security;
alter table public.contact_links enable row level security;

-- Public read
drop policy if exists "sections: public read" on public.site_sections;
create policy "sections: public read" on public.site_sections for select to anon, authenticated using (true);

drop policy if exists "people: public read" on public.people;
create policy "people: public read" on public.people for select to anon, authenticated using (true);

drop policy if exists "contact: public read" on public.contact_links;
create policy "contact: public read" on public.contact_links for select to anon, authenticated using (true);

drop policy if exists "events: public read published" on public.events;
create policy "events: public read published" on public.events
  for select to anon, authenticated
  using (published or (select public.is_admin()));

-- Admin write. Sections are fixed rows, so admins may only update them.
drop policy if exists "sections: admin update" on public.site_sections;
create policy "sections: admin update" on public.site_sections
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

drop policy if exists "people: admin write" on public.people;
create policy "people: admin write" on public.people
  for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

drop policy if exists "events: admin write" on public.events;
create policy "events: admin write" on public.events
  for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

drop policy if exists "contact: admin write" on public.contact_links;
create policy "contact: admin write" on public.contact_links
  for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

-- ---------------------------------------------------------------------------
-- Image storage: public bucket "media" (anyone can view an image by URL,
-- nobody can list the bucket, only admins can upload/replace/delete).
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 4194304, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "media: admin insert" on storage.objects;
create policy "media: admin insert" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'media' and (select public.is_admin()));

drop policy if exists "media: admin update" on storage.objects;
create policy "media: admin update" on storage.objects
  for update to authenticated
  using (bucket_id = 'media' and (select public.is_admin()));

drop policy if exists "media: admin delete" on storage.objects;
create policy "media: admin delete" on storage.objects
  for delete to authenticated
  using (bucket_id = 'media' and (select public.is_admin()));

-- Deleting via the API needs the row to be visible to the admin.
drop policy if exists "media: admin select" on storage.objects;
create policy "media: admin select" on storage.objects
  for select to authenticated
  using (bucket_id = 'media' and (select public.is_admin()));

-- ---------------------------------------------------------------------------
-- Upgrades for databases created before a column was added.
-- Safe to run on any database: does nothing if the columns already exist.
-- ---------------------------------------------------------------------------
alter table public.site_sections
  add column if not exists button_label text check (button_label is null or char_length(button_label) <= 40),
  add column if not exists button_url   text check (button_url is null or (button_url ~ '^https://' and char_length(button_url) <= 500));