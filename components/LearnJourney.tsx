"use client";
/* Small initial candidate list; retrieve the static full-library lookup only when
   this device has progress. The lookup does not certify syllabus relevance. */
import { useEffect, useState } from "react";
import Link from "next/link";
import { allProgress, lastOpenedKey, STATE_META, type LearnState } from "@/lib/learnProgress";

export interface JourneyItem { key: string; href: string; title: string; subject: string; reason: string }
type LookupItem = Omit<JourneyItem, "reason">;

export default function LearnJourney({ items }: { items: JourneyItem[] }) {
  const [ready, setReady] = useState(false);
  const [states, setStates] = useState<Record<string, LearnState>>({});
  const [last, setLast] = useState<string | null>(null);
  const [lookup, setLookup] = useState<LookupItem[]>([]);
  const [lookupError, setLookupError] = useState(false);
  const [lookupBusy, setLookupBusy] = useState(false);
  const [retry, setRetry] = useState(0);
  const [counts, setCounts] = useState<Record<string, number>>({});

  useEffect(() => {
    let active = true;
    const all = allProgress();
    const recent = lastOpenedKey();
    const map: Record<string, LearnState> = {};
    const c: Record<string, number> = {};
    for (const a of all) { map[a.key] = a.state; c[a.state] = (c[a.state] ?? 0) + 1; }
    setStates(map); setCounts(c); setLast(recent); setReady(true);
    if (all.length || recent) {
      setLookupError(false);
      setLookupBusy(true);
      fetch("/learn-journey-index.json")
        .then((r) => { if (!r.ok) throw new Error("Lookup unavailable"); return r.json(); })
        .then((data: unknown) => {
          if (!Array.isArray(data) || !data.every((i) => i && typeof i.key === "string" && typeof i.href === "string" && i.href.startsWith("/learn/") && typeof i.title === "string" && typeof i.subject === "string")) throw new Error("Invalid lookup");
          if (active) setLookup(data as LookupItem[]);
        })
        .catch(() => { if (active) setLookupError(true); })
        .finally(() => { if (active) setLookupBusy(false); });
    } else {
      setLookupError(false);
      setLookupBusy(false);
      setLookup([]);
    }
    return () => { active = false; };
  }, [items, retry]);

  if (!ready) return null;
  const available: LookupItem[] = lookup.length ? lookup : items;
  const lastItem = available.find((i) => i.key === last);
  const revision = available.filter((i) => states[i.key] === "revision-due" || states[i.key] === "needs-reinforcement").slice(0, 3);
  const next = items.find((i) => !states[i.key] || states[i.key] === "not-started" || states[i.key] === "started");
  const checked = (counts["understood"] ?? 0) + (counts["completed"] ?? 0) + (counts["needs-reinforcement"] ?? 0) + (counts["revision-due"] ?? 0) + (counts["mastery"] ?? 0);
  if (!lastItem && !next && !checked && !lookupError) return null;

  return (
    <section className="card-gold hero-glow mt-6 p-5 md:p-6">
      <span className="chip">🧭 Your Learning Journey</span>
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        {lastItem && (
          <div className="rounded-2xl bg-[#FEF3C7]/70 p-4">
            <p className="text-[.75rem] font-black tracking-wide text-[var(--color-bronze)]">▶ CONTINUE WHERE YOU LEFT OFF</p>
            <p className="mt-1 font-black text-[var(--color-cocoa)]">{lastItem.title}</p>
            <p className="text-[.85rem] font-medium">{lastItem.subject} · {STATE_META[states[lastItem.key] ?? "started"].label}</p>
            <Link href={lastItem.href} className="btn-gold mt-3 !min-h-[44px]">Continue Lesson →</Link>
          </div>
        )}
        {next && (
          <div className="rounded-2xl bg-[#FEF3C7]/70 p-4">
            <p className="text-[.75rem] font-black tracking-wide text-[var(--color-bronze)]">⭐ SUGGESTED STARTING POINT</p>
            <p className="mt-1 font-black text-[var(--color-cocoa)]">{next.title}</p>
            <p className="text-[.85rem] font-medium">{next.subject} · Why this one? {next.reason}</p>
            <Link href={next.href} className="btn-gold mt-3 !min-h-[44px]">Open This Lesson →</Link>
          </div>
        )}
      </div>
      {checked > 0 && (
        <p className="mt-3 text-[.88rem] font-medium">
          Latest check states on this device: <strong>{counts["understood"] ?? 0} passed</strong> · <strong>{counts["completed"] ?? 0} completed, more practice recommended</strong> · <strong>{counts["needs-reinforcement"] ?? 0} need reinforcement</strong> · <strong>{counts["revision-due"] ?? 0} due for revision</strong>. Opening a lesson does not count as a completed check; these results do not by themselves prove mastery.
        </p>
      )}
      {revision.length > 0 && (
        <div className="mt-3">
          <p className="text-[.8rem] font-black tracking-wide text-[var(--color-bronze)]">🔁 REVISION AND REINFORCEMENT</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {revision.map((i) => <Link key={i.key} href={i.href} className="btn-cream !min-h-[40px] !px-4 !text-[.82rem]">{i.title}</Link>)}
          </div>
        </div>
      )}
      {lookupBusy && <p className="mt-3 text-[.85rem] font-medium" role="status" aria-live="polite">Checking the full lesson lookup…</p>}
      {lookupError && <div className="mt-3 text-[.85rem] font-medium" role="status" aria-live="polite"><p>The full lesson lookup is unavailable right now, so some continue or revision links may be missing. Your saved progress has not been removed.</p><button type="button" disabled={lookupBusy} onClick={() => setRetry((n) => n + 1)} className="btn-cream mt-2 !min-h-[40px] !px-4 !text-[.82rem] disabled:opacity-50">{lookupBusy ? "Retrying…" : "Retry lesson lookup"}</button></div>}
    </section>
  );
}
