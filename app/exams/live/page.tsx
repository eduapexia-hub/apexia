"use client";
/* Apexia · FULL Exam Hub for database exams (STEP 20).
   Any exam the owner adds in the Admin Exam Editor gets the complete Apexia
   hub treatment the moment it is published: IN-SHORT, who-can-apply, official
   facts with source + verification, verified notices, playable mocks,
   PYQs and a winning strategy — no developer, no redeploy. Facts without a
   verified source are never invented; the hub says so plainly. */
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { DbExamExtras } from "@/components/DbPublic";
import { fetchDbExam } from "@/lib/livepool";
import type { DbRow } from "@/lib/bridge";

const S = (v: unknown, d = "") => (v === null || v === undefined ? d : String(v));
const fmt = (v: unknown) => { if (!v) return ""; const d = new Date(String(v)); return Number.isNaN(d.getTime()) ? String(v) : d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }); };
const typeBadge: Record<string, string> = { FULL_PREP: "🎓 Full Preparation", SCREENING_PREP: "📋 Screening + Guidance", INFO_ONLY: "ℹ️ Full Info + How to Join" };
const strategyByType: Record<string, string[]> = {
  FULL_PREP: ["Master the common core first — GK & WB Special, Maths, Reasoning and language carry most marks in WB exams", "Finish one subject lesson daily (Learn tab), then practise its questions the same day", "Give one mock every week from day one; write every mistake in a notebook and revise it on Sunday", "Follow this exam's official updates above — the day the notice drops, your preparation is already months old"],
  SCREENING_PREP: ["These posts often screen on qualification, merit or a short test — keep your documents and certificates ready and verified", "Build the common core (GK, Maths, Reasoning) — screening tests across WB bodies repeat these areas", "Practise daily in small sets; accuracy beats speed at screening level", "Watch the official updates section above; application windows for such posts are often short"],
  INFO_ONLY: ["These roles usually join through local notification, merit lists or walk-in processes — not a big written exam", "Read the 'Who Can Apply' and official-source sections carefully; eligibility is decided locally", "Keep documents ready: ID, address proof, qualification certificates and photos", "Follow the official updates above so you never miss a short application window"],
};

