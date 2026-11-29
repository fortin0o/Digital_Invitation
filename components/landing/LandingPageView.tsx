"use client";

import React, { useState } from "react";
import Link from "next/link";

interface PricingPlan {
  id: string;
  name: string;
  badge?: string;
  price: string;
  period: string;
  description: string;
  popular?: boolean;
  features: string[];
  ctaLabel: string;
}

const PRICING_PLANS: PricingPlan[] = [
  {
    id: "silver",
    name: "Paket Silver",
    price: "Rp 99.000",
    period: "per acara",
    description: "Pilihan hemat untuk acara pernikahan intim atau akad keluarga inti.",
    features: [
      "Kapasitas hingga 150 tamu undangan",
      "Pilihan Tema Desain Neobrutalism",
      "Konfirmasi RSVP realtime berkuota",
      "Buku tamu & doa restu privat",
      "Navigasi rute Google Maps & Countdown",
      "Masa aktif undangan 3 bulan",
    ],
    ctaLabel: "Pilih Paket Silver",
  },
  {
    id: "gold",
    name: "Paket Gold",
    badge: "Paling Diminati",
    popular: true,
    price: "Rp 199.000",
    period: "per acara",
    description: "Solusi lengkap resepsi modern dengan tiket QR check-in dan amplop digital.",
    features: [
      "Kapasitas hingga 500 tamu undangan",
      "Akses bebas 3 tema desain premium",
      "Tiket pass QR Code check-in per tamu",
      "Amplop digital cashless & kirim kado",
      "Generator pesan broadcast WhatsApp",
      "Portal CMS Mempelai mandiri",
      "Masa aktif undangan 12 bulan",
    ],
    ctaLabel: "Pilih Paket Gold",
  },
  {
    id: "platinum",
    name: "Paket Platinum",
    badge: "Fitur Terlengkap",
    price: "Rp 349.000",
    period: "per acara",
    description: "Pilihan terbaik untuk resepsi akbar atau kolaborasi dengan Wedding Organizer.",
    features: [
      "Kapasitas tamu tanpa batas (Unlimited)",
      "Semua fitur Paket Gold",
      "Akses Multi-Admin panitia acara",
      "Scanner QR check-in resepsi realtime",
      "Ekspor laporan tamu & RSVP format Excel/PDF",
      "Kustomisasi teks & tata letak prioritas",
      "Dukungan teknis prioritas 24/7",
    ],
    ctaLabel: "Pilih Paket Platinum",
  },
];

const TEMPLATE_PREVIEWS = [
  {
    id: "neobrutalism",
    name: "Neobrutalism Pop",
    tagline: "Bold, Berenergi & Berkarakter",
    description: "Kombinasi kontras garis tegas, palet warna cerah, dan tipografi modern yang sedang tren di kalangan pasangan muda.",
    accentColor: "#FFE600",
    tagColor: "bg-[#FFE600]",
    demoUrl: "/anton-dan-ayu",
    features: ["Kontras Tinggi", "Interaktif Responsif", "Palet Enerjik"],
  },
  {
    id: "elegant",
    name: "Elegant Luxury",
    tagline: "Floral, Anggun & Berkelas",
    description: "Nuansa floral klasik dengan aksen emas lembut dan tipografi serif abadi untuk pesta pernikahan mewah nan khidmat.",
    accentColor: "#E2C799",
    tagColor: "bg-[#F5E8D0]",
    demoUrl: "/anton-dan-ayu",
    features: ["Aksen Gold", "Floral Ornamen", "Serif Klasik"],
  },
  {
    id: "minimalist",
    name: "Modern Minimalist",
    tagline: "Clean, Tenang & Hangat",
    description: "Estetika minimalis dengan palet earth-tone hangat dan tata letak lapang yang memancarkan ketenangan sakral.",
    accentColor: "#D4C7B5",
    tagColor: "bg-[#EAE4DC]",
    demoUrl: "/anton-dan-ayu",
    features: ["Earth Tone", "Clean Typography", "Minimalis Estetik"],
  },
];

