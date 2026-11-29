"use client";

import { useSyncExternalStore, useEffect } from "react";
import { notFound, useRouter } from "next/navigation";

function getLoginKeySnapshot(): string | null {
  if (typeof window === "undefined") return null;
  const params = new URLSearchParams(window.location.search);
  const key = params.get("key") || params.get("auth") || params.get("access");
  return key === "portal" || key === "weddingmu" || key === "admin" || key === "secret"
    ? key
    : null;
}

function subscribeToWindow(callback: () => void): () => void {
  window.addEventListener("popstate", callback);
  return () => window.removeEventListener("popstate", callback);
}

export default function AdminLoginPage() {
  const router = useRouter();
  const secretKey = useSyncExternalStore(
    subscribeToWindow,
    getLoginKeySnapshot,
    () => null
  );

  useEffect(() => {
    if (secretKey) {
      router.replace(`/admin?key=${encodeURIComponent(secretKey)}`);
    }
  }, [secretKey, router]);

  if (!secretKey) {
    notFound();
  }

  return (
    <div className="w-full min-h-screen bg-[#FFFDF5] flex items-center justify-center font-sans">
      <div className="inline-block w-8 h-8 border-3 border-[#18181B] border-t-[#FFE600] rounded-full animate-spin mb-2" />
    </div>
  );
}
