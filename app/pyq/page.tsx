import Link from "next/link";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { pyqExams } from "@/lib/questionbank";
import { DbPyqList } from "@/components/DbPublic";

import type { Metadata } from "next";
export const metadata: Metadata = { title: "Previous Year Papers (PYQ) with Explained Solutions", description: "Year-wise previous papers with exam+year attribution and explained answers. PYQ-pattern model papers honestly labelled." };

export default function PyqPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-4 pt-8 pb-16">
        <span className="chip">📄 Previous Year Papers · Explained Answers</span>
        <h1 className="mt-4 text-3xl font-black text-[var(--color-cocoa)] md:text-4xl">PYQ Papers — <span className="gold-text">Learn From Real Exams</span></h1>
        <p className="mt-2 max-w-2xl font-medium">Previous papers show you the real level, real topics and real tricks of the exam. On Apexia every PYQ question carries <strong>exam + year + source</strong> and our own explained solution.</p>

        <div className="card-gold mt-6 p-5">
          <p className="font-medium"><strong className="font-black text-[var(--color-cocoa)]">🛡️ Apexia's PYQ Promise:</strong> We publish a paper as "Previous Year" <u>only</u> after verifying it against the official paper/answer key. Papers still under verification are never labelled PYQ — instead you get <span className="chip !text-[.68rem]">PYQ-PATTERN MODEL</span> papers (original questions in the same style), honestly marked. Trust first, always.</p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {pyqExams.map((p) => (
            <article key={p.examSlug} className="card-gold flex flex-col p-6">
              <div className="flex flex-wrap gap-2"><span className="chip">🏢 {p.body}</span>{p.modelPaperSlug ? <span className="chip">▶ Model paper ready</span> : <span className="chip">🗂 Archive in preparation</span>}</div>
              <h2 className="mt-3 text-xl font-black text-[var(--color-cocoa)]">{p.examName}</h2>
              <p className="mt-2 flex-1 text-[.92rem] font-medium leading-relaxed">{p.status}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.modelPaperSlug && <Link href={`/tests/${p.modelPaperSlug}`} className="btn-gold !min-h-[46px]">🏆 Give Model Paper as Test</Link>}
                <Link href={`/exams/${p.examSlug}`} className="btn-cream !min-h-[46px]">Exam Hub →</Link>
              </div>
            </article>
          ))}
        </div>

        <section className="mt-8">
          <h2 className="text-xl font-black text-[var(--color-cocoa)]">📚 How to Use PYQs (GUIDANCE)</h2>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[["1️⃣", "Study the chapter first", "PYQs without basics = frustration. Finish the lesson, then attack its PYQs."], ["2️⃣", "Solve like a real exam", "Timer on, no phone. Then read every explanation — even for correct answers."], ["3️⃣", "Note repeating topics", "Examiners repeat favourite topics. Your weak-area list finds them for you automatically."]].map(([n, t, d]) => (
              <div key={t} className="card-gold p-5"><span className="text-2xl">{n}</span><h3 className="mt-1 font-black text-[var(--color-cocoa)]">{t}</h3><p className="mt-1 text-[.88rem] font-medium">{d}</p></div>
            ))}
          </div>
        </section>

        <DbPyqList />
      </main>
      <BottomNav />
    </>
  );
}
