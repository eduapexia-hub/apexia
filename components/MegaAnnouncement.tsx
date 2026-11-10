import Link from "next/link";
import { AGE_GROUPS, AGE_REVISION, LATEST_REPORTED } from "@/lib/ageRules";

/* Steps 513+: the two biggest Apexia headlines of November 2026, impossible to miss —
   (1) 50,000+ explained questions milestone, throbbing like a heartbeat;
   (2) WB's +5-year age relaxation (Notification 1707-F(P2), effective 11 May 2026).
   Gold family only, glossy 3-D, reduced-motion safe. Shows on website AND the PWA
   (same web app), so installed-app students see it after the v78 cache refresh. */
export default function MegaAnnouncement() {
  return (
    <section aria-label="Big announcements" className="mx-auto max-w-6xl px-4 pt-8">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* ===== 50,000+ QUESTIONS — the throbbing milestone ===== */}
        <article className="mega-pulse-card mega-shine relative overflow-hidden rounded-[1.7rem] border-2 border-[#FFC400] bg-gradient-to-b from-[#FFF3C4] via-[#FFE98A] to-[#FFC400] p-6 text-center shadow-[inset_0_2px_2px_rgba(255,255,255,.9),inset_0_-4px_0_#B45309] md:p-7">
          <span className="chip !bg-[#FFFDF5]"><span className="mega-dot inline-block h-2.5 w-2.5 rounded-full bg-[#D97706]" /> HISTORIC MILESTONE · JUST CROSSED 🎉</span>
          <p className="mega-throb mt-4 text-[3.4rem] font-black leading-none tracking-tight text-[var(--color-cocoa)] drop-shadow-[0_3px_0_rgba(255,255,255,.75)] md:text-[4.2rem]">
            50,000<span className="text-[#B45309]">+</span>
          </p>
          <h2 className="mt-2 text-xl font-black text-[var(--color-cocoa)] md:text-2xl">Explained Questions in the Apexia Bank! 🏆</h2>
          <p className="mx-auto mt-2 max-w-md text-[.94rem] font-semibold leading-relaxed text-[#78350F]">
            Every single question written fresh for WB govt exams, explained in the simplest words — no copying, no shortcuts. Practice them, master every subject, and take hold of your government job. 💪
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <span className="chip !bg-[#FFFDF5]">✅ Every answer explained</span>
            <span className="chip !bg-[#FFFDF5]">📚 All subjects A–Z</span>
            <span className="chip !bg-[#FFFDF5]">🎁 Free to practice</span>
          </div>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link href="/practice" className="btn-gold mega-float !min-h-[54px] !px-7 !text-[1.02rem]">Start Practising ▶</Link>
            <Link href="/tests" className="btn-cream !min-h-[54px] !px-6">Give a Mock Test 📝</Link>
          </div>
        </article>

        {/* ===== +5 YEARS AGE RELAXATION — official, May 2026 ===== */}
        <article className="mega-shine card-gold relative overflow-hidden p-6 md:p-7">
          <div className="flex items-start justify-between gap-3">
            <span className="chip"><span className="mega-dot inline-block h-2.5 w-2.5 rounded-full bg-[#65A30D]" /> OFFICIAL · WEST BENGAL GOVT ✅</span>
            <span className="mega-float text-4xl" aria-hidden>🎂</span>
          </div>
          <h2 className="mt-3 text-xl font-black leading-snug text-[var(--color-cocoa)] md:text-2xl">
            Age Limit Raised by <span className="gold-text">+5 Years!</span> Lakhs of Students Eligible Again 🎉
          </h2>
          <p className="mt-2 text-[.93rem] font-semibold leading-relaxed">
            From <strong className="text-[var(--color-cocoa)]">{AGE_REVISION.effectiveFrom}</strong>, the upper age limit for WB govt jobs rose (Finance Dept Notification {AGE_REVISION.notificationNo}, {AGE_REVISION.notificationDate}). SC/ST (+5 yrs) &amp; OBC (+3 yrs) relaxations continue on top.
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {AGE_GROUPS.slice(0, 4).map((g) => (
              <div key={g.group} className="rounded-2xl border border-[var(--color-champagne)] bg-[#FFFDF5] px-2 py-3 text-center shadow-[inset_0_1px_0_#fff,0_5px_12px_rgba(146,64,14,.12)]">
                <p className="text-[.68rem] font-black tracking-wide text-[var(--color-toffee)]">GROUP {g.group}</p>
                <p className="text-[1.55rem] font-black leading-none text-[var(--color-cocoa)]">{g.maxAge}<span className="text-[.8rem] font-black text-[#65A30D]"> yrs</span></p>
                <p className="mt-1 text-[.68rem] font-bold text-[var(--color-toffee)]">was {g.oldMaxAge} · <span className="text-[#65A30D]">+{g.maxAge - g.oldMaxAge}</span></p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[.8rem] font-semibold text-[var(--color-toffee)]">Non-WBPSC bodies (College Service Commission, municipalities, PSUs…) — uniform ceiling now <strong className="text-[var(--color-cocoa)]">45 years</strong>. Higher existing limits stay unchanged.</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href="/eligibility" className="btn-gold !min-h-[52px] !px-6">Check My Eligibility ✅</Link>
            <Link href="/notifications" className="btn-cream !min-h-[52px] !px-5">All Official Updates 📢</Link>
          </div>
        </article>
      </div>

      {/* ===== Latest reported recruitment — honestly labelled ===== */}
      <article className="card-gold mt-5 flex flex-col items-start gap-3 p-5 md:flex-row md:items-center">
        <span className="mega-float text-4xl" aria-hidden>🚨</span>
        <div className="flex-1">
          <p className="text-[.72rem] font-black tracking-wide text-[#B45309]">LATEST · {LATEST_REPORTED.date.toUpperCase()}</p>
          <h3 className="mt-0.5 font-black text-[var(--color-cocoa)]">{LATEST_REPORTED.headline}</h3>
          <p className="mt-1 text-[.88rem] font-medium leading-relaxed">{LATEST_REPORTED.detail}</p>
          <p className="mt-1.5 text-[.8rem] font-bold text-[#92400E]">⚠️ {LATEST_REPORTED.status}</p>
        </div>
        <Link href="/exams" className="btn-gold shrink-0 !min-h-[50px]">Prepare Now ▶</Link>
      </article>
    </section>
  );
}
