# ALIEN DEV WORKS — Portfolio & Admin CMS

Next.js 16 portfolio for **Hanson Nuertey** (ALIEN DEV WORKS): Full Stack Developer, Linux System Administrator and Go Developer, with an interest in networking, design and AI content. A public portfolio site plus a password-protected admin CMS backed by Supabase (Postgres + Auth + Storage).

## Tech stack

- **Next.js 16** (App Router, Turbopack) / React 19 / TypeScript (strict)
- **Tailwind CSS v4** + shadcn-style UI components + `framer-motion`
- **Supabase**: Postgres data, Auth (admin login), Storage (project images via service-role uploads)
- **Resend** — contact-form notification emails
- **Sonner** toasts, lucide-react icons + inline brand SVGs

## Getting started

```bash
npm install
cp .env.local.example .env.local   # fill in real values
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

See `.env.local.example`. Summary:

| Variable | Backend-only? | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | no | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | no | public anon key (client) |
| `SUPABASE_SERVICE_ROLE_KEY` | yes | service-role key for admin data, uploads, auth |
| `RESEND_API_KEY` | yes | sends contact notification emails |
| `CONTACT_EMAIL` | no | inbox for contact notifications (default `nuerteyhanson9@gmail.com`) |
| `NEXT_PUBLIC_SITE_URL` | no | canonical/sitemap/OG base URL |

**Important:** `SUPABASE_SERVICE_ROLE_KEY` and `RESEND_API_KEY` must never be prefixed with `NEXT_PUBLIC_` — they are server-only.

## Supabase setup

1. Create a project at [supabase.com](https://supabase.com).
2. In the SQL Editor, run in order:
   - `sql/schema.sql` — tables, triggers, RLS policies, and the `is_admin()` RPC
   - `sql/storage.sql` — `project-images` storage bucket (public read, write restricted)
   - `sql/seed.sql` — real content (9 projects, 6 services, 19 skills, profile, settings)
3. Create your admin account:
   - Supabase dashboard → Auth → Users → **Add user** (create the account you'll log in with), then
   - run `insert into public.admin_users (user_id) values ('<that user id>');` in the SQL Editor
   - (or run the insert first with a planned user id, or add the admin row from anywhere that has the `postgres` role — the SQL editor qualifies.)
4. Copy your **Project URL** and **anon key** from Settings → API into `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and copy the **service_role key** (Settings → API → `service_role`) into `SUPABASE_SERVICE_ROLE_KEY`.
5. **Storage note:** the default permission for the `project-images` bucket — anyone with the service-role/upload endpoint context can write; public reads are controlled by the storage policies from `sql/storage.sql`.

## Admin

- Visit `https://your-site/admin/login` — minimal page (no site nav).
- Log in with the Supabase account added to `admin_users`.
- The CMS lives under `/admin/...`: dashboard, projects (+ new/edit with image upload & hero selection), services, skills, messages (view / mark read / delete), profile, settings, and a sign-out button.
- Uptime guard: `proxy.ts` checks for a Supabase session cookie and redirects to `/admin/login`; every admin server action and API route re-verifies `is_admin()` server-side. Data access is additionally locked by RLS (see `sql/schema.sql`).
- Deleting a project also removes its storage objects.

## Other endpoints

- `POST /api/contact` — validates + rate-limits (in-memory + 60s DB backstop) contact messages, inserts into `contact_messages`, and emails `CONTACT_EMAIL` via Resend. This backend requires configured Supabase and Resend credentials; the public pages currently use direct email/WhatsApp links instead of rendering the form.
- `POST /api/admin/upload` — admin-only image upload (`project-images` bucket), max 4 MB, AVIF/JPEG/PNG/WebP.

## Scripts

```bash
npm run dev      # dev server
npm run build    # production build (typecheck + static generation)
npm run start    # serve production build
npm run lint     # eslint
```

## Deploy on Vercel

1. Push the repo to GitHub and import it into Vercel (framework preset: Next.js).
2. Add every variable from `.env.local` (all of them, including the backend-only ones) in Settings → Environment Variables.
3. Deploy. Set `NEXT_PUBLIC_SITE_URL` to your production domain before deploying so sitemap/OG URLs are correct.
4. Storage/DB operations run against your remote Supabase project, so no extra config is needed.