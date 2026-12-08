"use client";
/* Apexia · Series index (STEP 17): pick a paper number, play it instantly. */
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { useBankManifest } from "@/components/AutoSeries";
import { seriesAvailable, PER_TEST, FULL_PER_TEST } from "@/lib/testfactory";

const PAGE = 60;

function SeriesInner() {
  const sp = useSearchParams();
  const subject = sp.get("subject") ?? "";
  const { manifest, error, retry } = useBankManifest();
  const [shown, setShown] = useState(PAGE);
  const isFull = subject === "__full__";
  const info = manifest?.subjects.find((s) => s.name === subject);
  const avail = isFull ? seriesAvailable(manifest?.total ?? 0, FULL_PER_TEST) : seriesAvailable(info?.count ?? 0);
  const title = isFull ? "Full Syllabus Mocks" : `${subject} — Auto Mock Series`;
  return (
    <main className="mx-auto max-w-6xl px-4 pt-8 pb-16">
      <span className="chip">🏭 Auto Series · Generated from Explained Bank</span>
      <h1 className="mt-4 text-3xl font-black text-[var(--color-cocoa)] md:text-4xl">{title}</h1>
      <p className="mt-2 max-w-2xl font-medium">{isFull ? `${manifest?.total ?? "…"} questions across all subjects · ${FULL_PER_TEST} per paper` : `${info?.count ?? 0} explained questions in this subject · ${PER_TEST} per paper`} · ⏱ 1 min per question · −0.25 negative · explained solutions after submit.</p>
      {error ? (
        <div className="card-gold mt-6 p-6 text-center" role="alert"><p>The question-bank catalogue could not be reached. This does not confirm that the selected series is empty.</p><button type="button" onClick={retry} className="btn-gold mt-4 !min-h-[44px]">Retry catalogue</button></div>
      ) : !manifest ? (
        <p className="card-gold mt-6 p-5 text-center" role="status" aria-live="polite">Loading question-bank catalogue…</p>
      ) : avail === 0 ? (
        <div className="card-gold mt-6 p-6 text-center"><p className="text-4xl">🌱</p><p className="mt-2 font-medium">This pool is still growing. Try another subject or the seed mocks meanwhile.</p><Link href="/tests" className="btn-gold mt-4">🏆 All Tests</Link></div>
      ) : (
        <>
          <div className="mt-6 grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
            {Array.from({ length: Math.min(shown, avail) }, (_, i) => i + 1).map((n) => (
              <Link key={n} href={`/tests/auto?subject=${encodeURIComponent(subject)}&n=${n}`} className="btn-cream !min-h-[52px] !text-[.9rem]">Series #{n}</Link>
            ))}
          </div>
          {shown < avail && <button onClick={() => setShown(shown + PAGE)} className="btn-gold mt-5">Show More Series ({shown}/{avail})</button>}
        </>
      )}
      <p className="mt-6"><Link href="/tests" className="font-black text-[var(--color-bronze)] underline">← Back to all tests</Link></p>
    </main>
  );
}

export default function SeriesPage() {
  return (
    <>
      <Header />
      <Suspense fallback={<main className="mx-auto max-w-xl px-4 pt-16 pb-16 text-center font-black text-[var(--color-cocoa)]">Loading…</main>}>
        <SeriesInner />
      </Suspense>
      <BottomNav />
    </>
  );
}
