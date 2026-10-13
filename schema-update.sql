-- Run once in Supabase: SQL Editor -> New query -> paste -> Run.
-- (Run it AFTER schema.sql. It only adds two new tables.)

create table public.inbody_records (
  client_id uuid not null references public.profiles(id) on delete cascade,
  date date not null,
  weight_kg numeric, muscle_kg numeric, fat_kg numeric, water_kg numeric, water_pct numeric,
  updated_at timestamptz not null default now(),
  primary key (client_id, date)
);

create table public.workout_done (
  client_id uuid not null references public.profiles(id) on delete cascade,
  week int not null,
  day_id text not null,
  ex_id text not null,
  pct int not null check (pct in (70, 100)),
  updated_at timestamptz not null default now(),
  primary key (client_id, week, day_id, ex_id)
);

alter table public.inbody_records enable row level security;
alter table public.workout_done   enable row level security;

-- InBody: the client can only READ his own; only the coach (admin) can write.
create policy "inbody read"        on public.inbody_records for select using (client_id = auth.uid() or public.is_admin());
create policy "inbody admin write" on public.inbody_records for all    using (public.is_admin()) with check (public.is_admin());

-- Completion: the client reads/writes only his own rows; admin can read all.
create policy "done read"  on public.workout_done for select using (client_id = auth.uid() or public.is_admin());
create policy "done write" on public.workout_done for all    using (client_id = auth.uid() or public.is_admin()) with check (client_id = auth.uid() or public.is_admin());
