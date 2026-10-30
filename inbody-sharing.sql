-- Run in Supabase SQL Editor to enable client access to coach-entered InBody measurements.
-- Clients can read their own measurements; only admins/coaches can write them.

create table if not exists public.inbody_stats (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.profiles(id) on delete cascade,
  test_date date not null,
  weight_kg numeric,
  muscle_kg numeric,
  fat_kg numeric,
  fat_pct numeric,
  water_kg numeric,
  created_at timestamptz not null default now(),
  unique (client_id, test_date)
);

alter table public.inbody_stats enable row level security;

do $$
declare p record;
begin
  for p in select policyname from pg_policies
    where schemaname = 'public' and tablename = 'inbody_stats'
  loop
    execute format('drop policy %I on public.inbody_stats', p.policyname);
  end loop;
end
$$;

create policy "inbody_stats read" on public.inbody_stats
  for select using (client_id = auth.uid() or public.is_admin());
create policy "inbody_stats admin write" on public.inbody_stats
  for all using (public.is_admin()) with check (public.is_admin());
