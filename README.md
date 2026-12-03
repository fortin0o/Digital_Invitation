# WeddingMu — Digital Wedding Invitation Platform

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-16.3-black?style=flat-square&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-19.2-61DAFB?style=flat-square&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.0-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-3ECF8E?style=flat-square&logo=supabase&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-gray?style=flat-square)

Platform SaaS Undangan Pernikahan Digital Multi-Tenant dengan Landing Page Pemasaran Komersial, Pilihan 3 Tema Desain, Sistem Konfirmasi Kehadiran (RSVP) Real-Time 2-State, E-Ticket QR Code, Buku Tamu Privat RSVP-Gated, RBAC Multi-Role (Super Admin, Mempelai Anti-Resell, Admin Staf), Laporan Resmi Cetak PDF Format A4, dan Generator Pesan WhatsApp Otomatis.

*Dokumentasi Proyek Uji Kompetensi Keahlian (UKK) Rekayasa Perangkat Lunak.*

[Peran Pengguna](#peran-pengguna-dan-hak-akses-multi-tenant-rbac) • [Tangkapan Layar](#tangkapan-layar) • [Struktur Kode](#struktur-direktori-dan-arsitektur-kode) • [Fitur Utama](#fitur-utama-dan-keunggulan) • [Alur Sistem](#alur-sistem-dan-arsitektur) • [Struktur ERD](#entity-relationship-diagram-erd) • [Panduan Instalasi](#panduan-instalasi-dan-penggunaan)

</div>

---

## Daftar Isi
1. [Deskripsi Proyek](#deskripsi-proyek)
2. [Tangkapan Layar Sistem](#tangkapan-layar)
3. [Fitur Utama dan Keunggulan](#fitur-utama-dan-keunggulan)
4. [Alur Kerja dan Arsitektur Sistem](#alur-sistem-dan-arsitektur)
5. [Struktur Direktori dan Arsitektur Kode](#struktur-direktori-dan-arsitektur-kode)
6. [Entity Relationship Diagram (ERD)](#entity-relationship-diagram-erd)
7. [Struktur dan Kamus Data](#struktur-dan-kamus-data)
8. [Peran Pengguna dan Hak Akses](#peran-pengguna-dan-hak-akses-multi-tenant-rbac)
9. [Panduan Instalasi dan Penggunaan](#panduan-instalasi-dan-penggunaan)
10. [Keamanan Sistem](#keamanan-sistem)
11. [Pemenuhan Ketentuan Rubrik UKK](#pemenuhan-ketentuan-rubrik-ukk)
12. [Tech Stack](#tech-stack)
13. [Lisensi](#lisensi)

---

## Deskripsi Proyek

**WeddingMu** adalah aplikasi web modern yang mentransformasikan undangan pernikahan fisik konvensional menjadi media digital yang personal, interaktif, dan efisien. Dibangun untuk menyederhanakan manajemen pernikahan mulai dari penyebaran undangan personal, konfirmasi kehadiran tamu secara terukur, hingga pengarsipan ucapan doa restu dan pelaporan administratif.

### Masalah yang Diselesaikan:
- **Biaya & Waktu Cetak:** Pengadaan undangan cetak memerlukan biaya produksi tinggi, waktu pencetakan lama, serta distribusi fisik yang lambat.
- **Ketidakpastian Jumlah Kehadiran:** Tuan rumah kesulitan memperkirakan jumlah kehadiran aktual tamu untuk memesan porsi katering dan mengatur kapasitas ruang resepsi.
- **Buku Tamu Manual yang Rawan Hilang:** Buku tamu fisik di meja resepsi rawan rusak atau hilang, serta menyulitkan proses rekapitulasi data tamu yang hadir.
- **Pesan Undangan Tidak Personal:** Tautan undangan daring sering kali disebar secara massal tanpa menyapa nama tamu secara personal.

### Solusi yang Diterapkan:
- **Platform Induk SaaS & Multi-Event (`/[slug]`):** Halaman root (`/`) berfungsi sebagai landing page pemasaran produk komersial, sementara setiap acara pernikahan memiliki URL terisolasi (`/[slug]` dan `/[slug]/[kode]`).
- **Tautan Personal Dinamis (`/[slug]/[kode]` & `?to=kode`):** Menampilkan nama tamu terundang secara otomatis di cover pembuka dan bagian RSVP undangan.
- **Sistem RSVP 2-State & Proteksi Pembatalan:** Menampilkan tiket konfirmasi resmi dan QR Code setelah tamu mengisi formulir, dengan mode edit terlindungi tombol "Batal Ubah" agar data tidak tertimpa tanpa sengaja.
- **Buku Tamu Privat (*RSVP-Gated*):** Hanya tamu terdaftar yang telah mengonfirmasi RSVP yang dapat mengirim doa restu secara privat kepada kedua mempelai.
- **Laporan Resmi Cetak PDF Format A4:** Halaman admin menyediakan cetak dan ekspor PDF resmi dengan Kop Surat, Ringkasan Eksekutif Kehadiran, Tabel Lengkap Tamu, dan Kolom Tanda Tangan Meja Resepsi.
- **Multi-Role RBAC & Proteksi Anti-Resell:** Pemisahan wewenang **Super Admin**, **Mempelai** (terikat 1 event dengan kunci permanen UI + trigger database pada nama pengantin/slug/tanggal), dan **Admin Staf**, dilengkapi proteksi **Route Cloaking 404** pada `/admin` serta trigger kaskade `trg_admin_user_deleted`.
- **Multi-Template & Rule of Eights:** Pilihan 3 tema desain (*Neobrutalism Pop, Elegant Luxury, Modern Minimalist*) dengan tata letak berbasis grid 8pt yang responsif pada viewport ponsel (360px–390px).

---

## Tangkapan Layar

Berikut adalah dokumentasi antarmuka live dari sistem WeddingMu:

### 1. Cover & Hero Undangan Publik (Desktop View)
Halaman penyambut tamu dengan nama personal terisi otomatis dari token URL, countdown acara, dan tombol buka undangan.
<div align="center">
  <img src="docs/screenshots/hero_preview.png" alt="Cover dan Hero Undangan Digital" width="820" />
</div>

<br />

### 2. Tampilan Responsif Smartphone (Mobile View - 390x844)
Tata letak yang dioptimalkan untuk perangkat seluler mengikuti *Rule of Eights*, memastikan teks, tombol aksi, dan drawer navigasi nyaman digunakan dengan satu tangan.
<div align="center">
  <img src="docs/screenshots/mobile_responsive.png" alt="Tampilan Responsif Mobile" width="380" />
</div>

<br />

### 3. Bagian Konfirmasi RSVP & E-Ticket QR Code (State 2)
Setelah tamu mengonfirmasi kehadiran, antarmuka otomatis beralih menampilkan Tiket Pass Masuk resmi, QR Code personal, tombol download tiket, serta tombol ubah konfirmasi kehadiran.
<div align="center">
  <img src="docs/screenshots/rsvp_section.png" alt="Konfirmasi RSVP dan Tiket Masuk QR" width="820" />
</div>

<br />

### 4. Halaman Login Administrator
Gerbang keamanan login multi-role dengan integrasi Supabase Auth, validasi allowlist admin, serta penanganan error kredensial yang jelas.
<div align="center">
  <img src="docs/screenshots/admin_login.png" alt="Halaman Login Administrator" width="820" />
</div>

<br />

### 5. Dashboard Utama Admin (Overview)
Pusat statistik kehadiran real-time menampilkan metrik total tamu, konfirmasi hadir, ragu-ragu, absen, estimasi porsi katering, dan tombol akses cepat Cetak Laporan PDF.
<div align="center">
  <img src="docs/screenshots/admin_dashboard.png" alt="Dashboard Utama Admin" width="820" />
</div>

<br />

### 6. Manajemen Tamu Undangan & Generator WhatsApp
Tabel data tamu interaktif dengan fitur pencarian instan, filter status, pengubah kuota, pembuka tautan undangan, tiket QR, dan generator pesan WhatsApp satu klik.
<div align="center">
  <img src="docs/screenshots/guest_management.png" alt="Manajemen Tamu Undangan" width="820" />
</div>

<br />

### 7. Pratinjau Dokumen Laporan Resmi A4 (Cetak / PDF)
Pratinjau dokumen laporan berstandar A4 yang dilengkapi Kop Surat resmi, Ringkasan Eksekutif, Tabel Daftar Tamu Lengkap, serta Kolom Tanda Tangan Meja Resepsi untuk arsip fisik kepanitiaan.
<div align="center">
  <img src="docs/screenshots/print_pdf_report.png" alt="Pratinjau Dokumen Laporan Resmi A4" width="820" />
</div>

---

## Fitur Utama dan Keunggulan

### A. Platform Induk Komersial (SaaS Landing Page — `/`):
1. **Halaman Pemasaran Publik:** Memamerkan katalog fitur unggulan, perbandingan 3 gaya tema desain, pilihan paket layanan (*Silver, Gold, Platinum*), serta FAQ interaktif dengan tata letak **Rule of Eights (8pt Grid)**.
2. **Live Demo Terhubung Database:** Pengunjung dapat mencoba langsung halaman undangan contoh (`/[slug]`) yang sinkron dengan data acara aktif di Supabase.
3. **Akses Panel Tersembunyi (*Route Cloaking*):** Tidak ada tombol login admin yang terekspos di antarmuka publik; akses portal disematkan terselubung di footer (`System Status: Operational` &rarr; `/admin?key=portal`), sementara akses langsung ke `/admin` atau `/admin/login` tanpa sesi akan diarahkan ke halaman **404**.

### B. Sisi Tamu Undangan (`/[slug]` & `/[slug]/[kode]`):
1. **Cover Personal Interaktif:** Menampilkan nama tamu terundang secara elegan dari parameter URL unik (`/[slug]/[kode]` atau `?to=kode`), dengan desain sampul yang otomatis mengikuti tema acara.
2. **Kisah & Profil Mempelai:** Menampilkan profil lengkap kedua calon mempelai, nama orang tua, akun Instagram, serta kutipan doa suci.
3. **Countdown & Detail Acara:** Penghitung waktu mundur real-time menuju akad nikah dan resepsi, terintegrasi dengan tombol navigasi Google Maps serta simpan jadwal ke Google Calendar.
4. **Alur RSVP 2-State (Konfirmasi & Tiket QR):**
   - **State 1 (Formulir Awal):** Pilihan kehadiran (Hadir, Ragu-ragu, Tidak Hadir) dan jumlah orang sesuai batas kuota.
   - **State 2 (Tiket Masuk & QR Code):** Kartu status resmi dengan QR code personal, status rombongan, tombol unduh tiket QR beresolusi tinggi, dan tombol untuk mengubah data jika ada perubahan rencana.
   - **State 3 (Mode Edit Terproteksi):** Tombol "Batal Ubah" mengembalikan form ke status database tersimpan tanpa menimpa data, sedangkan "Perbarui Konfirmasi" memperbarui data ke Supabase dengan animasi confetti perayaan.
5. **Buku Tamu Privat Terproteksi (*RSVP-Gated*):** Tamu yang belum mengisi RSVP tidak dapat mengakses formulir ucapan (ditutup overlay peringatan); doa yang terkirim bersifat privat hanya untuk kedua mempelai.
6. **Kado Digital (Cashless Gift):** Informasi rekening bank resmi dengan fitur salin nomor rekening otomatis serta alamat tujuan kirim kado fisik.

### C. Sisi Pengelola (Super Admin, Mempelai, & Admin Staf):
1. **Autentikasi Multi-Role (3 Peran RBAC):**
   - **Super Admin (Developer):** Kendali master lintas event, *Event Switcher*, membuat event baru, mengatur lisensi paket & batas kuota tamu, serta mengelola akun admin/mempelai.
   - **Mempelai (Klien 1 Event + Anti-Resell):** Mengelola acara miliknya sendiri (*tema, orang tua, kutipan, venue, kado, tamu, dan template WhatsApp*), dengan **proteksi kunci permanen (*Read-Only* + trigger database)** pada nama pengantin, slug URL, dan tanggal inti acara.
   - **Admin Staf (Panitia):** Membantu pengelolaan daftar tamu, pemantauan RSVP, dan moderasi doa.
2. **Multi-Template Theme Switcher:** Pengelola dapat memilih 3 tema visual (**Neobrutalism Pop**, **Elegant Luxury**, dan **Modern Minimalist**) langsung dari CMS acara.
3. **Ringkasan Statistik, Kuota Paket & Estimasi Katering:** Visualisasi total tamu, batas kuota paket (*Silver 150 / Gold 500 / Platinum Unlimited*), jumlah respon, serta kalkulasi estimasi porsi katering.
4. **CRUD Tamu Undangan, Pencarian, Filter & Paginasi:** Tambah/edit/hapus tamu, filter status kehadiran, live search nama/kode, dan paginasi fleksibel (20/50/100 baris).
5. **Generator Pesan WhatsApp Cerdas:** Preset kalimat cepat (*Formal, Santai, Islami, Singkat*), tombol sisipkan tag (`+{nama}`, `+{link}`, `+{mempelai}`), serta pilihan domain link.
6. **Ekspor Data & Laporan Resmi (UKK Rubrik No. 6):**
   - **Ekspor Excel (CSV):** Mengunduh data tamu ke berkas `.csv` berformat UTF-8 BOM yang rapi di Microsoft Excel.
   - **Cetak Laporan PDF Berstandar A4:** Menggunakan stylesheet isolasi `@media print` (`.screen-only` dan `.print-only`) dengan Kop Surat resmi, ringkasan eksekutif, tabel tamu, dan kolom tanda tangan meja resepsi.
7. **Moderasi Doa & Ucapan:** Tinjau dan hapus ucapan buku tamu secara real-time.

---

## Alur Sistem dan Arsitektur

### 1. Diagram Alur Kerja (Workflow Diagram)

```mermaid
flowchart TD
    subgraph Admin_Workflow["1. Panel Admin (Penyelenggara)"]
        A[Login Admin via Supabase Auth] --> B[CMS: Konfigurasi Detail Acara]
        B --> C[Kelola Tamu: Input Nama & Batas Kuota]
        C --> D[Sistem Generate Token Unik 8-Digit]
        D --> E[Kirim Undangan Personal via WhatsApp]
    end

    subgraph Guest_Workflow["2. Alur Pengalaman Tamu"]
        E -. Tautan Personal .-> F[Buka Link: /slug?to=kode]
        F --> G[Validasi Token via RPC Supabase]
        G --> H[Cover Menampilkan Nama Tamu]
        H --> I[Eksplorasi Undangan, Waktu & Lokasi]
        I --> J{Konfirmasi RSVP}
        J -- Belum Mengisi --> K[Formulir RSVP: Hadir / Ragu / Absen]
        K --> L[Simpan ke Database Supabase]
        L --> M[Tampil State 2: E-Ticket & QR Code Masuk]
        M -- Perlu Revisi? --> N[Mode Edit dengan Tombol Batal & Simpan]
        N --> L
        I --> O[Kirim Pesan Doa di Buku Tamu]
    end

    subgraph Sync_Report["3. Sinkronisasi & Pelaporan"]
        L & O --> P[(Supabase PostgreSQL Database)]
        P --> Q[Statistik Dashboard Update Real-Time]
        Q --> R[Ekspor Excel CSV & Cetak Dokumen A4 PDF]
    end
```

### 2. Diagram Hak Akses Multi-Role (RBAC)

```mermaid
flowchart LR
    User([Pengguna]) --> Login{Jenis Akses}
    
    Login -- Email & Password --> AuthCheck[Supabase Auth + Allowlist RPC]
    AuthCheck -- Role: super_admin --> SuperAdminRole[Super Admin Dashboard]
    AuthCheck -- Role: mempelai --> MempelaiRole[Mempelai 1-Event Dashboard]
    AuthCheck -- Role: admin --> AdminRole[Admin Staf Dashboard]
    
    Login -- URL /slug/kode --> GuestAccess[Undangan Publik Personal]
    
    subgraph Hak_SuperAdmin["Wewenang Super Admin"]
        SuperAdminRole --> SA1[Buat Event Baru & Event Switcher]
        SuperAdminRole --> SA2[Kelola Akun Admin & Mempelai]
        SuperAdminRole --> SA3[CMS Penuh Nama, Slug, & Tanggal]
        SuperAdminRole --> SA4[CRUD Tamu, Laporan PDF/CSV, Moderasi]
    end

    subgraph Hak_Mempelai["Wewenang Mempelai (Anti-Resell)"]
        MempelaiRole --> M1[Pilih Tema Desain & Edit Detail Non-Inti]
        MempelaiRole --> M2[Nama Pengantin & Slug Terkunci Permanen]
        MempelaiRole --> M3[CRUD Tamu sesuai Kuota Paket]
        MempelaiRole --> M4[Pantau RSVP & Doa Privat]
    end

    subgraph Hak_Admin["Wewenang Admin Staf"]
        AdminRole --> A1[Kelola Tamu & RSVP Acara]
        AdminRole --> A2[Ekspor Excel & Cetak Dokumen PDF A4]
        AdminRole --> A3[Moderasi Buku Tamu]
    end

    subgraph Hak_Guest["Wewenang Tamu Undangan"]
        GuestAccess --> G1[Membaca Informasi Pernikahan]
        GuestAccess --> G2[Isi & Ubah Status RSVP Sendiri]
        GuestAccess --> G3[Unduh Tiket Masuk Berbasis QR Code]
        GuestAccess --> G4[Kirim Doa Privat setelah RSVP]
    end
```

---

## Struktur Direktori dan Arsitektur Kode

Sistem WeddingMu mengimplementasikan pendekatan **Role & Domain-Driven Component Architecture** dengan pemisahan tegas antara Server Components dan Client Components untuk efisiensi render serta keamanan data:

```
digital_invitation/
├── app/                                 # App Router (Next.js 16)
│   ├── layout.tsx                       # Root layout, Google Fonts (Plus Jakarta Sans & Space Grotesk)
│   ├── page.tsx                         # Landing Page SaaS WeddingMu + redirect kompatibilitas ?to=kode
│   ├── not-found.tsx                    # Halaman kustom 404 (juga dipakai untuk proteksi cloaking /admin)
│   ├── globals.css                      # Styling global, Tailwind v4, multi-tema & @media print
│   ├── favicon.ico                      # Ikon browser
│   ├── [slug]/                          # Rute dinamis undangan per event pernikahan
│   │   ├── page.tsx                     # Server Component resolusi slug (404 jika tidak ditemukan)
│   │   └── [kode]/                      # Rute bersih slug + kode tamu
│   │       └── page.tsx                 # Resolusi langsung slug dan kode tamu
│   └── admin/                           # Panel Pengelola (Dilindungi Route Cloaking)
│       ├── layout.tsx                   # Layout khusus panel pengelola
│       ├── page.tsx                     # Dashboard multi-role (Overview, CMS, Tamu, Doa, Admin & Event)
│       └── login/                       # Gerbang redirect login berparameter kunci
│           └── page.tsx                 # Validasi kunci akses & pengalihan ke /admin
│
├── components/                          # Arsitektur Komponen Terisolasi Berbasis Peran
│   ├── landing/                         # Domain Pemasaran Platform Induk (SaaS)
│   │   └── LandingPageView.tsx          # Landing page fitur, tema, paket harga, FAQ & hidden trigger
│   │
│   ├── admin/                           # Domain Pengelola (Super Admin, Mempelai & Admin Staf)
│   │   ├── AdminHeader.tsx              # Bar navigasi atas, lencana peran, tautan ke event aktif, logout
│   │   ├── AdminLoginForm.tsx           # Form login & aktivasi password Supabase Auth
│   │   ├── AdminManagement.tsx          # Modul Super Admin: Tambah admin/mempelai & hubungkan ke event
│   │   ├── GreetingsManagement.tsx      # Moderasi buku tamu & hapus ucapan spam
│   │   ├── GuestManagement.tsx          # CRUD tamu, penegakan kuota paket, filter, WhatsApp share
│   │   ├── InvitationCms.tsx            # CMS acara, pemilih 3 tema & kunci komersial role Mempelai
│   │   ├── PrintableGuestReport.tsx     # Dokumen cetak laporan resmi A4 (@media print isolation)
│   │   └── RsvpSummaryCards.tsx         # Kartu metrik: Total tamu, hadir, ragu, katering
│   │
│   ├── invitation/                      # Domain Tamu Undangan (Guest / Publik)
│   │   ├── MainInvitationView.tsx       # Orkestrator utama undangan & penyedia tema (data-theme)
│   │   ├── CoverSection.tsx             # Sampul personal adaptif tema + tombol buka undangan
│   │   ├── HeroSection.tsx              # Banner utama & foto pasangan
│   │   ├── CoupleSection.tsx            # Profil detail kedua calon mempelai & nama orang tua
│   │   ├── EventSection.tsx             # Countdown real-time, jadwal acara, peta & kalender
│   │   ├── RsvpSection.tsx              # State Machine RSVP 2-state, tiket QR, proteksi batal ubah
│   │   ├── GuestbookSection.tsx         # Buku tamu privat (RSVP-gated dengan pita pembatas)
│   │   ├── GallerySection.tsx           # Galeri dokumentasi pra-nikah
│   │   ├── DigitalGiftSection.tsx       # Rekening bank (salin otomatis) & alamat kado fisik
│   │   ├── QuoteSection.tsx             # Kutipan ayat suci & doa pernikahan
│   │   └── FooterSection.tsx            # Seksi penutup, kredit, dan ucapan terima kasih
│   │
│   ├── ui/                              # Primitif Desain Neobrutalism Bersama
│   │   ├── NeoSticker.tsx               # Stiker aksen visual kontras tinggi dengan rotasi dinamis
│   │   └── NeoDivider.tsx               # Garis pembatas neobrutal 3px dengan aksen dot
│   │
│   └── providers/                       # Wrapper Global & Efek Scroll
│       ├── SmoothScrollProvider.tsx     # Inisialisasi momentum smooth scrolling (Lenis)
│       └── ScrollFadeProvider.tsx       # Intersection Observer untuk animasi kemunculan elemen
│
├── lib/                                 # Lapisan Logika Bisnis & Utilitas Terpusat
│   ├── adminAuth.ts                     # Otorisasi RBAC (super_admin, admin, mempelai) & allowlist RPC
│   ├── guestInvitation.ts               # Resolusi slug & data tamu via SECURITY DEFINER RPC
│   ├── invitationContentConfig.ts       # Konfigurasi konten dinamis (orang tua, doa, rekening kado)
│   ├── invitationShareConfig.ts         # Preset pesan WhatsApp, tag dinamis & pengalih domain
│   ├── qrTicketImage.ts                 # Canvas renderer untuk ekspor gambar tiket QR PNG resolusi tinggi
│   ├── scrollLock.ts                    # Pengunci scroll modular berbasis Reference Counting (anti-freeze)
│   └── supabase.ts                      # Inisialisasi klien koneksi PostgreSQL Supabase
│
├── docs/                                # Dokumentasi Visual Sistem
│   └── screenshots/                     # Berkas tangkapan layar antarmuka sistem resolusi tinggi
│
├── supabase_admin_roles.sql             # Skrip SQL 1: Tabel admin_users, trigger cascade auth, allowlist RPC
├── supabase_fix_rls.sql                 # Skrip SQL 2: Kebijakan RLS publik & RPC tamu/RSVP
├── supabase_migration_multi_tenant.sql  # Skrip SQL 3: Multi-tenant RBAC, tema, kuota & trigger anti-resell
├── supabase_seed_demo.sql               # Skrip SQL 4: Seed akun demo Super Admin & Mempelai
└── public/                              # Aset Statis (Foto mempelai, ornamen, ikon)
```

### Pola Desain Perangkat Lunak yang Diterapkan:
1. **Server vs. Client Component Separation:**
   - Halaman root `app/page.tsx` dieksekusi di server untuk memproses parameter `?to=kode`, memanggil RPC basis data, dan menghasilkan OpenGraph metadata sebelum dikirim ke peramban.
   - Seluruh komponen interaktif di `components/invitation/` dan `components/admin/` menggunakan direktif `"use client"` untuk mengelola *local state*, audio, kanvas, dan efek animasi.
2. **2-State / 3-Step RSVP State Machine:**
   - **State 1:** Formulir awal (belum konfirmasi).
   - **State 2:** E-Ticket & QR Pass resmi yang diterbitkan setelah konfirmasi.
   - **State 3:** Mode revisi dengan proteksi pembatalan (`savedRsvpStatus` dan `savedGuestCount`) sehingga data di layar tidak rusak jika pengguna membatalkan perubahan.
3. **Reference-Counted Scroll Lock:**
   - Menghindari bug umum aplikasi web modern di mana penutupan modal menyebabkan halaman membeku (*frozen scroll*). Modul `lib/scrollLock.ts` mengelola hitungan pembukaan dialog secara global.
4. **Isolasi Cetak `@media print`:**
   - Halaman dashboard admin dipisahkan dari dokumen fisik melalui stylesheet khusus. Saat tombol cetak ditekan, antarmuka layar (`.screen-only`) disembunyikan dan dokumen standar A4 (`.print-only`) dirender secara sempurna untuk PDF/printer.

---

## Entity Relationship Diagram (ERD)

Arsitektur database relasional PostgreSQL pada Supabase menggunakan integritas referensial dan kaskade penghapusan data (`ON DELETE CASCADE`):

```mermaid
erDiagram
    undangan ||--o{ tamu : "memiliki daftar"
    undangan ||--o{ ucapan : "menerima doa"
    tamu ||--o| rsvp : "mengonfirmasi (1-to-1)"
    admin_users ||--o{ undangan : "mengelola"

    undangan {
        uuid id_undangan PK
        varchar slug UK "URL ramah akses acara"
        varchar nama_pria "Nama lengkap pengantin pria"
        varchar nama_wanita "Nama lengkap pengantin wanita"
        timestamptz tgl_acara "Waktu pelaksanaan akad & resepsi"
        varchar tempat "Nama gedung / aula acara"
        text alamat "Alamat lengkap lokasi acara"
        text link_maps "Tautan titik Google Maps (URL panjang)"
        text tema_undangan "neobrutalism | elegant | minimalist"
        text status_event "draft | active | completed"
        text paket_layanan "silver | gold | platinum"
        int kuota_tamu_max "Batas tamu sesuai paket"
        timestamptz created_at
    }

    tamu {
        uuid id_tamu PK
        uuid id_undangan FK "Referensi ke tabel undangan"
        varchar nama_tamu "Nama lengkap tamu undangan"
        varchar kode UK "Token acak unik 8 digit"
        int kuota "Batas maksimal tamu (>= 1)"
        timestamptz created_at
    }

    rsvp {
        uuid id_rsvp PK
        uuid id_tamu FK, UK "1 tamu hanya memiliki 1 catatan RSVP"
        varchar status "hadir | ragu | tidak_hadir"
        int jumlah_hadir "Jumlah orang yang hadir (<= kuota)"
        timestamptz tgl_konfirmasi "Waktu konfirmasi"
    }

    ucapan {
        uuid id_ucapan PK
        uuid id_undangan FK "Referensi ke tabel undangan"
        varchar nama "Nama pengirim ucapan"
        varchar isi_ucapan "Teks ucapan dan doa restu"
        timestamptz tgl_kirim
    }

    admin_users {
        uuid id PK
        varchar email UK "Email unik terdaftar di Supabase Auth"
        varchar nama "Nama administrator / mempelai"
        varchar role "super_admin | admin | mempelai"
        uuid id_undangan FK "Event milik mempelai (NULL untuk super_admin)"
        timestamptz created_at
    }
```

---

## Struktur dan Kamus Data

> [!TIP]
> Skema basis data relasional dikelola melalui migrasi SQL resmi: [`supabase_admin_roles.sql`](supabase_admin_roles.sql), [`supabase_fix_rls.sql`](supabase_fix_rls.sql), [`supabase_migration_multi_tenant.sql`](supabase_migration_multi_tenant.sql), dan [`supabase_seed_demo.sql`](supabase_seed_demo.sql).

### 1. Tabel `public.undangan`
Menyimpan konfigurasi acara pernikahan yang dikelola melalui fitur CMS Admin.
| Nama Kolom | Tipe Data | Batasan (Constraint) | Deskripsi |
|---|---|---|---|
| `id_undangan` | `uuid` | Primary Key, `gen_random_uuid()` | Pengidentifikasi unik data acara |
| `slug` | `varchar(60)` | Unique, Not Null | Pengenal URL (contoh: `anton-dan-ayu`) |
| `nama_pria` | `varchar(60)` | Not Null | Nama lengkap mempelai pria (terkunci bagi Mempelai) |
| `nama_wanita` | `varchar(60)` | Not Null | Nama lengkap mempelai wanita (terkunci bagi Mempelai) |
| `tgl_acara` | `timestamptz` | Nullable | Waktu pelaksanaan akad & resepsi (terkunci bagi Mempelai) |
| `tempat` | `varchar(100)` | Nullable | Nama gedung / tempat perayaan |
| `alamat` | `text` | Nullable | Alamat lengkap lokasi acara |
| `link_maps` | `text` | Nullable | Tautan URL Google Maps untuk navigasi tamu |
| `tema_undangan` | `text` | Default `'neobrutalism'`, Check IN `('neobrutalism', 'elegant', 'minimalist')` | Pilihan template desain visual undangan |
| `status_event` | `text` | Default `'active'`, Check IN `('draft', 'active', 'completed')` | Status siklus acara |
| `paket_layanan` | `text` | Default `'gold'`, Check IN `('silver', 'gold', 'platinum')` | Paket komersial lisensi event |
| `kuota_tamu_max` | `integer` | Default `500` | Batas maksimal tamu undangan sesuai paket |
| `created_at` | `timestamptz` | Default `now()` | Waktu pembuatan data acara |

### 2. Tabel `public.tamu`
Menyimpan data seluruh tamu yang diundang secara personal.
| Nama Kolom | Tipe Data | Batasan (Constraint) | Deskripsi |
|---|---|---|---|
| `id_tamu` | `uuid` | Primary Key, `gen_random_uuid()` | Pengidentifikasi unik tamu |
| `id_undangan` | `uuid` | Foreign Key `undangan(id_undangan)` | Acara terkait (Cascade Delete) |
| `nama_tamu` | `varchar(100)` | Not Null | Nama lengkap tamu pada undangan |
| `kode` | `varchar(20)` | Unique, Not Null | Token kode unik 8-digit untuk link personal |
| `kuota` | `integer` | Default `1`, Check `kuota >= 1` | Batas maksimal rombongan yang diizinkan hadir |
| `created_at` | `timestamptz` | Default `now()` | Waktu penambahan data tamu |

### 3. Tabel `public.rsvp`
Menyimpan konfirmasi kehadiran dari tamu undangan.
| Nama Kolom | Tipe Data | Batasan (Constraint) | Deskripsi |
|---|---|---|---|
| `id_rsvp` | `uuid` | Primary Key, `gen_random_uuid()` | Pengidentifikasi unik konfirmasi RSVP |
| `id_tamu` | `uuid` | Foreign Key `tamu(id_tamu)`, Unique | ID tamu yang mengisi (Hubungan 1-to-1) |
| `status` | `varchar(15)` | Check `status IN ('hadir', 'ragu', 'tidak_hadir')` | Pilihan konfirmasi kehadiran |
| `jumlah_hadir` | `integer` | Check `jumlah_hadir >= 0` | Jumlah orang yang dipastikan hadir |
| `tgl_konfirmasi` | `timestamptz` | Default `now()` | Waktu pencatatan konfirmasi |

### 4. Tabel `public.ucapan`
Menyimpan ucapan doa restu untuk buku tamu digital publik.
| Nama Kolom | Tipe Data | Batasan (Constraint) | Deskripsi |
|---|---|---|---|
| `id_ucapan` | `uuid` | Primary Key, `gen_random_uuid()` | Pengidentifikasi unik ucapan |
| `id_undangan` | `uuid` | Foreign Key `undangan(id_undangan)` | ID acara penerima ucapan |
| `nama` | `varchar(100)` | Not Null | Nama pengirim ucapan |
| `isi_ucapan` | `text` | Not Null, Max 500 Karakter | Isi pesan doa restu |
| `tgl_kirim` | `timestamptz` | Default `now()` | Waktu pengiriman pesan |

### 5. Tabel `public.admin_users`
Menyimpan daftar pengelola terdaftar beserta tingkatan peran (*role-based access control*) dan relasi event.
| Nama Kolom | Tipe Data | Batasan (Constraint) | Deskripsi |
|---|---|---|---|
| `id` | `uuid` | Primary Key, `gen_random_uuid()` | ID pengguna administrator |
| `email` | `text` | Unique, Not Null, Lowercase | Alamat email pengelola terdaftar |
| `nama` | `text` | Not Null | Nama lengkap pengelola / mempelai |
| `role` | `text` | Check `role IN ('super_admin', 'admin', 'mempelai')` | Peran hak akses (Super Admin / Admin Staf / Mempelai) |
| `id_undangan` | `uuid` | Foreign Key `undangan(id_undangan)`, Nullable | Event yang dikelola akun `mempelai` (`NULL` untuk Super Admin) |
| `created_at` | `timestamptz` | Default `now()` | Waktu registrasi pengguna |

---

## Peran Pengguna dan Hak Akses (Multi-Tenant RBAC)

Sistem WeddingMu menerapkan prinsip *Role-Based Access Control* (RBAC) ketat berbasis arsitektur multi-tenant komersial, memisahkan wewenang antara pengembang platform, klien pasangan pengantin, dan tamu undangan:

### 1. Super Admin (Developer / Pemilik Platform)
Memiliki kendali penuh (*master privileges*) terhadap seluruh ekosistem platform WeddingMu.

**Tugas dan Wewenang:**
- **Manajemen Multi-Event Pernikahan:** Membuat event pernikahan baru (`+ Buat Event Baru`), mengonfigurasi lisensi paket (*Silver, Gold, Platinum*), memilih tema awal, dan berpindah antar-event klien secara instan melalui *Event Switcher*.
- **Kendali Penuh Identitas Acara:** Berhak mengubah nama pengantin pria & wanita, tanggal utama pernikahan, dan alamat slug URL per event.
- **Manajemen Pengguna & Otorisasi:** Menambahkan administrator baru, mendaftarkan akun klien (*mempelai*) dan menugaskannya (*assign*) ke event pernikahan yang sah, serta mencabut hak akses dengan trigger kaskade otomatis.
- **Monitoring Platform & Laporan:** Memantau metrik kehadiran lintas acara serta mencetak dokumen resmi berstandar A4 (PDF) lengkap dengan Kop Surat resmi.

---

### 2. Mempelai (Klien Pemilik 1 Event Acara)
Diberikan akses mandiri untuk mengelola operasional pernikahannya sendiri tanpa risiko komersial.

**Proteksi Komersial Anti-Reuse (Anti-Resell):**
- **Terkunci Otomatis (Read-Only):** Nama pengantin pria & wanita (`nama_pria`, `nama_wanita`), tanggal utama acara (`tgl_acara`), dan tautan slug URL (`slug`) dikunci permanen pada mode Mempelai dengan label lisensi resmi. Hal ini mencegah klien mengomersilkan ulang atau mengalihkan lisensi undangan digital ke pasangan pengantin lain.

**Fitur yang Dapat Dikelola Mempelai:**
- **Pemilihan Tema Visual:** Memilih dan mengganti gaya desain undangan (*Neobrutalism Pop, Elegant Luxury, Modern Minimalist*) secara realtime.
- **Kustomisasi Detail Acara:** Memperbarui nama orang tua mempelai, kutipan suci/doa, waktu resepsi, lokasi gedung, serta link navigasi Google Maps.
- **Amplop Digital Cashless:** Mengatur nomor rekening bank dan e-wallet resmi untuk penerimaan tanda kasih tamu.
- **Manajemen Tamu & Kuota:** Menambah daftar nama tamu, mengatur kuota rombongan per undangan, dan menyunting data tamu.
- **Penyebaran WhatsApp:** Menggunakan preset template pesan WhatsApp (*Formal, Santai, Islami, Singkat*) dan tombol penyisipan tag variabel (`+{nama}`, `+{link}`, `+{mempelai}`).
- **Pemantauan RSVP & Buku Tamu:** Memantau konfirmasi kehadiran dan membaca doa restu yang masuk secara privat.

---

### 3. User (Tamu Undangan & Pengunjung Publik)
- **Pengunjung Publik (`/`):** Mengakses landing page pemasaran komersial WeddingMu yang menampilkan katalog fitur, perbandingan paket layanan, dan showcase live demo.
- **Tamu Undangan (`/[slug]` atau `/[slug]/[kode]`):** Membuka undangan personal, mengisi formulir konfirmasi kehadiran (RSVP), memperoleh e-ticket pass dengan QR Code check-in, dan mengirimkan doa restu privat ke buku tamu.

---

## Keamanan Rute & Perlindungan Akses (*Route Cloaking*)

Untuk melindungi sistem dari upaya intrusi dan pemindaian URL acak (*URL sniffing/brute-force*):
1. **Rute `/admin` & `/admin/login` Tersembunyi (404 Cloaking):** Pengunjung publik yang mengetik langsung alamat `/admin` atau `/admin/login` di bilah URL browser akan langsung disajikan halaman **404 Halaman Tidak Ditemukan** (`app/not-found.tsx`).
2. **Hidden Access Trigger:** Pintu masuk portal admin/mempelai disematkan secara terselubung pada indikator teknis di bagian footer (`● System Status: Operational`) yang membawa parameter akses rahasia `?key=portal`.
3. **Session Auto-Unlock:** Pengguna yang sudah memiliki sesi autentikasi Supabase Auth yang sah dapat langsung mengakses dashboard tanpa hambatan.

---

### 3. Tamu Undangan (Guest / Publik)
Pengguna umum yang menerima undangan personal dan berinteraksi langsung dengan halaman undangan digital.

**Tugas dan Pekerjaan:**
- **Akses Undangan Personal:** Membuka undangan digital melalui tautan personal (`?to=kode`) dengan nama yang otomatis tertera pada cover pembuka dan formulir RSVP.
- **Membaca Informasi Pernikahan:** Menyimak profil mempelai, jadwal countdown akad nikah dan resepsi, serta membuka petunjuk arah via Google Maps.
- **Konfirmasi Kehadiran (RSVP):** Mengonfirmasi kepastian kehadiran (*Hadir*, *Masih Ragu*, atau *Berhalangan Hadir*) dan memasukkan jumlah rombongan yang akan hadir (maksimal sesuai kuota yang diberikan tuan rumah).
- **Pembaruan Konfirmasi:** Mengubah status kehadiran sewaktu-waktu jika ada perubahan rencana, terlindungi tombol pembatalan agar data tersimpan tidak tertimpa tanpa sengaja.
- **Akses E-Ticket & QR Code Masuk:** Memperoleh tiket masuk digital resmi dan mengunduh QR Code personal untuk kemudahan verifikasi (*check-in*) di meja penerima tamu.
- **Mengisi Buku Tamu Digital:** Mengirimkan doa restu dan ucapan selamat yang langsung tayang pada teks berjalan (*marquee*) dan daftar ucapan.
- **Kado Digital (Cashless):** Mengakses nomor rekening bank resmi kedua mempelai dengan fitur salin rekening instan atau melihat alamat pengiriman kado fisik.

---

### Matriks Perbandingan Hak Akses (RBAC Matrix)

| Modul / Fitur Sistem | Super Admin | Mempelai (Klien) | Admin Staf | Tamu Undangan |
|---|---|:---:|:---:|:---:|
| **Buat Event Baru & Pindah Event (*Switcher*)** | Ya | Tidak | Tidak | Tidak |
| **Kelola Pengguna (Tambah, Hubungkan Event, Hapus)** | Ya | Tidak | Tidak | Tidak |
| **Ubah Nama Pengantin, Slug URL & Tanggal Inti** | Ya | Terkunci | Ya | Tidak |
| **Ganti Tema Desain & Edit Detail Operasional (CMS)** | Ya | Ya (Event Sendiri) | Ya | Tidak |
| **CRUD Data Tamu & Pengaturan Kuota Paket** | Ya | Ya (Event Sendiri) | Ya | Tidak |
| **Generator Tautan & Preset Pesan WhatsApp** | Ya | Ya (Event Sendiri) | Ya | Tidak |
| **Ekspor Data Excel (CSV) & Cetak PDF A4** | Ya | Ya (Event Sendiri) | Ya | Tidak |
| **Moderasi & Hapus Ucapan Buku Tamu** | Ya | Ya (Event Sendiri) | Ya | Tidak |
| **Lihat Statistik RSVP & Estimasi Katering** | Ya | Ya (Event Sendiri) | Ya | Tidak |
| **Akses Undangan Personal via Tautan Unik** | Ya | Ya | Ya | Ya |
| **Kirim / Perbarui Konfirmasi RSVP Sendiri** | Ya | Ya | Ya | Ya |
| **Unduh Tiket Masuk Berbasis QR Code** | Tidak | Tidak | Tidak | Ya |
| **Kirim Doa Privat (setelah mengisi RSVP)** | Ya | Ya | Ya | Ya |

*Mekanisme Akses Sistem:*
- **Super Admin, Mempelai & Admin Staf:** Mengakses portal tersembunyi melalui indikator footer `System Status: Operational` (`/admin?key=portal`) lalu login atau mengaktifkan password terhadap allowlist tabel `admin_users`. Akses langsung ke `/admin` atau `/admin/login` tanpa sesi sah otomatis menampilkan halaman 404.
- **Tamu Undangan:** Tidak memerlukan akun atau kata sandi; akses dilakukan secara aman melalui rute `/[slug]/[kode]` (atau `?to=kode`) yang diverifikasi oleh fungsi tersimpan PostgreSQL.

---

## Panduan Instalasi dan Penggunaan

### 1. Prasyarat Sistem
- **Node.js:** Versi `18.18.0` atau lebih tinggi (Direkomendasikan Node.js 20 LTS / 22 LTS).
- **Package Manager:** `npm`, `pnpm`, atau `yarn`.
- **Git:** Terpasang di komputer lokal.
- **Akun Supabase:** Proyek Supabase PostgreSQL aktif.

### 2. Kloning Repository
Buka terminal dan unduh kode sumber proyek:
```bash
git clone https://github.com/username/digital_invitation.git
cd digital_invitation
```

### 3. Instalasi Dependensi
Jalankan instalasi dependensi proyek:
```bash
npm install
```

### 4. Konfigurasi Environment Variables
Salin berkas template `.env.example` menjadi `.env.local`:
```bash
cp .env.example .env.local
```
Buka berkas `.env.local` dan isi kredensial proyek Supabase Anda:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-public-key
```

### 5. Setup Database di Supabase
1. Masuk ke [Supabase Dashboard](https://supabase.com/dashboard).
2. Masuk ke menu **SQL Editor**.
3. Eksekusi skrip pertama: [`supabase_admin_roles.sql`](supabase_admin_roles.sql) — membuat tabel `admin_users`, trigger sinkronisasi `trg_admin_user_deleted`, dan fungsi allowlist awal.
4. Eksekusi skrip kedua: [`supabase_fix_rls.sql`](supabase_fix_rls.sql) — mengaktifkan kebijakan RLS awal dan fungsi RPC publik `get_guest_by_code` serta `submit_guest_rsvp`.
5. Eksekusi skrip ketiga: [`supabase_migration_multi_tenant.sql`](supabase_migration_multi_tenant.sql) — menambahkan dukungan peran `mempelai`, isolasi event `can_manage_event`, kolom tema/paket/kuota, serta trigger proteksi komersial `trg_protect_undangan_commercial_fields`.
6. *(Opsional untuk Demo)* Eksekusi skrip keempat: [`supabase_seed_demo.sql`](supabase_seed_demo.sql) — menyisipkan akun demo `developer@weddingmu.id` (`super_admin`) dan `mempelai@weddingmu.id` (`mempelai`) yang siap diaktivasi.

### 6. Menjalankan Server Pengembangan
Jalankan server aplikasi di lingkungan lokal:
```bash
npm run dev
```
Buka browser dan akses alamat berikut:
- **Platform Induk (SaaS Landing Page):** [http://localhost:3000](http://localhost:3000)
- **Halaman Undangan Event & Tamu Personal:** `http://localhost:3000/[slug]` atau `http://localhost:3000/[slug]/[kode]` (contoh: `http://localhost:3000/anton-dan-ayu`)
- **Panel Pengelola (Hidden Portal):** Klik `System Status: Operational` di footer beranda (atau buka `http://localhost:3000/admin?key=portal`). Akses langsung ke `/admin` tanpa sesi akan diarahkan ke halaman 404.

### 7. Pengujian Kualitas Kode (Lint & Build)
Sebelum melakukan proses publikasi atau penilaian, pastikan kode lulus verifikasi:
```bash
# 1. Pemeriksaan Linter ESLint (0 errors, 0 warnings)
npm run lint

# 2. Kompilasi Build Next.js Produksi
npm run build

# 3. Menjalankan Server Hasil Build
npm run start
```

---

## Keamanan Sistem

1. **Prepared Statements & Anti-SQL Injection:** Seluruh interaksi database melalui Supabase Client SDK (PostgREST) menggunakan parameterized query sehingga kebal dari serangan injeksi SQL.
2. **PostgreSQL Row Level Security (RLS) Multi-Tenant:**
   - Tabel `tamu` dan `rsvp` dilindungi RLS sehingga pengguna publik (`anon`) tidak dapat melakukan dump seluruh database tamu maupun mengintip data tamu lain.
   - Pengecekan token tamu dilakukan secara ketat per kode melalui RPC `public.get_guest_by_code(p_kode, p_id_undangan)`.
   - Policy `can_manage_event(id_undangan)` mengisolasi peran `mempelai` agar hanya dapat membaca/memodifikasi tamu, RSVP, dan ucapan milik acaranya sendiri.
3. **Database-Level Commercial Lock (`trg_protect_undangan_commercial_fields`):**
   - Trigger `BEFORE UPDATE` pada `public.undangan` mencegah peran `mempelai` memodifikasi `nama_pria`, `nama_wanita`, `slug`, `tgl_acara`, `paket_layanan`, `kuota_tamu_max`, atau `status_event`, baik dari UI CMS maupun manipulasi API langsung.
4. **Route Cloaking & Custom 404 (`app/not-found.tsx`):**
   - Rute `/admin` dan `/admin/login` menyamarkan keberadaannya dengan merender halaman 404 jika diakses tanpa kunci akses tersembunyi atau sesi Supabase Auth aktif.
5. **Trigger Kaskade Penghapusan Admin (`trg_admin_user_deleted`):**
   - Saat Super Admin menghapus pengguna di tabel `admin_users`, trigger PostgreSQL otomatis menghapus record user terkait di skema `auth.users`, mencegah akun zombie atau kebocoran akses.
6. **Enkripsi Password dengan Bcrypt:** Password pengelola diamankan langsung oleh engine otentikasi Supabase Auth menggunakan algoritma hashing bcrypt berstandar industri.
7. **Sanitasi Masukan & Proteksi XSS:** React Virtual DOM mensterilkan teks masukan sebelum dirender ke layar, mencegah eksekusi skrip jahat (*Cross-Site Scripting*).
8. **Scroll-Locking Berbasis Reference Counting:** Penguncian scroll saat modal terbuka dikelola secara modular (`lib/scrollLock.ts`) sehingga tidak terjadi masalah halaman membeku (*stuck scroll*) saat berpindah antar dialog atau tab.

---

## Pemenuhan Ketentuan Rubrik UKK

| No | Ketentuan Rubrik UKK | Status | Implementasi pada Proyek WeddingMu |
|:---:|---|:---:|---|
| 1 | **Autentikasi dan Multi-Role** (Minimal 2 Peran) | Lengkap | Tiga peran pengelola terproteksi: **Super Admin** (master multi-event & kelola pengguna), **Mempelai** (klien 1 event + anti-resell), dan **Admin Staf** (panitia operasional), ditambah **Tamu Undangan** berbasis kode token unik. |
| 2 | **Operasi CRUD Lengkap** | Lengkap | - **Create:** Tambah data tamu, kirim doa buku tamu, buat admin baru.<br>- **Read:** Tabel tamu interaktif, kartu statistik RSVP, daftar doa buku tamu.<br>- **Update:** Edit info acara via CMS, ubah peran admin, perbarui status konfirmasi RSVP.<br>- **Delete:** Hapus data tamu (cascade ke RSVP), hapus admin (cascade ke Auth), hapus ucapan buku tamu. |
| 3 | **Pencarian Data (Search)** | Lengkap | Pencarian instan di dashboard admin berdasarkan nama tamu atau kode unik 8-digit. |
| 4 | **Filter Status** | Lengkap | Filter status kehadiran fleksibel: *Semua Tamu, Konfirmasi Hadir, Masih Ragu, Tidak Hadir, Belum Konfirmasi*. |
| 5 | **Pagination (Penomoran Halaman)** | Lengkap | Paginasi interaktif dengan pilihan 20, 50, atau 100 data per halaman, tombol navigasi cepat, dan nomor halaman adaptif. |
| 6 | **Laporan yang Dapat Dicetak / Diekspor** | Lengkap | - **Ekspor Excel (CSV):** Mengunduh seluruh data rekapitulasi kehadiran tamu ke format CSV UTF-8 BOM.<br>- **Laporan Resmi Format A4 (PDF / Cetak):** Menghasilkan dokumen cetak resmi dengan Kop Surat, Ringkasan Eksekutif, Tabel Tamu, dan Kolom Tanda Tangan Meja Resepsi. |
| 7 | **Keamanan Data** | Lengkap | Password terenkripsi bcrypt, proteksi RLS PostgreSQL, parameterized queries, sanitasi input XSS, dan trigger kaskade auth. |
| 8 | **Tampilan Responsif (Mobile-Friendly)** | Lengkap | Mengimplementasikan prinsip **Rule of Eights (Grid 8pt)**, bebas overflow horizontal pada layar smartphone (360px–390px), dan modal yang dapat di-scroll secara independen. |
| 9 | **Dokumentasi Lengkap (README & ERD)** | Lengkap | Dokumentasi lengkap memuat deskripsi, galeri tangkapan layar live, diagram alur sistem Mermaid, ERD relasional, kamus data detail, dan panduan instalasi. |

---

## Tech Stack

- **Framework Inti:** [Next.js](https://nextjs.org/) 16 (App Router) dengan Turbopack
- **Library UI:** [React](https://react.dev/) 19
- **Bahasa Pemrograman:** [TypeScript](https://www.typescriptlang.org/) 5.0
- **Styling & Desain:** [Tailwind CSS](https://tailwindcss.com/) v4.0 (Gaya Neobrutalism & Rule of Eights)
- **Database & Otentikasi:** [Supabase](https://supabase.com/) (PostgreSQL dengan Row Level Security & Triggers)
- **Animasi & Interaktivitas:**
  - [Lenis](https://lenis.darkroom.engineering/) — Smooth momentum scrolling
  - [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti) — Animasi perayaan konfirmasi RSVP
- **QR Code Engine:** [qrcode](https://www.npmjs.com/package/qrcode) — Pembangkitan tiket QR Code dinamis
- **Tipografi:** Google Fonts (Plus Jakarta Sans, Clash Display)

---

## Lisensi

Proyek ini dilisensikan di bawah **MIT License**. Bebas digunakan, dipelajari, dan dikembangkan untuk keperluan akademik, portofolio keahlian (UKK RPL), maupun penerapan produksi profesional.
