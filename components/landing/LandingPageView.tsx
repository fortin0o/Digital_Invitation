"use client";

import React, { useState } from "react";
import Link from "next/link";
import type { UndanganData } from "@/lib/guestInvitation";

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
    tagline: "Bold & Berkarakter",
    description: "Kontras garis tegas, bayangan solid, dan tipografi modern yang enerjik.",
    accentColor: "#FFE600",
    tagColor: "bg-[#FFE600]",
  },
  {
    id: "elegant",
    name: "Elegant Luxury",
    tagline: "Floral & Berkelas",
    description: "Sentuhan ornamen floral klasik, aksen emas lembut, dan tipografi serif anggun.",
    accentColor: "#E2C799",
    tagColor: "bg-[#F5E8D0]",
  },
  {
    id: "minimalist",
    name: "Modern Minimalist",
    tagline: "Clean & Tenang",
    description: "Estetika minimalis dengan palet earth-tone hangat dan tata letak lapang.",
    accentColor: "#D4C7B5",
    tagColor: "bg-[#EAE4DC]",
  },
];

const FAQS = [
  {
    question: "Apakah tamu undangan perlu mengunduh aplikasi khusus?",
    answer: "Tidak. Undangan berbasis web dan dapat langsung dibuka di browser ponsel melalui tautan WhatsApp personal tanpa instalasi apapun.",
  },
  {
    question: "Bagaimana cara kerja tiket QR Code saat resepsi?",
    answer: "Setiap tamu undangan memiliki kode QR pass unik. Penerima tamu cukup memindai QR Code tersebut untuk konfirmasi kehadiran instan tanpa antrean buku tamu fisik.",
  },
  {
    question: "Apakah data pengantin dan tamu terjamin keamanannya?",
    answer: "Ya. Sistem menggunakan Row Level Security (RLS) PostgreSQL. Buku tamu dan doa dikunci secara privat sehingga hanya kedua mempelai yang dapat membacanya.",
  },
  {
    question: "Apakah kami dapat mengubah informasi acara setelah memesan?",
    answer: "Ya. Melalui Portal Mempelai, Anda dapat memperbarui foto, waktu dan lokasi, nomor rekening kado, nama orang tua, serta daftar tamu kapan saja.",
  },
];

interface LandingPageViewProps {
  demoEvent?: UndanganData | null;
}

