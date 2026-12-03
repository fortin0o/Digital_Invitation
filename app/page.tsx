import type { Metadata } from "next";
import { redirect } from "next/navigation";
import LandingPageView from "@/components/landing/LandingPageView";
import { resolveInvitationAndGuest } from "@/lib/guestInvitation";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "WeddingMu - Platform Undangan Pernikahan Digital Eksklusif & Interaktif",
  description:
    "Platform cerdas undangan pernikahan digital dengan konfirmasi RSVP realtime berkuota, tiket pass QR check-in resepsi, amplop digital, buku tamu privat, dan multi-desain elegan.",
  openGraph: {
    title: "WeddingMu - Platform Undangan Pernikahan Digital Eksklusif & Interaktif",
    description:
      "Platform cerdas undangan pernikahan digital dengan konfirmasi RSVP realtime berkuota, tiket pass QR check-in resepsi, amplop digital, buku tamu privat, dan multi-desain elegan.",
  },
};

interface PageProps {
  searchParams: Promise<{ to?: string }>;
}

export default async function HomePage({ searchParams }: PageProps) {
  const resolvedParams = await searchParams;
  const guestCode = resolvedParams?.to;

  const { undangan } = await resolveInvitationAndGuest({});
  const targetSlug = undangan?.slug || "anton-dan-ayu";

  // Backwards compatibility: jika ada link lama yang mengakses root dengan ?to=kode, arahkan ke event aktif
  if (guestCode) {
    redirect(`/${targetSlug}?to=${encodeURIComponent(guestCode)}`);
  }

  return <LandingPageView demoEvent={undangan} />;
}
