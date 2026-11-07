"use client";
/* Apexia · Live database exam viewer (STEP 16). Shows an exam the owner added
   in the Admin Exam Editor before its full Exam Hub is built. Official facts
   display only with their source + verification fields — the honesty rule. */
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { fetchDbExam } from "@/lib/livepool";
import type { DbRow } from "@/lib/bridge";

const S = (v: unknown, d = "") => (v === null || v === undefined ? d : String(v));
const fmt = (v: unknown) => { if (!v) return ""; const d = new Date(String(v)); return Number.isNaN(d.getTime()) ? String(v) : d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }); };
const typeBadge: Record<string, string> = { FULL_PREP: "🎓 Full Preparation", SCREENING_PREP: "📋 Screening + Guidance", INFO_ONLY: "ℹ️ Full Info + How to Join" };

function ExamInner() {
  const sp = useSearchParams();
  const slug = sp.get("slug") ?? "";
  const [exam, setExam] = useState<DbRow | null>(null);
  const [state, setState] = useState<"loading" | "ready" | "missing">("loading");
  useEffect(() => {
    let on = true;
    fetchDbExam(slug).then((e) => { if (!on) return; setExam(e); setState(e ? "ready" : "missing"); }).catch(() => { if (on) setState("missing"); });
    return () => { on = false; };
  }, [slug]);
  if (state === "loading") return <main className="mx-auto max-w-xl px-4 pt-16 pb-16 text-center font-black text-[var(--color-cocoa)]">Loading exam…</main>;
  if (state === "missing" || !exam) return (
    <main className="mx-auto max-w-xl px-4 pt-16 pb-16 text-center">
      <p className="text-4xl">🔍</p>
      <h1 className="mt-3 text-xl font-black text-[var(--color-cocoa)]">Exam not found</h1>
      <p className="mt-2 font-medium">It may be unpublished. See the full A–Z list instead:</p>
      <Link href="/exams" className="btn-gold mt-5">🏛️ All Exams A–Z</Link>
    </main>
  );
  return (
    <main className="mx-auto max-w-4xl px-4 pt-8 pb-16">
      <span className="chip">🆕 New Exam · Live from Database</span>
      <h1 className="mt-4 text-3xl font-black text-[var(--color-cocoa)] md:text-4xl">{S(exam.name_en)}</h1>
      {exam.name_bn ? <p className="mt-1 font-bold text-[var(--color-toffee)]">{S(exam.name_bn)}</p> : null}
      <div className="mt-3 flex flex-wrap gap-2">
        <span className="chip">{typeBadge[S(exam.exam_type, "FULL_PREP")] ?? "🎓 Full Preparation"}</span>
        {exam.last_verified_at ? <span className="chip">✅ Last verified {fmt(exam.last_verified_at)}</span> : null}
      </div>
      {exam.in_short_en ? <div className="card-gold hero-glow mt-6 p-6"><p className="text-[.78rem] font-black text-[var(--color-bronze)]">⚡ IN-SHORT</p><p className="mt-2 font-medium leading-relaxed">{S(exam.in_short_en)}</p></div> : null}
      <div className="card-gold mt-5 space-y-2 p-6 font-medium">
        {exam.body ? <p>🏢 <strong className="font-black text-[var(--color-cocoa)]">Recruiting body:</strong> {S(exam.body)}</p> : null}
        {exam.qualification ? <p>🎓 <strong className="font-black text-[var(--color-cocoa)]">Qualification:</strong> {S(exam.qualification)}</p> : null}
        {exam.notification_no ? <p>📄 <strong className="font-black text-[var(--color-cocoa)]">Notification:</strong> {S(exam.notification_no)}{exam.published_date ? ` · Published ${fmt(exam.published_date)}` : ""}</p> : null}
        {exam.source_url ? <p>🔗 <a href={S(exam.source_url)} target="_blank" rel="noopener noreferrer" className="font-black text-[var(--color-bronze)] underline">Official notification / source</a></p> : null}
        {!exam.source_url && <p className="text-[.88rem]">Official details (dates, vacancies, fees) are published here only after verification from the official notification — never guessed. The full Exam Hub with syllabus, lessons and tests is being built.</p>}
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        <Link href="/learn" className="btn-gold">📚 Start Learning Free</Link>
        <Link href="/tests" className="btn-cream">🏆 Give a Free Mock</Link>
        <Link href="/exams" className="btn-cream">🏛️ All Exams</Link>
      </div>
    </main>
  );
}

export default function LiveExamPage() {
  return (
    <>
      <Header />
      <Suspense fallback={<main className="mx-auto max-w-xl px-4 pt-16 pb-16 text-center font-black text-[var(--color-cocoa)]">Loading…</main>}>
        <ExamInner />
      </Suspense>
      <BottomNav />
    </>
  );
}