const FAQS = [
  {
    question: "Apakah tamu undangan perlu mengunduh aplikasi khusus?",
    answer: "Sama sekali tidak. Undangan WeddingMu berbasis tautan web (web-based) yang dapat dibuka langsung di browser ponsel Android maupun iOS melalui link personal WhatsApp tanpa instalasi apapun.",
  },
  {
    question: "Bagaimana cara kerja tiket QR Code saat resepsi?",
    answer: "Setiap tamu undangan memiliki kode unik dan QR Code pass digital. Saat tiba di meja resepsi, penerima tamu cukup memindai QR Code tersebut untuk konfirmasi kehadiran secara instan tanpa antrean buku manual.",
  },
  {
    question: "Apakah data pengantin dan tamu terjamin keamanannya?",
    answer: "Tentu. Sistem kami menggunakan arsitektur Row Level Security (RLS) PostgreSQL pada Supabase. Buku tamu dan doa dikunci secara privat sehingga hanya kedua mempelai yang dapat membacanya.",
  },
  {
    question: "Apakah kami dapat mengubah informasi acara setelah memesan?",
    answer: "Ya. Melalui Portal Mempelai, Anda dapat memperbarui foto galeri, detail waktu dan lokasi, nomor rekening kado, nama orang tua, serta daftar tamu kapan saja secara realtime.",
  },
  {
    question: "Berapa lama proses pembuatan undangan hingga siap disebar?",
    answer: "Setelah akun Anda didaftarkan oleh tim kami, Anda dapat langsung mengisi data acara dan mengunggah daftar tamu. Undangan siap disebarkan dalam hitungan menit.",
  },
];

