"use client";
/* 🔴 LIVE NOW board (Sprint S1). Fetches published rows from Supabase
   notifications_posts and merges them with verified SYSTEM_ITEMS.
   DB unreachable / empty -> system items still show; page never breaks.
   Skeleton shimmer prevents layout shift (performance gate, docs/07 §7). */
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { dbPublishedStrict, type DbRow } from "@/lib/bridge";
import { feedPublishedStrict } from "@/lib/feed";
import { SYSTEM_ITEMS, daysUntil, fmtDate, sortLive, type LiveItem } from "@/lib/liveboard";

function kindFromTitle(title: string, fallback: LiveItem["kind"]): LiveItem["kind"] {
  if (/admit card|hall ticket/i.test(title)) return "Admit Card";
  if (/result|merit|recommended|selected candidates|answer key/i.test(title)) return "Result";
  return fallback;
}

function fromDb(r: DbRow): LiveItem | null {
  const title = String(r.title_en ?? "").trim();
  if (!title) return null;
  const type = String(r.post_type ?? "Notification");
  let kind: LiveItem["kind"] = type === "Admit Card" ? "Admit Card" : type === "Result" ? "Result" : r.apply_last ? "Registration" : r.exam_date ? "Exam Date" : "Announced";
  kind = kindFromTitle(title, kind);
  let hl = String(r.highlight_level ?? "normal");
  // Mega auto-expires (docs/07 §2.3): after highlight_until it demotes to big — nothing stale ever shouts.
  if (hl === "mega" && r.highlight_until && String(r.highlight_until).slice(0, 10) < new Date().toISOString().slice(0, 10)) hl = "big";
  return {
    id: "db-" + String(r.id ?? r.slug ?? title),
    kind,
    title,
    detail: String(r.body_en ?? r.title_bn ?? ""),
    applyStart: r.apply_start ? String(r.apply_start).slice(0, 10) : undefined,
    applyLast: r.apply_last ? String(r.apply_last).slice(0, 10) : undefined,
    examDate: r.exam_date ? String(r.exam_date).slice(0, 10) : undefined,
    resultDate: r.result_date ? String(r.result_date).slice(0, 10) : undefined,
    vacancy: r.vacancy ? Number(r.vacancy) : undefined,
    highlight: hl === "mega" || hl === "big" ? hl : "normal",
    feedStatus: String(r.feed_status ?? "official") === "reported" ? "reported" : "official",
    sourceLabel: String(r.notification_no ?? "Official source"),
    sourceUrl: r.source_url && String(r.source_url) !== "DRAFT-NO-SOURCE" ? String(r.source_url) : undefined,
    published: r.published_date ? String(r.published_date).slice(0, 10) : undefined,
    ctaHref: "/notifications",
    ctaLabel: "See Details →",
  };
}

function Countdown({ it }: { it: LiveItem }) {
  const dl = daysUntil(it.applyLast);
  const ex = daysUntil(it.examDate);
  if (it.kind === "Registration" && dl !== null) {
    if (dl < 0) return <span className="rounded-full bg-[#FEF3C7] px-3 py-1 text-[.72rem] font-black text-[#92400E]">Closed {fmtDate(it.applyLast)}</span>;
    const hot = dl <= 7;
    return <span className={`rounded-full px-3 py-1 text-[.72rem] font-black text-white shadow ${hot ? "bg-[#EA580C] animate-pulse" : "bg-[#65A30D]"}`}>{dl === 0 ? "⏰ LAST DAY TODAY!" : `⏰ ${dl} day${dl === 1 ? "" : "s"} left — apply by ${fmtDate(it.applyLast)}`}</span>;
  }
  if (ex !== null && ex >= 0) return <span className="rounded-full bg-[#B45309] px-3 py-1 text-[.72rem] font-black text-white">📝 Exam {ex === 0 ? "TODAY!" : `in ${ex} day${ex === 1 ? "" : "s"}`} · {fmtDate(it.examDate)}</span>;
  return null;
}

