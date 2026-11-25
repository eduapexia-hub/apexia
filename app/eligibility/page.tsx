"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { AGE_GROUPS, AGE_REVISION, CATEGORY_RELAX, AGE_SOURCES } from "@/lib/ageRules";

/* Eligibility Meter — updated to the May 2026 WB age revision
   (Notification 1707-F(P2), effective 11 May 2026).
   Student enters birth date + category + education; the meter checks
   every WB job group against the NEW upper limits with category relaxation. */

function ageOn(dob: string, on: Date): number | null {
  if (!dob) return null;
  const b = new Date(dob + "T00:00:00");
  if (isNaN(b.getTime())) return null;
  let a = on.getFullYear() - b.getFullYear();
  const m = on.getMonth() - b.getMonth();
  if (m < 0 || (m === 0 && on.getDate() < b.getDate())) a--;
  return a;
}

const EDU_ROUTES: { id: string; label: string; hint: string }[] = [
  { id: "e8", label: "Class 8 pass", hint: "Civic Volunteer, Village Police & Group D support roles (per notice)" },
  { id: "mad", label: "Madhyamik (Class 10)", hint: "Police Constable, Group D, Panchayat, many clerical posts" },
  { id: "hs", label: "Higher Secondary (10+2)", hint: "Clerk, DEO, Primary-linked & technical entry posts" },
  { id: "grad", label: "Graduate (any stream)", hint: "WBCS, Miscellaneous, Clerkship, SI & most Group A/B/C posts" },
  { id: "pg", label: "Postgraduate / B.Ed / Professional", hint: "SLST, Assistant Professor, specialist & technical posts" },
];

