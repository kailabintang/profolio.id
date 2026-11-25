create table if not exists public.portfolios (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  slug text not null unique,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.portfolios enable row level security;

create policy "Public read portfolios"
  on public.portfolios for select
  using (true);

create policy "User upsert own portfolio"
  on public.portfolios for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