export function LiveCard({ it }: { it: LiveItem }) {
  const mega = it.highlight === "mega";
  return (
    <article className={`${mega ? "mega-pulse-card mega-shine border-2 border-[#FFC400] bg-gradient-to-b from-[#FFF3C4] via-[#FFE98A] to-[#FFC400]" : "card-gold"} relative flex flex-col overflow-hidden rounded-[1.4rem] p-5`}>
      <div className="flex flex-wrap items-center gap-2">
        <span className="chip !bg-[#FFFDF5] !text-[.68rem]">{it.kind === "Registration" ? "🟢 REGISTRATION OPEN" : it.kind === "Rule Change" ? "📜 RULE CHANGE" : it.kind === "Announced" ? "📣 ANNOUNCED" : it.kind === "Exam Date" ? "📝 EXAM DATE" : it.kind === "Result" ? "🏆 RESULT" : "🔑 ADMIT CARD"}</span>
        <span className={`rounded-full px-2.5 py-1 text-[.66rem] font-black ${it.feedStatus === "official" ? "bg-[#65A30D] text-white" : "bg-[#FEF3C7] text-[#92400E]"}`}>{it.feedStatus === "official" ? "✅ OFFICIAL" : "📰 REPORTED"}</span>
        <Countdown it={it} />
      </div>
      <h3 className={`mt-3 font-black leading-snug text-[var(--color-cocoa)] ${mega ? "text-[1.15rem]" : ""}`}>{it.title}</h3>
      {it.detail && <p className="mt-1.5 flex-1 text-[.9rem] font-medium leading-relaxed">{it.detail}</p>}
      <dl className="mt-3 space-y-1 text-[.84rem] font-semibold">
        {it.vacancy ? <div>👥 Vacancies: <strong className="text-[var(--color-cocoa)]">{it.vacancy.toLocaleString("en-IN")}</strong></div> : null}
        {it.applyStart ? <div>🟢 Apply from: <strong className="text-[var(--color-cocoa)]">{fmtDate(it.applyStart)}</strong></div> : null}
        {it.applyLast ? <div>🔴 Last date: <strong className="text-[var(--color-cocoa)]">{fmtDate(it.applyLast)}</strong></div> : null}
        {it.examDate ? <div>📝 Exam date: <strong className="text-[var(--color-cocoa)]">{fmtDate(it.examDate)}</strong></div> : null}
      </dl>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <Link href={it.ctaHref} className="btn-gold !min-h-[46px] !px-5 !text-[.9rem]">{it.ctaLabel}</Link>
        {it.sourceUrl && <a href={it.sourceUrl} target="_blank" rel="noopener noreferrer" className="chip !text-[.7rem]">🔗 {it.sourceLabel}</a>}
      </div>
      {it.published && <p className="mt-2.5 text-[.7rem] font-bold text-[var(--color-toffee)]">Published {fmtDate(it.published)} · Source: {it.sourceLabel}</p>}
    </article>
  );
}

