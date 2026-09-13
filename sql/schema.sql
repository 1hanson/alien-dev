-- ════════════════════════════════════════════════════════════════════════
-- ALIEN DEV — Supabase schema
-- Run this file in the Supabase SQL editor (and storage.sql for buckets).
-- ════════════════════════════════════════════════════════════════════════

-- ─────────────────────────────────────────────────────────────
-- EXTENSIONS
-- ─────────────────────────────────────────────────────────────
create extension if not exists "pgcrypto";

-- ─────────────────────────────────────────────────────────────
-- ADMIN USERS
-- Links Supabase Auth users to admin privileges. Only users in
-- this table can modify data (enforced by RLS everywhere).
-- ─────────────────────────────────────────────────────────────
create table if not exists public.admin_users (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users (id) on delete cascade,
  email text,
  created_at timestamptz not null default now()
);

-- ─────────────────────────────────────────────────────────────
-- PROFILES (single public profile row)
-- ─────────────────────────────────────────────────────────────
create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  name text,
  title text,
  bio text,
  email text,
  location text,
  profile_image_url text,
  github_url text,
  linkedin_url text,
  x_url text,
  instagram_url text,
  whatsapp_url text,
  availability_status text default 'Open to remote',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ─────────────────────────────────────────────────────────────
-- PROJECTS
-- ─────────────────────────────────────────────────────────────
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  short_description text,
  description text,
  problem text,
  solution text,
  outcome text,
  features text[] not null default '{}',
  category text,
  image_url text,
  live_url text,
  github_url text,
  technologies text[] not null default '{}',
  featured boolean not null default false,
  display_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ─────────────────────────────────────────────────────────────
-- PROJECT IMAGES (gallery screenshots)
-- ─────────────────────────────────────────────────────────────
create table if not exists public.project_images (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects (id) on delete cascade,
  image_url text not null,
  alt_text text,
  display_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- ─────────────────────────────────────────────────────────────
-- SERVICES
-- ─────────────────────────────────────────────────────────────
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  icon text,
  technologies text[] not null default '{}',
  display_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ─────────────────────────────────────────────────────────────
-- SKILLS
-- ─────────────────────────────────────────────────────────────
create table if not exists public.skills (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text,
  icon text,
  proficiency text,
  display_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ─────────────────────────────────────────────────────────────
-- CONTACT MESSAGES
-- ─────────────────────────────────────────────────────────────
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text,
  message text not null,
  status text not null default 'new'
    check (status in ('new', 'read', 'replied', 'archived')),
  created_at timestamptz not null default now()
);

-- ─────────────────────────────────────────────────────────────
-- SITE SETTINGS (key/value)
-- ─────────────────────────────────────────────────────────────
create table if not exists public.site_settings (
  id uuid primary key default gen_random_uuid(),
  key text not null unique,
  value text,
  updated_at timestamptz not null default now()
);

-- ─────────────────────────────────────────────────────────────
-- INDEXES
-- ─────────────────────────────────────────────────────────────
create index if not exists projects_slug_idx on public.projects (slug);
create index if not exists projects_display_order_idx on public.projects (display_order);
create index if not exists projects_active_idx on public.projects (is_active);
create index if not exists project_images_project_display_idx
  on public.project_images (project_id, display_order);
create index if not exists services_display_order_idx on public.services (display_order);
create index if not exists skills_category_idx on public.skills (category);
create index if not exists skills_display_order_idx on public.skills (display_order);
create index if not exists contact_messages_created_at_idx
  on public.contact_messages (created_at desc);
create index if not exists site_settings_key_idx on public.site_settings (key);

-- ─────────────────────────────────────────────────────────────
-- AUTO UPDATED_AT
-- ─────────────────────────────────────────────────────────────
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_updated_at on public.profiles;
create trigger profiles_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

drop trigger if exists projects_updated_at on public.projects;
create trigger projects_updated_at
  before update on public.projects
  for each row execute function public.set_updated_at();

drop trigger if exists services_updated_at on public.services;
create trigger services_updated_at
  before update on public.services
  for each row execute function public.set_updated_at();

drop trigger if exists skills_updated_at on public.skills;
create trigger skills_updated_at
  before update on public.skills
  for each row execute function public.set_updated_at();

drop trigger if exists site_settings_updated_at on public.site_settings;
create trigger site_settings_updated_at
  before update on public.site_settings
  for each row execute function public.set_updated_at();

-- ─────────────────────────────────────────────────────────────
-- is_admin() helper
-- Security-definer so callers don't need to read admin_users
-- directly. The whole authorization model hangs off this.
-- ─────────────────────────────────────────────────────────────
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admin_users where user_id = auth.uid()
  );
$$;

-- ─────────────────────────────────────────────────────────────
-- ROW LEVEL SECURITY
-- ─────────────────────────────────────────────────────────────
alter table public.admin_users enable row level security;
alter table public.profiles enable row level security;
alter table public.projects enable row level security;
alter table public.project_images enable row level security;
alter table public.services enable row level security;
alter table public.skills enable row level security;
alter table public.contact_messages enable row level security;
alter table public.site_settings enable row level security;

-- admin_users is only readable/writable by admins.
create policy "admin_users admins select"
  on public.admin_users for select
  using (public.is_admin());

create policy "admin_users admins insert"
  on public.admin_users for insert
  with check (public.is_admin());

-- ═════════════════════════════════════════════════════════════
-- PUBLIC (anon + authenticated non-admin) READ POLICIES
-- ═════════════════════════════════════════════════════════════

create policy "public read profiles"
  on public.profiles for select to anon, authenticated
  using (true);

create policy "public read active projects"
  on public.projects for select to anon, authenticated
  using (is_active = true);

create policy "public read active project images"
  on public.project_images for select to anon, authenticated
  using (exists (
    select 1 from public.projects p
    where p.id = project_images.project_id and p.is_active = true
  ));

create policy "public read active services"
  on public.services for select to anon, authenticated
  using (is_active = true);

create policy "public read active skills"
  on public.skills for select to anon, authenticated
  using (is_active = true);

-- site_settings must be readable to render the public site.
create policy "public read site settings"
  on public.site_settings for select to anon, authenticated
  using (true);

-- The public contact form can INSERT messages only.
create policy "public insert contact messages"
  on public.contact_messages for insert to anon, authenticated
  with check (true);

-- ═════════════════════════════════════════════════════════════
-- AUTHENTICATED ADMIN POLICIES (full CRUD via admin_users)
-- Multiple policies OR together: admins get "for all",
-- public only gets the read/insert policies above.
-- ═════════════════════════════════════════════════════════════

create policy "admin manage profiles"
  on public.profiles for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy "admin manage projects"
  on public.projects for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy "admin manage project images"
  on public.project_images for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy "admin manage services"
  on public.services for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy "admin manage skills"
  on public.skills for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy "admin manage contact messages"
  on public.contact_messages for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy "admin manage site settings"
  on public.site_settings for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- ─────────────────────────────────────────────────────────────
-- Per-table explicit revoke of the default "anon writes nothing"
-- is already guaranteed by having created NO insert/update/delete
-- policies for anon. RLS denies everything without a policy.
-- ─────────────────────────────────────────────────────────────

-- ═════════════════════════════════════════════════════════════
-- FIRST ADMIN (setup)
-- After creating your Supabase Auth user, run:
--
--   insert into public.admin_users (user_id, email)
--   select id, email from auth.users limit 1;
--
-- (or update the WHERE to match your admin email)
-- ═════════════════════════════════════════════════════════════