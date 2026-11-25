"use client";
/* Apexia · Exam-wise Mega Mocks (STEP 30). Blueprint cards for the biggest WB
   exams; each opens a deterministic 25-question mixed paper from the bank. */
import Link from "next/link";
import { EXAM_BLUEPRINTS } from "@/lib/testfactory";

export default function ExamMocks() {
  return (
    <section className="mt-10">
      <span className="chip">🎯 Exam-Wise Mega Mocks · New</span>
      <h2 className="mt-3 text-2xl font-black text-[var(--color-cocoa)]">Papers Built Like <span className="gold-text">Your Dream Exam</span></h2>
      <p className="mt-2 max-w-2xl font-medium">25-question mixed papers in each exam's spirit — subject mix balanced the Apexia way, generated fresh from the explained question bank (Series #1, #2, #3 are different papers, always with full solutions). Practice blueprints, not official patterns — official patterns live on each exam hub.</p>
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {Object.entries(EXAM_BLUEPRINTS).map(([key, bp]) => (
          <div key={key} className="card-gold p-5">
            <h3 className="font-black leading-tight text-[var(--color-cocoa)]">{bp.label}</h3>
            <p className="mt-1.5 text-[.82rem] font-bold text-[var(--color-toffee)]">{bp.parts.map(([s, c]) => `${s} ×${c}`).join(" · ")}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {[1, 2, 3].map((n) => <Link key={n} href={`/tests/exam?exam=${key}&n=${n}`} className="btn-gold !min-h-[40px] !px-3.5 !text-[.8rem]">▶ Paper #{n}</Link>)}
              <Link href={`/exams/${bp.examSlug}`} className="btn-cream !min-h-[40px] !px-3.5 !text-[.8rem]">Exam Hub</Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
