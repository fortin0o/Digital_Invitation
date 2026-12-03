"use client";

import React, { useState, useEffect, useCallback, useMemo, useSyncExternalStore } from "react";
import { supabase } from "@/lib/supabase";
import {
  AdminRole,
  verifyAdminAccess,
} from "@/lib/adminAuth";
import AdminHeader from "@/components/admin/AdminHeader";
import AdminLoginForm from "@/components/admin/AdminLoginForm";
import RsvpSummaryCards from "@/components/admin/RsvpSummaryCards";
import GuestManagement, { GuestItem } from "@/components/admin/GuestManagement";
import GreetingsManagement, { UcapanItem } from "@/components/admin/GreetingsManagement";
import AdminManagement from "@/components/admin/AdminManagement";
import InvitationCms from "@/components/admin/InvitationCms";
import PrintableGuestReport from "@/components/admin/PrintableGuestReport";
import { forceUnlockScroll } from "@/lib/scrollLock";
import { notFound } from "next/navigation";

interface UndanganInfo {
  id_undangan: string;
  slug: string;
  nama_pria?: string | null;
  nama_wanita?: string | null;
  tgl_acara?: string | null;
  tempat?: string | null;
  alamat?: string | null;
  link_maps?: string | null;
  tema_undangan?: string | null;
  status_event?: string | null;
  paket_layanan?: string | null;
  kuota_tamu_max?: number | null;
}

async function queryDashboardData(targetEventId?: string | null) {
  // Query list of all wedding events on platform
  const allEventsRes = await supabase
    .from("undangan")
    .select(
      "id_undangan, slug, nama_pria, nama_wanita, tgl_acara, tempat, alamat, link_maps, tema_undangan, status_event, paket_layanan, kuota_tamu_max"
    )
    .order("created_at", { ascending: false });

  const allEvents = (allEventsRes.data as UndanganInfo[]) || [];

  // Query selected event (or first event available)
  let activeUndangan: UndanganInfo | null = null;
  if (targetEventId) {
    activeUndangan = allEvents.find((e) => e.id_undangan === targetEventId) || null;
  }
  if (!activeUndangan && allEvents.length > 0) {
    activeUndangan = allEvents[0];
  }

  if (!activeUndangan?.id_undangan) {
    return {
      undangan: null,
      allEvents,
      guests: [] as GuestItem[],
      greetings: [] as UcapanItem[],
      errorMsg: allEventsRes.error ? `Undangan: ${allEventsRes.error.message}` : null,
    };
  }

  const [tamuRes, rsvpRes, ucapanRes] = await Promise.all([
    supabase
      .from("tamu")
      .select("*")
      .eq("id_undangan", activeUndangan.id_undangan)
      .order("nama_tamu", { ascending: true }),
    supabase.from("rsvp").select("*"),
    supabase
      .from("ucapan")
      .select("*")
      .eq("id_undangan", activeUndangan.id_undangan)
      .order("tgl_kirim", { ascending: false }),
  ]);

  const errors = [
    allEventsRes.error && `Undangan: ${allEventsRes.error.message}`,
    tamuRes.error && `Tamu: ${tamuRes.error.message}`,
    rsvpRes.error && `RSVP: ${rsvpRes.error.message}`,
    ucapanRes.error && `Ucapan: ${ucapanRes.error.message}`,
  ].filter(Boolean) as string[];

  const rsvpMap = new Map();
  if (rsvpRes.data) {
    rsvpRes.data.forEach((r) => {
      rsvpMap.set(r.id_tamu, r);
    });
  }

  const mergedGuests: GuestItem[] = (tamuRes.data || []).map((t) => ({
    ...t,
    rsvp: rsvpMap.get(t.id_tamu) || null,
  }));

  return {
    undangan: activeUndangan,
    allEvents,
    guests: mergedGuests,
    greetings: (ucapanRes.data as UcapanItem[]) || [],
    errorMsg: errors.length > 0 ? errors.join(" | ") : null,
  };
}

