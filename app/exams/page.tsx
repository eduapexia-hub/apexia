import Link from "next/link";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { examFamilies } from "@/lib/data";
import { exams } from "@/lib/exams";
import { DbPublishedExams } from "@/components/LiveStrips";

import type { Metadata } from "next";
export const metadata: Metadata = { title: "All West Bengal Govt Exams A–Z", description: "WBCS, WB Police, Kolkata Police, Primary TET, SLST, WBPSC Clerkship, Health, Panchayat, Courts, contractual & voluntary posts — every exam hub in one place." };

const typeBadge: Record<string, string> = { FULL_PREP: "🎓 Full Preparation", SCREENING_PREP: "📋 Screening + Guidance", INFO_ONLY: "ℹ️ Full Info + How to Join" };

export default function ExamsPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-4 pt-8 pb-16">
        <span className="chip">🏛️ West Bengal Govt Exams · A to Z</span>
        <h1 className="mt-4 text-3xl font-black text-[var(--color-cocoa)] md:text-4xl">All Exams, <span className="gold-text">One Place</span></h1>
        <p className="mt-2 max-w-2xl font-medium">Permanent, contractual, scheme and voluntary posts — every West Bengal government recruitment. Tap any exam to open its complete Exam Hub.</p>

        <section className="card-gold mt-6 p-5" aria-labelledby="syllabus-explorer-heading">
          <h2 id="syllabus-explorer-heading" className="text-xl font-bold text-[var(--color-cocoa)]">Editorial Syllabus &amp; Preparation Blueprint</h2>
          <p className="mt-2 font-medium"><strong>This is not an official government website. Always verify from the official notification.</strong></p>
          <p className="mt-2 font-medium">Explore 50 priority-ordered editorial study portfolios, compare overlap and browse bilingual topics. This is an indicative study aid, not an official syllabus. Translations, depth levels and conditional preparation stages require review.</p>
          <Link href="/syllabus-prototype" className="btn-cream mt-4 inline-flex">Explore portfolios and overlap →</Link>
          <p className="mt-2 text-sm">Open a topic or sub-concept in the explorer to start its visual lesson where authored; other lesson outlines are marked in preparation.</p>
        </section>
        <DbPublishedExams />

        {examFamilies.map((f) => {
          const list = exams.filter((e) => e.family === f.slug);
          if (!list.length) return null;
          return (
            <section key={f.slug} className="mt-10">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-b from-[#FFE066] to-[#F59E0B] text-xl shadow-[inset_0_1px_1px_#fff,inset_0_-2px_0_#B45309,0_6px_14px_rgba(146,64,14,.25)]">{f.icon}</span>
                <div><h2 className="text-xl font-black text-[var(--color-cocoa)]">{f.title}</h2><p className="text-[.8rem] font-bold text-[var(--color-toffee)]">{f.titleBn} · {list.length} exams shown</p></div>
              </div>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {list.map((e) => (
                  <Link key={e.slug} href={`/exams/${e.slug}`} className="card-gold flex flex-col p-5">
                    {e.model && <span className="chip !bg-none mb-2 self-start border-[var(--color-gold)] font-black">⭐ Model Exam Hub — Fully Built</span>}
                    <h3 className="font-black leading-snug text-[var(--color-cocoa)]">{e.name}</h3>
                    <p className="text-[.78rem] font-bold text-[var(--color-toffee)]">{e.nameBn}</p>
                    <p className="mt-2 text-[.85rem] font-medium">🏢 {e.body}</p>
                    <p className="text-[.85rem] font-medium">🎓 {e.qualification}</p>
                    <span className="mt-3"><span className="chip !text-[.72rem]">{typeBadge[e.type]}</span></span>
                    <span className="btn-cream mt-4 !min-h-[44px] !text-[.88rem]">Open Exam Hub →</span>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
        <div className="card-gold mt-12 p-5 text-center">
          <p className="font-medium"><strong className="font-black text-[var(--color-cocoa)]">More posts are added continuously.</strong> Apexia tracks every WBPSC, WBPRB, WBSSC, WBBPE, WBHRB, MSCWB, court, PSU, panchayat, contractual and voluntary recruitment — each verified from its official notification before publishing.</p>
        </div>
      </main>
      <BottomNav />
    </>
  );
}
