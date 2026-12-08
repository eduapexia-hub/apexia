"use client";
/* Apexia · Auto Series catalogue (STEP 17, shard-loaded Step 578).
   Subject counts come from the tiny bank manifest; question shards load
   ONLY when a paper is actually opened — never on catalogue view. */
import { useEffect, useState } from "react";
import Link from "next/link";
import { mergePool, seriesAvailable, SERIES_TARGET, type Pool } from "@/lib/testfactory";
import { fetchAllShards, fetchBankManifest, fetchSubjectShard, type BankManifest } from "@/lib/bankClient";
import { fetchDbQuestions } from "@/lib/livepool";

export function useBankManifest() {
  const [manifest, setManifest] = useState<BankManifest | null>(null);
  const [error, setError] = useState(false);
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    let active = true;
    setError(false);
    setManifest(null);
    fetchBankManifest()
      .then((value) => { if (active) setManifest(value); })
      .catch(() => { if (active) setError(true); });
    return () => { active = false; };
  }, [retry]);
  return { manifest, error, retry: () => setRetry((n) => n + 1) };
}

/* Load pool for specific subjects ("__full__" = every shard, on paper start
   only), merged with Admin-published DB questions as before. */
export function useShardPool(subjects: string[] | "__full__" | null) {
  const [pool, setPool] = useState<Pool | null>(null);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [supplementError, setSupplementError] = useState(false);
  const [retry, setRetry] = useState(0);
  const key = subjects === "__full__" ? "__full__" : subjects ? subjects.join("|") : "";
  useEffect(() => {
    if (!subjects) { setPool(null); setError(false); setLoading(false); setSupplementError(false); return; }
    let active = true;
    setPool(null);
    setError(false);
    setSupplementError(false);
    setLoading(true);
    (async () => {
      try {
        // A missing shard is a failed request, not a valid smaller question bank.
        const rows: Pool = subjects === "__full__"
          ? await fetchAllShards()
          : (await Promise.all(subjects.map((subject) => fetchSubjectShard(subject)))).flat();
        let merged = rows;
        try {
          const db = await fetchDbQuestions(true);
          if (db.length) merged = mergePool(db as Pool, rows);
        } catch {
          // Keep the static bank usable, but disclose that live admin additions were unavailable.
          if (active) setSupplementError(true);
        }
        if (active) setPool(merged);
      } catch {
        if (active) setError(true);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => { active = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, retry]);
  return { pool, error, loading, supplementError, retry: () => setRetry((n) => n + 1) };
}

export default function AutoSeries() {
  const { manifest, error, retry } = useBankManifest();
  const subs = manifest?.subjects ?? [];
  const total = manifest?.total ?? 0;
  return (
    <section className="mt-10">
      <div className="flex flex-wrap items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-b from-[#FFE066] to-[#F59E0B] text-xl shadow-[inset_0_1px_1px_#fff,inset_0_-2px_0_#B45309,0_6px_14px_rgba(146,64,14,.25)]">🏭</span>
        <div>
          <h2 className="text-xl font-black text-[var(--color-cocoa)]">Auto Mock Series — Every Subject</h2>
          <p className="text-[.8rem] font-bold text-[var(--color-toffee)]">{manifest ? `${total.toLocaleString("en-IN")} explained questions in the bank · up to ${SERIES_TARGET} series per subject · fresh mix in every paper` : "Question-bank catalogue status"}</p>
        </div>
      </div>
      {error && <div className="card-gold mt-4 p-4" role="alert"><p>The question-bank catalogue could not be loaded. This does not mean the bank is empty.</p><button type="button" onClick={retry} className="btn-gold mt-3 !min-h-[44px]">Retry question-bank catalogue</button></div>}
      {!manifest && !error && <p className="mt-4" role="status" aria-live="polite">Loading question-bank catalogue…</p>}
      {manifest && <>
      <article className="card-gold mt-4 flex flex-col p-6 md:flex-row md:items-center">
        <div className="flex-1">
          <div className="flex items-center gap-2"><span className="chip">🎁 FREE</span><span className="chip">All Subjects Mixed</span></div>
          <h3 className="mt-3 text-xl font-black text-[var(--color-cocoa)]">Full Syllabus Mocks</h3>
          <p className="mt-1 text-[.88rem] font-medium">20 questions across every subject — the real exam-hall mix. Series #1 to #{SERIES_TARGET}, generated on tap.</p>
        </div>
        <Link href="/tests/series?subject=__full__" className="btn-gold mt-4 md:mt-0 md:ml-4">▶ Open Full Mock Series</Link>
      </article>
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {subs.map(({ name: subject, count }) => {
          const avail = seriesAvailable(count);
          return (
            <article key={subject} className="card-gold flex flex-col p-5">
              <h3 className="font-black leading-snug text-[var(--color-cocoa)]">{subject}</h3>
              <p className="mt-1 text-[.82rem] font-medium">{count.toLocaleString("en-IN")} explained questions · {avail ? `Series #1–#${avail}` : "pool growing"}</p>
              <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-[#FEF3C7]"><div className="h-full rounded-full bg-gradient-to-r from-[#FFE066] to-[#F59E0B]" style={{ width: `${Math.min(100, (count / 60) * 100)}%` }} /></div>
              <p className="mt-1 text-[.72rem] font-bold text-[var(--color-toffee)]">Bank depth {count}/60 for richest papers</p>
              {avail ? <Link href={`/tests/series?subject=${encodeURIComponent(subject)}`} className="btn-cream mt-4 !min-h-[44px] !text-[.88rem]">▶ Open {subject} Series</Link>
                : <span className="chip mt-4 self-start !text-[.7rem]">More questions coming via Admin</span>}
            </article>
          );
        })}
      </div>
      </>}
      <p className="mt-4 text-[.85rem] font-medium">How it works: every series paper is generated from Apexia&apos;s explained question bank — questions and options reshuffled deterministically, so Series #7 is the same fair paper for every student, and no two series repeat the same mix. Question data loads only when you open a paper, keeping every page fast. As Admin adds questions (editors + CSV import), every subject&apos;s papers get richer automatically — the road to {SERIES_TARGET}+ deep tests per subject.</p>
    </section>
  );
}
