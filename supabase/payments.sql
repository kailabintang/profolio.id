create table if not exists public.langganan_pengguna (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  paket text not null check (paket in ('bulanan', 'tahunan')),
  status text not null default 'pending' check (status in ('pending', 'active', 'cancelled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.langganan_pengguna enable row level security;

create policy "User read own subscription"
  on public.langganan_pengguna for select
  using (auth.uid() = user_id);
