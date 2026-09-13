-- ════════════════════════════════════════════════════════════════
-- ALIEN DEV — Storage buckets + policies
-- Run after schema.sql in the Supabase SQL editor.
-- ════════════════════════════════════════════════════════════════

-- Buckets: public read, admin-only write.
insert into storage.buckets (id, name, public)
values ('project-images', 'project-images', true)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('profile-assets', 'profile-assets', true)
on conflict (id) do nothing;

-- ── project-images ────────────────────────────────────────────
create policy "project-images public read"
  on storage.objects for select to anon, authenticated
  using (bucket_id = 'project-images');

create policy "project-images admin insert"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'project-images' and public.is_admin());

create policy "project-images admin update"
  on storage.objects for update to authenticated
  using (bucket_id = 'project-images' and public.is_admin());

create policy "project-images admin delete"
  on storage.objects for delete to authenticated
  using (bucket_id = 'project-images' and public.is_admin());

-- ── profile-assets ────────────────────────────────────────────
create policy "profile-assets public read"
  on storage.objects for select to anon, authenticated
  using (bucket_id = 'profile-assets');

create policy "profile-assets admin insert"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'profile-assets' and public.is_admin());

create policy "profile-assets admin update"
  on storage.objects for update to authenticated
  using (bucket_id = 'profile-assets' and public.is_admin());

create policy "profile-assets admin delete"
  on storage.objects for delete to authenticated
  using (bucket_id = 'profile-assets' and public.is_admin());