function ExamHubInner() {
  const sp = useSearchParams();
  const slug = sp.get("slug") ?? "";
  const [exam, setExam] = useState<DbRow | null>(null);
  const [state, setState] = useState<"loading" | "ready" | "missing" | "error">("loading");
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    let on = true;
    setState("loading");
    fetchDbExam(slug).then((e) => { if (!on) return; setExam(e); setState(e ? "ready" : "missing"); }).catch(() => { if (on) { setExam(null); setState("error"); } });
    return () => { on = false; };
  }, [slug, retry]);
  if (state === "loading") return <main className="mx-auto max-w-xl px-4 pt-16 pb-16 text-center font-black text-[var(--color-cocoa)]">Opening Exam Hub…</main>;
  if (state === "error") return (
    <main className="mx-auto max-w-xl px-4 pt-16 pb-16 text-center" role="status" aria-live="polite">
      <h1 className="text-xl font-black text-[var(--color-cocoa)]">Exam details could not be loaded</h1>
      <p className="mt-2 font-medium">The request failed. This does not confirm the exam is missing or unpublished. Your requested exam slug is retained; retry to fetch it again.</p>
      <button onClick={() => setRetry((n) => n + 1)} className="btn-gold mt-5 !min-h-[44px]">↻ Retry this exam</button>
    </main>
  );
  if (state === "missing" || !exam) return (
    <main className="mx-auto max-w-xl px-4 pt-16 pb-16 text-center">
      <p className="text-4xl">🔍</p>
      <h1 className="mt-3 text-xl font-black text-[var(--color-cocoa)]">Exam not found</h1>
      <p className="mt-2 font-medium">The lookup succeeded but no matching exam was returned. It may be unpublished. See the full A–Z list instead:</p>
      <Link href="/exams" className="btn-gold mt-5">🏛️ All Exams A–Z</Link>
      <button onClick={() => setRetry((n) => n + 1)} className="btn-cream mt-3 !min-h-[44px]">↻ Check again</button>
    </main>
  );
  const type = S(exam.exam_type, "FULL_PREP");
  return (
    <main className="mx-auto max-w-4xl px-4 pt-8 pb-16">
      <span className="chip">🏛️ Exam Hub · Live from Database</span>
      <h1 className="mt-4 text-3xl font-black leading-tight text-[var(--color-cocoa)] md:text-4xl">{S(exam.name_en)}</h1>
      {exam.name_bn ? <p className="mt-1 font-bold text-[var(--color-toffee)]">{S(exam.name_bn)}</p> : null}
      <div className="mt-3 flex flex-wrap gap-2">
        <span className="chip">{typeBadge[type] ?? typeBadge.FULL_PREP}</span>
        {exam.last_verified_at ? <span className="chip">✅ Last verified {fmt(exam.last_verified_at)}</span> : <span className="chip">🛡️ Facts verified before publishing</span>}
      </div>

      <section className="card-gold hero-glow mt-6 p-6 md:p-8">
        <p className="text-[.8rem] font-black tracking-wide text-[var(--color-bronze)]">⚡ IN-SHORT — THIS EXAM IN 20 SECONDS</p>
        <p className="mt-2 font-medium leading-relaxed">{S(exam.in_short_en, "This exam is part of Apexia's complete A–Z West Bengal coverage. Its full guide — eligibility in simple words, syllabus, lessons, previous papers and tests — grows here from the official notification, step by step.")}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link href="/learn" className="btn-gold !min-h-[46px]">📚 Start Learning Free</Link>
          <Link href="/tests" className="btn-cream !min-h-[46px]">🏆 Free Mock Tests</Link>
          <Link href="/daily-quiz" className="btn-cream !min-h-[46px]">🎯 Today's Quiz</Link>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-black text-[var(--color-cocoa)]">🙋 Who Can Apply? (Simple Words)</h2>
        <div className="card-gold mt-3 space-y-2 p-6 font-medium">
          {exam.body ? <p>🏢 <strong className="font-black text-[var(--color-cocoa)]">Recruiting body:</strong> {S(exam.body)}</p> : null}
          {exam.qualification ? <p>🎓 <strong className="font-black text-[var(--color-cocoa)]">Qualification needed:</strong> {S(exam.qualification)}</p> : null}
          <p>📋 Age limit, category relaxations, physical standards (if any) and domicile rules are published here <strong className="text-[var(--color-cocoa)]">exactly from the official notification</strong> — with its link below — never guessed.</p>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-black text-[var(--color-cocoa)]">🛡️ Official Facts — Verified, Never Invented</h2>
        <div className="card-gold mt-3 space-y-2 p-6 font-medium">
          {exam.notification_no ? <p>📄 <strong className="font-black text-[var(--color-cocoa)]">Notification:</strong> {S(exam.notification_no)}{exam.published_date ? ` · Published ${fmt(exam.published_date)}` : ""}</p> : <p>📄 No live notification is open for this exam right now. When recruitment opens, the verified notice appears here and in the updates below the same day.</p>}
          {exam.source_url ? <p>🔗 <a href={S(exam.source_url)} target="_blank" rel="noopener noreferrer" className="font-black text-[var(--color-bronze)] underline">Read the official notification / source</a></p> : null}
          {exam.last_verified_at ? <p>✅ <strong className="font-black text-[var(--color-cocoa)]">Last verified:</strong> {fmt(exam.last_verified_at)}{exam.verified_by ? ` by ${S(exam.verified_by)}` : ""}</p> : null}
        </div>
      </section>

      <DbExamExtras slug={slug} />

      <section className="mt-8">
        <h2 className="text-xl font-black text-[var(--color-cocoa)]">🎯 Winning Strategy (GUIDANCE)</h2>
        <div className="card-gold mt-3 p-6">
          <ol className="list-decimal space-y-2 pl-5 font-medium">{(strategyByType[type] ?? strategyByType.FULL_PREP).map((s) => <li key={s}>{s}</li>)}</ol>
          <p className="mt-3 text-[.85rem] font-medium text-[var(--color-toffee)]">Strategy is Apexia's editorial guidance. Exam dates, vacancies and fees always come only from the official notification above.</p>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-black text-[var(--color-cocoa)]">📚 Your Preparation Home</h2>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <Link href="/learn" className="btn-cream !min-h-[52px]">📚 Easy Lessons</Link>
          <Link href="/practice" className="btn-cream !min-h-[52px]">⚡ Practice Questions</Link>
          <Link href="/pyq" className="btn-cream !min-h-[52px]">📜 PYQ Library</Link>
        </div>
      </section>
    </main>
  );
}

export default function LiveExamPage() {
  return (
    <>
      <Header />
      <Suspense fallback={<main className="mx-auto max-w-xl px-4 pt-16 pb-16 text-center font-black text-[var(--color-cocoa)]">Loading…</main>}>
        <ExamHubInner />
      </Suspense>
      <BottomNav />
    </>
  );
}