export default function LandingPageView() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setActiveFaq((prev) => (prev === index ? null : index));
  };

  return (
    <div className="min-h-screen bg-[#FFFDF5] text-[#18181B] flex flex-col font-sans selection:bg-[#FFE600] selection:text-[#18181B]">
      {/* Top Banner Notice */}
      <div className="bg-[#18181B] text-[#FFFDF5] text-[11px] sm:text-xs py-2 px-4 text-center font-bold tracking-wide border-b-2 border-[#18181B]">
        Platform Undangan Digital Komersial UKK RPL 2026 &bull; Ditenagai Keamanan Multi-Tenant &amp; Realtime Database
      </div>

      {/* Sticky Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#FFFDF5]/90 backdrop-blur-md border-b-[3px] border-[#18181B]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-4">
          {/* Logo & Brand */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-[#FFE600] border-2 border-[#18181B] shadow-[2px_2px_0px_#18181B] flex items-center justify-center font-display font-black text-lg text-[#18181B] group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform">
              W
            </div>
            <div className="flex flex-col">
              <span className="font-display text-lg sm:text-xl font-black tracking-tight leading-none text-[#18181B]">
                WeddingMu
              </span>
              <span className="text-[10px] font-mono font-bold text-[#71717A] tracking-wider uppercase mt-0.5">
                Digital Platform
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-6 text-xs font-bold uppercase tracking-wider text-[#18181B]">
            <a href="#fitur" className="hover:text-[#FF5D8F] transition-colors">
              Fitur Unggulan
            </a>
            <a href="#tema" className="hover:text-[#FF5D8F] transition-colors">
              Pilihan Tema
            </a>
            <a href="#paket" className="hover:text-[#FF5D8F] transition-colors">
              Paket &amp; Harga
            </a>
            <a href="#demo" className="hover:text-[#FF5D8F] transition-colors">
              Live Demo
            </a>
            <a href="#faq" className="hover:text-[#FF5D8F] transition-colors">
              FAQ
            </a>
          </nav>

          {/* Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <Link
              href="/admin/login"
              className="py-2.5 px-4 rounded-xl border-2 border-[#18181B] bg-white hover:bg-[#F4F4F5] text-xs font-bold text-[#18181B] shadow-[2px_2px_0px_#18181B] active:translate-x-0.5 active:translate-y-0.5 transition-all flex items-center gap-1.5"
            >
              <span>Portal Masuk</span>
            </Link>
            <a
              href="#paket"
              className="py-2.5 px-4 rounded-xl border-2 border-[#18181B] bg-[#FFE600] hover:bg-[#FFD700] text-xs font-black text-[#18181B] shadow-[3px_3px_0px_#18181B] active:translate-x-0.5 active:translate-y-0.5 transition-all"
            >
              Pesan Sekarang
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-10 h-10 rounded-xl border-2 border-[#18181B] bg-white shadow-[2px_2px_0px_#18181B] flex flex-col items-center justify-center gap-1 cursor-pointer"
            aria-label="Toggle Navigation Menu"
          >
            <span
              className={`w-5 h-0.5 bg-[#18181B] transition-all ${
                mobileMenuOpen ? "rotate-45 translate-y-1.5" : ""
              }`}
            />
            <span
              className={`w-5 h-0.5 bg-[#18181B] transition-all ${
                mobileMenuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`w-5 h-0.5 bg-[#18181B] transition-all ${
                mobileMenuOpen ? "-rotate-45 -translate-y-1.5" : ""
              }`}
            />
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t-2 border-[#18181B] bg-[#FFFDF5] px-4 py-5 space-y-4 shadow-lg animate-in fade-in">
            <nav className="flex flex-col space-y-3 text-xs font-bold uppercase tracking-wider text-[#18181B]">
              <a
                href="#fitur"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-[#FF5D8F]"
              >
                Fitur Unggulan
              </a>
              <a
                href="#tema"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-[#FF5D8F]"
              >
                Pilihan Tema
              </a>
              <a
                href="#paket"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-[#FF5D8F]"
              >
                Paket &amp; Harga
              </a>
              <a
                href="#demo"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-[#FF5D8F]"
              >
                Live Demo
              </a>
              <a
                href="#faq"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-[#FF5D8F]"
              >
                FAQ
              </a>
            </nav>
            <div className="pt-2 border-t border-[#18181B]/20 flex flex-col gap-2.5">
              <Link
                href="/admin/login"
                className="w-full py-2.5 text-center rounded-xl border-2 border-[#18181B] bg-white text-xs font-bold shadow-[2px_2px_0px_#18181B]"
              >
                Portal Masuk (Admin &amp; Mempelai)
              </Link>
              <a
                href="#paket"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-2.5 text-center rounded-xl border-2 border-[#18181B] bg-[#FFE600] text-xs font-black shadow-[2px_2px_0px_#18181B]"
              >
                Pesan Sekarang
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-16 sm:pt-20 sm:pb-24 border-b-[3px] border-[#18181B]">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 neo-bg-pattern opacity-40 pointer-events-none" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Column: Value Prop */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 py-1 px-3 rounded-full bg-[#FFE600] border-2 border-[#18181B] shadow-[2px_2px_0px_#18181B] text-[11px] font-black uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-[#18181B] animate-pulse" />
                Platform Undangan Digital SaaS &bull; Versi 2.0
              </div>

              {/* Title */}
              <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-black text-[#18181B] tracking-tight leading-[1.08]">
                Undangan Pernikahan Digital{" "}
                <span className="bg-[#38BDF8] px-2 py-0.5 border-2 border-[#18181B] shadow-[3px_3px_0px_#18181B] inline-block mt-1 sm:mt-0">
                  Eksklusif &amp; Cerdas
                </span>
              </h1>

              {/* Description */}
              <p className="text-sm sm:text-base text-[#52525B] font-medium leading-relaxed max-w-xl mx-auto lg:mx-0">
                Solusi digital modern untuk calon pengantin dan event organizer: konfirmasi RSVP realtime berkuota, tiket pass QR check-in resepsi, amplop digital, buku tamu privat, dan multi-desain elegan tanpa batasan cetak kertas.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
                <Link
                  href="/anton-dan-ayu"
                  className="w-full sm:w-auto py-3.5 px-6 rounded-2xl bg-[#FFE600] hover:bg-[#FFD700] border-2 border-[#18181B] text-sm font-black text-[#18181B] shadow-[4px_4px_0px_#18181B] active:translate-x-0.5 active:translate-y-0.5 transition-all flex items-center justify-center gap-2"
                >
                  <span>Lihat Demo Undangan</span>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Link>

                <a
                  href="#paket"
                  className="w-full sm:w-auto py-3.5 px-6 rounded-2xl bg-white hover:bg-[#F4F4F5] border-2 border-[#18181B] text-sm font-bold text-[#18181B] shadow-[4px_4px_0px_#18181B] active:translate-x-0.5 active:translate-y-0.5 transition-all text-center"
                >
                  Pilihan Paket Layanan
                </a>

                <Link
                  href="/admin/login"
                  className="w-full sm:w-auto py-3.5 px-5 rounded-2xl bg-[#2EE59D] hover:bg-[#25C787] border-2 border-[#18181B] text-sm font-black text-[#18181B] shadow-[4px_4px_0px_#18181B] active:translate-x-0.5 active:translate-y-0.5 transition-all text-center"
                >
                  Login Portal
                </Link>
              </div>

              {/* Proof badges */}
              <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-y-2 gap-x-6 text-xs font-bold text-[#71717A]">
                <div className="flex items-center gap-1.5">
                  <div className="w-4 h-4 rounded-full bg-[#2EE59D] border border-[#18181B] flex items-center justify-center text-[10px] font-black">
                    ✓
                  </div>
                  <span>Tanpa Biaya Cetak Kertas</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-4 h-4 rounded-full bg-[#38BDF8] border border-[#18181B] flex items-center justify-center text-[10px] font-black">
                    ✓
                  </div>
                  <span>QR Pass Check-in Realtime</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-4 h-4 rounded-full bg-[#FFE600] border border-[#18181B] flex items-center justify-center text-[10px] font-black">
                    ✓
                  </div>
                  <span>Keamanan Database RLS</span>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Mockup Card */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-sm">
                {/* Background decorative card */}
                <div className="absolute inset-0 bg-[#FF5D8F] rounded-3xl border-[3px] border-[#18181B] translate-x-3 translate-y-3" />

                {/* Foreground Card */}
                <div className="relative bg-white rounded-3xl border-[3px] border-[#18181B] p-6 shadow-[6px_6px_0px_#18181B] space-y-5">
                  {/* Card Header */}
                  <div className="flex items-center justify-between pb-3 border-b-2 border-[#18181B]">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-[#FF5D8F] border border-[#18181B]" />
                      <div className="w-3 h-3 rounded-full bg-[#FFE600] border border-[#18181B]" />
                      <div className="w-3 h-3 rounded-full bg-[#2EE59D] border border-[#18181B]" />
                    </div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#71717A]">
                      LIVE INVITATION PASS
                    </span>
                  </div>

                  {/* Wedding Info Preview */}
                  <div className="text-center space-y-1">
                    <span className="text-[10px] uppercase tracking-widest text-[#71717A] font-bold">
                      The Wedding Celebration
                    </span>
                    <h3 className="font-display text-2xl font-black text-[#18181B]">
                      Anton &amp; Ayu
                    </h3>
                    <p className="text-xs text-[#52525B] font-medium">
                      Sabtu, 28 November 2026 &bull; Grand Ballroom
                    </p>
                  </div>

                  {/* Tamu Preview Box */}
                  <div className="p-3.5 rounded-2xl bg-[#FFFDF5] border-2 border-[#18181B] shadow-[2px_2px_0px_#18181B] space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase font-bold text-[#71717A]">
                        Kepada Tamu Yth:
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-[#2EE59D] border border-[#18181B] text-[9px] font-black uppercase">
                        Terkonfirmasi Hadir
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-display text-sm font-bold text-[#18181B]">
                          Bapak Bambang Soeprapto
                        </p>
                        <p className="text-[10px] text-[#71717A] font-medium">
                          Kuota: 2 Orang Undangan
                        </p>
                      </div>
                      <div className="w-12 h-12 rounded-xl bg-white border-2 border-[#18181B] flex items-center justify-center font-mono text-[9px] font-bold text-center leading-none p-1">
                        [QR CODE PASS]
                      </div>
                    </div>
                  </div>

                  {/* Quick Feature Toggles */}
                  <div className="grid grid-cols-2 gap-2 text-center text-[10px] font-bold">
                    <div className="p-2 rounded-xl bg-[#DCF8C6] border border-[#18181B]">
                      Doa Privat Terproteksi
                    </div>
                    <div className="p-2 rounded-xl bg-[#FFF9C4] border border-[#18181B]">
                      Amplop Cashless
                    </div>
                  </div>

                  {/* CTA inside mockup */}
                  <Link
                    href="/anton-dan-ayu"
                    className="block w-full py-2.5 rounded-xl bg-[#FFE600] hover:bg-[#FFD700] border-2 border-[#18181B] text-xs font-black text-[#18181B] text-center shadow-[2px_2px_0px_#18181B]"
                  >
                    Buka Halaman Lengkap Undangan &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics & Social Proof */}
      <section className="bg-[#FFE600] py-8 border-b-[3px] border-[#18181B]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="space-y-1">
              <span className="font-display text-2xl sm:text-4xl font-black text-[#18181B]">
                99.9%
              </span>
              <p className="text-xs font-bold text-[#18181B]/80 uppercase tracking-wider">
                Sistem Uptime Realtime
              </p>
            </div>
            <div className="space-y-1">
              <span className="font-display text-2xl sm:text-4xl font-black text-[#18181B]">
                0 Detik
              </span>
              <p className="text-xs font-bold text-[#18181B]/80 uppercase tracking-wider">
                Sinkronisasi RSVP Instan
              </p>
            </div>
            <div className="space-y-1">
              <span className="font-display text-2xl sm:text-4xl font-black text-[#18181B]">
                100%
              </span>
              <p className="text-xs font-bold text-[#18181B]/80 uppercase tracking-wider">
                Eco-Friendly Tanpa Kertas
              </p>
            </div>
            <div className="space-y-1">
              <span className="font-display text-2xl sm:text-4xl font-black text-[#18181B]">
                3 Tema
              </span>
              <p className="text-xs font-bold text-[#18181B]/80 uppercase tracking-wider">
                Pilihan Desain Premium
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Features Grid */}
      <section id="fitur" className="py-16 sm:py-24 border-b-[3px] border-[#18181B]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
          {/* Section Header */}
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <div className="inline-block px-3 py-1 rounded-full bg-[#A78BFA] border-2 border-[#18181B] shadow-[2px_2px_0px_#18181B] text-[10px] font-black uppercase tracking-wider text-[#18181B]">
              Teknologi &amp; Fitur Unggulan
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-black text-[#18181B] tracking-tight">
              Segala Kebutuhan Resepsi Pernikahan dalam Satu Platform
            </h2>
            <p className="text-xs sm:text-sm text-[#52525B] font-medium leading-relaxed">
              Dirancang dengan standar industri teknologi modern untuk memastikan acara sakral Anda berjalan lancar, tertib, dan berkesan.
            </p>
          </div>

          {/* Grid 6 Features */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="p-6 rounded-3xl bg-white border-[3px] border-[#18181B] shadow-[4px_4px_0px_#18181B] hover:translate-x-1 hover:-translate-y-1 transition-transform space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#FFE600] border-2 border-[#18181B] shadow-[2px_2px_0px_#18181B] flex items-center justify-center font-display font-black text-xl">
                01
              </div>
              <h3 className="font-display text-lg font-bold text-[#18181B]">
                Konfirmasi RSVP Berkuota
              </h3>
              <p className="text-xs text-[#52525B] leading-relaxed font-medium">
                Tamu dapat mengonfirmasi kehadiran langsung dari ponsel. Kuota per tamu dapat dibatasi ketat agar kapasitas gedung dan katering tetap presisi.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-6 rounded-3xl bg-white border-[3px] border-[#18181B] shadow-[4px_4px_0px_#18181B] hover:translate-x-1 hover:-translate-y-1 transition-transform space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#2EE59D] border-2 border-[#18181B] shadow-[2px_2px_0px_#18181B] flex items-center justify-center font-display font-black text-xl">
                02
              </div>
              <h3 className="font-display text-lg font-bold text-[#18181B]">
                Tiket QR Check-In Resepsi
              </h3>
              <p className="text-xs text-[#52525B] leading-relaxed font-medium">
                Setiap undangan memiliki kode QR unik. Penerima tamu cukup memindai tiket digital ini untuk check-in instan tanpa antrean buku tamu fisik.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-6 rounded-3xl bg-white border-[3px] border-[#18181B] shadow-[4px_4px_0px_#18181B] hover:translate-x-1 hover:-translate-y-1 transition-transform space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#FF5D8F] border-2 border-[#18181B] shadow-[2px_2px_0px_#18181B] flex items-center justify-center font-display font-black text-xl text-white">
                03
              </div>
              <h3 className="font-display text-lg font-bold text-[#18181B]">
                Buku Tamu Privat &amp; Gated
              </h3>
              <p className="text-xs text-[#52525B] leading-relaxed font-medium">
                Hanya tamu terdaftar yang telah mengisi RSVP yang dapat mengirimkan ucapan doa. Doa tersimpan privat dan aman hanya untuk kedua mempelai.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="p-6 rounded-3xl bg-white border-[3px] border-[#18181B] shadow-[4px_4px_0px_#18181B] hover:translate-x-1 hover:-translate-y-1 transition-transform space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#38BDF8] border-2 border-[#18181B] shadow-[2px_2px_0px_#18181B] flex items-center justify-center font-display font-black text-xl">
                04
              </div>
              <h3 className="font-display text-lg font-bold text-[#18181B]">
                Amplop Digital &amp; Kado
              </h3>
              <p className="text-xs text-[#52525B] leading-relaxed font-medium">
                Memudahkan tamu yang berhalangan hadir untuk mengirim tanda kasih melalui nomor rekening bank atau e-wallet resmi dengan fitur salin instan.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="p-6 rounded-3xl bg-white border-[3px] border-[#18181B] shadow-[4px_4px_0px_#18181B] hover:translate-x-1 hover:-translate-y-1 transition-transform space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#FF9233] border-2 border-[#18181B] shadow-[2px_2px_0px_#18181B] flex items-center justify-center font-display font-black text-xl text-white">
                05
              </div>
              <h3 className="font-display text-lg font-bold text-[#18181B]">
                Peta Lokasi &amp; Countdown
              </h3>
              <p className="text-xs text-[#52525B] leading-relaxed font-medium">
                Hitung mundur waktu akad dan resepsi yang akurat, terintegrasi langsung dengan navigasi penunjuk arah Google Maps ke lokasi gedung.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="p-6 rounded-3xl bg-white border-[3px] border-[#18181B] shadow-[4px_4px_0px_#18181B] hover:translate-x-1 hover:-translate-y-1 transition-transform space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#A78BFA] border-2 border-[#18181B] shadow-[2px_2px_0px_#18181B] flex items-center justify-center font-display font-black text-xl">
                06
              </div>
              <h3 className="font-display text-lg font-bold text-[#18181B]">
                Broadcast WhatsApp Instan
              </h3>
              <p className="text-xs text-[#52525B] leading-relaxed font-medium">
                Dilengkapi generator pesan personal WhatsApp dan preset pilihan kalimat sopan untuk menyebarkan tautan undangan tanpa repot menyalin manual.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Template Theme Showcase */}
      <section id="tema" className="py-16 sm:py-24 bg-[#FFF9E6] border-b-[3px] border-[#18181B]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
          {/* Section Header */}
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <div className="inline-block px-3 py-1 rounded-full bg-[#FFE600] border-2 border-[#18181B] shadow-[2px_2px_0px_#18181B] text-[10px] font-black uppercase tracking-wider text-[#18181B]">
              Koleksi Desain Premium
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-black text-[#18181B] tracking-tight">
              Pilih Gaya Desain yang Mencerminkan Kepribadian Anda
            </h2>
            <p className="text-xs sm:text-sm text-[#52525B] font-medium leading-relaxed">
              Setiap tema dirancang secara presisi untuk kenyamanan membaca di layar gawai dengan responsivitas optimal.
            </p>
          </div>

          {/* Theme Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TEMPLATE_PREVIEWS.map((theme) => (
              <div
                key={theme.id}
                className="bg-white rounded-3xl border-[3px] border-[#18181B] p-6 shadow-[6px_6px_0px_#18181B] flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  {/* Theme Header badge */}
                  <div className="flex items-center justify-between">
                    <span className={`px-2.5 py-1 rounded-xl border-2 border-[#18181B] text-[10px] font-black uppercase ${theme.tagColor}`}>
                      {theme.name}
                    </span>
                    <span className="text-[10px] font-mono font-bold text-[#71717A]">
                      Template Resmi
                    </span>
                  </div>

                  {/* Theme Mockup Visual Window */}
                  <div className="h-40 rounded-2xl border-2 border-[#18181B] bg-[#FFFDF5] p-4 flex flex-col items-center justify-center text-center space-y-2 relative overflow-hidden shadow-inner">
                    <div
                      className="w-12 h-12 rounded-xl border-2 border-[#18181B] flex items-center justify-center font-display font-black text-sm"
                      style={{ backgroundColor: theme.accentColor }}
                    >
                      WM
                    </div>
                    <div>
                      <p className="font-display text-base font-black text-[#18181B]">
                        Anton &amp; Ayu
                      </p>
                      <p className="text-[10px] text-[#71717A] font-semibold">
                        {theme.tagline}
                      </p>
                    </div>
                  </div>

                  {/* Details */}
                  <p className="text-xs text-[#52525B] font-medium leading-relaxed">
                    {theme.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {theme.features.map((feat) => (
                      <span
                        key={feat}
                        className="px-2 py-0.5 rounded-lg bg-[#F4F4F5] border border-[#18181B] text-[9px] font-bold text-[#18181B]"
                      >
                        {feat}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Demo Link */}
                <Link
                  href={theme.demoUrl}
                  className="w-full py-2.5 rounded-xl bg-white hover:bg-[#FFE600] border-2 border-[#18181B] text-xs font-black text-[#18181B] text-center shadow-[2px_2px_0px_#18181B] active:translate-x-0.5 active:translate-y-0.5 transition-colors block"
                >
                  Pratinjau Live Demo &rarr;
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Packages */}
      <section id="paket" className="py-16 sm:py-24 border-b-[3px] border-[#18181B]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
          {/* Section Header */}
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <div className="inline-block px-3 py-1 rounded-full bg-[#2EE59D] border-2 border-[#18181B] shadow-[2px_2px_0px_#18181B] text-[10px] font-black uppercase tracking-wider text-[#18181B]">
              Paket &amp; Investasi Layanan
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-black text-[#18181B] tracking-tight">
              Investasi Transparan Tanpa Biaya Tersembunyi
            </h2>
            <p className="text-xs sm:text-sm text-[#52525B] font-medium leading-relaxed">
              Pilih paket yang paling sesuai dengan skala acara pernikahan Anda. Satu kali bayar untuk masa aktif penuh.
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {PRICING_PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`rounded-3xl border-[3px] border-[#18181B] p-6 sm:p-8 flex flex-col justify-between space-y-6 relative transition-transform ${
                  plan.popular
                    ? "bg-[#FFE600] shadow-[8px_8px_0px_#18181B] -translate-y-2"
                    : "bg-white shadow-[6px_6px_0px_#18181B]"
                }`}
              >
                {/* Popular badge */}
                {plan.badge && (
                  <div className="absolute -top-3.5 right-6 px-3 py-1 rounded-full bg-[#18181B] text-white text-[10px] font-black uppercase tracking-wider border-2 border-[#18181B]">
                    {plan.badge}
                  </div>
                )}

                <div className="space-y-4">
                  {/* Plan Name */}
                  <div>
                    <h3 className="font-display text-xl font-black text-[#18181B]">
                      {plan.name}
                    </h3>
                    <p className="text-xs text-[#52525B] font-medium mt-1">
                      {plan.description}
                    </p>
                  </div>

                  {/* Price */}
                  <div className="pt-2 pb-4 border-b-2 border-[#18181B]/20">
                    <span className="font-display text-3xl sm:text-4xl font-black text-[#18181B]">
                      {plan.price}
                    </span>
                    <span className="text-xs font-bold text-[#71717A] ml-1.5">
                      / {plan.period}
                    </span>
                  </div>

                  {/* Features List */}
                  <div className="space-y-2.5">
                    <span className="block text-[11px] font-black uppercase tracking-wider text-[#18181B]">
                      Fasilitas Termasuk:
                    </span>
                    <ul className="space-y-2 text-xs font-medium text-[#18181B]">
                      {plan.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="w-4 h-4 rounded-full bg-white border border-[#18181B] flex items-center justify-center font-bold text-[9px] shrink-0 mt-0.5">
                            ✓
                          </span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* CTA Button */}
                <a
                  href={`https://wa.me/6281234567890?text=${encodeURIComponent(
                    `Halo Admin WeddingMu, saya tertarik memesan ${plan.name} untuk pernikahan saya.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full py-3.5 rounded-2xl border-2 border-[#18181B] text-xs font-black text-center shadow-[3px_3px_0px_#18181B] active:translate-x-0.5 active:translate-y-0.5 transition-all block ${
                    plan.popular
                      ? "bg-[#18181B] text-white hover:bg-zinc-800"
                      : "bg-[#FFE600] text-[#18181B] hover:bg-[#FFD700]"
                  }`}
                >
                  {plan.ctaLabel}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works / Workflow */}
      <section className="py-16 sm:py-24 bg-[#F4F4F5] border-b-[3px] border-[#18181B]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <div className="inline-block px-3 py-1 rounded-full bg-[#38BDF8] border-2 border-[#18181B] shadow-[2px_2px_0px_#18181B] text-[10px] font-black uppercase tracking-wider text-[#18181B]">
              Alur Penggunaan Mudah
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-black text-[#18181B] tracking-tight">
              4 Langkah Cepat Menuju Hari Bahagia
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-3xl bg-white border-[3px] border-[#18181B] shadow-[4px_4px_0px_#18181B] space-y-3">
              <span className="font-display text-3xl font-black text-[#FFE600] block">01</span>
              <h3 className="font-display text-base font-bold text-[#18181B]">Pilih Paket &amp; Tema</h3>
              <p className="text-xs text-[#52525B] font-medium leading-relaxed">
                Tentukan paket lisensi dan gaya desain visual yang cocok untuk konsep pernikahan Anda.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-white border-[3px] border-[#18181B] shadow-[4px_4px_0px_#18181B] space-y-3">
              <span className="font-display text-3xl font-black text-[#38BDF8] block">02</span>
              <h3 className="font-display text-base font-bold text-[#18181B]">Lengkapi Data Acara</h3>
              <p className="text-xs text-[#52525B] font-medium leading-relaxed">
                Masuk ke Portal Mempelai untuk mengisi foto galeri, nomor rekening, dan daftar nama tamu.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-white border-[3px] border-[#18181B] shadow-[4px_4px_0px_#18181B] space-y-3">
              <span className="font-display text-3xl font-black text-[#2EE59D] block">03</span>
              <h3 className="font-display text-base font-bold text-[#18181B]">Sebar via WhatsApp</h3>
              <p className="text-xs text-[#52525B] font-medium leading-relaxed">
                Kirim pesan personal dengan 1-klik melalui template WhatsApp cerdas yang telah kami sediakan.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-white border-[3px] border-[#18181B] shadow-[4px_4px_0px_#18181B] space-y-3">
              <span className="font-display text-3xl font-black text-[#FF5D8F] block">04</span>
              <h3 className="font-display text-base font-bold text-[#18181B]">Pantau Realtime di Hari H</h3>
              <p className="text-xs text-[#52525B] font-medium leading-relaxed">
                Penerima tamu memindai QR Code tamu dan sistem mencatat kehadiran secara akurat tanpa antrean.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-16 sm:py-24 border-b-[3px] border-[#18181B]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="text-center space-y-3">
            <div className="inline-block px-3 py-1 rounded-full bg-[#FFE600] border-2 border-[#18181B] shadow-[2px_2px_0px_#18181B] text-[10px] font-black uppercase tracking-wider text-[#18181B]">
              Tanya Jawab
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-black text-[#18181B] tracking-tight">
              Pertanyaan yang Sering Diajukan
            </h2>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div
                  key={index}
                  className="rounded-2xl border-2 border-[#18181B] bg-white shadow-[3px_3px_0px_#18181B] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(index)}
                    className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 font-display text-sm sm:text-base font-bold text-[#18181B] hover:bg-[#FFFDF5] cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <span className="w-6 h-6 rounded-full border-2 border-[#18181B] bg-[#FFE600] flex items-center justify-center text-xs font-black shrink-0">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="p-4 sm:p-5 pt-0 border-t border-[#18181B]/10 text-xs sm:text-sm text-[#52525B] font-medium leading-relaxed bg-[#FFFDF5]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Live Demo Banner CTA */}
      <section id="demo" className="py-16 sm:py-20 bg-[#2EE59D] border-b-[3px] border-[#18181B]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-6">
          <h2 className="font-display text-3xl sm:text-5xl font-black text-[#18181B] tracking-tight">
            Ingin Mencoba Langsung Pengalaman Tamu?
          </h2>
          <p className="text-sm sm:text-base text-[#18181B]/80 font-medium max-w-xl mx-auto leading-relaxed">
            Rasakan interaktivitas fitur amplop kado, peta rute, hingga buku tamu privat pada halaman undangan contoh kami.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              href="/anton-dan-ayu"
              className="w-full sm:w-auto py-3.5 px-8 rounded-2xl bg-[#18181B] hover:bg-zinc-800 text-white text-sm font-black shadow-[4px_4px_0px_#FFE600] active:translate-x-0.5 active:translate-y-0.5 transition-all text-center"
            >
              Buka Live Demo Anton &amp; Ayu
            </Link>
            <Link
              href="/admin/login"
              className="w-full sm:w-auto py-3.5 px-8 rounded-2xl bg-white hover:bg-[#FFFDF5] border-2 border-[#18181B] text-[#18181B] text-sm font-black shadow-[4px_4px_0px_#18181B] active:translate-x-0.5 active:translate-y-0.5 transition-all text-center"
            >
              Masuk Portal Dashboard
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#18181B] text-white py-12 border-t-[3px] border-[#18181B]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-zinc-800 text-center md:text-left">
            <div className="space-y-1">
              <span className="font-display text-2xl font-black tracking-tight text-[#FFE600]">
                WeddingMu Platform
              </span>
              <p className="text-xs text-zinc-400 font-medium">
                Solusi Cerdas &amp; Eksklusif Undangan Pernikahan Digital Masa Kini
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-bold text-zinc-300">
              <a href="#fitur" className="hover:text-[#FFE600] transition-colors">
                Fitur
              </a>
              <a href="#tema" className="hover:text-[#FFE600] transition-colors">
                Tema
              </a>
              <a href="#paket" className="hover:text-[#FFE600] transition-colors">
                Paket
              </a>
              <Link href="/anton-dan-ayu" className="hover:text-[#FFE600] transition-colors">
                Live Demo
              </Link>
              <Link href="/admin/login" className="hover:text-[#FFE600] transition-colors">
                Portal Admin
              </Link>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 font-medium text-center sm:text-left">
            <p>
              &copy; {new Date().getFullYear()} WeddingMu. Dikembangkan oleh{" "}
              <strong className="text-zinc-300 font-bold">Donald Terrifortino</strong> untuk Uji Kompetensi Keahlian (UKK) Rekayasa Perangkat Lunak.
            </p>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#2EE59D]" />
              <span className="text-zinc-400 font-mono text-[11px]">System Status: Operational</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
