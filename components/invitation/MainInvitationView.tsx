"use client";

import React, { useState } from "react";
import CoverSection from "./CoverSection";
import HeroSection from "./HeroSection";
import QuoteSection from "./QuoteSection";
import CoupleSection from "./CoupleSection";
import EventSection from "./EventSection";
import GallerySection from "./GallerySection";
import RsvpSection from "./RsvpSection";
import DigitalGiftSection from "./DigitalGiftSection";
import GuestbookSection from "./GuestbookSection";
import FooterSection from "./FooterSection";
import ScrollFadeProvider from "@/components/providers/ScrollFadeProvider";
import NeoSticker from "@/components/ui/NeoSticker";
import { TamuWithRsvp, UndanganData } from "@/lib/guestInvitation";
import { useExtraInvitationContent } from "@/lib/invitationContentConfig";

interface MainInvitationViewProps {
  tamu: TamuWithRsvp | null;
  guestCode: string;
  undangan: UndanganData | null;
}

export default function MainInvitationView({
  tamu,
  guestCode,
  undangan,
}: MainInvitationViewProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeGuest, setActiveGuest] = useState<TamuWithRsvp | null>(tamu);
  const extraContent = useExtraInvitationContent();

  const guestName = activeGuest ? activeGuest.nama_tamu : "Sahabat & Keluarga Tercinta";

  const desktopCouplePria = undangan?.nama_pria ? undangan.nama_pria.trim().split(" ")[0] : "Arya";
  const desktopCoupleWanita = undangan?.nama_wanita ? undangan.nama_wanita.trim().split(" ")[0] : "Sekar";
  const desktopDateVenue = (() => {
    if (!undangan?.tgl_acara) return "14 November 2026 • Surakarta";
    try {
      const d = new Date(undangan.tgl_acara);
      if (isNaN(d.getTime())) return "14 November 2026 • Surakarta";
      const venue = undangan.tempat ? ` • ${undangan.tempat.split(",")[0]}` : "";
      return (
        new Intl.DateTimeFormat("id-ID", {
          day: "numeric",
          month: "long",
          year: "numeric",
        }).format(d) + venue
      );
    } catch {
      return "14 November 2026 • Surakarta";
    }
  })();

  const currentTheme = undangan?.tema_undangan || "neobrutalism";
  const themeClasses = {
    neobrutalism: {
      container:
        "bg-[#FFFDF5] md:my-8 md:rounded-3xl md:border-[3px] md:border-[#18181B] md:shadow-[10px_10px_0px_#18181B]",
      accentTop: null,
      topTag: "WEDDING CELEBRATION",
      topTagColor: "yellow" as const,
    },
    elegant: {
      container:
        "bg-[#FDFBF7] md:my-8 md:rounded-3xl md:border-2 md:border-[#C5A880] md:shadow-[0_16px_48px_rgba(197,168,128,0.25)]",
      accentTop: "h-2 w-full bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#D4AF37]",
      topTag: "THE ROYAL WEDDING",
      topTagColor: "yellow" as const,
    },
    minimalist: {
      container:
        "bg-[#FAF8F5] md:my-8 md:rounded-2xl md:border md:border-[#D4C7B5] md:shadow-[0_10px_32px_rgba(0,0,0,0.06)]",
      accentTop: "h-1.5 w-full bg-[#8C8275]",
      topTag: "INTIMATE CELEBRATION",
      topTagColor: "green" as const,
    },
  }[currentTheme as "neobrutalism" | "elegant" | "minimalist"] || {
    container:
      "bg-[#FFFDF5] md:my-8 md:rounded-3xl md:border-[3px] md:border-[#18181B] md:shadow-[10px_10px_0px_#18181B]",
    accentTop: null,
    topTag: "WEDDING CELEBRATION",
    topTagColor: "yellow" as const,
  };

  const handleOpenInvitation = () => {
    setIsOpen(true);
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 60);
  };

  return (
    <ScrollFadeProvider>
      {/* Cover / Opening Screen */}
      <CoverSection
        isOpen={isOpen}
        onOpen={handleOpenInvitation}
        guestName={guestName}
        undangan={undangan}
      />

      {/* Main Invitation Layout */}
      <div
        data-theme={currentTheme}
        className={`invitation-themed w-full min-h-screen flex flex-col items-center justify-start relative ${
          currentTheme === "elegant"
            ? "bg-[#FAF6EE]"
            : currentTheme === "minimalist"
            ? "bg-[#F5F3EF]"
            : "bg-[#FFFDF5]"
        }`}
      >
        {/* Background Dots */}
        <div className="absolute inset-0 neo-bg-pattern opacity-10 pointer-events-none fixed" />

        {/* Desktop Ambient Decorative Backdrop */}
        <div className="hidden lg:block fixed top-12 left-12 pointer-events-none select-none z-10">
          <div className="mb-2">
            <NeoSticker
              label={themeClasses.topTag}
              color={themeClasses.topTagColor}
              rotate="-rotate-3"
            />
          </div>
          <h2 className="font-display font-extrabold text-4xl text-[#18181B] tracking-tight mt-1">
            {desktopCouplePria} <span className="text-[#FF5D8F]">&amp;</span> {desktopCoupleWanita}
          </h2>
          <p className="font-mono text-xs font-bold tracking-widest text-[#71717A] uppercase mt-2">
            {desktopDateVenue}
          </p>
        </div>

        <div className="hidden lg:block fixed bottom-12 left-12 pointer-events-none select-none z-10">
          <NeoSticker
            label="JOIN THE CELEBRATION"
            color="green"
            rotate="rotate-3"
          />
        </div>

        {/* Central Mobile/Card Invitation Container */}
        <main
          className={`w-full max-w-md md:max-w-xl lg:max-w-lg min-h-screen relative overflow-hidden flex flex-col ${themeClasses.container}`}
        >
          {themeClasses.accentTop && <div className={themeClasses.accentTop} />}
          <HeroSection undangan={undangan} />
          <QuoteSection extraContent={extraContent} />
          <div id="mempelai">
            <CoupleSection undangan={undangan} extraContent={extraContent} />
          </div>
          <div id="acara">
            <EventSection undangan={undangan} />
          </div>
          <div id="galeri">
            <GallerySection />
          </div>
          <div id="rsvp">
            <RsvpSection
              initialTamu={tamu}
              guestCode={guestCode}
              idUndangan={undangan?.id_undangan}
              coupleName={
                undangan?.nama_pria && undangan?.nama_wanita
                  ? `${undangan.nama_pria} & ${undangan.nama_wanita}`
                  : "Arya & Sekar"
              }
              onGuestChange={setActiveGuest}
            />
          </div>
          <div id="kado">
            <DigitalGiftSection undangan={undangan} extraContent={extraContent} />
          </div>
          <div id="buku-tamu">
            <GuestbookSection
              idUndangan={undangan?.id_undangan}
              tamu={activeGuest}
              coupleName={
                undangan?.nama_pria && undangan?.nama_wanita
                  ? `${undangan.nama_pria} & ${undangan.nama_wanita}`
                  : "kedua mempelai"
              }
              extraContent={extraContent}
            />
          </div>
          <FooterSection undangan={undangan} />
        </main>
      </div>
    </ScrollFadeProvider>
  );
}
