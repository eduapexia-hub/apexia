"use client";
/* "Since your last visit" recap (Sprint S3, docs/07 §9).
   Uses only this device's visit stamp + the live board's real item dates —
   no tracking leaves the phone. First visit: shows the welcome line instead. */
import { useEffect, useState } from "react";
import Link from "next/link";
import { SYSTEM_ITEMS } from "@/lib/liveboard";

const KEY = "apexia-last-visit";

export default function SinceVisit() {
  const [text, setText] = useState<string | null>(null);
  useEffect(() => {
    try {
      const prev = localStorage.getItem(KEY);
      const now = Date.now();
      localStorage.setItem(KEY, String(now));
      if (!prev) { setText("👋 Welcome! From today, Apexia will show you everything new since your last visit — right here."); return; }
      const prevDate = new Date(Number(prev)).toISOString().slice(0, 10);
      const fresh = SYSTEM_ITEMS.filter((i) => (i.published ?? "") > prevDate);
      const days = Math.max(0, Math.round((now - Number(prev)) / 86400000));
      setText(fresh.length
        ? `🔔 Since your last visit${days ? ` (${days} day${days === 1 ? "" : "s"} ago)` : ""}: ${fresh.length} important update${fresh.length === 1 ? "" : "s"} waiting below — nothing missed. ✅`
        : `✅ You're fully up to date — no new official updates since your last visit. Keep studying!`);
    } catch { setText(null); }
  }, []);
  if (!text) return null;
  return (
    <div className="mx-auto max-w-6xl px-4 pt-6">
      <Link href="/daily" className="card-gold flex items-center gap-3 p-4 transition hover:brightness-[1.02]">
        <span className="mega-float text-3xl" aria-hidden>🗞️</span>
        <p className="flex-1 font-bold text-[var(--color-cocoa)]">{text}</p>
        <span className="chip shrink-0">Daily Lifeline →</span>
      </Link>
    </div>
  );
}
