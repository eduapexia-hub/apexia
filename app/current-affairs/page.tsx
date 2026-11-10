import Link from "next/link";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { caCategories, caSamples, wbCaPacks } from "@/lib/updates";
import { DbCurrentAffairs } from "@/components/DbPublic";
import CaTop15 from "@/components/CaTop15";

import type { Metadata } from "next";
export const metadata: Metadata = { title: "Daily Current Affairs — West Bengal Special", description: "Daily current affairs in simple words with 'why it matters for your exam', weekly revision and monthly compilations." };

export default function CurrentAffairsPage() {
  const today = "Today's Edition";
  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-4 pt-8 pb-16">
        <span className="chip">📰 Current Affairs · Daily · Simple Words</span>
        <h1 className="mt-4 text-3xl font-black text-[var(--color-cocoa)] md:text-4xl">{today} — <span className="gold-text">5 Minutes, Full Marks</span></h1>
        <p className="mt-2 max-w-2xl font-medium">West Bengal first, then India and the world. Every fact shows its source and a one-line <em>"why it matters for your exam"</em>. Read daily, revise weekly, top the GK section.</p>

        <div className="mt-5 flex flex-wrap gap-2">{caCategories.map((c, i) => <span key={c} className={`chip ${i === 0 ? "!border-[var(--color-gold)] font-black" : ""}`}>{c}</span>)}</div>

        <CaTop15 />

        <div className="card-gold mt-6 p-5">
          <p className="font-medium"><strong className="font-black text-[var(--color-cocoa)]">🟡 How Apexia Current Affairs works:</strong> Our team publishes verified items every morning from official &amp; trusted sources (each item below shows the exact format). Items marked <span className="chip !text-[.65rem]">FORMAT SAMPLE</span> demonstrate the layout — real daily editions begin when the Admin Studio publishing desk opens. We never invent news.</p>
        </div>

        <div className="mt-6 space-y-4">
          {caSamples.map((item) => (
            <article key={item.title} className="card-gold p-5 md:p-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="chip">{item.icon} {item.category}</span>
                {item.sample && <span className="chip !border-dashed !text-[.68rem]">FORMAT SAMPLE</span>}
                <span className="ml-auto text-[.78rem] font-bold text-[var(--color-toffee)]">Source: linked with every real item · Published: date shown · Verified by Apexia</span>
              </div>
              <h2 className="mt-3 text-lg font-black text-[var(--color-cocoa)]">{item.title}</h2>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 font-medium">{item.points.map((p) => <li key={p}>{p}</li>)}</ul>
              <p className="mt-3 rounded-xl bg-[#FEF3C7] px-4 py-2.5 text-[.9rem] font-bold text-[var(--color-copper)]">🎯 {item.why}</p>
              <div className="mt-3 flex flex-wrap gap-2"><span className="chip !text-[.7rem]">🔖 Bookmark</span><span className="chip !text-[.7rem]">🔁 Add to Revision</span><Link href="/tests" className="chip !text-[.7rem]">⚡ CA Quiz — in Daily Quiz step</Link></div>
            </article>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[["📅", "Weekly Revision", "Every Sunday: the week's facts as one revision set + quiz"], ["🗓️", "Monthly Compilation", "Month's complete CA as a downloadable PDF (Premium) with 100 MCQs"], ["🗂️", "Searchable Archive", "Find any fact by date, topic or exam — from the Content steps onward"]].map(([i, t, d]) => (
            <div key={t} className="card-gold p-5 text-center"><span className="text-3xl">{i}</span><h3 className="mt-2 font-black text-[var(--color-cocoa)]">{t}</h3><p className="mt-1 text-[.88rem] font-medium">{d}</p></div>
          ))}
        </div>

        <section className="mt-10">
          <span className="chip">🟡 West Bengal Special · CA-Ready Packs</span>
          <h2 className="mt-3 text-2xl font-black text-[var(--color-cocoa)]">Evergreen Bengal Facts That Exams Turn Into <span className="gold-text">Current Affairs</span></h2>
          <p className="mt-2 max-w-2xl font-medium">These are not daily news — they are permanent, verified West Bengal facts that WBCS, WB Police, Clerkship, TET and Food SI papers repeatedly ask as GK/CA questions. Master these six packs and a whole slice of every paper is yours.</p>
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            {wbCaPacks.map((pack) => (
              <article key={pack.title} className="card-gold p-5 md:p-6">
                <div className="flex items-center gap-2"><span className="text-2xl">{pack.icon}</span><h3 className="font-black text-[var(--color-cocoa)]">{pack.title}</h3><span className="chip ml-auto !text-[.65rem]">VERIFIED · EVERGREEN</span></div>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 font-medium">{pack.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
                <p className="mt-3 rounded-xl bg-[#FEF3C7] px-4 py-2.5 text-[.9rem] font-bold text-[var(--color-copper)]">🎯 {pack.why}</p>
              </article>
            ))}
          </div>
        </section>

        <DbCurrentAffairs />
      </main>
      <BottomNav />
    </>
  );
}
