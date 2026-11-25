-- ===== Statistik pengunjung (baru) =====
-- Tabel dikunci (RLS tanpa policy): data hanya bisa diakses lewat dua fungsi di bawah.
create table if not exists public.kunjungan (
  id bigint generated always as identity primary key,
  visitor_id text not null check (char_length(visitor_id) between 8 and 64),
  created_at timestamptz not null default now()
);
create index if not exists kunjungan_visitor_idx on public.kunjungan (visitor_id);
alter table public.kunjungan enable row level security;

create or replace function public.statistik_situs()
returns jsonb
language sql stable security definer set search_path = public
as $$
  select jsonb_build_object(
    'unik',       (select count(distinct visitor_id) from public.kunjungan),
    'total',      (select count(*) from public.kunjungan),
    'pengguna',   (select count(*) from auth.users),
    'portofolio', (select count(*) from public.portfolios)
  );
$$;

create or replace function public.catat_kunjungan(p_visitor text)
returns jsonb
language plpgsql security definer set search_path = public
as $$
begin
  if p_visitor is not null and char_length(p_visitor) between 8 and 64 then
    insert into public.kunjungan (visitor_id) values (p_visitor);
  end if;
  return public.statistik_situs();
end;
$$;

revoke all on function public.statistik_situs() from public;
revoke all on function public.catat_kunjungan(text) from public;
grant execute on function public.statistik_situs() to anon, authenticated;
grant execute on function public.catat_kunjungan(text) to anon, authenticated;
