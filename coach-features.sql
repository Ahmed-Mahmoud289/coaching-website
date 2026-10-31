-- Run after schema.sql.

create table if not exists public.fitness_tests (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.profiles(id) on delete cascade,
  test_date date not null,
  pushups int,
  pullups int,
  dips int,
  situps int,
  squats int,
  plank int,
  burpees int,
  run_sec int,
  custom_values jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.fitness_tests
  add column if not exists custom_values jsonb not null default '{}'::jsonb;

create table if not exists public.fitness_test_types (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  details text not null,
  unit text not null,
  created_at timestamptz not null default now()
);

alter table public.fitness_tests enable row level security;
alter table public.fitness_test_types enable row level security;

drop policy if exists "fitness tests read" on public.fitness_tests;
drop policy if exists "fitness tests insert" on public.fitness_tests;
drop policy if exists "fitness tests update" on public.fitness_tests;
drop policy if exists "fitness tests delete" on public.fitness_tests;
create policy "fitness tests read" on public.fitness_tests
  for select using (client_id = auth.uid() or public.is_admin());
create policy "fitness tests insert" on public.fitness_tests
  for insert with check (client_id = auth.uid() or public.is_admin());
create policy "fitness tests update" on public.fitness_tests
  for update using (client_id = auth.uid() or public.is_admin())
  with check (client_id = auth.uid() or public.is_admin());
create policy "fitness tests delete" on public.fitness_tests
  for delete using (client_id = auth.uid() or public.is_admin());

drop policy if exists "fitness test types read" on public.fitness_test_types;
drop policy if exists "fitness test types admin write" on public.fitness_test_types;
create policy "fitness test types read" on public.fitness_test_types
  for select using (auth.uid() is not null);
create policy "fitness test types admin write" on public.fitness_test_types
  for all using (public.is_admin()) with check (public.is_admin());
