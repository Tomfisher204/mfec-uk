-- Placeholder content. Run after schema.sql. Safe to re-run for sections;
-- people/events/contact links are only inserted when the tables are empty.

insert into public.site_sections (key, heading, body, button_label) values
  ('hero', 'Lorem ipsum dolor sit amet',
   'Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.',
   'Find out more'),
  ('about', 'About us',
   E'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam. Sed nisi. Nulla quis sem at nibh elementum imperdiet.\n\nDuis sagittis ipsum. Praesent mauris. Fusce nec tellus sed augue semper porta. Mauris massa. Vestibulum lacinia arcu eget nulla.', null),
  ('story', 'Our founding story',
   E'Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur sodales ligula in libero. Sed dignissim lacinia nunc.\n\nCurabitur tortor. Pellentesque nibh. Aenean quam. In scelerisque sem at dolor. Maecenas mattis. Sed convallis tristique sem.', null),
  ('contact', 'Get in touch',
   'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Aliquam erat volutpat — we would love to hear from you.', null)
on conflict (key) do nothing;

insert into public.people (name, role, email, bio, sort_order)
select * from (values
  ('Lorem Ipsum',  'Founder & Director', 'lorem@example.org', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt.', 1),
  ('Dolor Sitamet','Programme Lead',     'dolor@example.org', 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.', 2),
  ('Consec Tetur', 'Music Educator',     'consec@example.org','Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.', 3),
  ('Adipi Scing',  'Volunteer Coordinator', null,             'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia.', 4)
) as v(name, role, email, bio, sort_order)
where not exists (select 1 from public.people);

insert into public.events (title, description, location, starts_at, ends_at, published)
select * from (values
  ('Lorem ipsum concert', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
   'Lorem Hall, London', now() + interval '30 days', now() + interval '30 days 2 hours', true),
  ('Dolor sit workshop', 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
   'Ipsum Community Centre, Manchester', now() + interval '60 days', null, true)
) as v(title, description, location, starts_at, ends_at, published)
where not exists (select 1 from public.events);

insert into public.contact_links (icon, label, url, sort_order)
select * from (values
  ('email',     'hello@example.org',     'mailto:hello@example.org', 1),
  ('instagram', 'Instagram',             'https://instagram.com/', 2),
  ('facebook',  'Facebook',              'https://facebook.com/', 3)
) as v(icon, label, url, sort_order)
where not exists (select 1 from public.contact_links);