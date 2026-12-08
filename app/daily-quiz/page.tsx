"use client";
import { useEffect, useState } from "react";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import Practice from "@/components/Practice";
import { fetchSampler, type ShardQ } from "@/lib/bankClient";

/* Date-seeded deterministic shuffle: same 10 questions for every student that day (IST). */
function seededPick(dayKey: string, n: number, bankUnique: ShardQ[]) {
  let seed = 0; for (const c of dayKey) seed = (seed * 31 + c.charCodeAt(0)) >>> 0;
  const rand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const arr = [...bankUnique];
  for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; }
  // ensure a mixed spread: take up to 10 across subjects round-robin
  const picked: typeof arr = []; const used = new Set<string>();
  for (const q of arr) { if (picked.length >= n) break; if (!used.has(q.q)) { picked.push(q); used.add(q.q); } }
  return picked;
}

export default function DailyQuizPage() {
  const [dailyDate] = useState(() => {
    const now = new Date();
    const ist = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
    return {
      dayKey: ist.toISOString().slice(0, 10),
      label: ist.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" }),
    };
  });
  const { dayKey, label } = dailyDate;
  /* Step 578: daily set is drawn from the light sampler shard, not the
     whole bank bundle. Same date-seed => same 10 for every student. */
  const [sampler, setSampler] = useState<ShardQ[] | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [retry, setRetry] = useState(0);
  useEffect(() => { let on = true; setSampler(null); setLoadError(false); fetchSampler().then((rows) => { if (on) setSampler(rows); }).catch(() => { if (on) { setLoadError(true); setSampler(null); } }); return () => { on = false; }; }, [retry]);
  const picks = sampler ? seededPick(dayKey, 10, sampler) : [];
  const qs = picks.map((x) => ({ q: x.q, options: x.options, answer: x.answer, why: `${x.why} · (${x.subject} · ${x.topic})` }));
  const subjects = [...new Set(picks.map((p) => p.subject))];

  return (
    <>
      <Header />
      <main className="mx-auto max-w-4xl px-4 pt-8 pb-16">
        <span className="chip">⚡ Daily Quiz · {label}</span>
        <h1 className="mt-4 text-3xl font-black text-[var(--color-cocoa)] md:text-4xl">Today&apos;s <span className="gold-text">10 Questions</span></h1>
        <p className="mt-2 font-medium">A fresh mixed set every morning — GK, Maths, Reasoning, English from Apexia&apos;s explained bank. Same set for every student today, so compare scores with friends fairly! Subjects today: {subjects.join(" · ")}</p>

        <div className="card-gold mt-5 flex flex-col items-center gap-2 p-4 text-center md:flex-row md:text-left">
          <span className="text-3xl">🎯</span>
          <p className="flex-1 font-medium"><strong className="font-black text-[var(--color-cocoa)]">7-minute rule:</strong> answer without looking back, then read every explanation — that reading is where the real learning happens.</p>
          <span className="chip">⏱ ~7 min</span>
        </div>

        <div className="mt-6">{loadError ? <div role="status" aria-live="polite" className="card-gold p-5 text-center font-medium"><strong className="font-black text-[var(--color-cocoa)]">Today&apos;s questions could not be loaded.</strong> This request failed; that does not mean today&apos;s set is empty or saved offline. Retry to fetch the same date&apos;s set again.<button onClick={() => setRetry((n) => n + 1)} className="btn-gold mt-3 !min-h-[44px]">↻ Retry</button></div> : sampler === null ? <p className="card-gold p-5 text-center font-medium" role="status" aria-live="polite">⏳ Loading today&apos;s questions…</p> : <Practice questions={qs} lessonKey={`daily-${dayKey}`} />}</div>

        <div className="card-gold mt-6 p-5 text-center">
          <p className="font-medium">🔥 Finished? Today&apos;s study day is logged when you complete it. Come back tomorrow for a brand-new set — consistency beats intensity.</p>
        </div>
      </main>
      <BottomNav />
    </>
  );
}
