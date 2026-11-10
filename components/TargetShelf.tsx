"use client";
/* 🎯 My Target Exams shelf (Sprint S5). One card per chosen exam: the nearest
   live deadline touching it (from the same verified SYSTEM_ITEMS that feed
   the Live Board), plus one-tap doors to hub / mocks / practice / eligibility. */
import Link from "next/link";
import { examBySlug } from "@/lib/exams";
import { SYSTEM_ITEMS, daysUntil, fmtDate } from "@/lib/liveboard";

function nearestDeadline(slug: string, name: string) {
  const words = (slug.replace(/-/g, " ") + " " + name).toLowerCase().split(/[^a-z]+/).filter((w) => w.length > 3);
  const hits = SYSTEM_ITEMS.filter((it) => {
    const t = (it.title + " " + (it.detail ?? "")).toLowerCase();
    return words.some((w) => t.includes(w));
  });
  const dated = hits
    .map((it) => ({ it, d: it.applyLast ?? it.examDate }))
    .filter((x) => x.d && (daysUntil(x.d) ?? -1) >= 0)
    .sort((a, b) => String(a.d).localeCompare(String(b.d)));
  return dated[0] ?? null;
}

export default function TargetShelf({ targets }: { targets: string[] }) {
  if (!targets.length) return null;
  return (
    <section className="mt-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-black text-[var(--color-cocoa)]">🎯 My Target Exams</h2>
        <Link href="/onboarding" className="chip !text-[.72rem]">✏️ Change targets</Link>
      </div>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {targets.map((slug) => {
          const e = examBySlug(slug);
          if (!e) return null;
          const nd = nearestDeadline(slug, e.name);
          const left = nd?.d ? daysUntil(nd.d) : null;
          return (
            <article key={slug} className="card-gold p-4">
              <h3 className="font-black leading-tight text-[var(--color-cocoa)]">{e.name}</h3>
              <p className="text-[.75rem] font-bold text-[var(--color-toffee)]">{e.body}</p>
              {nd && left !== null ? (
                <p className="mt-2.5 rounded-xl bg-[#FEF3C7] px-3 py-2 text-[.82rem] font-black text-[var(--color-copper)]">
                  {left === 0 ? "🚨 LAST DATE TODAY" : left <= 7 ? `🚨 ${left} day${left === 1 ? "" : "s"} left` : `📅 ${fmtDate(nd.d)}`} — {nd.it.title.slice(0, 60)}{nd.it.title.length > 60 ? "…" : ""}
                </p>
              ) : (
                <p className="mt-2.5 rounded-xl bg-[#FFFDF5] px-3 py-2 text-[.82rem] font-bold text-[var(--color-toffee)]">✅ No open deadline right now — we watch the official portal for you.</p>
              )}
              <div className="mt-3 flex flex-wrap gap-1.5">
                <Link href={`/exams/${slug}`} className="btn-gold !min-h-[38px] !px-3 !text-[.76rem]">Exam Hub</Link>
                <Link href="/tests" className="btn-cream !min-h-[38px] !px-3 !text-[.76rem]">🏆 Mocks</Link>
                <Link href="/practice" className="btn-cream !min-h-[38px] !px-3 !text-[.76rem]">⚡ Practice</Link>
                <Link href="/eligibility" className="btn-cream !min-h-[38px] !px-3 !text-[.76rem]">✅ Eligibility</Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
