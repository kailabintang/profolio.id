-- Portofolio saya: izinkan satu akun punya lebih dari satu portofolio.
-- Jalankan sekali di Supabase, menu SQL Editor.
alter table public.portfolios drop constraint if exists portfolios_user_id_key;
create index if not exists portfolios_user_id_idx on public.portfolios (user_id);