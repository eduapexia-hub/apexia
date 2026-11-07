import Link from "next/link";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { subjectsFull } from "@/lib/lessons";
import { DbLearnLibrary } from "@/components/DbPublic";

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
