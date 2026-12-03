-- ========================================================
-- MIGRASI MULTI-TENANT & ROLE-BASED ACCESS CONTROL (RBAC)
-- WeddingMu Platform: Super Admin (Developer) vs Mempelai (Klien)
-- Jalankan di SQL Editor Supabase: https://supabase.com/dashboard/project/_/sql
-- ========================================================

-- 1. UPDATE TABEL: public.admin_users
-- Tambahkan peran 'mempelai' dan relasi 'id_undangan'
ALTER TABLE public.admin_users 
DROP CONSTRAINT IF EXISTS admin_users_role_check;

ALTER TABLE public.admin_users 
ADD CONSTRAINT admin_users_role_check 
CHECK (role IN ('super_admin', 'admin', 'mempelai'));

ALTER TABLE public.admin_users 
ADD COLUMN IF NOT EXISTS id_undangan uuid REFERENCES public.undangan(id_undangan) ON DELETE SET NULL;

COMMENT ON COLUMN public.admin_users.role IS 'Peran pengguna: super_admin (developer/pemilik platform), admin (staf), mempelai (klien pemilik 1 event)';
COMMENT ON COLUMN public.admin_users.id_undangan IS 'ID event undangan yang dikelola oleh mempelai. Bernilai NULL untuk super_admin';


-- 2. UPDATE TABEL: public.undangan
-- Tambahkan dukungan tema tampilan, status event, paket layanan, dan kuota tamu
ALTER TABLE public.undangan 
ADD COLUMN IF NOT EXISTS tema_undangan text NOT NULL DEFAULT 'neobrutalism';

ALTER TABLE public.undangan 
DROP CONSTRAINT IF EXISTS check_undangan_tema;

ALTER TABLE public.undangan 
ADD CONSTRAINT check_undangan_tema 
CHECK (tema_undangan IN ('neobrutalism', 'elegant', 'minimalist'));

ALTER TABLE public.undangan 
ADD COLUMN IF NOT EXISTS status_event text NOT NULL DEFAULT 'active';

ALTER TABLE public.undangan 
DROP CONSTRAINT IF EXISTS check_undangan_status;

ALTER TABLE public.undangan 
ADD CONSTRAINT check_undangan_status 
CHECK (status_event IN ('draft', 'active', 'completed'));

ALTER TABLE public.undangan 
ADD COLUMN IF NOT EXISTS paket_layanan text NOT NULL DEFAULT 'gold';

ALTER TABLE public.undangan 
DROP CONSTRAINT IF EXISTS check_undangan_paket;

ALTER TABLE public.undangan 
ADD CONSTRAINT check_undangan_paket 
CHECK (paket_layanan IN ('silver', 'gold', 'platinum'));

ALTER TABLE public.undangan 
ADD COLUMN IF NOT EXISTS kuota_tamu_max integer DEFAULT 500;

COMMENT ON COLUMN public.undangan.tema_undangan IS 'Pilihan template desain undangan: neobrutalism (pop modern), elegant (floral gold), minimalist (clean earth)';
COMMENT ON COLUMN public.undangan.status_event IS 'Siklus hidup event: draft, active, completed';
COMMENT ON COLUMN public.undangan.paket_layanan IS 'Tingkat lisensi komersial paket: silver (150 tamu), gold (500 tamu), platinum (unlimited)';


-- 3. PERBARUI HELPER FUNCTION KEAMANAN (SECURITY DEFINER)
-- Cek apakah user adalah Super Admin
CREATE OR REPLACE FUNCTION public.is_super_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.admin_users
    WHERE lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
      AND role = 'super_admin'
  );
$$;

-- Cek apakah user memiliki akses ke event tertentu (Super Admin, Admin Staf, atau Mempelai pemilik event tsb)
CREATE OR REPLACE FUNCTION public.can_manage_event(target_id_undangan uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.admin_users
    WHERE lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
      AND (
        role IN ('super_admin', 'admin')
        OR (role = 'mempelai' AND id_undangan = target_id_undangan)
      )
  );
$$;

-- Perbarui RPC check_admin_allowlist untuk mengembalikan detail nama, role, dan id_undangan
DROP FUNCTION IF EXISTS public.check_admin_allowlist(text);