export default function EligibilityPage() {
  const [dob, setDob] = useState("");
  const [cat, setCat] = useState("GEN");
  const [edu, setEdu] = useState("grad");
  const today = useMemo(() => new Date(), []);
  const age = ageOn(dob, today);
  const relax = CATEGORY_RELAX.find((c) => c.id === cat) ?? CATEGORY_RELAX[0];
  const eduInfo = EDU_ROUTES.find((e) => e.id === edu);

  const rows = AGE_GROUPS.map((g) => {
    const cap = g.maxAge + relax.addYears;
    const ok = age !== null && age >= g.minAge && age <= cap;
    const tooYoung = age !== null && age < g.minAge;
    const pct = age === null ? 0 : Math.min(100, Math.round((age / cap) * 100));
    return { ...g, cap, ok, tooYoung, pct };
  });
  const anyOk = rows.some((r) => r.ok);

  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-4 pt-8 pb-16">
        <span className="chip"><span className="mega-dot inline-block h-2.5 w-2.5 rounded-full bg-[#65A30D]" /> UPDATED · MAY 2026 AGE RULES ✅</span>
        <h1 className="mt-4 text-3xl font-black text-[var(--color-cocoa)] md:text-4xl">Can I Apply? <span className="gold-text">Eligibility Meter</span></h1>
        <p className="mt-2 max-w-2xl font-medium">
          West Bengal raised the upper age limit by <strong className="text-[var(--color-cocoa)]">+5 years</strong> from {AGE_REVISION.effectiveFrom} (Finance Department Notification {AGE_REVISION.notificationNo}, {AGE_REVISION.notificationDate}). Enter your details — the meter checks you against the <strong className="text-[var(--color-cocoa)]">new</strong> limits, with your category relaxation added.
        </p>

        {/* New limits at a glance */}
        <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-5">
          {AGE_GROUPS.map((g) => (
            <div key={g.group} className="card-gold p-4 text-center">
              <p className="text-[.7rem] font-black tracking-wide text-[var(--color-toffee)]">{g.label.toUpperCase()}</p>
              <p className="mt-1 text-3xl font-black text-[var(--color-cocoa)]">{g.maxAge} <span className="text-sm text-[#65A30D]">yrs</span></p>
              <p className="text-[.75rem] font-bold text-[var(--color-toffee)]">was {g.oldMaxAge} · min {g.minAge}+</p>
              <p className="mt-1 text-[.72rem] font-medium leading-snug">{g.examples}</p>
            </div>
          ))}
        </div>

        {/* The meter */}
        <section className="card-gold mt-6 p-5 md:p-7" aria-label="Eligibility checker">
          <h2 className="text-xl font-black text-[var(--color-cocoa)]">🧮 Check Yourself in 10 Seconds</h2>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
            <label className="block">
              <span className="text-[.82rem] font-black text-[var(--color-cocoa)]">🎂 Your date of birth</span>
              <input type="date" value={dob} max={today.toISOString().slice(0, 10)} onChange={(e) => setDob(e.target.value)} className="mt-1.5 w-full rounded-2xl border border-[var(--color-champagne)] bg-[#FFFDF5] px-4 py-3 font-bold text-[var(--color-cocoa)] shadow-inner outline-none focus:border-[#F59E0B]" />
            </label>
            <label className="block">
              <span className="text-[.82rem] font-black text-[var(--color-cocoa)]">🪪 Your category</span>
              <select value={cat} onChange={(e) => setCat(e.target.value)} className="mt-1.5 w-full rounded-2xl border border-[var(--color-champagne)] bg-[#FFFDF5] px-4 py-3 font-bold text-[var(--color-cocoa)] shadow-inner outline-none focus:border-[#F59E0B]">
                {CATEGORY_RELAX.map((c) => <option key={c.id} value={c.id}>{c.label}{c.addYears ? ` (+${c.addYears} yrs)` : ""}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="text-[.82rem] font-black text-[var(--color-cocoa)]">🎓 Your education</span>
              <select value={edu} onChange={(e) => setEdu(e.target.value)} className="mt-1.5 w-full rounded-2xl border border-[var(--color-champagne)] bg-[#FFFDF5] px-4 py-3 font-bold text-[var(--color-cocoa)] shadow-inner outline-none focus:border-[#F59E0B]">
                {EDU_ROUTES.map((e) => <option key={e.id} value={e.id}>{e.label}</option>)}
              </select>
            </label>
          </div>

          {age === null ? (
            <p className="mt-5 rounded-2xl bg-[#FEF3C7] p-4 text-center font-bold text-[var(--color-copper)]">👆 Pick your date of birth above — your personal meter will appear here instantly.</p>
          ) : (
            <>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <span className="chip !text-[.95rem]">Your age today: <strong>{age} years</strong></span>
                <span className="chip !text-[.95rem]">{relax.label}{relax.addYears ? ` · +${relax.addYears} yrs relaxation` : ""}</span>
                {anyOk
                  ? <span className="rounded-full bg-[#65A30D] px-4 py-2 text-[.9rem] font-black text-white shadow-[0_6px_14px_rgba(101,163,13,.4)]">🎉 YOU ARE ELIGIBLE — see green rows below!</span>
                  : <span className="rounded-full bg-[#EA580C] px-4 py-2 text-[.9rem] font-black text-white">Check the rows below carefully</span>}
              </div>
              <p className="mt-2 text-[.82rem] font-semibold text-[var(--color-toffee)]">{relax.note}</p>
              <div className="mt-4 space-y-3">
                {rows.map((r) => (
                  <div key={r.group} className={`rounded-2xl border p-4 ${r.ok ? "border-[#A3C585] bg-[#F7FEE7]" : "border-[var(--color-champagne)] bg-[#FFFDF5]"}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-black text-[var(--color-cocoa)]">{r.label}</p>
                      <span className={`rounded-full px-3 py-1 text-[.75rem] font-black ${r.ok ? "bg-[#65A30D] text-white" : "bg-[#FEF3C7] text-[var(--color-copper)]"}`}>
                        {r.ok ? "✅ ELIGIBLE" : r.tooYoung ? `⏳ From age ${r.minAge}` : "❌ Above limit"}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[.8rem] font-medium">{r.examples} · Age window: {r.minAge}–{r.cap} yrs for you</p>
                    <div className="mt-2 h-3.5 overflow-hidden rounded-full bg-[#FEF3C7] shadow-inner" role="progressbar" aria-valuenow={r.pct} aria-valuemin={0} aria-valuemax={100} aria-label={`${r.label} age meter`}>
                      <div className={`h-full rounded-full transition-all duration-700 ${r.ok ? "bg-gradient-to-r from-[#A3C585] to-[#65A30D]" : "bg-gradient-to-r from-[#FFE066] to-[#EA580C]"}`} style={{ width: `${Math.max(4, r.pct)}%` }} />
                    </div>
                    <p className="mt-1 text-[.72rem] font-bold text-[var(--color-toffee)]">You are at {r.pct}% of your {r.cap}-year window{r.ok ? " — apply with confidence!" : ""}</p>
                  </div>
                ))}
              </div>
              {eduInfo && <p className="mt-4 rounded-2xl bg-[#FEF3C7] p-4 font-semibold text-[var(--color-copper)]">🎓 With <strong>{eduInfo.label}</strong>, your best-fit doors: {eduInfo.hint}. <Link href="/exams" className="font-black underline">See matching exams →</Link></p>}
            </>
          )}
          <p className="mt-4 text-[.78rem] font-medium leading-relaxed text-[var(--color-toffee)]">
            ⚠️ Honest note: exact age is calculated on the date each official notification specifies (often 1 January of the exam year), and some posts keep their own higher limits — those continue unchanged. This meter uses the May-2026 revised ceilings; always confirm your post's final rule in its official notification. Sources: {AGE_SOURCES.map((s) => s.label).join(" · ")}.
          </p>
        </section>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/practice" className="btn-gold">Start Free Practice ▶</Link>
          <Link href="/exams" className="btn-cream">Browse All WB Exams 🏛️</Link>
          <Link href="/notifications" className="btn-cream">Latest Official Updates 📢</Link>
        </div>
      </main>
      <BottomNav />
    </>
  );
}
