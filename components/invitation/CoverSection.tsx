"use client";

import React, { useState } from "react";
import NeoSticker from "@/components/ui/NeoSticker";
import NeoDivider from "@/components/ui/NeoDivider";
import { UndanganData } from "@/lib/guestInvitation";

interface CoverSectionProps {
  guestName?: string;
  onOpen: () => void;
  isOpen: boolean;
  undangan?: UndanganData | null;
}

export default function CoverSection({
  guestName = "Sahabat & Keluarga Tercinta",
  onOpen,
  isOpen,
  undangan,
}: CoverSectionProps) {
  const [isOpening, setIsOpening] = useState(false);

  const coupleShortPria = undangan?.nama_pria ? undangan.nama_pria.trim().split(" ")[0] : "Arya";
  const coupleShortWanita = undangan?.nama_wanita ? undangan.nama_wanita.trim().split(" ")[0] : "Sekar";
  const coupleFull =
    undangan?.nama_pria && undangan?.nama_wanita
      ? `${undangan.nama_pria} & ${undangan.nama_wanita}`
      : "Arya Suryo Wicaksono & Sekar Arum Kinanti";

  const formattedDate = (() => {
    if (!undangan?.tgl_acara) return "Sabtu, 14 Nov 2026 • Surakarta";
    try {
      const d = new Date(undangan.tgl_acara);
      if (isNaN(d.getTime())) return "Sabtu, 14 Nov 2026 • Surakarta";
      const venueCity = undangan.tempat ? ` • ${undangan.tempat.split(",")[0]}` : "";
      return (
        new Intl.DateTimeFormat("id-ID", {
          weekday: "long",
          day: "numeric",
          month: "short",
          year: "numeric",
        }).format(d) + venueCity
      );
    } catch {
      return "Sabtu, 14 Nov 2026 • Surakarta";
    }
  })();

  const stickerDate = (() => {
    if (!undangan?.tgl_acara) return "14 NOV 2026";
    try {
      const d = new Date(undangan.tgl_acara);
      if (isNaN(d.getTime())) return "14 NOV 2026";
      return new Intl.DateTimeFormat("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
        .format(d)
        .toUpperCase();
    } catch {
      return "14 NOV 2026";
    }
  })();

  const currentTheme = undangan?.tema_undangan || "neobrutalism";
  const coverThemeStyles = {
    neobrutalism: {
      card: "bg-white border-[3px] border-[#18181B] shadow-[6px_6px_0px_#18181B] sm:shadow-[8px_8px_0px_#18181B]",
      dateBadge: "bg-[#38BDF8]",
      btn: "bg-[#FFE600] hover:bg-[#FFD700] text-[#18181B]",
    },
    elegant: {
      card: "bg-[#FDFBF7] border-2 border-[#C5A880] shadow-[0_16px_40px_rgba(197,168,128,0.25)]",
      dateBadge: "bg-[#E2C799]",
      btn: "bg-[#D4AF37] hover:bg-[#C5A880] text-white",
    },
    minimalist: {
      card: "bg-[#FAF8F5] border border-[#D4C7B5] shadow-[0_10px_30px_rgba(0,0,0,0.06)]",
      dateBadge: "bg-[#D4C7B5]",
      btn: "bg-[#18181B] hover:bg-zinc-800 text-white",
    },
  }[currentTheme as "neobrutalism" | "elegant" | "minimalist"] || {
    card: "bg-white border-[3px] border-[#18181B] shadow-[6px_6px_0px_#18181B] sm:shadow-[8px_8px_0px_#18181B]",
    dateBadge: "bg-[#38BDF8]",
    btn: "bg-[#FFE600] hover:bg-[#FFD700] text-[#18181B]",
  };

  const handleOpen = () => {
    setIsOpening(true);
    setTimeout(() => {
      onOpen();
    }, 800);
  };

  if (isOpen) return null;

  return (
    <section
      data-theme={currentTheme}
      className={`invitation-themed fixed inset-0 z-50 overflow-hidden flex items-center justify-center px-4 transition-all duration-700 ${
        currentTheme === "elegant"
          ? "bg-[#FAF6EE]"
          : currentTheme === "minimalist"
          ? "bg-[#F5F3EF]"
          : "bg-[#FFFDF5]"
      } ${
        isOpening ? "opacity-0 scale-105 pointer-events-none" : "opacity-100 scale-100"
      }`}
    >
      {/* Background Polka Dots */}
      <div className="absolute inset-0 neo-bg-pattern opacity-15 pointer-events-none" />

      {/* Floating Playful Decorative Stickers (Ambient) */}
      <div className="hidden sm:block absolute top-10 left-12 animate-neo-float">
        <NeoSticker label="CELEBRATE WITH US" color="yellow" rotate="-rotate-6" />
      </div>
      <div className="hidden sm:block absolute top-14 right-12 animate-neo-float" style={{ animationDelay: "1s" }}>
        <NeoSticker label={stickerDate} color="cyan" rotate="rotate-6" />
      </div>
      <div className="hidden sm:block absolute bottom-12 left-16 animate-neo-float" style={{ animationDelay: "0.5s" }}>
        <NeoSticker label="WEDDING CEREMONY" color="pink" rotate="rotate-3" />
      </div>
      <div className="hidden sm:block absolute bottom-14 right-16 animate-neo-float" style={{ animationDelay: "1.5s" }}>
        <NeoSticker label="RECEPTION" color="green" rotate="-rotate-3" />
      </div>

      {/* Main Card */}
      <div className={`relative z-30 w-full max-w-sm sm:max-w-md mx-auto text-center px-4 sm:px-8 py-6 sm:py-8 rounded-2xl sm:rounded-3xl flex flex-col items-center transition-all ${coverThemeStyles.card}`}>
        {/* Top Tag */}
        <div className="mb-4">
          <NeoSticker
            label="SPECIAL WEDDING INVITATION"
            color="yellow"
            rotate="-rotate-1"
            size="sm"
          />
        </div>

        <p className="font-display uppercase tracking-[0.2em] text-[10px] sm:text-xs font-bold text-[#FF5D8F] mb-1">
          WE&apos;RE GETTING MARRIED!
        </p>

        {/* Big Bold Headline */}
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-[#18181B] tracking-tight my-2 leading-none">
          {coupleShortPria} <span className="text-[#FF5D8F]">&amp;</span> {coupleShortWanita}
        </h1>

        <p className="font-sans text-xs sm:text-sm text-[#52525B] font-semibold mt-1">
          {coupleFull}
        </p>

        <NeoDivider className="!my-2 sm:!my-4" />

        <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border-2 border-[#18181B] shadow-[2px_2px_0px_#18181B] text-[10px] sm:text-xs font-bold mb-4 max-w-full text-center ${coverThemeStyles.dateBadge}`}>
          <span className="break-words leading-tight">{formattedDate}</span>
        </div>

        {/* Guest Greeting Box */}
        <div className="w-full p-4 rounded-2xl bg-[#FFFDF5] border-2 border-[#18181B] shadow-[3px_3px_0px_#18181B] mb-4 text-center">
          <p className="text-[10px] sm:text-[11px] uppercase tracking-wider text-[#71717A] font-bold mb-1">
            Kepada Yth. Tamu Spesial Kami:
          </p>
          <p className="font-display text-lg sm:text-2xl text-[#18181B] font-extrabold break-words">
            {guestName}
          </p>
          <p className="text-[10px] sm:text-[11px] text-[#71717A] mt-1 font-medium">
            Merupakan suatu kehormatan dan kebahagiaan bagi kami atas kehadiran Anda.
          </p>
        </div>

        {/* Open Button */}
        <button
          onClick={handleOpen}
          type="button"
          disabled={isOpening}
          className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 sm:py-4 rounded-full font-bold text-xs uppercase tracking-wider border-[2.5px] border-[#18181B] shadow-[4px_4px_0px_#18181B] hover:shadow-[6px_6px_0px_#18181B] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_#18181B] transition-all cursor-pointer ${
            currentTheme === "neobrutalism"
              ? "bg-[#FF5D8F] hover:bg-[#FF4075] text-[#18181B]"
              : coverThemeStyles.btn
          }`}
        >
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
            />
          </svg>
          <span>Buka Undangan</span>
        </button>
      </div>
    </section>
  );
}
