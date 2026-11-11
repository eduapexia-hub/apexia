"use client";
/* Step 585 (Learn Directive §7): the Learn-home journey strip.
   Server passes a small ordered candidate list (first lessons of the path);
   this client strip reads honest learning states on this device and shows:
   Continue (last opened) · Next recommended WITH its reason · state summary
   · revision-due lessons. Nothing here counts opening a page as learning. */
import { useEffect, useState } from "react";
import Link from "next/link";
import { allProgress, lastOpenedKey, STATE_META, type LearnState } from "@/lib/learnProgress";

export interface JourneyItem { key: string; href: string; title: string; subject: string; reason: string }

export default function LearnJourney({ items }: { items: JourneyItem[] }) {
  const [ready, setReady] = useState(false);
  const [states, setStates] = useState<Record<string, LearnState>>({});
  const [last, setLast] = useState<string | null>(null);
  const [revision, setRevision] = useState<JourneyItem[]>([]);
  const [counts, setCounts] = useState<Record<string, number>>({});

  useEffect(() => {
    const all = allProgress();
    const map: Record<string, LearnState> = {};
    const c: Record<string, number> = {};
    for (const a of all) { map[a.key] = a.state; c[a.state] = (c[a.state] ?? 0) + 1; }
    setStates(map); setCounts(c); setLast(lastOpenedKey());
    setRevision(items.filter((i) => map[i.key] === "revision-due" || map[i.key] === "needs-reinforcement").slice(0, 3));
    setReady(true);
  }, [items]);

  if (!ready) return null;
  const lastItem = items.find((i) => i.key === last);
  const next = items.find((i) => !states[i.key] || states[i.key] === "not-started" || states[i.key] === "started");
  const finished = (counts["understood"] ?? 0) + (counts["mastery"] ?? 0) + (counts["completed"] ?? 0);
  if (!lastItem && !next && !finished) return null;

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
            <p className="text-[.75rem] font-black tracking-wide text-[var(--color-bronze)]">⭐ NEXT RECOMMENDED FOR YOU</p>
            <p className="mt-1 font-black text-[var(--color-cocoa)]">{next.title}</p>
            <p className="text-[.85rem] font-medium">{next.subject} · Why this one? {next.reason}</p>
            <Link href={next.href} className="btn-gold mt-3 !min-h-[44px]">Start This Lesson →</Link>
          </div>
        )}
      </div>
      {finished > 0 && (
        <p className="mt-3 text-[.88rem] font-medium">
          Latest check states on this device: <strong>{counts["understood"] ?? 0} passed</strong> · <strong>{counts["completed"] ?? 0} completed, more practice recommended</strong> · <strong>{counts["needs-reinforcement"] ?? 0} need reinforcement</strong> · <strong>{counts["revision-due"] ?? 0} due for revision</strong>. Opening a lesson does not count as a completed check; these results do not by themselves prove mastery.
        </p>
      )}
      {revision.length > 0 && (
        <div className="mt-3">
          <p className="text-[.8rem] font-black tracking-wide text-[var(--color-bronze)]">🔁 REVISION DUE — revisit these before they fade</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {revision.map((i) => <Link key={i.key} href={i.href} className="btn-cream !min-h-[40px] !px-4 !text-[.82rem]">{i.title}</Link>)}
          </div>
        </div>
      )}
    </section>
  );
}
