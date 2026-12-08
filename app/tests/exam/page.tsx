"use client";
/* Apexia · Exam-wise mega mock player (STEP 30). Regenerates the exact
   deterministic blueprint paper for (exam, series #) into TestPlayer. */
import { Suspense, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import TestPlayer from "@/components/TestPlayer";
import { useShardPool } from "@/components/AutoSeries";
import { makeExamMock, EXAM_BLUEPRINTS } from "@/lib/testfactory";

function ExamInner() {
  const sp = useSearchParams();
  const exam = sp.get("exam") ?? "";
  const n = Math.max(1, Number(sp.get("n") ?? 1) || 1);
  const bpSubjects = EXAM_BLUEPRINTS[exam]?.parts.map(([s]) => s) ?? [];
  const { pool, error, loading, supplementError, retry } = useShardPool(bpSubjects.length ? bpSubjects : null);
  const test = useMemo(() => (!pool ? null : makeExamMock(exam, n, pool)), [exam, n, pool]);
  if (!bpSubjects.length) return <main className="mx-auto max-w-xl px-4 pt-16 pb-16 text-center">This exam does not have a question blueprint yet.<Link href="/tests" className="btn-gold mt-4">Back to tests</Link></main>;
  if (error) return (
    <main className="mx-auto max-w-xl px-4 pt-16 pb-16 text-center">
      <p className="font-black text-[var(--color-cocoa)]" role="alert">The question bank for this exam could not be loaded. This does not mean the exam paper is empty.</p>
      <button type="button" onClick={retry} className="btn-gold mt-5 !min-h-[44px]">Retry exam question-bank load</button>
    </main>
  );
  if (loading || !pool) return (<main className="mx-auto max-w-xl px-4 pt-16 pb-16 text-center font-black text-[var(--color-cocoa)]" role="status" aria-live="polite">Generating your exam paper…</main>);
  if (!test) return (
    <main className="mx-auto max-w-xl px-4 pt-16 pb-16 text-center">
      <p className="text-4xl">🌱</p>
      <h1 className="mt-3 text-xl font-black text-[var(--color-cocoa)]">This exam paper is not ready yet</h1>
      <p className="mt-2 font-medium">The question pool is still growing for this blueprint. Try a ready mock:</p>
      <Link href="/tests" className="btn-gold mt-5">🏆 See All Mock Tests</Link>
    </main>
  );
  return <>{supplementError && <p className="mx-auto mt-3 max-w-4xl rounded-xl bg-[#FFF7D6] p-3 text-sm font-medium" role="status" aria-live="polite">Live admin-published questions could not be reached. This paper uses the available static question bank only.</p>}<TestPlayer test={test} /></>;
}

export default function ExamMockPage() {
  return (
    <>
      <Header />
      <Suspense fallback={<main className="mx-auto max-w-xl px-4 pt-16 pb-16 text-center font-black text-[var(--color-cocoa)]">Generating your exam paper…</main>}>
        <ExamInner />
      </Suspense>
      <BottomNav />
    </>
  );
}
