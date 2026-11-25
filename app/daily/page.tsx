"use client";
import Link from "next/link";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import LiveBoard from "@/components/LiveBoard";
import { LATEST_REPORTED } from "@/lib/ageRules";

/* 🗞️ Daily Lifeline (Sprint S1) — the newspaper page.
   One visit = full picture: live board, never-miss checklist, today's CA,
   rule-change log, week ahead. Engine (S2) + CA Engine (S4) feed these shelves. */

const CHECKLIST: [string, string, string][] = [
  ["📢", "Every Official Notice", "All WB boards watched — WBPSC, Police, SSC, Health, Panchayat & more"],
  ["🗓️", "Every Date That Matters", "Registration open/close, exam days, admit cards, results — with countdowns"],
  ["📜", "Every Rule Change", "Like the +5-year age relaxation — explained in simple words the same week"],
  ["📚", "Full Syllabus, A–Z", "Every subject, chapter and topic — nothing skipped, ever"],
  ["📰", "Daily Current Affairs", "The day's exam-probable questions, picked by pattern — not by chance"],
  ["📝", "Practice & Mocks Daily", "50,000+ explained questions, daily quiz and full mock tests"],
  ["✉️", "Alerts in Your Inbox", "Your target exams' news by email — coming with the Email Lifeline"],
];

export default function DailyPage() {
  const today = new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-4 pt-8 pb-16">
        <div className="text-center">
          <span className="chip"><span className="mega-dot inline-block h-2.5 w-2.5 rounded-full bg-[#EA580C]" /> APEXIA DAILY LIFELINE · {today.toUpperCase()}</span>
          <h1 className="mt-4 text-3xl font-black text-[var(--color-cocoa)] md:text-4xl">Your Daily <span className="gold-text">Newspaper for a Govt Job</span> 🗞️</h1>
          <p className="mx-auto mt-2 max-w-2xl font-medium">
            Open this page every morning. Every announcement, date, rule and lesson is already here — <strong className="text-[var(--color-cocoa)]">you depend on no teacher, no coaching, no WhatsApp group. Nothing can be missed.</strong>
          </p>
        </div>

        <LiveBoard limit={9} heading={false} />

        {/* Never-Miss Checklist */}
        <section className="card-gold mega-shine relative mt-10 overflow-hidden p-6 md:p-8" aria-label="Never miss anything">
          <h2 className="text-center text-xl font-black text-[var(--color-cocoa)] md:text-2xl">✅ The Never-Miss Promise — Everything, in One Place</h2>
          <p className="mx-auto mt-1 max-w-xl text-center font-medium">Elsewhere, you hear only what someone chooses to tell you. Here, the full picture is always waiting for you.</p>
          <div className="mx-auto mt-6 grid max-w-4xl grid-cols-1 gap-3 sm:grid-cols-2">
            {CHECKLIST.map(([icon, t, d]) => (
              <div key={t} className="flex gap-3 rounded-2xl border border-[var(--color-champagne)] bg-[#FFFDF5]/90 p-4">
                <span className="text-3xl">{icon}</span>
                <span><strong className="block font-black text-[var(--color-cocoa)]">{t} ✅</strong><span className="text-[.88rem] font-medium leading-relaxed">{d}</span></span>
              </div>
            ))}
            <div className="flex items-center justify-center rounded-2xl bg-gradient-to-b from-[#FFE066] to-[#FFC400] p-4 text-center shadow-[inset_0_2px_2px_rgba(255,255,255,.85),inset_0_-3px_0_#B45309]">
              <p className="font-black text-[var(--color-cocoa)]">💛 One visit a day = zero missed chances.</p>
            </div>
          </div>
        </section>

        {/* Today's study shelves */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          <article className="card-gold p-5">
            <span className="text-4xl">📰</span>
            <h3 className="mt-2 font-black text-[var(--color-cocoa)]">Today&apos;s Current Affairs</h3>
            <p className="mt-1 text-[.9rem] font-medium leading-relaxed">Exam-probable questions picked from today&apos;s news by exam pattern — West Bengal + India + world, in simplest words.</p>
            <Link href="/current-affairs" className="btn-gold mt-4 !min-h-[46px] !text-[.9rem]">Read Today&apos;s CA ▶</Link>
          </article>
          <article className="card-gold p-5">
            <span className="text-4xl">🎂</span>
            <h3 className="mt-2 font-black text-[var(--color-cocoa)]">Rule Change of the Year</h3>
            <p className="mt-1 text-[.9rem] font-medium leading-relaxed">Age limit +5 years (A 41 · B 44 · C &amp; D 45) since 11 May 2026. Lakhs are eligible again — are you?</p>
            <Link href="/eligibility" className="btn-gold mt-4 !min-h-[46px] !text-[.9rem]">Check Eligibility ✅</Link>
          </article>
          <article className="card-gold p-5">
            <span className="text-4xl">🚨</span>
            <h3 className="mt-2 font-black text-[var(--color-cocoa)]">Biggest Announced Recruitment</h3>
            <p className="mt-1 text-[.9rem] font-medium leading-relaxed">{LATEST_REPORTED.headline}. Official notice awaited at {LATEST_REPORTED.portal}.</p>
            <Link href="/exams" className="btn-gold mt-4 !min-h-[46px] !text-[.9rem]">Start Preparing ▶</Link>
          </article>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/daily-quiz" className="btn-gold">Today&apos;s Quiz ▶</Link>
          <Link href="/calendar" className="btn-cream">Exam Calendar 📅</Link>
          <Link href="/notifications" className="btn-cream">All Official Updates 📢</Link>
          <Link href="/practice" className="btn-cream">Practice 50,000+ Questions 🏆</Link>
        </div>
      </main>
      <BottomNav />
    </>
  );
}