CREATE OR REPLACE FUNCTION public.check_admin_allowlist(p_email text)
RETURNS TABLE (
  authorized boolean,
  role text,
  nama text,
  id_undangan uuid
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT
    EXISTS (
      SELECT 1
      FROM public.admin_users a
      WHERE lower(a.email) = lower(trim(coalesce(p_email, '')))
    ) AS authorized,
    (
      SELECT a.role::text
      FROM public.admin_users a
      WHERE lower(a.email) = lower(trim(coalesce(p_email, '')))
      LIMIT 1
    ) AS role,
    (
      SELECT a.nama::text
      FROM public.admin_users a
      WHERE lower(a.email) = lower(trim(coalesce(p_email, '')))
      LIMIT 1
    ) AS nama,
    (
      SELECT a.id_undangan
      FROM public.admin_users a
      WHERE lower(a.email) = lower(trim(coalesce(p_email, '')))
      LIMIT 1
    ) AS id_undangan;
$$;

REVOKE ALL ON FUNCTION public.check_admin_allowlist(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.check_admin_allowlist(text) TO anon, authenticated;


-- 4. KEBIJAKAN HAK AKSES RLS (ROW LEVEL SECURITY)
-- Undangan
ALTER TABLE public.undangan ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow admin all on undangan" ON public.undangan;
DROP POLICY IF EXISTS "Allow public select on undangan" ON public.undangan;
CREATE POLICY "Allow public select on undangan"
ON public.undangan
FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "Allow super_admin all on undangan" ON public.undangan;
CREATE POLICY "Allow super_admin all on undangan"
ON public.undangan
FOR ALL
TO authenticated
USING (public.is_super_admin())
WITH CHECK (public.is_super_admin());

DROP POLICY IF EXISTS "Allow mempelai update own undangan" ON public.undangan;
CREATE POLICY "Allow mempelai update own undangan"
ON public.undangan
FOR UPDATE
TO authenticated
USING (public.can_manage_event(id_undangan))
WITH CHECK (public.can_manage_event(id_undangan));

-- Trigger proteksi komersial di level database:
-- Memastikan role 'mempelai' tidak dapat mengubah nama pengantin, slug, tanggal inti, atau kuota paket lewat API langsung
CREATE OR REPLACE FUNCTION public.protect_undangan_commercial_fields()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_email text;
  v_role text;
BEGIN
  v_email := lower(coalesce(auth.jwt() ->> 'email', ''));
  IF v_email = '' THEN
    RETURN NEW;
  END IF;

  SELECT role INTO v_role
  FROM public.admin_users
  WHERE lower(email) = v_email
  LIMIT 1;

  IF v_role = 'mempelai' THEN
    IF NEW.nama_pria IS DISTINCT FROM OLD.nama_pria
       OR NEW.nama_wanita IS DISTINCT FROM OLD.nama_wanita
       OR NEW.slug IS DISTINCT FROM OLD.slug
       OR NEW.tgl_acara IS DISTINCT FROM OLD.tgl_acara
       OR NEW.paket_layanan IS DISTINCT FROM OLD.paket_layanan
       OR NEW.kuota_tamu_max IS DISTINCT FROM OLD.kuota_tamu_max
       OR NEW.status_event IS DISTINCT FROM OLD.status_event THEN
      RAISE EXCEPTION 'Pelanggaran Lisensi Komersial: Akun Mempelai tidak diizinkan mengubah nama pengantin, slug URL, tanggal utama, atau status paket.';
    END IF;
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_protect_undangan_commercial_fields ON public.undangan;
CREATE TRIGGER trg_protect_undangan_commercial_fields
BEFORE UPDATE ON public.undangan
FOR EACH ROW
EXECUTE FUNCTION public.protect_undangan_commercial_fields();


-- Tamu
ALTER TABLE public.tamu ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow admin all on tamu" ON public.tamu;
DROP POLICY IF EXISTS "Allow manage tamu by event owner" ON public.tamu;
CREATE POLICY "Allow manage tamu by event owner"
ON public.tamu
FOR ALL
TO authenticated
USING (public.can_manage_event(id_undangan))
WITH CHECK (public.can_manage_event(id_undangan));


-- RSVP
ALTER TABLE public.rsvp ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow admin all on rsvp" ON public.rsvp;
DROP POLICY IF EXISTS "Allow manage rsvp by event owner" ON public.rsvp;
CREATE POLICY "Allow manage rsvp by event owner"
ON public.rsvp
FOR ALL
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM public.tamu t
    WHERE t.id_tamu = rsvp.id_tamu
      AND public.can_manage_event(t.id_undangan)
  )
)
WITH CHECK (
  EXISTS (
    SELECT 1 FROM public.tamu t
    WHERE t.id_tamu = rsvp.id_tamu
      AND public.can_manage_event(t.id_undangan)
  )
);


-- Ucapan
ALTER TABLE public.ucapan ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow admin all on ucapan" ON public.ucapan;
DROP POLICY IF EXISTS "Allow delete ucapan by event owner" ON public.ucapan;
CREATE POLICY "Allow delete ucapan by event owner"
ON public.ucapan
FOR DELETE
TO authenticated
USING (public.can_manage_event(id_undangan));
