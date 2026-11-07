"use client";
import { useEffect, useState } from "react";
import { loadSettings, applyTheme, type SiteSettings } from "@/lib/site";
import { defaultSettings } from "@/lib/site";
import { fetchLiveSettings } from "@/lib/bridge";

/* Settings resolution order (Step 14 Live Bridge):
   1) built-in defaults paint instantly → 2) this device's saved settings →
   3) LIVE Supabase site_settings row (key "apex-v1") wins when it exists, and is
   cached back to this device. If the database is unreachable, 1–2 keep the site perfect. */
export function useSiteSettings(): SiteSettings {
  const [s, setS] = useState<SiteSettings>(defaultSettings);
  useEffect(() => {
    const v = loadSettings(); setS(v); applyTheme(v);
    let alive = true;
    fetchLiveSettings().then((live) => {
      if (!alive || !live) return;
      setS(live); applyTheme(live);
      try { localStorage.setItem("apexia-v1-site-settings", JSON.stringify(live)); } catch {}
    }).catch(() => {});
    return () => { alive = false; };
  }, []);
  return s;
}
export function AnnouncementBar() {
  const s = useSiteSettings();
  if (!s.announcementOn || !s.announcement) return null;
  return <div className="bg-gradient-to-r from-[#FFE066] via-[#FFC400] to-[#FFE066] px-4 py-2 text-center text-[.82rem] font-bold text-[var(--color-cocoa)]">{s.announcement}</div>;
}
export function ThemeBoot() { useSiteSettings(); return null; }
