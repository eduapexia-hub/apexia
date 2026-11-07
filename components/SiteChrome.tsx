"use client";
import { useEffect, useState } from "react";
import { loadSettings, applyTheme, type SiteSettings } from "@/lib/site";
import { defaultSettings } from "@/lib/site";

export function useSiteSettings(): SiteSettings {
  const [s, setS] = useState<SiteSettings>(defaultSettings);
  useEffect(() => { const v = loadSettings(); setS(v); applyTheme(v); }, []);
  return s;
}
export function AnnouncementBar() {
  const s = useSiteSettings();
  if (!s.announcementOn || !s.announcement) return null;
  return <div className="bg-gradient-to-r from-[#FFE066] via-[#FFC400] to-[#FFE066] px-4 py-2 text-center text-[.82rem] font-bold text-[var(--color-cocoa)]">{s.announcement}</div>;
}
export function ThemeBoot() { useSiteSettings(); return null; }
