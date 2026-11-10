"use client";
/* 📰 Daily Exam-Probable 15 (Sprint S4). Reads published current_affairs
   from Supabase, scores them with the pattern engine, fills the WB-first quota.
   Empty DB -> renders nothing (the evergreen packs below still teach). */
import { useEffect, useMemo, useState } from "react";
import { dbPublished, type DbRow } from "@/lib/bridge";
import { PATTERN_NOTES, pickTop15, type CaItem } from "@/lib/caEngine";

function toItem(r: DbRow): CaItem | null {
  const title = String(r.title_en ?? "").trim();
  if (!title) return null;
  let points: string[] = [];
  try { const p = r.points_en; points = Array.isArray(p) ? p.map(String) : typeof p === "string" ? [p] : []; } catch { points = []; }
  return {
    id: String(r.id ?? title), date: String(r.ca_date ?? new Date().toISOString().slice(0, 10)).slice(0, 10),
    category: String(r.category ?? "National"), title, points,
    why: String(r.why_en ?? ""), sourceName: r.source_name ? String(r.source_name) : undefined,
    sourceUrl: r.source_url ? String(r.source_url) : undefined,
  };
}

export default function CaTop15() {
  const [items, setItems] = useState<CaItem[] | null>(null);
  const [showAll, setShowAll] = useState(false);
  useEffect(() => {
    let on = true;
    dbPublished("current_affairs", { order: "ca_date", limit: 80 })
      .then((rows) => { if (on) setItems(rows.map(toItem).filter(Boolean) as CaItem[]); })
      .catch(() => { if (on) setItems([]); });
    return () => { on = false; };
  }, []);
  const { top, extended } = useMemo(() => pickTop15(items ?? []), [items]);
  if (items === null) return <div className="mt-6 h-40 animate-pulse rounded-[1.4rem] border border-[var(--color-champagne)] bg-[#FFF7D6]" aria-hidden />;
  if (!top.length) return null;
  const shown = showAll ? [...top, ...extended.slice(0, 35)] : top;
  return (
    <section aria-label="Daily exam-probable current affairs" className="mt-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-2xl font-black text-[var(--color-cocoa)]">🎯 Today&apos;s Exam-Probable {top.length}</h2>
          <p className="mt-1 font-medium">Picked by exam pattern — not by chance. WB-first, environment-weighted (the new 40-mark block).</p>
        </div>
        <span className="chip">📅 {new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span>
      </div>
      <div className="card-gold mt-4 p-4">
        <p className="text-[.72rem] font-black tracking-wide text-[var(--color-toffee)]">📐 WHY THESE? THE 2026 PATTERN</p>
        <ul className="mt-1.5 space-y-1 text-[.86rem] font-semibold">{PATTERN_NOTES.map((n) => <li key={n}>{n}</li>)}</ul>
      </div>
      <div className="mt-4 space-y-3">
        {shown.map((it, i) => (
          <article key={it.id} className="card-gold p-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-b from-[#FFE066] to-[#F59E0B] text-[.8rem] font-black text-[var(--color-cocoa)] shadow">{i + 1}</span>
              <span className="chip !text-[.7rem]">{it.category}</span>
              <span className={`rounded-full px-2.5 py-1 text-[.68rem] font-black text-white ${it.score >= 75 ? "bg-[#65A30D]" : it.score >= 55 ? "bg-[#B45309]" : "bg-[#A16207]"}`}>⭐ Exam probability {it.score}/100</span>
              <span className="ml-auto text-[.75rem] font-bold text-[var(--color-toffee)]">{it.date}</span>
            </div>
            <h3 className="mt-2.5 font-black leading-snug text-[var(--color-cocoa)]">{it.title}</h3>
            {it.points.length > 0 && <ul className="mt-1.5 list-disc space-y-1 pl-5 font-medium">{it.points.slice(0, 4).map((p) => <li key={p.slice(0, 40)}>{p}</li>)}</ul>}
            {it.why && <p className="mt-2.5 rounded-xl bg-[#FEF3C7] px-4 py-2.5 text-[.88rem] font-bold text-[var(--color-copper)]">🎯 {it.why}</p>}
            {it.sourceUrl && <p className="mt-2 text-[.75rem] font-bold"><a href={it.sourceUrl} target="_blank" rel="noopener noreferrer" className="chip !text-[.68rem]">🔗 {it.sourceName ?? "Source"}</a></p>}
          </article>
        ))}
      </div>
      {extended.length > 0 && (
        <button onClick={() => setShowAll(!showAll)} className="btn-cream mt-4 w-full !min-h-[48px]">{showAll ? "Show Less ▲" : `⚡ Show Extended Rapid-Fire (+${Math.min(35, extended.length)} one-liners)`}</button>
      )}
    </section>
  );
}
