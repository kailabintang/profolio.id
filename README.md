# Profolio (Next.js)

Tampilan disamakan dengan versi statis `profolio-update` (landing, login, buat, langganan, halaman publik, 11 template).
Backend tetap: Supabase (auth, database, storage), Midtrans, dan `/api/generate`.

## Jalankan
1. `cp .env.example .env.local` lalu isi kuncinya.
2. Di Supabase SQL Editor jalankan: `supabase/schema.sql`, `supabase/payments.sql`, dan `supabase/statistik.sql` (untuk angka pengunjung di landing).
3. `npm install` lalu `npm run dev`.

## Struktur
- `public/pf.css`, `pf.js`, `pf-contoh.js`: template portofolio (sama dengan versi statis).
- `lib/static/*.ts`: markup + CSS + skrip tiap halaman, dibuat otomatis dari `tools/src/*.html`.
- Ubah desain: edit HTML di `tools/src/`, lalu `python3 tools/build_static.py`.
- Halaman `/p/[slug]` = portofolio publik. `/langganan` = pembayaran Midtrans.
