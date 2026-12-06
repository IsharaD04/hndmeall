-- =====================================================================
--  Visitors: count guests too, unique visitors per browser, reset button
--  (run once in Supabase → SQL Editor)
-- =====================================================================

-- helper (safe to repeat)
create or replace function public.is_site_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where user_id = auth.uid())
$$;

-- 1) visits table: guests have no user_id, so identify them by a browser id
alter table public.visits add column if not exists visitor_id text;
alter table public.visits add column if not exists created_at timestamptz not null default now();
alter table public.visits alter column user_id drop not null;
create index if not exists visits_created_idx on public.visits(created_at);
create index if not exists visits_visitor_idx on public.visits(visitor_id);

-- 2) who may add a visit row (guests and logged-in users, only for themselves)
alter table public.visits enable row level security;
drop policy if exists "visits guest insert"  on public.visits;
drop policy if exists "visits member insert" on public.visits;
create policy "visits guest insert"  on public.visits for insert to anon
  with check (user_id is null);
create policy "visits member insert" on public.visits for insert to authenticated
  with check (user_id is null or user_id = auth.uid());

-- 3) statistics shown on the site and in Admin → Visitors
drop function if exists public.visit_stats();
create or replace function public.visit_stats()
returns json language sql stable security definer set search_path = public as $$
  select json_build_object(
    'total',  (select count(*) from public.visits),
    'today',  (select count(*) from public.visits where created_at >= date_trunc('day', now())),
    'unique', (select count(distinct coalesce(visitor_id, user_id::text)) from public.visits),
    'users',  (select count(*) from public.profiles)
  )
$$;
grant execute on function public.visit_stats() to anon, authenticated;

-- 4) "Reset visitor counts" button (admins only; registered users are NOT deleted)
create or replace function public.admin_reset_visits()
returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.is_site_admin() then
    raise exception 'admins only';
  end if;
  delete from public.visits where true;
end $$;
revoke all on function public.admin_reset_visits() from public, anon;
grant execute on function public.admin_reset_visits() to authenticated;

-- 5) check
select public.visit_stats();
