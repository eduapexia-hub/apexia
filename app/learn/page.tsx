import Link from "next/link";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { subjectsFull } from "@/lib/lessons";
import { DbLearnLibrary } from "@/components/DbPublic";
import LearnJourney, { type JourneyItem } from "@/components/LearnJourney";

import type { Metadata } from "next";
export const metadata: Metadata = { title: "Learn Every Subject — Easy Lessons", description: "Subject-wise easy lessons with tricks, examples and explained practice: Maths, Reasoning, GK, English, Bengali, History, Geography, Polity, Science, Computer, Pedagogy." };

export default function LearnPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-4 pt-8 pb-16">
        <span className="chip">📚 Learn · Subject by Subject</span>
        <h1 className="mt-4 text-3xl font-black text-[var(--color-cocoa)] md:text-4xl">Learn, <span className="gold-text">The Easy Way</span></h1>
        <p className="mt-2 max-w-2xl font-medium">Pick a subject → pick a chapter → learn one small lesson → answer practice questions. Hard topics, explained like a friend.</p>

        <div className="card-gold hero-glow mt-6 p-5 md:p-6">
          <span className="chip">🧭 New Here? Start With Your Exam — Not With the Whole Library</span>
          <h2 className="mt-3 text-xl font-black text-[var(--color-cocoa)]">Confused about what to study? <span className="gold-text">Your exam decides.</span></h2>
          <p className="mt-1.5 max-w-3xl font-medium">This library holds everything — 260+ Maths topics alone. You do <strong>not</strong> need all of it. Open your target exam and Apexia shows you <strong>only your chapters</strong>, in priority order: 🔴 Must Do → 🟡 Important → 🟢 If Time Permits, each topic ending in a full 50-question practice set. Already know your topics? Browse freely here — the library never locks a door.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link href="/exams" className="btn-gold !min-h-[50px]">🏛️ Choose My Exam → See My Path</Link>
            <Link href="/onboarding" className="btn-cream !min-h-[50px]">🎯 Set My Target Exams</Link>
          </div>
          <p className="mt-3 text-[.85rem] font-semibold text-[var(--color-toffee)]">The golden rule: <strong>Exam → Syllabus Path → Lesson → 50-Question Set → Mock.</strong> Follow that loop and nothing is left to confusion.</p>
        </div>
        {(() => {
          const items: JourneyItem[] = [];
          for (const s of subjectsFull) {
            let n = 0;
            for (const c of s.chapters) for (const l of c.lessons) {
              if (n >= 6) break;
              items.push({ key: `${s.slug}-${c.slug}-${l.slug}`, href: `/learn/${s.slug}/${c.slug}/${l.slug}`, title: l.title, subject: s.name, reason: `it is next in your ${s.name} foundation path — later lessons build on it.` });
              n++;
            }
          }
          return <LearnJourney items={items} />;
        })()}

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {subjectsFull.map((s) => {
            const lessons = s.chapters.reduce((n, c) => n + c.lessons.length, 0);
            const ready = s.chapters.some((c) => c.lessons.some((l) => l.practice.length > 0));
            return (
              <Link key={s.slug} href={`/learn/${s.slug}`} className="card-gold flex flex-col p-5">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-b from-[#FFE066] to-[#F59E0B] text-3xl shadow-[inset_0_2px_2px_rgba(255,255,255,.8),inset_0_-3px_0_#B45309,0_8px_18px_rgba(146,64,14,.28)]">{s.icon}</span>
                <h2 className="mt-4 text-lg font-black text-[var(--color-cocoa)]">{s.name}</h2>
                <p className="font-medium text-[.9rem]">{s.tagline}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  <span className="chip !text-[.7rem]">{s.chapters.length} chapters</span>
                  <span className="chip !text-[.7rem]">{lessons} lessons</span>
                  {ready && <span className="chip !text-[.7rem]">▶ Full lesson ready</span>}
                </div>
                <span className="btn-cream mt-4 !min-h-[44px] !text-[.88rem]">Start Learning →</span>
              </Link>
            );
          })}
        </div>

        <DbLearnLibrary />
      </main>
      <BottomNav />
    </>
  );
}
