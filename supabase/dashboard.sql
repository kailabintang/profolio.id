-- Portofolio saya: izinkan satu akun punya lebih dari satu portofolio.
-- Jalankan sekali di Supabase, menu SQL Editor. Aman dijalankan ulang.

-- 1) Pastikan ada kolom id (tabel lama bisa belum punya).
alter table public.portfolios add column if not exists id uuid default gen_random_uuid();
update public.portfolios set id = gen_random_uuid() where id is null;
alter table public.portfolios alter column id set default gen_random_uuid();
alter table public.portfolios alter column id set not null;

do $$
declare
  r record;
  tbl regclass := 'public.portfolios'::regclass;
begin
  -- 2) Primary key lama (misalnya di user_id) diganti ke id.
  for r in
    select c.conname from pg_constraint c
    where c.conrelid = tbl and c.contype = 'p'
      and not exists (
        select 1 from pg_attribute a
        where a.attrelid = tbl and a.attnum = any (c.conkey) and a.attname = 'id'
      )
  loop
    execute format('alter table public.portfolios drop constraint %I', r.conname);
  end loop;

  if not exists (select 1 from pg_constraint where conrelid = tbl and contype = 'p') then
    alter table public.portfolios add primary key (id);
  end if;

  -- 3) Hapus aturan "unik" khusus user_id (satu akun satu portofolio).
  for r in
    select c.conname from pg_constraint c
    where c.conrelid = tbl and c.contype = 'u'
      and array_length(c.conkey, 1) = 1
      and exists (
        select 1 from pg_attribute a
        where a.attrelid = tbl and a.attnum = c.conkey[1] and a.attname = 'user_id'
      )
  loop
    execute format('alter table public.portfolios drop constraint %I', r.conname);
  end loop;
end $$;

create index if not exists portfolios_user_id_idx on public.portfolios (user_id);

-- 4) Minta Supabase membaca ulang struktur tabel (supaya kolom id langsung dikenali).
notify pgrst, 'reload schema';