export default function LiveBoard({ limit = 6, heading = true }: { limit?: number; heading?: boolean }) {
  const [dbItems, setDbItems] = useState<LiveItem[] | null>(null);
  const [liveError, setLiveError] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [usingSessionSnapshot, setUsingSessionSnapshot] = useState(false);
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    let on = true;
    const cached = (() => { try { const c = sessionStorage.getItem("apexia-liveboard"); if (!c) return null; const j = JSON.parse(c); return Date.now() - j.t < 60000 ? (j.items as LiveItem[]) : null; } catch { return null; } })();
    if (cached && retry === 0) { setDbItems(cached); setUsingSessionSnapshot(true); return; }
    setLiveError(false);
    setRefreshing(true);
    setUsingSessionSnapshot(false);
    Promise.all([
      dbPublishedStrict("notifications_posts", { order: "published_date", limit: 30 }),
      feedPublishedStrict(30),
    ])
      .then(([rows, feed]) => {
        if (!on) return;
        const feedItems: LiveItem[] = feed.map((r) => ({
          id: "feed-" + String(r.id),
          kind: kindFromTitle(String(r.title ?? ""), (String(r.item_type) === "Result" ? "Result" : String(r.item_type) === "Admit Card" ? "Admit Card" : String(r.item_type) === "Rule Change" ? "Rule Change" : r.apply_last ? "Registration" : r.exam_date ? "Exam Date" : "Announced") as LiveItem["kind"]),
          title: String(r.title ?? ""),
          detail: "Auto-verified by the Apexia engine from the official portal.",
          applyLast: r.apply_last ? String(r.apply_last).slice(0, 10) : undefined,
          examDate: r.exam_date ? String(r.exam_date).slice(0, 10) : undefined,
          highlight: (Number(r.priority_score ?? 0) >= 80 ? "mega" : Number(r.priority_score ?? 0) >= 60 ? "big" : "normal") as LiveItem["highlight"],
          feedStatus: (r.is_reported ? "reported" : "official") as LiveItem["feedStatus"],
          sourceLabel: String(r.notification_no ?? (r.is_reported ? "Trusted media / wire report" : "Official portal (engine-verified)")),
          sourceUrl: String(r.source_url ?? ""),
          published: r.published_date ? String(r.published_date).slice(0, 10) : undefined,
          ctaHref: "/notifications",
          ctaLabel: "See Details →",
        })).filter((x) => x.title);
        const items = [...feedItems, ...(rows.map(fromDb).filter(Boolean) as LiveItem[])];
        setDbItems(items);
        setLiveError(false);
        try { sessionStorage.setItem("apexia-liveboard", JSON.stringify({ t: Date.now(), items })); } catch {}
      })
      .catch(() => { if (on) { if (dbItems === null) setDbItems([]); setLiveError(true); } })
      .finally(() => { if (on) setRefreshing(false); });
    return () => { on = false; };
  }, [retry]);

  const items = useMemo(() => {
    const db = dbItems ?? [];
    const seen = new Set(db.map((d) => d.title.toLowerCase().slice(0, 40)));
    const sys = SYSTEM_ITEMS.filter((s) => !seen.has(s.title.toLowerCase().slice(0, 40)));
    return sortLive([...sys, ...db]).slice(0, limit);
  }, [dbItems, limit]);

  const open = items.filter((i) => i.kind === "Registration" && (daysUntil(i.applyLast) ?? -1) >= 0).length;
  const closing = items.filter((i) => { const d = daysUntil(i.applyLast); return i.kind === "Registration" && d !== null && d >= 0 && d <= 7; }).length;
  const monthPrefix = new Date().toISOString().slice(0, 7);
  const thisMonth = items.filter((i) => (i.published ?? "").startsWith(monthPrefix)).length;
  const todayStr = new Date().toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" });

  return (
    <section aria-label="Live updates" className="mx-auto max-w-6xl px-4 pt-8">
      {heading && (
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 text-2xl font-black text-[var(--color-cocoa)] md:text-3xl">
              <span className="mega-dot inline-block h-3.5 w-3.5 rounded-full bg-[#EA580C]" /> LIVE NOW — What&apos;s Happening Today
            </h2>
            <p className="mt-1 font-medium">Registrations, dates, results &amp; rule changes — watched for you, so you miss nothing. 🗞️</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="chip">🗓️ {todayStr}</span>
            {open > 0 && <span className="chip">🟢 {open} registration{open === 1 ? "" : "s"} open</span>}
            {closing > 0 && <span className="chip">⏰ {closing} closing ≤7 days</span>}
            {thisMonth > 0 && <span className="chip">📢 {thisMonth} update{thisMonth === 1 ? "" : "s"} this month</span>}
            <Link href="/daily" className="chip hover:brightness-105">🗞️ Daily Lifeline →</Link>
          </div>
        </div>
      )}
      {usingSessionSnapshot && <p className="mt-3 text-[.8rem] font-medium text-[var(--color-toffee)]" role="status">Showing a short-lived copy held in this tab&apos;s session only. It is not an offline-saved copy.</p>}
      {liveError && <div className="mt-3 rounded-xl border border-[var(--color-champagne)] bg-[#FFF7D6] p-3 text-[.85rem] font-medium" role="status" aria-live="polite"><p>The live feed could not be refreshed. {dbItems?.length ? "Previously loaded live items remain visible and may be out of date." : "The list below uses the system fallback and may not include the latest live updates."}</p><button type="button" disabled={refreshing} onClick={() => setRetry((n) => n + 1)} className="btn-cream mt-2 !min-h-[40px] !px-4 !text-[.82rem] disabled:opacity-50">{refreshing ? "Retrying…" : "Retry live updates"}</button></div>}
      {refreshing && dbItems !== null && <p className="mt-2 text-[.8rem] font-medium" role="status" aria-live="polite">Refreshing live updates…</p>}
      {dbItems === null ? (
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3" aria-hidden>
          {[0, 1, 2].map((i) => <div key={i} className="h-44 animate-pulse rounded-[1.4rem] border border-[var(--color-champagne)] bg-[#FFF7D6]" />)}
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {items.map((it) => <LiveCard key={it.id} it={it} />)}
        </div>
      )}
    </section>
  );
}
