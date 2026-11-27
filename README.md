# Music for Every Child UK: website

A Next.js 16 website with a hidden admin area for editing content. Content and images are stored in Supabase.

- **Public site.** Home page with these sections: Hero, About, Founding story, Who we are and Events. There is also a `/contact` page, and contact links appear in the footer. Visitors never log in.
- **Admin area.** At `/admin`, linked from nowhere on the public site. Admins can edit the page text and images, add, edit and remove team members, events and contact links, and upload photos.

## Setup (about 15 minutes)

### 1. Create a Supabase project
1. Go to <https://supabase.com>, create a project and choose the **London (eu-west-2)** region.
2. In **SQL Editor**, run `supabase/schema.sql` and then `supabase/seed.sql`.
3. In **Authentication → Sign In / Providers**, turn **off** "Allow new users to sign up". Admin accounts are only ever created by you.

### 2. Add an admin
1. Go to **Authentication → Users → Add user → Create new user**. Enter their email and a strong password, and tick "Auto confirm".
2. In the **SQL Editor**, run:
   ```sql
   insert into public.admins (user_id)
   select id from auth.users where email = 'person@example.org';
   ```
To remove an admin's access, delete their row from `admins` or delete the user.

### 3. Run locally
```bash
cp .env.example .env.local   # fill in URL + anon key from Project Settings → API
npm install
npm run dev                  # http://localhost:3000, admin at /admin
```

### 4. Deploy (Vercel)
Import the repository into Vercel and add the same two environment variables. That's all you need to do.

## Security: how it's protected

| Layer | What it does |
|---|---|
| **Database (Row Level Security)** | This is the real lock. Anyone can *read* public content, and drafts are hidden. Only users listed in `admins` can write. Even with the public anon key, nobody else can change anything. |
| **Storage policies** | Images are public to view. Only admins can upload or delete them, and nobody can list the bucket. File size is limited to 4 MB, and only JPG, PNG and WebP are allowed. |
| **No service key** | The app never uses Supabase's `service_role` key, so there is no all-powerful secret that could leak. |
| **Proxy + server checks** | `/admin` requires a valid session. Every admin page and every server action also checks admin status again (`requireAdmin()`). |
| **Input validation** | All input is checked with Zod, and the database has matching limits. Uploaded images are checked by their actual file bytes. Links must be `https://`, `mailto:` or `tel:`, which blocks `javascript:` links. |
| **No HTML rendering** | Admin text is shown as plain text, so content can't be used to inject HTML or scripts. |
| **Login** | The same error message appears for every failed login. Supabase applies its own rate limiting to login attempts. Users who aren't admins are signed straight out. |
| **Headers** | A Content Security Policy, plus HSTS, `X-Frame-Options: DENY` and nosniff headers. `/admin` is marked noindex and listed in `robots.txt`. |

## Project structure
```
src/
  app/(site)/           public pages (home, contact) + shared navbar/footer layout
  app/admin/login       sign-in
  app/admin/(protected) dashboard, content, people, events, contact links
  components/           Navbar, Footer, Hero, ImageTextSection, PersonCard, EventCard, …
  components/admin/     form fields, image picker, delete button, …
  lib/                  data fetching, auth, validation, storage, date helpers
  proxy.ts              session refresh + /admin gate
supabase/               schema.sql (tables + security), seed.sql (lorem ipsum)
```

## Notes
- Public pages are cached and refresh as soon as an admin saves a change. They also re-check every 5 minutes.
- Events go live only when "Show on website" is ticked. Events disappear from the site once they've ended.
- Event times are entered and displayed in UK time, with GMT and BST handled automatically.
- To change the hard-coded text (the footer blurb, section subtitles and the charity number), edit `Footer.tsx` and `app/(site)/page.tsx`.