export default function AdminPage() {
  const [authChecking, setAuthChecking] = useState<boolean>(true);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string>("Admin");
  const [userRole, setUserRole] = useState<AdminRole>("admin");
  const [activeTab, setActiveTab] = useState<string>("overview");

  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [undangan, setUndangan] = useState<UndanganInfo | null>(null);
  const [allEvents, setAllEvents] = useState<UndanganInfo[]>([]);
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [guests, setGuests] = useState<GuestItem[]>([]);
  const [greetings, setGreetings] = useState<UcapanItem[]>([]);
  const [reportCopied, setReportCopied] = useState(false);

  // New Event Form State (For Super Admin)
  const [showCreateEventModal, setShowCreateEventModal] = useState(false);
  const [newNamaPria, setNewNamaPria] = useState("");
  const [newNamaWanita, setNewNamaWanita] = useState("");
  const [newSlug, setNewSlug] = useState("");
  const [newTglAcara, setNewTglAcara] = useState("");
  const [newTempat, setNewTempat] = useState("");
  const [newAlamat, setNewAlamat] = useState("");
  const [newPaket, setNewPaket] = useState<"silver" | "gold" | "platinum">("gold");
  const [newTema, setNewTema] = useState<"neobrutalism" | "elegant" | "minimalist">("neobrutalism");
  const [isCreatingEvent, setIsCreatingEvent] = useState(false);

  // Hidden Access Cloaking: Protect direct URL access to /admin
  const hasSecretAccess = useSyncExternalStore(
    (cb) => {
      window.addEventListener("popstate", cb);
      return () => window.removeEventListener("popstate", cb);
    },
    () => {
      if (typeof window === "undefined") return false;
      const params = new URLSearchParams(window.location.search);
      const key = params.get("key") || params.get("auth") || params.get("access");
      return key === "portal" || key === "weddingmu" || key === "admin" || key === "secret";
    },
    () => false
  );

  // Guarantee all scroll locks are cleared when switching dashboard tabs
  useEffect(() => {
    forceUnlockScroll();
  }, [activeTab]);

  // Verify active Supabase Auth session and admin allowlist
  useEffect(() => {
    let active = true;

    const checkAuth = async () => {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();

        if (!active || !session) return;

        const email = session.user.email || "";
        const access = await verifyAdminAccess(email);
        if (!active) return;

        if (!access.authorized || !access.role) {
          await supabase.auth.signOut();
          setIsAuthenticated(false);
          setAuthError(
            access.reason || "Akses ditolak: akun Anda tidak terdaftar di daftar administrator."
          );
          return;
        }

        setAuthError(null);
        setIsAuthenticated(true);
        setUserEmail(email || "Admin");
        setUserRole(access.role);
        if (access.idUndangan) {
          setSelectedEventId(access.idUndangan);
        }
      } catch (err) {
        console.error("Gagal memeriksa sesi admin:", err);
      } finally {
        if (active) {
          setAuthChecking(false);
        }
      }
    };

    void checkAuth();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event) => {
      if (!active) return;
      if (event === "SIGNED_OUT") {
        setIsAuthenticated(false);
        setUserRole("admin");
      }
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setAuthError(null);
    setIsAuthenticated(false);
    setUserRole("admin");
    setActiveTab("overview");
    setLoading(true);
    setFetchError(null);
    setUndangan(null);
    setAllEvents([]);
    setSelectedEventId(null);
    setGuests([]);
    setGreetings([]);
  };

  const applyDashboardResult = useCallback(
    (result: Awaited<ReturnType<typeof queryDashboardData>>) => {
      setUndangan(result.undangan);
      setAllEvents(result.allEvents);
      setGuests(result.guests);
      setGreetings(result.greetings);
      setFetchError(result.errorMsg);
      if (result.undangan && !selectedEventId) {
        setSelectedEventId(result.undangan.id_undangan);
      }
    },
    [selectedEventId]
  );

  const fetchData = useCallback(
    async (silent = false, overrideEventId?: string | null) => {
      if (!silent) {
        setLoading(true);
      }
      setFetchError(null);
      try {
        const eventId = overrideEventId !== undefined ? overrideEventId : selectedEventId;
        const result = await queryDashboardData(eventId);
        applyDashboardResult(result);
      } catch (err) {
        console.error("Gagal memuat data admin:", err);
        setFetchError(
          err instanceof Error ? err.message : "Terjadi kesalahan saat menghubungi server."
        );
      } finally {
        setLoading(false);
      }
    },
    [applyDashboardResult, selectedEventId]
  );

  const handleSilentRefresh = useCallback(() => {
    void fetchData(true);
  }, [fetchData]);

  useEffect(() => {
    if (!isAuthenticated) return;
    let active = true;

    (async () => {
      try {
        const result = await queryDashboardData(selectedEventId);
        if (active) {
          applyDashboardResult(result);
        }
      } catch (err) {
        console.error("Gagal memuat data admin:", err);
        if (active) {
          setFetchError(
            err instanceof Error ? err.message : "Terjadi kesalahan saat menghubungi server."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    })();

    return () => {
      active = false;
    };
  }, [isAuthenticated, selectedEventId, applyDashboardResult]);

  const handleEventSwitch = (newEventId: string) => {
    setSelectedEventId(newEventId);
    void fetchData(false, newEventId);
  };

  const handleCreateEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNamaPria.trim() || !newNamaWanita.trim() || !newSlug.trim()) return;

    setIsCreatingEvent(true);
    try {
      const cleanSlug = newSlug.trim().toLowerCase().replace(/[^a-z0-9-]/g, "-");
      const paketQuotaMap: Record<"silver" | "gold" | "platinum", number | null> = {
        silver: 150,
        gold: 500,
        platinum: null,
      };
      const { data, error } = await supabase
        .from("undangan")
        .insert({
          nama_pria: newNamaPria.trim(),
          nama_wanita: newNamaWanita.trim(),
          slug: cleanSlug,
          tgl_acara: newTglAcara ? new Date(newTglAcara).toISOString() : new Date().toISOString(),
          tempat: newTempat.trim() || "Grand Ballroom",
          alamat: newAlamat.trim() || "Jl. Protokol No. 1",
          paket_layanan: newPaket,
          kuota_tamu_max: paketQuotaMap[newPaket],
          tema_undangan: newTema,
          status_event: "active",
        })
        .select("id_undangan, slug")
        .single();

      if (error) {
        alert("Gagal membuat event: " + error.message);
      } else if (data) {
        setShowCreateEventModal(false);
        setNewNamaPria("");
        setNewNamaWanita("");
        setNewSlug("");
        setNewTglAcara("");
        setNewTempat("");
        setNewAlamat("");
        setSelectedEventId(data.id_undangan);
        void fetchData(false, data.id_undangan);
        alert(`Event pernikahan baru "/${data.slug}" berhasil dibuat!`);
      }
    } catch (err) {
      alert("Error: " + (err instanceof Error ? err.message : "Terjadi kesalahan"));
    } finally {
      setIsCreatingEvent(false);
    }
  };

  // Restrict admin-users tab to Super Admin only during render
  const currentTab =
    userRole !== "super_admin" && activeTab === "admin-users" ? "overview" : activeTab;

  const idUndangan = undangan?.id_undangan || "";
  const undanganSlug = undangan?.slug || "";
  const coupleTitle =
    undangan?.nama_pria && undangan?.nama_wanita
      ? `${undangan.nama_pria} & ${undangan.nama_wanita}`
      : "Arya & Sekar";

  // Compute RSVP statistics in a single pass
  const stats = useMemo(() => {
    let totalHadirTamu = 0;
    let totalHadirOrang = 0;
    let totalRagu = 0;
    let totalTidakHadir = 0;
    let totalBelumKonfirmasi = 0;

    for (const g of guests) {
      const status = g.rsvp?.status;
      if (status === "hadir") {
        totalHadirTamu += 1;
        totalHadirOrang += g.rsvp?.jumlah_hadir || 1;
      } else if (status === "ragu") {
        totalRagu += 1;
      } else if (status === "tidak_hadir") {
        totalTidakHadir += 1;
      } else {
        totalBelumKonfirmasi += 1;
      }
    }

    return {
      totalTamu: guests.length,
      totalHadirTamu,
      totalHadirOrang,
      totalRagu,
      totalTidakHadir,
      totalBelumKonfirmasi,
    };
  }, [guests]);

  if (authChecking) {
    return (
      <div className="min-h-screen bg-[#FFFDF5] flex flex-col items-center justify-center p-4 font-sans">
        <div className="inline-block w-8 h-8 border-3 border-[#18181B] border-t-[#FFE600] rounded-full animate-spin mb-4" />
        <p className="text-xs font-bold text-[#71717A]">Memeriksa sesi admin...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    // Keamanan: Jika URL /admin diakses langsung oleh publik tanpa sesi aktif dan tanpa secret key,
    // sembunyikan dengan melempar 404 Not Found
    if (!hasSecretAccess) {
      notFound();
    }

    return (
      <AdminLoginForm
        key={authError ?? "login"}
        initialError={authError}
        onLoginSuccess={(email, role, assignedEventId) => {
          setLoading(true);
          setFetchError(null);
          setAuthError(null);
          setIsAuthenticated(true);
          if (email) setUserEmail(email);
          if (role) setUserRole(role);
          if (assignedEventId) setSelectedEventId(assignedEventId);
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#FFFDF5] text-[#18181B] flex flex-col font-sans">
      <div className="screen-only min-h-screen flex flex-col">
        <AdminHeader
          userLabel={userEmail}
          userRole={userRole}
          onLogout={handleLogout}
          activeTab={currentTab}
          setActiveTab={setActiveTab}
          coupleTitle={coupleTitle}
          invitationSlug={undanganSlug}
        />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* Super Admin Multi-Event Switcher Bar */}
        {userRole === "super_admin" && (
          <div className="p-4 rounded-2xl bg-white border-2 border-[#18181B] shadow-[3px_3px_0px_#18181B] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-[#FFE600] border-2 border-[#18181B] flex items-center justify-center text-xs font-black">
                EV
              </span>
              <div>
                <span className="text-[10px] uppercase tracking-wider font-extrabold text-[#71717A] block">
                  Pilih Acara yang Dikelola ({allEvents.length} Event Aktif)
                </span>
                <select
                  value={selectedEventId || ""}
                  onChange={(e) => handleEventSwitch(e.target.value)}
                  className="mt-0.5 py-1 px-3 rounded-lg border border-[#18181B] font-display font-extrabold text-xs text-[#18181B] bg-[#FFFDF5] outline-none cursor-pointer"
                >
                  {allEvents.map((ev) => (
                    <option key={ev.id_undangan} value={ev.id_undangan}>
                      {ev.nama_pria && ev.nama_wanita
                        ? `${ev.nama_pria.split(" ")[0]} & ${ev.nama_wanita.split(" ")[0]} (/${ev.slug})`
                        : ev.slug}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowCreateEventModal(true)}
              className="py-2 px-4 rounded-xl bg-[#2EE59D] hover:bg-[#25C787] border-2 border-[#18181B] text-xs font-black text-[#18181B] shadow-[2px_2px_0px_#18181B] active:translate-x-0.5 active:translate-y-0.5 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>+ Buat Event Undangan Baru</span>
            </button>
          </div>
        )}

        {fetchError && (
          <div className="p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-rose-100 border-2 border-[#18181B] shadow-[4px_4px_0px_#18181B] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="font-display text-sm sm:text-base font-extrabold text-rose-950">
                Sebagian atau seluruh data gagal dimuat
              </p>
              <p className="text-xs text-rose-900 font-medium break-words">
                {fetchError}
              </p>
            </div>
            <button
              type="button"
              onClick={() => void fetchData(false)}
              className="w-full sm:w-auto px-6 py-2 rounded-full bg-white hover:bg-[#FFE600] border-2 border-[#18181B] text-[#18181B] text-xs font-extrabold shadow-[2px_2px_0px_#18181B] cursor-pointer whitespace-nowrap"
            >
              Muat Ulang Data
            </button>
          </div>
        )}

        {!loading && !fetchError && !idUndangan && (
          <div className="p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-amber-100 border-2 border-[#18181B] shadow-[4px_4px_0px_#18181B] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="font-display text-sm sm:text-base font-extrabold text-[#18181B]">
                Data acara (undangan) belum tersedia di database
              </p>
              <p className="text-xs text-[#52525B] font-medium leading-relaxed">
                Tambahkan minimal 1 baris data acara di tabel <code>public.undangan</code> Supabase agar fitur tambah tamu dan tautan undangan dapat digunakan.
              </p>
            </div>
            <button
              type="button"
              onClick={() => void fetchData(false)}
              className="w-full sm:w-auto px-6 py-2 rounded-full bg-white hover:bg-[#FFE600] border-2 border-[#18181B] text-[#18181B] text-xs font-extrabold shadow-[2px_2px_0px_#18181B] cursor-pointer whitespace-nowrap"
            >
              Cek Ulang DB
            </button>
          </div>
        )}

        {loading ? (
          <div className="py-12 text-center">
            <div className="inline-block w-8 h-8 border-3 border-[#18181B] border-t-[#FFE600] rounded-full animate-spin mb-2" />
            <p className="text-xs font-bold text-[#71717A]">Memuat data admin...</p>
          </div>
        ) : (
          <>
            {currentTab === "overview" && (
              <div className="space-y-6 animate-in fade-in">
                <RsvpSummaryCards stats={stats} />

                {/* Quick actions & recap */}
                <div className="p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-white border-2 border-[#18181B] shadow-[4px_4px_0px_#18181B] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-display font-extrabold text-base sm:text-lg text-[#18181B]">
                      Rekap Kehadiran Tamu Undangan
                    </h3>
                    <p className="text-xs text-[#52525B] mt-1 font-medium">
                      Estimasi kehadiran saat ini: <strong className="text-[#18181B] font-extrabold">{stats.totalHadirOrang} orang</strong> dari {stats.totalHadirTamu} undangan terkonfirmasi.
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full sm:w-auto">
                    <button
                      onClick={() => window.print()}
                      type="button"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2 rounded-full border-2 border-[#18181B] bg-[#FFFDF5] hover:bg-[#FFE600] text-[#18181B] text-xs font-bold transition-all whitespace-nowrap cursor-pointer shadow-[2px_2px_0px_#18181B]"
                      title="Cetak Laporan Resmi Tamu & RSVP ke PDF / Printer"
                    >
                      <svg className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4H7v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                      </svg>
                      <span>Cetak Laporan PDF</span>
                    </button>

                    <button
                      onClick={() => {
                        const text = `REKAP RSVP WEDDING ${coupleTitle.toUpperCase()}\n-----------------------------\nTotal Undangan: ${stats.totalTamu}\nKonfirmasi Hadir: ${stats.totalHadirOrang} Orang (${stats.totalHadirTamu} Tamu)\nMasih Ragu: ${stats.totalRagu} Tamu\nTidak Hadir: ${stats.totalTidakHadir} Tamu\nBelum Merespon: ${stats.totalBelumKonfirmasi} Tamu`;
                        navigator.clipboard.writeText(text);
                        setReportCopied(true);
                        setTimeout(() => setReportCopied(false), 2500);
                      }}
                      type="button"
                      className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2 rounded-full border-2 border-[#18181B] text-xs font-bold transition-all whitespace-nowrap cursor-pointer shadow-[2px_2px_0px_#18181B] ${
                        reportCopied
                          ? "bg-[#2EE59D] text-[#18181B]"
                          : "bg-[#FFE600] text-[#18181B] hover:bg-[#FFD700]"
                      }`}
                    >
                      {reportCopied ? (
                        <span>Laporan Berhasil Tersalin</span>
                      ) : (
                        <span>Salin Format Laporan</span>
                      )}
                    </button>
                  </div>
                </div>

                {/* Recent guests preview table */}
                <div className="pt-2">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-display font-extrabold text-lg text-[#18181B]">
                      Daftar Tamu Terbaru
                    </h3>
                    <button
                      onClick={() => setActiveTab("tamu")}
                      type="button"
                      className="text-xs text-[#FF5D8F] hover:text-[#18181B] font-extrabold cursor-pointer"
                    >
                      Lihat Semua Tamu &rarr;
                    </button>
                  </div>
                  <GuestManagement
                    guests={guests}
                    onRefresh={handleSilentRefresh}
                    idUndangan={idUndangan}
                    slug={undanganSlug}
                    coupleName={coupleTitle}
                    kuotaTamuMax={undangan?.kuota_tamu_max}
                    paketLayanan={undangan?.paket_layanan}
                    previewLimit={5}
                    onViewAll={() => setActiveTab("tamu")}
                  />
                </div>
              </div>
            )}

            {currentTab === "cms" && (
              <div className="animate-in fade-in">
                <InvitationCms
                  key={undangan?.id_undangan || "cms"}
                  undangan={undangan}
                  onSaved={handleSilentRefresh}
                  userRole={userRole}
                />
              </div>
            )}

            {currentTab === "tamu" && (
              <div className="animate-in fade-in">
                <GuestManagement
                  guests={guests}
                  onRefresh={handleSilentRefresh}
                  idUndangan={idUndangan}
                  slug={undanganSlug}
                  coupleName={coupleTitle}
                  kuotaTamuMax={undangan?.kuota_tamu_max}
                  paketLayanan={undangan?.paket_layanan}
                />
              </div>
            )}

            {currentTab === "ucapan" && (
              <div className="animate-in fade-in">
                <GreetingsManagement
                  greetings={greetings}
                  onRefresh={handleSilentRefresh}
                />
              </div>
            )}

            {currentTab === "admin-users" && userRole === "super_admin" && (
              <div className="animate-in fade-in">
                <AdminManagement
                  currentUserEmail={userEmail}
                  currentUserRole={userRole}
                  availableEvents={allEvents.map((ev) => ({
                    id_undangan: ev.id_undangan,
                    slug: ev.slug,
                    nama_pria: ev.nama_pria,
                    nama_wanita: ev.nama_wanita,
                  }))}
                />
              </div>
            )}
          </>
        )}
      </main>
    </div>

    {/* Modal Tambah Event Baru (Khusus Super Admin) */}
    {showCreateEventModal && (
      <div
        onClick={() => setShowCreateEventModal(false)}
        className="fixed inset-0 z-50 bg-[#18181B]/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in overflow-y-auto"
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-lg rounded-3xl bg-white border-[3px] border-[#18181B] p-6 shadow-[8px_8px_0px_#FFE600] space-y-4 my-8"
        >
          <div className="flex items-center justify-between pb-2 border-b-2 border-[#18181B]/10">
            <div>
              <h3 className="font-display text-lg font-extrabold text-[#18181B]">
                Buat Event Undangan Baru
              </h3>
              <p className="text-[11px] text-[#71717A] font-medium">
                Daftarkan pasangan pengantin baru ke dalam sistem WeddingMu.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowCreateEventModal(false)}
              className="w-7 h-7 rounded-full border-2 border-[#18181B] bg-[#F4F4F5] flex items-center justify-center font-bold text-xs cursor-pointer"
            >
              &times;
            </button>
          </div>

          <form onSubmit={handleCreateEvent} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#18181B] mb-1 font-bold">
                  Nama Mempelai Pria
                </label>
                <input
                  type="text"
                  required
                  value={newNamaPria}
                  onChange={(e) => setNewNamaPria(e.target.value)}
                  placeholder="Contoh: Budi Santoso"
                  className="w-full py-2 px-3 rounded-xl border-2 border-[#18181B] bg-[#FFFDF5] text-xs font-bold outline-none"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#18181B] mb-1 font-bold">
                  Nama Mempelai Wanita
                </label>
                <input
                  type="text"
                  required
                  value={newNamaWanita}
                  onChange={(e) => setNewNamaWanita(e.target.value)}
                  placeholder="Contoh: Siti Rahma"
                  className="w-full py-2 px-3 rounded-xl border-2 border-[#18181B] bg-[#FFFDF5] text-xs font-bold outline-none"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs uppercase tracking-wider text-[#18181B] font-bold">
                  Slug URL Undangan
                </label>
                <button
                  type="button"
                  onClick={() => {
                    if (newNamaPria && newNamaWanita) {
                      const p = newNamaPria.trim().split(" ")[0].toLowerCase();
                      const w = newNamaWanita.trim().split(" ")[0].toLowerCase();
                      setNewSlug(`${p}-dan-${w}`);
                    }
                  }}
                  className="text-[10px] text-[#FF5D8F] font-bold hover:underline cursor-pointer"
                >
                  Generate dari Nama
                </button>
              </div>
              <input
                type="text"
                required
                value={newSlug}
                onChange={(e) => setNewSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-"))}
                placeholder="budi-dan-siti"
                className="w-full py-2 px-3 rounded-xl border-2 border-[#18181B] bg-[#FFFDF5] text-xs font-mono font-bold outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#18181B] mb-1 font-bold">
                  Tanggal Acara
                </label>
                <input
                  type="datetime-local"
                  required
                  value={newTglAcara}
                  onChange={(e) => setNewTglAcara(e.target.value)}
                  className="w-full py-2 px-3 rounded-xl border-2 border-[#18181B] bg-[#FFFDF5] text-xs font-bold outline-none"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#18181B] mb-1 font-bold">
                  Paket Layanan
                </label>
                <select
                  value={newPaket}
                  onChange={(e) => setNewPaket(e.target.value as "silver" | "gold" | "platinum")}
                  className="w-full py-2 px-3 rounded-xl border-2 border-[#18181B] bg-[#FFFDF5] text-xs font-bold outline-none"
                >
                  <option value="silver">Paket Silver (150 Tamu)</option>
                  <option value="gold">Paket Gold (500 Tamu)</option>
                  <option value="platinum">Paket Platinum (Unlimited)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#18181B] mb-1 font-bold">
                  Tempat / Venue Gedung
                </label>
                <input
                  type="text"
                  value={newTempat}
                  onChange={(e) => setNewTempat(e.target.value)}
                  placeholder="Grand Ballroom Sasana Krida"
                  className="w-full py-2 px-3 rounded-xl border-2 border-[#18181B] bg-[#FFFDF5] text-xs font-bold outline-none"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#18181B] mb-1 font-bold">
                  Tema Tampilan Awal
                </label>
                <select
                  value={newTema}
                  onChange={(e) => setNewTema(e.target.value as "neobrutalism" | "elegant" | "minimalist")}
                  className="w-full py-2 px-3 rounded-xl border-2 border-[#18181B] bg-[#FFFDF5] text-xs font-bold outline-none"
                >
                  <option value="neobrutalism">Neobrutalism Pop</option>
                  <option value="elegant">Elegant Luxury</option>
                  <option value="minimalist">Modern Minimalist</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#18181B] mb-1 font-bold">
                Alamat Lengkap
              </label>
              <textarea
                rows={2}
                value={newAlamat}
                onChange={(e) => setNewAlamat(e.target.value)}
                placeholder="Jl. Slamet Riyadi No. 120, Surakarta"
                className="w-full py-2 px-3 rounded-xl border-2 border-[#18181B] bg-[#FFFDF5] text-xs font-bold outline-none resize-none"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#18181B]/10">
              <button
                type="button"
                onClick={() => setShowCreateEventModal(false)}
                className="px-4 py-2 rounded-xl border-2 border-[#18181B] text-xs font-bold text-[#18181B] hover:bg-[#F4F4F5] cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={isCreatingEvent}
                className="px-5 py-2 rounded-xl bg-[#2EE59D] hover:bg-[#25C787] border-2 border-[#18181B] text-xs font-black text-[#18181B] shadow-[2px_2px_0px_#18181B] cursor-pointer disabled:opacity-50"
              >
                {isCreatingEvent ? "Menyimpan Event..." : "Buat Event Sekarang"}
              </button>
            </div>
          </form>
        </div>
      </div>
    )}

    {/* Official PDF Document Report (Rendered ONLY in print/PDF output) */}
    <PrintableGuestReport
      guests={guests}
      coupleName={coupleTitle}
      weddingDate={undangan?.tgl_acara || undefined}
      venue={
        undangan?.tempat
          ? `${undangan.tempat}${undangan.alamat ? `, ${undangan.alamat}` : ""}`
          : undefined
      }
      printedBy={userEmail}
    />
  </div>
  );
}

