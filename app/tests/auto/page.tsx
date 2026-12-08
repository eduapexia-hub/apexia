"use client";
/* Apexia · Auto-generated mock player (STEP 17). Regenerates the exact
   deterministic paper for (subject, series #) and hands it to TestPlayer. */
import { Suspense, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import TestPlayer from "@/components/TestPlayer";
import { useShardPool } from "@/components/AutoSeries";
import { makeSubjectTest, makeFullMock } from "@/lib/testfactory";

function AutoInner() {
  const sp = useSearchParams();
  const subject = sp.get("subject") ?? "";
  const n = Math.max(1, Number(sp.get("n") ?? 1) || 1);
  const { pool, error, loading, supplementError, retry } = useShardPool(subject === "__full__" ? "__full__" : subject ? [subject] : null);
  const test = useMemo(() => (!pool ? null : subject === "__full__" ? makeFullMock(n, pool) : makeSubjectTest(subject, n, pool)), [subject, n, pool]);
  if (!subject) return <main className="mx-auto max-w-xl px-4 pt-16 pb-16 text-center">Choose a subject or full-syllabus series from the test catalogue.<Link href="/tests" className="btn-gold mt-4">Back to tests</Link></main>;
  if (error) return (
    <main className="mx-auto max-w-xl px-4 pt-16 pb-16 text-center">
      <p className="font-black text-[var(--color-cocoa)]" role="alert">The selected question bank could not be loaded. This does not mean the series is empty.</p>
      <button type="button" onClick={retry} className="btn-gold mt-5 !min-h-[44px]">Retry question-bank load</button>
    </main>
  );
  if (loading || !pool) return (<main className="mx-auto max-w-xl px-4 pt-16 pb-16 text-center font-black text-[var(--color-cocoa)]" role="status" aria-live="polite">Generating your paper…</main>);
  if (!test) return (
    <main className="mx-auto max-w-xl px-4 pt-16 pb-16 text-center">
      <p className="text-4xl">🌱</p>
      <h1 className="mt-3 text-xl font-black text-[var(--color-cocoa)]">This series is not ready yet</h1>
      <p className="mt-2 font-medium">The question pool for this subject is still growing. Try a ready mock:</p>
      <Link href="/tests" className="btn-gold mt-5">🏆 See All Mock Tests</Link>
    </main>
  );
  return <>{supplementError && <p className="mx-auto mt-3 max-w-4xl rounded-xl bg-[#FFF7D6] p-3 text-sm font-medium" role="status" aria-live="polite">Live admin-published questions could not be reached. This paper uses the available static question bank only.</p>}<TestPlayer test={test} /></>;
}

export default function AutoTestPage() {
  return (
    <>
      <Header />
      <Suspense fallback={<main className="mx-auto max-w-xl px-4 pt-16 pb-16 text-center font-black text-[var(--color-cocoa)]">Generating your paper…</main>}>
        <AutoInner />
      </Suspense>
      <BottomNav />
    </>
  );
}
