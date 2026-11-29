import React from "react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "404 - Halaman Tidak Ditemukan | WeddingMu",
  description: "Halaman yang Anda tuju tidak ditemukan atau tidak tersedia.",
};

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#FFFDF5] text-[#18181B] flex flex-col items-center justify-center p-4 font-sans relative overflow-hidden selection:bg-[#FFE600]">
      {/* Background Pattern */}
      <div className="absolute inset-0 neo-bg-pattern opacity-20 pointer-events-none" />

      {/* Main Card */}
      <div className="relative z-10 w-full max-w-md bg-white rounded-3xl border-[3px] border-[#18181B] p-8 shadow-[8px_8px_0px_#18181B] text-center space-y-6">
        {/* Top Decorative Tag */}
        <div className="flex items-center justify-between pb-4 border-b-2 border-[#18181B]/10">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#FF5D8F] border border-[#18181B]" />
            <span className="w-3 h-3 rounded-full bg-[#FFE600] border border-[#18181B]" />
            <span className="w-3 h-3 rounded-full bg-[#2EE59D] border border-[#18181B]" />
          </div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#71717A]">
            ERROR CODE 404
          </span>
        </div>

        {/* Big 404 Display */}
        <div className="space-y-2">
          <div className="inline-block px-4 py-2 rounded-2xl bg-[#FFE600] border-2 border-[#18181B] shadow-[2px_2px_0px_#18181B]">
            <span className="font-display text-5xl sm:text-6xl font-black text-[#18181B] tracking-tight">
              404
            </span>
          </div>
          <h1 className="font-display text-xl sm:text-2xl font-black text-[#18181B] pt-2">
            Halaman Tidak Ditemukan
          </h1>
          <p className="text-xs sm:text-sm text-[#52525B] font-medium leading-relaxed max-w-xs mx-auto">
            Maaf, tautan atau alamat yang Anda tuju tidak tersedia, telah dipindahkan, atau tidak dapat diakses untuk umum.
          </p>
        </div>

        {/* Action Button - 8pt button sizing (py-3 = 12px, px-6 = 24px) */}
        <div className="pt-2">
          <Link
            href="/"
            className="w-full py-3 px-6 rounded-2xl bg-[#FFE600] hover:bg-[#FFD700] border-2 border-[#18181B] text-xs font-black text-[#18181B] shadow-[2px_2px_0px_#18181B] active:translate-x-0.5 active:translate-y-0.5 transition-all inline-flex items-center justify-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span>Kembali ke Beranda Utama</span>
          </Link>
        </div>

        {/* Footer info inside card */}
        <p className="text-[10px] font-mono font-bold text-[#71717A] uppercase tracking-wider pt-2 border-t border-[#18181B]/10">
          WeddingMu Digital Platform &bull; UKK 2026
        </p>
      </div>
    </div>
  );
}
