"use client";
import { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { noticeBoards, noticeTypes, type NoticeType } from "@/lib/updates";
import { DbPublishedNotices } from "@/components/LiveStrips";
import { AGE_GROUPS, AGE_REVISION, LATEST_REPORTED } from "@/lib/ageRules";
import { R018_PUSH_ENABLED } from "@/app/push/config";
import { disablePushNotifications } from "@/app/push/client";

export default function NotificationsPage() {
  const [type, setType] = useState<NoticeType | "All">("All");
  const [q, setQ] = useState("");
  const [pushOffBusy, setPushOffBusy] = useState(false);
  const [pushOffMessage, setPushOffMessage] = useState("");

  const turnOffPhoneAlerts = async () => {
    setPushOffBusy(true);
    setPushOffMessage("");
    const disabled = await disablePushNotifications();
    setPushOffMessage(disabled
      ? "Phone alerts are turned off on this device."
      : "We could not confirm that phone alerts were removed. Please try again.");
    setPushOffBusy(false);
  };
  const boards = noticeBoards.filter((b) => (b.body + b.watches.join(" ")).toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-4 pt-8 pb-16">
        <span className="chip">📢 Notifications · Admit Cards · Results</span>
        <h1 className="mt-4 text-3xl font-black text-[var(--color-cocoa)] md:text-4xl">Latest <span className="gold-text">Official Updates</span></h1>
        <p className="mt-2 max-w-2xl font-medium">Every recruitment post below is verified from the official notification before it appears — with source link, notification number and last-verified date. Apexia never publishes rumours.</p>

        <div className="mt-6 flex flex-col gap-3 md:flex-row">
          <div className="flex flex-1 items-center gap-2 rounded-full border border-[var(--color-champagne)] bg-[#FFFDF5] p-1.5 shadow-[0_10px_24px_rgba(146,64,14,.14)]">
            <span className="pl-3">🔍</span>
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search board or post… e.g. Police, Nurse, Clerk" className="w-full bg-transparent font-medium text-[var(--color-cocoa)] outline-none placeholder:text-[var(--color-toffee)]" aria-label="Search notifications" />
          </div>
          <div className="flex flex-wrap gap-2">
            {(["All", ...noticeTypes] as const).map((t) => <button key={t} onClick={() => setType(t)} className={type === t ? "btn-gold !min-h-[42px] !px-4 !text-[.85rem]" : "btn-cream !min-h-[42px] !px-4 !text-[.85rem]"}>{t === "All" ? "All Updates" : t + "s"}</button>)}
          </div>
        </div>

        <DbPublishedNotices />

        {R018_PUSH_ENABLED && (
        <section className="card-gold mt-6 flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between" aria-labelledby="push-preferences-title">
          <div>
            <h2 id="push-preferences-title" className="font-black text-[var(--color-cocoa)]">🔔 Phone alert preferences</h2>
            <p className="mt-1 text-sm font-medium">You can turn off Apexia exam alerts for this browser at any time. This also removes its saved push subscription.</p>
            {pushOffMessage && <p className="mt-2 text-sm font-bold text-[var(--color-cocoa)]" role="status" aria-live="polite">{pushOffMessage}</p>}
          </div>
          <button type="button" onClick={turnOffPhoneAlerts} disabled={pushOffBusy} className="btn-cream !min-h-[44px] shrink-0 !px-4 !text-sm">
            {pushOffBusy ? "Turning off…" : "Turn Off Phone Alerts"}
          </button>
        </section>
        )}

        {/* Verified May-2026 age revision + latest reported recruitment (Steps 513+) */}
        <section className="card-gold mt-6 p-5 md:p-6" aria-label="Verified government updates">
          <span className="chip">✅ VERIFIED OFFICIAL UPDATE · {AGE_REVISION.notificationDate.toUpperCase()}</span>
          <h2 className="mt-3 text-xl font-black text-[var(--color-cocoa)]">🎂 Upper Age Limit Raised by +5 Years — All WB Govt Jobs</h2>
          <p className="mt-1.5 font-medium leading-relaxed">
            {AGE_REVISION.department} Notification <strong className="text-[var(--color-cocoa)]">{AGE_REVISION.notificationNo}</strong> ({AGE_REVISION.notificationDate}), amending the {AGE_REVISION.rule}, effective <strong className="text-[var(--color-cocoa)]">{AGE_REVISION.effectiveFrom}</strong>: Group A → <strong className="text-[var(--color-cocoa)]">41</strong>, Group B → <strong className="text-[var(--color-cocoa)]">44</strong>, Group C &amp; D → <strong className="text-[var(--color-cocoa)]">45</strong>; non-WBPSC statutory bodies, govt companies &amp; local authorities → uniform <strong className="text-[var(--color-cocoa)]">45</strong>. Higher existing limits continue; SC/ST (+5) &amp; OBC (+3) relaxations continue on top.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {AGE_GROUPS.map((g) => <span key={g.group} className="chip">{g.label}: {g.oldMaxAge} → {g.maxAge} yrs</span>)}
          </div>
          <Link href="/eligibility" className="btn-gold mt-4 !min-h-[48px]">Check My Eligibility ✅</Link>
          <div className="mt-5 rounded-2xl border border-[var(--color-champagne)] bg-[#FFFDF5] p-4">
            <p className="text-[.72rem] font-black tracking-wide text-[#B45309]">LATEST REPORTED · {LATEST_REPORTED.date.toUpperCase()}</p>
            <h3 className="mt-0.5 font-black text-[var(--color-cocoa)]">🚨 {LATEST_REPORTED.headline}</h3>
            <p className="mt-1 text-[.88rem] font-medium leading-relaxed">{LATEST_REPORTED.detail}</p>
            <p className="mt-1 text-[.8rem] font-bold text-[#92400E]">⚠️ {LATEST_REPORTED.status}</p>
          </div>
        </section>

        <div className="card-gold mt-6 p-5 text-center">
          <span className="text-4xl">🛡️</span>
          <h2 className="mt-2 font-black text-[var(--color-cocoa)]">Verified posts appear here the day recruitment opens</h2>
          <p className="mx-auto mt-1 max-w-xl font-medium">Right now Apexia is in its build phase. Our Admin publishing desk (with the source-block rule) opens before launch. Till then, use the official watch-list below — these are the exact portals we monitor daily for you.</p>
          {type !== "All" && <p className="mt-2"><span className="chip">Showing: {type}s — verified posts will list here first</span></p>}
        </div>

        <h2 className="mt-10 text-xl font-black text-[var(--color-cocoa)]">👁️ Official Watch-List — Who Recruits What</h2>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {boards.map((b) => (
            <article key={b.body} className="card-gold flex flex-col p-5">
              <span className="text-3xl">{b.icon}</span>
              <h3 className="mt-2 font-black text-[var(--color-cocoa)]">{b.body}</h3>
              <p className="text-[.8rem] font-bold text-[var(--color-toffee)]">🌐 {b.portal}</p>
              <div className="mt-3 flex flex-1 flex-wrap content-start gap-1.5">{b.watches.map((w) => <span key={w} className="rounded-full bg-[#FEF3C7] px-2 py-0.5 text-[.72rem] font-bold text-[var(--color-copper)]">{w}</span>)}</div>
              <Link href="/exams" className="btn-cream mt-4 !min-h-[42px] !text-[.85rem]">See Exams →</Link>
            </article>
          ))}
          {!boards.length && <p className="font-medium">No board matches “{q}”. Try Police, WBPSC, Nurse…</p>}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-3">
          {[["📥", "Admit Cards", "Download links + exam-day checklist, published when boards release them"], ["🔑", "Answer Keys", "Official keys + objection guidance + expected cut-off discussion (labelled GUIDANCE)"], ["🏆", "Results", "Result links, merit-list explainers & next-step guidance for qualifiers"]].map(([i, t, d]) => (
            <div key={t} className="card-gold p-5"><span className="text-3xl">{i}</span><h3 className="mt-2 font-black text-[var(--color-cocoa)]">{t}</h3><p className="mt-1 text-[.88rem] font-medium">{d}</p></div>
          ))}
        </div>
      </main>
      <BottomNav />
    </>
  );
}
