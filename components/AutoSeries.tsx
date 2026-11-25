"use client";
/* Apexia · Auto Series catalogue (STEP 17, shard-loaded Step 578).
   Subject counts come from the tiny bank manifest; question shards load
   ONLY when a paper is actually opened — never on catalogue view. */
import { useEffect, useState } from "react";
import Link from "next/link";
import { mergePool, seriesAvailable, SERIES_TARGET, type Pool } from "@/lib/testfactory";
import { fetchAllShards, fetchBankManifest, fetchSubjectShard, type BankManifest } from "@/lib/bankClient";
import { fetchDbQuestions } from "@/lib/livepool";

export function useBankManifest(): BankManifest | null {
  const [m, setM] = useState<BankManifest | null>(null);
  useEffect(() => { let on = true; fetchBankManifest().then((x) => { if (on) setM(x); }).catch(() => {}); return () => { on = false; }; }, []);
  return m;
}

/* Load pool for specific subjects ("__full__" = every shard, on paper start
   only), merged with Admin-published DB questions as before. */
export function useShardPool(subjects: string[] | "__full__" | null): Pool | null {
  const [pool, setPool] = useState<Pool | null>(null);
  const key = subjects === "__full__" ? "__full__" : subjects ? subjects.join("|") : "";
  useEffect(() => {
    if (!subjects) { setPool(null); return; }
    let on = true;
    (async () => {
      try {
        let rows: Pool = subjects === "__full__" ? await fetchAllShards() : (await Promise.all(subjects.map((s) => fetchSubjectShard(s).catch(() => [])))).flat();
        try { const db = await fetchDbQuestions(); if (db.length) rows = mergePool(db as Pool, rows); } catch { /* shards still work */ }
        if (on) setPool(rows);
      } catch { if (on) setPool([]); }
    })();
    return () => { on = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return pool;
}

export default function AutoSeries() {
  const manifest = useBankManifest();
  const subs = manifest?.subjects ?? [];
  const total = manifest?.total ?? 0;
  return (
    <section className="mt-10">
      <div className="flex flex-wrap items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-b from-[#FFE066] to-[#F59E0B] text-xl shadow-[inset_0_1px_1px_#fff,inset_0_-2px_0_#B45309,0_6px_14px_rgba(146,64,14,.25)]">🏭</span>
        <div>
          <h2 className="text-xl font-black text-[var(--color-cocoa)]">Auto Mock Series — Every Subject</h2>
          <p className="text-[.8rem] font-bold text-[var(--color-toffee)]">{total.toLocaleString("en-IN")} explained questions in the bank · up to {SERIES_TARGET} series per subject · fresh mix in every paper</p>
        </div>
      </div>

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
      <p className="mt-4 text-[.85rem] font-medium">How it works: every series paper is generated from Apexia's explained question bank — questions and options reshuffled deterministically, so Series #7 is the same fair paper for every student, and no two series repeat the same mix. Question data loads only when you open a paper, keeping every page fast. As Admin adds questions (editors + CSV import), every subject's papers get richer automatically — the road to {SERIES_TARGET}+ deep tests per subject.</p>
    </section>
  );
}