export default function LandingPageView({ demoEvent }: LandingPageViewProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const demoSlug = demoEvent?.slug || "anton-dan-ayu";
  const demoHref = `/${demoSlug}`;
  const demoCoupleShort =
    demoEvent?.nama_pria && demoEvent?.nama_wanita
      ? `${demoEvent.nama_pria.trim().split(" ")[0]} & ${demoEvent.nama_wanita.trim().split(" ")[0]}`
      : "Anton & Ayu";
  const demoDateVenue = (() => {
    const venue = demoEvent?.tempat ? ` • ${demoEvent.tempat.split(",")[0]}` : " • Grand Ballroom";
    if (!demoEvent?.tgl_acara) return `Sabtu, 28 November 2026${venue}`;
    try {
      const d = new Date(demoEvent.tgl_acara);
      if (isNaN(d.getTime())) return `Sabtu, 28 November 2026${venue}`;
      return (
        new Intl.DateTimeFormat("id-ID", {
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric",
        }).format(d) + venue
      );
    } catch {
      return `Sabtu, 28 November 2026${venue}`;
    }
  })();

  const toggleFaq = (index: number) => {
    setActiveFaq((prev) => (prev === index ? null : index));
  };

  return (
    <div className="min-h-screen bg-[#FFFDF5] text-[#18181B] flex flex-col font-sans selection:bg-[#FFE600] selection:text-[#18181B]">
      {/* Top Banner Notice - 8pt vertical spacing (py-2 = 8px) */}
      <div className="bg-[#18181B] text-[#FFFDF5] text-xs py-2 px-4 text-center font-bold tracking-wide border-b-2 border-[#18181B]">
        Platform Undangan Digital Komersial &bull; UKK Rekayasa Perangkat Lunak 2026
      </div>

      {/* Sticky Navigation Bar - Height 64px (h-16, multiple of 8) */}
      <header className="sticky top-0 z-40 bg-[#FFFDF5]/90 backdrop-blur-md border-b-[3px] border-[#18181B]">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          {/* Logo & Brand */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-8 h-8 rounded-xl bg-[#FFE600] border-2 border-[#18181B] shadow-[2px_2px_0px_#18181B] flex items-center justify-center font-display font-black text-sm text-[#18181B]">
              W
            </div>
            <div className="flex flex-col">
              <span className="font-display text-base font-black tracking-tight leading-none text-[#18181B]">
                WeddingMu
              </span>
              <span className="text-[10px] font-mono font-bold text-[#71717A] tracking-wider uppercase mt-1">
                Digital Platform
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links - 8pt gap rhythm (gap-6 = 24px) */}
          <nav className="hidden md:flex items-center gap-6 text-xs font-bold uppercase tracking-wider text-[#18181B]">
            <a href="#fitur" className="hover:text-[#FF5D8F] transition-colors">
              Fitur
            </a>
            <a href="#tema" className="hover:text-[#FF5D8F] transition-colors">
              Tema Desain
            </a>
            <a href="#paket" className="hover:text-[#FF5D8F] transition-colors">
              Paket Harga
            </a>
            <a href="#faq" className="hover:text-[#FF5D8F] transition-colors">
              FAQ
            </a>
          </nav>

          {/* Single Clear CTA Button */}
          <div className="hidden sm:flex items-center">
            <a
              href="#paket"
              className="py-2 px-4 rounded-xl border-2 border-[#18181B] bg-[#FFE600] hover:bg-[#FFD700] text-xs font-black text-[#18181B] shadow-[2px_2px_0px_#18181B] active:translate-x-0.5 active:translate-y-0.5 transition-all"
            >
              Pesan Sekarang
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-8 h-8 rounded-xl border-2 border-[#18181B] bg-white shadow-[2px_2px_0px_#18181B] flex flex-col items-center justify-center gap-1 cursor-pointer"
            aria-label="Toggle Navigation Menu"
          >
            <span
              className={`w-4 h-0.5 bg-[#18181B] transition-all ${
                mobileMenuOpen ? "rotate-45 translate-y-1.5" : ""
              }`}
            />
            <span
              className={`w-4 h-0.5 bg-[#18181B] transition-all ${
                mobileMenuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`w-4 h-0.5 bg-[#18181B] transition-all ${
                mobileMenuOpen ? "-rotate-45 -translate-y-1.5" : ""
              }`}
            />
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t-2 border-[#18181B] bg-[#FFFDF5] p-4 space-y-4 shadow-lg animate-in fade-in">
            <nav className="flex flex-col space-y-2 text-xs font-bold uppercase tracking-wider text-[#18181B]">
              <a
                href="#fitur"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 hover:text-[#FF5D8F]"
              >
                Fitur
              </a>
              <a
                href="#tema"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 hover:text-[#FF5D8F]"
              >
                Tema Desain
              </a>
              <a
                href="#paket"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 hover:text-[#FF5D8F]"
              >
                Paket Harga
              </a>
              <a
                href="#faq"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 hover:text-[#FF5D8F]"
              >
                FAQ
              </a>
            </nav>
            <div className="pt-2 border-t border-[#18181B]/20">
              <a
                href="#paket"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-2 text-center rounded-xl border-2 border-[#18181B] bg-[#FFE600] text-xs font-black shadow-[2px_2px_0px_#18181B] block"
              >
                Pesan Sekarang
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section - 8pt rhythm (py-16 = 64px, py-24 = 96px) */}
      <section className="relative overflow-hidden py-16 sm:py-24 border-b-[3px] border-[#18181B]">
        <div className="absolute inset-0 neo-bg-pattern opacity-30 pointer-events-none" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Value Prop */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 py-1 px-3 rounded-full bg-[#FFE600] border-2 border-[#18181B] shadow-[2px_2px_0px_#18181B] text-[10px] font-black uppercase tracking-wider">
                Platform Undangan Digital SaaS &bull; Versi 2.0
              </div>

              {/* Title */}
              <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-black text-[#18181B] tracking-tight leading-[1.08]">
                Undangan Pernikahan Digital{" "}
                <span className="bg-[#38BDF8] px-2 py-1 border-2 border-[#18181B] shadow-[3px_3px_0px_#18181B] inline-block mt-1 sm:mt-0">
                  Eksklusif &amp; Cerdas
                </span>
              </h1>

              {/* Description */}
              <p className="text-sm sm:text-base text-[#52525B] font-medium leading-relaxed max-w-xl mx-auto lg:mx-0">
                Solusi modern untuk calon pengantin dan event organizer: RSVP realtime berkuota, tiket pass QR check-in resepsi, amplop digital, buku tamu privat, dan multi-desain elegan tanpa batasan cetak kertas.
              </p>

              {/* Primary Call to Action */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <Link
                  href={demoHref}
                  className="w-full sm:w-auto py-3 px-6 rounded-2xl bg-[#FFE600] hover:bg-[#FFD700] border-2 border-[#18181B] text-xs font-black text-[#18181B] shadow-[3px_3px_0px_#18181B] active:translate-x-0.5 active:translate-y-0.5 transition-all inline-flex items-center justify-center gap-2"
                >
                  <span>Buka Live Demo Undangan</span>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Link>

                <a
                  href="#paket"
                  className="w-full sm:w-auto py-3 px-6 rounded-2xl bg-white hover:bg-[#F4F4F5] border-2 border-[#18181B] text-xs font-bold text-[#18181B] shadow-[3px_3px_0px_#18181B] active:translate-x-0.5 active:translate-y-0.5 transition-all text-center"
                >
                  Lihat Pilihan Paket
                </a>
              </div>

              {/* Key Highlights (8pt rhythm) */}
              <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-y-2 gap-x-6 text-xs font-bold text-[#71717A]">
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full bg-[#2EE59D] border border-[#18181B] flex items-center justify-center text-[10px] font-black">
                    ✓
                  </span>
                  <span>Paperless Eco-Friendly</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full bg-[#38BDF8] border border-[#18181B] flex items-center justify-center text-[10px] font-black">
                    ✓
                  </span>
                  <span>Fast QR Check-in</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full bg-[#FFE600] border border-[#18181B] flex items-center justify-center text-[10px] font-black">
                    ✓
                  </span>
                  <span>Buku Tamu Privat</span>
                </div>
              </div>
            </div>

            {/* Right Column: Single Sleek Mockup Card */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-sm">
                {/* Clean background shadow offset */}
                <div className="absolute inset-0 bg-[#FF5D8F] rounded-3xl border-[3px] border-[#18181B] translate-x-2 translate-y-2" />

                {/* Foreground Card */}
                <div className="relative bg-white rounded-3xl border-[3px] border-[#18181B] p-6 shadow-[4px_4px_0px_#18181B] space-y-4">
                  <div className="flex items-center justify-between pb-2 border-b-2 border-[#18181B]">
                    <div className="flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded-full bg-[#FF5D8F] border border-[#18181B]" />
                      <span className="w-3 h-3 rounded-full bg-[#FFE600] border border-[#18181B]" />
                      <span className="w-3 h-3 rounded-full bg-[#2EE59D] border border-[#18181B]" />
                    </div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#71717A]">
                      LIVE INVITATION PASS
                    </span>
                  </div>

                  <div className="text-center space-y-1">
                    <span className="text-[10px] uppercase tracking-widest text-[#71717A] font-bold">
                      The Wedding Celebration
                    </span>
                    <h3 className="font-display text-2xl font-black text-[#18181B]">
                      {demoCoupleShort}
                    </h3>
                    <p className="text-xs text-[#52525B] font-medium">
                      {demoDateVenue}
                    </p>
                  </div>

                  {/* Clean Guest Detail Box */}
                  <div className="p-3 rounded-2xl bg-[#FFFDF5] border-2 border-[#18181B] flex items-center justify-between gap-3">
                    <div className="space-y-0.5">
                      <span className="px-2 py-0.5 rounded-full bg-[#2EE59D] border border-[#18181B] text-[9px] font-black uppercase">
                        Terkonfirmasi Hadir
                      </span>
                      <p className="font-display text-xs font-bold text-[#18181B] pt-1">
                        Bapak Bambang Soeprapto
                      </p>
                      <p className="text-[10px] text-[#71717A] font-medium">
                        Kuota: 2 Orang Tamu
                      </p>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-white border-2 border-[#18181B] flex items-center justify-center font-mono text-[8px] font-bold text-center shrink-0">
                      [QR PASS]
                    </div>
                  </div>

                  <Link
                    href={demoHref}
                    className="block w-full py-2.5 rounded-xl bg-[#FFE600] hover:bg-[#FFD700] border-2 border-[#18181B] text-xs font-black text-[#18181B] text-center shadow-[2px_2px_0px_#18181B]"
                  >
                    Buka Halaman Undangan Lengkap &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Row - Simple 8pt spacing without redundant heavy cards */}
      <section className="bg-[#FFE600] py-6 border-b-[3px] border-[#18181B]">
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="space-y-1">
              <span className="font-display text-2xl sm:text-3xl font-black text-[#18181B]">
                99.9%
              </span>
              <p className="text-[11px] font-bold text-[#18181B]/80 uppercase tracking-wider">
                Uptime Realtime
              </p>
            </div>
            <div className="space-y-1">
              <span className="font-display text-2xl sm:text-3xl font-black text-[#18181B]">
                0 Detik
              </span>
              <p className="text-[11px] font-bold text-[#18181B]/80 uppercase tracking-wider">
                Sinkronisasi RSVP
              </p>
            </div>
            <div className="space-y-1">
              <span className="font-display text-2xl sm:text-3xl font-black text-[#18181B]">
                100%
              </span>
              <p className="text-[11px] font-bold text-[#18181B]/80 uppercase tracking-wider">
                Paperless Hijau
              </p>
            </div>
            <div className="space-y-1">
              <span className="font-display text-2xl sm:text-3xl font-black text-[#18181B]">
                3 Tema
              </span>
              <p className="text-[11px] font-bold text-[#18181B]/80 uppercase tracking-wider">
                Pilihan Desain
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Features - 4 Consolidated High-Impact Pillars (Rule of Eights) */}
      <section id="fitur" className="py-16 sm:py-24 border-b-[3px] border-[#18181B]">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 space-y-12">
          {/* Section Header */}
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <div className="inline-block px-3 py-1 rounded-full bg-[#A78BFA] border-2 border-[#18181B] shadow-[2px_2px_0px_#18181B] text-[10px] font-black uppercase tracking-wider text-[#18181B]">
              Fitur Unggulan
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-black text-[#18181B] tracking-tight">
              Teknologi Cerdas untuk Momen Sakral
            </h2>
            <p className="text-xs sm:text-sm text-[#52525B] font-medium leading-relaxed">
              Dirancang dengan standar industri teknologi modern untuk memastikan acara resepsi Anda tertib, rapi, dan berkesan.
            </p>
          </div>

          {/* 4 Core Pillars Grid (2x2) following 8pt rhythm */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Feature 1 */}
            <div className="p-6 rounded-3xl bg-white border-[3px] border-[#18181B] shadow-[4px_4px_0px_#18181B] space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#FFE600] border-2 border-[#18181B] flex items-center justify-center font-display font-black text-sm">
                01
              </div>
              <h3 className="font-display text-base font-bold text-[#18181B]">
                RSVP &amp; Manajemen Kuota Tamu
              </h3>
              <p className="text-xs text-[#52525B] leading-relaxed font-medium">
                Tamu mengonfirmasi kehadiran langsung secara realtime. Kuota per tamu dapat dibatasi ketat agar kapasitas gedung dan porsi katering tetap presisi.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-6 rounded-3xl bg-white border-[3px] border-[#18181B] shadow-[4px_4px_0px_#18181B] space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#2EE59D] border-2 border-[#18181B] flex items-center justify-center font-display font-black text-sm">
                02
              </div>
              <h3 className="font-display text-base font-bold text-[#18181B]">
                Tiket Fast QR Check-In Resepsi
              </h3>
              <p className="text-xs text-[#52525B] leading-relaxed font-medium">
                Setiap tamu memiliki tiket pass digital dengan kode QR unik. Penerima tamu cukup memindai tiket untuk pencatatan kehadiran instan tanpa antrean.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-6 rounded-3xl bg-white border-[3px] border-[#18181B] shadow-[4px_4px_0px_#18181B] space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#FF5D8F] text-white border-2 border-[#18181B] flex items-center justify-center font-display font-black text-sm">
                03
              </div>
              <h3 className="font-display text-base font-bold text-[#18181B]">
                Buku Tamu &amp; Doa Restu Privat
              </h3>
              <p className="text-xs text-[#52525B] leading-relaxed font-medium">
                Hanya tamu terdaftar yang telah mengisi RSVP yang dapat mengirim ucapan. Doa tersimpan aman dan terproteksi khusus untuk kedua mempelai.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="p-6 rounded-3xl bg-white border-[3px] border-[#18181B] shadow-[4px_4px_0px_#18181B] space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#38BDF8] border-2 border-[#18181B] flex items-center justify-center font-display font-black text-sm">
                04
              </div>
              <h3 className="font-display text-base font-bold text-[#18181B]">
                Amplop Digital &amp; Navigasi Maps
              </h3>
              <p className="text-xs text-[#52525B] leading-relaxed font-medium">
                Kemudahan tanda kasih cashless dengan salin nomor rekening satu-klik, hitung mundur waktu acara, dan penunjuk rute navigasi Google Maps.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Template Theme Showcase - Clean Side-by-Side without repetitive buttons */}
      <section id="tema" className="py-16 sm:py-24 bg-[#FFF9E6] border-b-[3px] border-[#18181B]">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 space-y-12">
          {/* Section Header */}
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <div className="inline-block px-3 py-1 rounded-full bg-[#FFE600] border-2 border-[#18181B] shadow-[2px_2px_0px_#18181B] text-[10px] font-black uppercase tracking-wider text-[#18181B]">
              Pilihan Desain
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-black text-[#18181B] tracking-tight">
              3 Karakter Desain Visual Premium
            </h2>
            <p className="text-xs sm:text-sm text-[#52525B] font-medium leading-relaxed">
              Dapat diganti kapan saja melalui CMS Mempelai sesuai konsep resepsi pernikahan Anda.
            </p>
          </div>

          {/* Theme Display Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TEMPLATE_PREVIEWS.map((theme) => (
              <div
                key={theme.id}
                className="bg-white rounded-3xl border-[3px] border-[#18181B] p-6 shadow-[4px_4px_0px_#18181B] flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className={`px-2 py-0.5 rounded-lg border-2 border-[#18181B] text-[10px] font-black uppercase ${theme.tagColor}`}>
                      {theme.name}
                    </span>
                    <span className="text-[10px] font-mono font-bold text-[#71717A]">
                      Template
                    </span>
                  </div>

                  <div className="h-32 rounded-2xl border-2 border-[#18181B] bg-[#FFFDF5] p-4 flex flex-col items-center justify-center text-center space-y-1">
                    <div
                      className="w-8 h-8 rounded-lg border-2 border-[#18181B] flex items-center justify-center font-display font-black text-xs"
                      style={{ backgroundColor: theme.accentColor }}
                    >
                      WM
                    </div>
                    <p className="font-display text-sm font-black text-[#18181B]">
                      {demoCoupleShort}
                    </p>
                    <p className="text-[10px] text-[#71717A] font-semibold">
                      {theme.tagline}
                    </p>
                  </div>

                  <p className="text-xs text-[#52525B] font-medium leading-relaxed">
                    {theme.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Single Unified Action for Themes */}
          <div className="text-center pt-2">
            <Link
              href={demoHref}
              className="py-3 px-6 rounded-2xl bg-white hover:bg-[#FFE600] border-2 border-[#18181B] text-xs font-black text-[#18181B] shadow-[3px_3px_0px_#18181B] active:translate-x-0.5 active:translate-y-0.5 transition-all inline-flex items-center gap-2"
            >
              <span>Buka Demo Undangan Langsung</span>
              <span>&rarr;</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Pricing Packages - Strict 8pt Rhythm */}
      <section id="paket" className="py-16 sm:py-24 border-b-[3px] border-[#18181B]">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 space-y-12">
          {/* Section Header */}
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <div className="inline-block px-3 py-1 rounded-full bg-[#2EE59D] border-2 border-[#18181B] shadow-[2px_2px_0px_#18181B] text-[10px] font-black uppercase tracking-wider text-[#18181B]">
              Paket Layanan
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-black text-[#18181B] tracking-tight">
              Investasi Transparan Tanpa Biaya Tersembunyi
            </h2>
            <p className="text-xs sm:text-sm text-[#52525B] font-medium leading-relaxed">
              Satu kali bayar untuk masa aktif penuh sesuai kebutuhan kapasitas tamu Anda.
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {PRICING_PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`rounded-3xl border-[3px] border-[#18181B] p-6 flex flex-col justify-between space-y-6 relative ${
                  plan.popular
                    ? "bg-[#FFE600] shadow-[6px_6px_0px_#18181B] md:-translate-y-2"
                    : "bg-white shadow-[4px_4px_0px_#18181B]"
                }`}
              >
                {plan.badge && (
                  <div className="absolute -top-3 right-6 px-3 py-0.5 rounded-full bg-[#18181B] text-white text-[10px] font-black uppercase tracking-wider border-2 border-[#18181B]">
                    {plan.badge}
                  </div>
                )}

                <div className="space-y-4">
                  <div>
                    <h3 className="font-display text-lg font-black text-[#18181B]">
                      {plan.name}
                    </h3>
                    <p className="text-xs text-[#52525B] font-medium mt-1">
                      {plan.description}
                    </p>
                  </div>

                  <div className="pt-2 pb-4 border-b-2 border-[#18181B]/20">
                    <span className="font-display text-3xl font-black text-[#18181B]">
                      {plan.price}
                    </span>
                    <span className="text-xs font-bold text-[#71717A] ml-1">
                      / {plan.period}
                    </span>
                  </div>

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

                <a
                  href={`https://wa.me/6281234567890?text=${encodeURIComponent(
                    `Halo Admin WeddingMu, saya tertarik memesan ${plan.name} untuk pernikahan saya.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full py-3 rounded-2xl border-2 border-[#18181B] text-xs font-black text-center shadow-[2px_2px_0px_#18181B] active:translate-x-0.5 active:translate-y-0.5 transition-all block ${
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

      {/* FAQ Section - Clean Accordion without bulky cards */}
      <section id="faq" className="py-16 sm:py-24 border-b-[3px] border-[#18181B]">
        <div className="max-w-3xl mx-auto px-4 sm:px-8 space-y-8">
          <div className="text-center space-y-2">
            <div className="inline-block px-3 py-1 rounded-full bg-[#FFE600] border-2 border-[#18181B] shadow-[2px_2px_0px_#18181B] text-[10px] font-black uppercase tracking-wider text-[#18181B]">
              Tanya Jawab
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-black text-[#18181B] tracking-tight">
              Pertanyaan yang Sering Diajukan
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div
                  key={index}
                  className="rounded-2xl border-2 border-[#18181B] bg-white shadow-[2px_2px_0px_#18181B] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(index)}
                    className="w-full p-4 text-left flex items-center justify-between gap-4 font-display text-xs sm:text-sm font-bold text-[#18181B] hover:bg-[#FFFDF5] cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <span className="w-5 h-5 rounded-full border border-[#18181B] bg-[#FFE600] flex items-center justify-center text-xs font-black shrink-0">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="p-4 pt-0 border-t border-[#18181B]/10 text-xs text-[#52525B] font-medium leading-relaxed bg-[#FFFDF5]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer - Clean & Professional with Hidden Access Trigger */}
      <footer className="bg-[#18181B] text-white py-12 border-t-[3px] border-[#18181B]">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 space-y-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-zinc-800 text-center md:text-left">
            <div className="space-y-1">
              <span className="font-display text-xl font-black tracking-tight text-[#FFE600]">
                WeddingMu Platform
              </span>
              <p className="text-xs text-zinc-400 font-medium">
                Solusi Cerdas &amp; Eksklusif Undangan Pernikahan Digital Masa Kini
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-bold text-zinc-300">
              <a href="#fitur" className="hover:text-[#FFE600] transition-colors">
                Fitur
              </a>
              <a href="#tema" className="hover:text-[#FFE600] transition-colors">
                Tema Desain
              </a>
              <a href="#paket" className="hover:text-[#FFE600] transition-colors">
                Paket Harga
              </a>
              <Link href={demoHref} className="hover:text-[#FFE600] transition-colors">
                Live Demo
              </Link>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 font-medium text-center sm:text-left">
            <p>
              &copy; {new Date().getFullYear()} WeddingMu. Dikembangkan oleh{" "}
              <strong className="text-zinc-300 font-bold">Donald Terrifortino</strong> untuk Uji Kompetensi Keahlian (UKK) Rekayasa Perangkat Lunak.
            </p>
            {/* Discreet Hidden Button for Admin & Mempelai */}
            <Link
              href="/admin?key=portal"
              className="flex items-center gap-2 text-zinc-500 hover:text-zinc-400 font-mono text-[11px] transition-colors cursor-default select-none"
              title="Operational Status"
            >
              <span className="w-2 h-2 rounded-full bg-[#2EE59D]" />
              <span>System Status: Operational</span>
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
