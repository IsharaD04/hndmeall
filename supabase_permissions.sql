-- =====================================================================
--  Permissions for the admin dashboard (notes upload, About page, etc.)
--  Run ONCE in Supabase -> SQL Editor -> New query -> Run.
--  Safe to run again. Nothing is deleted. Run supabase_visitors.sql too
--  (that one handles the visits / visitor statistics).
-- =====================================================================

-- 0) helper: is the logged-in user an admin?
create or replace function public.is_site_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where user_id = auth.uid())
$$;
grant execute on function public.is_site_admin() to anon, authenticated;

-- 1) admins table: every user may read ONLY their own row (the site checks this)
alter table public.admins enable row level security;
drop policy if exists "admins read own" on public.admins;
create policy "admins read own" on public.admins for select to authenticated
  using (user_id = auth.uid());

-- 2) admins can do EVERYTHING on the content tables
--    (settings = About texts/layout/photo, folders, notes, notices, blocks, pages, menu, messages)
do $$
declare t text;
begin
  foreach t in array array['settings','folders','notes','notices','blocks','pages','menu_items','messages'] loop
    if to_regclass('public.'||t) is not null then
      execute format('alter table public.%I enable row level security', t);
      execute format('drop policy if exists "admin all %1$s" on public.%1$I', t);
      execute format('create policy "admin all %1$s" on public.%1$I for all to authenticated using (public.is_site_admin()) with check (public.is_site_admin())', t);
    end if;
  end loop;
end $$;

-- 3) everybody (guests too) may READ the public site content
do $$
declare t text;
begin
  foreach t in array array['settings','folders','notices','menu_items'] loop
    if to_regclass('public.'||t) is not null then
      execute format('drop policy if exists "public read %1$s" on public.%1$I', t);
      execute format('create policy "public read %1$s" on public.%1$I for select to anon, authenticated using (true)', t);
    end if;
  end loop;
end $$;

-- blocks and pages: only the published ones (drafts stay admin-only)
drop policy if exists "public read blocks" on public.blocks;
create policy "public read blocks" on public.blocks for select to anon, authenticated
  using (is_published is not false);
drop policy if exists "public read pages" on public.pages;
create policy "public read pages" on public.pages for select to anon, authenticated
  using (is_published is not false);

-- notes: only PUBLISHED notes are visible to students/guests (DRAFTS are admin-only)
-- (if guests must NOT see notes at all, change "to anon, authenticated" to "to authenticated")
drop policy if exists "public read notes" on public.notes;
create policy "public read notes" on public.notes for select to anon, authenticated
  using (is_published is not false);

-- 4) contact form: anyone can send a message, only admins can read / delete
drop policy if exists "anyone sends message" on public.messages;
create policy "anyone sends message" on public.messages for insert to anon, authenticated
  with check (true);

-- 5) STORAGE bucket "notes" (notes files, About photos, logo, box images)
insert into storage.buckets (id, name, public, file_size_limit)
values ('notes', 'notes', true, 20971520)
on conflict (id) do update set public = true, file_size_limit = 20971520;

drop policy if exists "notes files public read"  on storage.objects;
drop policy if exists "notes files admin insert" on storage.objects;
drop policy if exists "notes files admin update" on storage.objects;
drop policy if exists "notes files admin delete" on storage.objects;

create policy "notes files public read"  on storage.objects for select to anon, authenticated
  using (bucket_id = 'notes');
create policy "notes files admin insert" on storage.objects for insert to authenticated
  with check (bucket_id = 'notes' and public.is_site_admin());
create policy "notes files admin update" on storage.objects for update to authenticated
  using (bucket_id = 'notes' and public.is_site_admin())
  with check (bucket_id = 'notes' and public.is_site_admin());
create policy "notes files admin delete" on storage.objects for delete to authenticated
  using (bucket_id = 'notes' and public.is_site_admin());
