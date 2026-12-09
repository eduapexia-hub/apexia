import Link from "next/link";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { mockTests } from "@/lib/tests";
import { DbTestsSection } from "@/components/DbPublic";
import AutoSeries from "@/components/AutoSeries";
import ExamMocks from "@/components/ExamMocks";

import type { Metadata } from "next";
export const metadata: Metadata = { title: "Free Mock Tests — Timed Practice", description: "Timed mock tests with palette, negative marking, result analysis and weak-topic mapping for WB Police, Clerkship and more." };

export default function TestsPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-4 pt-8 pb-16">
        <span className="chip">🏆 Mock Tests · Timed Practice</span>
        <h1 className="mt-4 text-3xl font-black text-[var(--color-cocoa)] md:text-4xl">Test <span className="gold-text">Yourself</span></h1>
        <p className="mt-2 max-w-2xl font-medium">Timed mock practice inspired by exam conditions — timer, palette and negative marking. Then a report with score, accuracy, weak topics and explained solutions.</p>

        <div className="card-gold mt-6 flex flex-col items-center gap-3 p-5 text-center md:flex-row md:text-left">
          <span className="text-4xl">🎛️</span>
          <p className="flex-1 font-medium"><strong className="font-black text-[var(--color-cocoa)]">How it works:</strong> Pick a test → Read 10-second rules → Practise with the timer and question palette → Submit → See exactly which topics to study next. Your test history is saved on this device only. Test-history account sync is not implemented; clearing browser storage can remove it.</p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {mockTests.map((t) => (
            <article key={t.slug} className="card-gold flex flex-col p-6">
              <div className="flex items-center gap-2"><span className="chip">{t.free ? "🎁 FREE" : "🔒 Premium"}</span><span className="chip">{t.exam}</span></div>
              <h2 className="mt-3 text-xl font-black text-[var(--color-cocoa)]">{t.title}</h2>
              <div className="mt-4 grid grid-cols-4 gap-2 text-center">
                {[["❓", t.questions.length + " Qs"], ["⏱", t.minutes + " min"], ["🏅", (t.questions.length * t.marksPerQ) + " marks"], ["➖", "−" + t.negative]].map(([i, v]) => (
                  <div key={v} className="rounded-xl bg-[#FEF3C7]/80 p-2"><p>{i}</p><p className="text-[.82rem] font-black text-[var(--color-cocoa)]">{v}</p></div>
                ))}
              </div>
              <p className="mt-3 flex-1 text-[.88rem] font-medium">Subjects: {[...new Set(t.questions.map((q) => q.subject))].join(" · ")}</p>
              <Link href={`/tests/${t.slug}`} className="btn-gold mt-4 w-full">▶ Start This Test</Link>
            </article>
          ))}
        </div>

        <DbTestsSection />

        <ExamMocks />
        <AutoSeries />

        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[["📅", "Daily Quiz", "10 mixed questions every day — coming with Current Affairs step"], ["🧩", "Sectional Tests", "Only Maths, only Reasoning — target one subject at a time"], ["🔴", "Live Tests", "Fixed-time tests with rank & leaderboard — coming soon"]].map(([i, t, d]) => (
            <div key={t} className="card-gold p-5 text-center"><span className="text-3xl">{i}</span><h3 className="mt-2 font-black text-[var(--color-cocoa)]">{t}</h3><p className="mt-1 text-[.86rem] font-medium">{d}</p><span className="chip mt-3 !text-[.7rem]">Coming in next steps</span></div>
          ))}
        </div>
      </main>
      <BottomNav />
    </>
  );
}
