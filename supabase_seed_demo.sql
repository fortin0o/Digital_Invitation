-- ========================================================
-- SEED AKUN DEMO PRESENTASI UKK (SUPER ADMIN & MEMPELAI)
-- Jalankan di SQL Editor Supabase: https://supabase.com/dashboard/project/_/sql
-- Prasyarat: supabase_admin_roles.sql dan supabase_migration_multi_tenant.sql sudah dijalankan
-- ========================================================

-- 1. Pastikan minimal ada 1 event undangan aktif (jika belum ada)
INSERT INTO public.undangan (
  slug,
  nama_pria,
  nama_wanita,
  tgl_acara,
  tempat,
  alamat,
  tema_undangan,
  paket_layanan,
  status_event,
  kuota_tamu_max
)
SELECT
  'anton-dan-ayu',
  'Kurniawan',
  'Ayu Bunga',
  '2026-11-28T09:00:00+07:00',
  'Grand Ballroom Sasana Krida',
  'Jl. Slamet Riyadi No. 120, Surakarta',
  'neobrutalism',
  'gold',
  'active',
  500
WHERE NOT EXISTS (
  SELECT 1 FROM public.undangan LIMIT 1
);

-- 2. Daftarkan akun demo Super Admin (Developer) & Mempelai (Klien 1 Event)
INSERT INTO public.admin_users (email, nama, role, id_undangan)
VALUES
  (
    'developer@weddingmu.id',
    'Donald Terrifortino (Super Admin)',
    'super_admin',
    NULL
  ),
  (
    'mempelai@weddingmu.id',
    'Kurniawan & Ayu (Mempelai)',
    'mempelai',
    (SELECT id_undangan FROM public.undangan ORDER BY created_at ASC LIMIT 1)
  )
ON CONFLICT (email) DO UPDATE SET
  nama = EXCLUDED.nama,
  role = EXCLUDED.role,
  id_undangan = EXCLUDED.id_undangan;

-- ========================================================
-- CARA AKTIVASI PASSWORD SAAT DEMO:
-- 1. Buka beranda website (/), gulir ke footer paling bawah, klik:
--    "System Status: Operational" (atau akses /admin?key=portal)
-- 2. Klik tautan "Email sudah didaftarkan Super Admin? Buat password & aktivasi di sini"
-- 3. Masukkan email: developer@weddingmu.id (atau mempelai@weddingmu.id)
--    lalu tentukan password minimal 6 karakter.
-- Tips Supabase: Untuk demo cepat tanpa verifikasi inbox email, matikan
-- "Confirm email" di Supabase Dashboard -> Authentication -> Providers -> Email.
-- ========================================================
