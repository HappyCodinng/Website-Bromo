-- ============================================================
-- Bromo Hillside — skema Supabase
-- Jalankan di Supabase Dashboard > SQL Editor (sekali saja).
-- ============================================================

-- 1) Tabel konten (pohon dokumen via jsonb per section)
create table if not exists public.content_sections (
  key        text primary key,
  data       jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.content_sections enable row level security;

-- Aplikasi membaca/menulis lewat service-role key (server-only),
-- jadi tidak perlu policy publik. Tetap matikan akses anon demi keamanan:
create policy "no anon access"
  on public.content_sections
  for all
  using (false)
  with check (false);

-- ============================================================
-- 2) Akun admin (1 akun) — buat lewat Supabase Dashboard:
--    Authentication > Users > "Add user" >
--      email    : email admin (mis. admin@bromohillside.com)
--      password : password admin
--    (email/password ini yang dipakai login di /admin/login)
-- ============================================================

-- ============================================================
-- 3) (Opsional) Storage untuk upload gambar
--    Dashboard > Storage > "New bucket":
--      nama bucket: media
--      public     : ya (agar <img src> bisa langsung diakses)
-- ============================================================