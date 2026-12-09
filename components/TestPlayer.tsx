"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import type { MockTest } from "@/lib/tests";

type St = "not-visited" | "not-answered" | "answered" | "marked" | "answered-marked";
const paletteCls: Record<St, string> = {
  "answered": "bg-[#65A30D] text-white",
  "not-answered": "bg-[#EA580C] text-white",
  "marked": "bg-[#F59E0B] text-[#451A03] ring-2 ring-[#92400E]",
  "answered-marked": "bg-[#65A30D] text-white ring-2 ring-[#92400E]",
  "not-visited": "bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A]",
};
const paletteLabel: [St, string][] = [["answered", "Answered"], ["not-answered", "Not Answered"], ["marked", "Marked for Review"], ["not-visited", "Not Visited"]];

export default function TestPlayer({ test }: { test: MockTest }) {
  const total = test.questions.length;
  const [started, setStarted] = useState(false);
  const [cur, setCur] = useState(0);
  const [ans, setAns] = useState<(number | null)[]>(Array(total).fill(null));
  const [status, setStatus] = useState<St[]>(Array(total).fill("not-visited"));
  const [visitedAt, setVisitedAt] = useState<number[]>(Array(total).fill(0));
  const [secs, setSecs] = useState(test.minutes * 60);
  const [submitted, setSubmitted] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [reviewMistakes, setReviewMistakes] = useState(false);
  const startRef = useRef<number>(Date.now());

  useEffect(() => { if (!started || submitted) return; const id = setInterval(() => setSecs((s) => { if (s <= 1) { clearInterval(id); setSubmitted(true); return 0; } return s - 1; }), 1000); return () => clearInterval(id); }, [started, submitted]);
  useEffect(() => { if (started) { setVisitedAt((v) => { const n = [...v]; if (!n[cur]) n[cur] = Date.now(); return n; }); setStatus((s) => { const n = [...s]; if (n[cur] === "not-visited") n[cur] = "not-answered"; return n; }); } }, [cur, started]);

  const mm = String(Math.floor(secs / 60)).padStart(2, "0"), ss = String(secs % 60).padStart(2, "0");
  const q = test.questions[cur];

  const setStatusFor = (i: number, base?: St) => {
    setStatus((s) => { const n = [...s]; const has = ans[i] !== null || i === cur; n[i] = base ?? (has && (i === cur ? pendingSel : ans[i]) !== null ? "answered" : "not-answered"); return n; });
  };
  const [pendingSel, setPendingSel] = useState<number | null>(null);
  useEffect(() => { setPendingSel(ans[cur]); }, [cur]); // eslint-disable-line

  const saveNext = () => { setAns((a) => { const n = [...a]; n[cur] = pendingSel; return n; }); setStatus((s) => { const n = [...s]; n[cur] = pendingSel !== null ? (n[cur] === "marked" || n[cur] === "answered-marked" ? "answered-marked" : "answered") : "not-answered"; return n; }); if (cur < total - 1) setCur(cur + 1); };
  const markNext = () => { setAns((a) => { const n = [...a]; n[cur] = pendingSel; return n; }); setStatus((s) => { const n = [...s]; n[cur] = pendingSel !== null ? "answered-marked" : "marked"; return n; }); if (cur < total - 1) setCur(cur + 1); };
  const clear = () => { setPendingSel(null); };

  const counts = useMemo(() => { const c: Record<string, number> = {}; status.forEach((s) => c[s] = (c[s] ?? 0) + 1); return c; }, [status]);

  const result = useMemo(() => {
    if (!submitted) return null;
    const finalAns = ans.map((a, i) => i === cur ? pendingSel : a);
    let score = 0, correct = 0, wrong = 0, skipped = 0;
    const topic: Record<string, { t: number; c: number }> = {}; const subject: Record<string, { t: number; c: number }> = {};
    test.questions.forEach((qq, i) => {
      const a = finalAns[i]; topic[qq.topic] ??= { t: 0, c: 0 }; subject[qq.subject] ??= { t: 0, c: 0 };
      topic[qq.topic].t++; subject[qq.subject].t++;
      if (a === null) skipped++; else if (a === qq.answer) { correct++; score += test.marksPerQ; topic[qq.topic].c++; subject[qq.subject].c++; } else { wrong++; score -= test.negative; }
    });
    const attempted = correct + wrong;
    return { score: Math.round(score * 100) / 100, correct, wrong, skipped, attempted, accuracy: attempted ? Math.round(correct / attempted * 100) : 0, topic, subject, finalAns, max: total * test.marksPerQ };
  }, [submitted]); // eslint-disable-line

  useEffect(() => { if (submitted && result) { try { const rec = { slug: test.slug, title: test.title, score: result.score, max: result.max, date: new Date().toISOString(), subjects: result.subject, topics: result.topic }; const key = "apexia-v1-test-history"; const h = JSON.parse(localStorage.getItem(key) ?? "[]"); h.unshift(rec); localStorage.setItem(key, JSON.stringify(h.slice(0, 30))); localStorage.setItem("apexia-test-history", JSON.stringify(h.slice(0, 20))); import("@/lib/student").then(m => m.logStudyDay()); } catch {} } }, [submitted]); // eslint-disable-line

  if (!started) return (
    <div className="card-gold hero-glow mx-auto max-w-2xl p-6 md:p-8">
      <span className="chip">🏆 {test.free ? "FREE Mock Test" : "Premium Test"}</span>
      <h1 className="mt-4 text-2xl font-black text-[var(--color-cocoa)] md:text-3xl">{test.title}</h1>
      <div className="mt-5 grid grid-cols-2 gap-3 text-center">
        {[["❓ Questions", String(total)], ["⏱ Time", test.minutes + " min"], ["🏅 Marks", String(total * test.marksPerQ)], ["➖ Negative", "−" + test.negative]].map(([k, v]) => (
          <div key={k} className="rounded-2xl border border-[var(--color-champagne)] bg-[#FFFDF5] p-3"><p className="text-[.75rem] font-black text-[var(--color-toffee)]">{k}</p><p className="text-xl font-black text-[var(--color-cocoa)]">{v}</p></div>
        ))}
      </div>
      <div className="mt-5 rounded-2xl bg-[#FFFDF5]/90 p-4">
        <p className="font-black text-[var(--color-cocoa)]">📋 Rules — read carefully (10 seconds):</p>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 font-medium text-[.92rem]">
          <li>Timer starts now when you tap Start. Test submits itself at 0:00.</li>
          <li>Use the palette to jump to any question. Mark-for-Review if unsure.</li>
          <li>Every correct answer: <strong>+{test.marksPerQ}</strong>. Every wrong answer: <strong>−{test.negative}</strong>. Skipped: 0.</li>
          <li>Answers are held in this test session only. Use “Save & Next” or “Mark for Review & Next” before moving on to record your current choice. They are not saved to device storage; refreshing or leaving the test can lose unfinished answers.</li>
        </ul>
      </div>
      <button onClick={() => { setStarted(true); startRef.current = Date.now(); }} className="btn-gold mt-6 w-full !text-lg">▶ Start Test Now</button>
    </div>
  );

  if (submitted && result) {
    const reviewList = test.questions.map((qq, i) => ({ qq, i })).filter(({ qq, i }) => !reviewMistakes || result.finalAns[i] !== qq.answer);
    return (
      <div className="mx-auto max-w-4xl">
        <div className="card-gold hero-glow p-6 text-center md:p-8">
          <span className="text-5xl">{result.score >= result.max * 0.6 ? "🏆" : result.score >= result.max * 0.35 ? "💪" : "🌱"}</span>
          <h1 className="mt-3 text-3xl font-black text-[var(--color-cocoa)]">Your Score: <span className="gold-text">{result.score} / {result.max}</span></h1>
          <p className="mt-1 font-bold text-[var(--color-bronze)]">{result.score >= result.max * 0.6 ? "Wonderful! You are moving towards the merit list. Keep going!" : result.score >= result.max * 0.35 ? "Good start! Fix the weak topics below and your score will jump." : "Every topper started exactly here. Study the solutions below — that's where marks hide."}</p>
          <div className="mx-auto mt-6 grid max-w-lg grid-cols-4 gap-2 text-center">
            {[["✅ Correct", result.correct, "#3F6212"], ["❌ Wrong", result.wrong, "#9A3412"], ["⏭ Skipped", result.skipped, "#92400E"], ["🎯 Accuracy", result.accuracy + "%", "#451A03"]].map(([k, v, c]) => (
              <div key={k as string} className="rounded-2xl border border-[var(--color-champagne)] bg-[#FFFDF5] p-3"><p className="text-[.68rem] font-black" style={{ color: c as string }}>{k}</p><p className="text-xl font-black text-[var(--color-cocoa)]">{v}</p></div>
            ))}
          </div>
        </div>

        <h2 className="mt-8 text-xl font-black text-[var(--color-cocoa)]">📊 Subject Strength</h2>
        <div className="card-gold mt-3 space-y-4 p-5">
          {Object.entries(result.subject).map(([s, v]) => { const pct = Math.round(v.c / v.t * 100); return (
            <div key={s}><div className="flex justify-between text-[.88rem] font-bold"><span className="text-[var(--color-cocoa)]">{s}</span><span>{v.c}/{v.t} · {pct}%</span></div>
            <div className="mt-1 h-3.5 overflow-hidden rounded-full bg-[#FEF3C7]"><div className={`h-full rounded-full ${pct >= 60 ? "bg-gradient-to-r from-[#A3E635] to-[#65A30D]" : pct >= 35 ? "bg-gradient-to-r from-[#FFE066] to-[#F59E0B]" : "bg-gradient-to-r from-[#FDBA74] to-[#EA580C]"}`} style={{ width: pct + "%" }} /></div></div>); })}
        </div>

        <h2 className="mt-8 text-xl font-black text-[var(--color-cocoa)]">🧭 Topic-wise Weak Areas</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {Object.entries(result.topic).sort((a, b) => a[1].c / a[1].t - b[1].c / b[1].t).map(([t, v]) => { const pct = v.t ? v.c / v.t : 0; return <span key={t} className="chip">{pct < 0.5 ? "🔴" : pct < 1 ? "🟡" : "🟢"} {t}: {v.c}/{v.t}</span>; })}
        </div>
        <p className="mt-2 text-[.85rem] font-medium">🔴 topics go to your Revision List automatically in the Student Dashboard step. Study those lessons, then re-attempt.</p>

        <div className="mt-8 flex flex-wrap gap-3">
          <button onClick={() => setReviewMistakes(false)} className={!reviewMistakes ? "btn-gold !min-h-[46px]" : "btn-cream !min-h-[46px]"}>📖 All Solutions</button>
          <button onClick={() => setReviewMistakes(true)} className={reviewMistakes ? "btn-gold !min-h-[46px]" : "btn-cream !min-h-[46px]"}>❌ Only My Mistakes ({result.wrong + result.skipped})</button>
          <a href="/tests" className="btn-cream !min-h-[46px]">🏆 More Tests</a>
        </div>
        <div className="mt-5 space-y-4 pb-4">
          {reviewList.map(({ qq, i }) => { const a = result.finalAns[i]; return (
            <div key={i} className="card-gold p-5">
              <p className="font-black text-[var(--color-cocoa)]">Q{i + 1}. {qq.q} <span className="chip ml-1 !text-[.65rem]">{qq.subject} · {qq.topic}</span></p>
              <div className="mt-2 space-y-1.5 text-[.9rem] font-medium">
                {qq.options.map((o, oi) => <p key={oi} className={`rounded-lg px-3 py-1.5 ${oi === qq.answer ? "bg-[#F7FEE7] font-bold text-[#3F6212]" : oi === a ? "bg-[#FFF1E6] font-bold text-[#9A3412]" : "bg-[#FFFBEB]"}`}>{String.fromCharCode(65 + oi)}. {o} {oi === qq.answer ? "✔ Correct" : oi === a ? "← Your answer" : ""}</p>)}
              </div>
              <p className="mt-2 text-[.88rem] font-medium">{a === null ? "⏭ You skipped this. " : ""}💡 {qq.why}</p>
            </div>); })}
          {!reviewList.length && <p className="card-gold p-5 text-center font-black text-[var(--color-cocoa)]">🎉 No mistakes! Perfect score. Try a harder test!</p>}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl">
      <div className="sticky top-16 z-40 flex items-center gap-3 rounded-2xl border border-[var(--color-champagne)] bg-[#FFFDF5]/95 px-4 py-2.5 shadow-[0_12px_28px_rgba(146,64,14,.2)] backdrop-blur">
        <span className="font-black text-[var(--color-cocoa)]">Q {cur + 1}/{total}</span>
        <span className={`chip !text-[.8rem] ${secs < 60 ? "!border-[#EA580C] font-black" : ""}`}>⏱ {mm}:{ss}</span>
        <div className="ml-auto hidden gap-1.5 sm:flex">{paletteLabel.map(([s, l]) => <span key={s} className="flex items-center gap-1 text-[.68rem] font-bold"><span className={`inline-block h-3.5 w-3.5 rounded ${paletteCls[s]}`} />{l} ({counts[s] ?? 0})</span>)}</div>
        <button onClick={() => setConfirm(true)} className="btn-gold !min-h-[40px] !px-4 !text-[.85rem]">Submit ✔</button>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_300px]">
        <section className="card-gold p-5 md:p-7">
          <p className="flex flex-wrap items-center gap-2"><span className="chip !text-[.7rem]">{q.subject}</span><span className="chip !text-[.7rem]">{q.topic}</span><span className="ml-auto text-[.82rem] font-bold text-[var(--color-toffee)]">+{test.marksPerQ} / −{test.negative}</span></p>
          <h2 className="mt-4 text-xl font-black leading-relaxed text-[var(--color-cocoa)]">{q.q}</h2>
          <div className="mt-5 space-y-2.5">
            {q.options.map((o, oi) => (
              <button key={oi} onClick={() => setPendingSel(oi)} className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-3.5 text-left font-bold transition ${pendingSel === oi ? "border-[var(--color-gold)] bg-gradient-to-b from-[#FFE066] to-[#FFC400] text-[var(--color-cocoa)] shadow-[inset_0_1px_1px_#fff,inset_0_-2px_0_#B45309,0_8px_18px_rgba(146,64,14,.25)]" : "border-[var(--color-champagne)] bg-[#FFFDF5] text-[var(--color-cocoasoft)] hover:bg-[#FEF3C7]"}`}>
                <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[.85rem] font-black ${pendingSel === oi ? "bg-[#FFFDF5] text-[var(--color-copper)]" : "bg-[#FEF3C7] text-[var(--color-copper)]"}`}>{String.fromCharCode(65 + oi)}</span>{o}
              </button>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            <button onClick={clear} className="btn-cream !min-h-[46px] !px-4 !text-[.88rem]">🧹 Clear</button>
            <button onClick={markNext} className="btn-cream !min-h-[46px] !px-4 !text-[.88rem]">🏷 Mark for Review & Next</button>
            <button onClick={saveNext} className="btn-gold ml-auto !min-h-[46px]">{cur === total - 1 ? "Save ✔" : "Save & Next ▶"}</button>
          </div>
          <div className="mt-3 flex justify-between">
            <button disabled={cur === 0} onClick={() => setCur(cur - 1)} className="btn-cream !min-h-[42px] !px-4 !text-[.85rem] disabled:opacity-40">← Previous</button>
            <button disabled={cur === total - 1} onClick={() => setCur(cur + 1)} className="btn-cream !min-h-[42px] !px-4 !text-[.85rem] disabled:opacity-40">Next →</button>
          </div>
        </section>

        <aside className="card-gold h-fit p-4 lg:sticky lg:top-32">
          <p className="font-black text-[var(--color-cocoa)]">🎛 Question Palette</p>
          <div className="mt-3 grid grid-cols-5 gap-2">
            {status.map((s, i) => {
              const eff: St = i === cur && pendingSel !== null && s !== "marked" ? "answered" : s;
              return <button key={i} onClick={() => { setAns((a) => { const n = [...a]; n[cur] = pendingSel; return n; }); setCur(i); }} className={`flex h-10 items-center justify-center rounded-lg text-[.85rem] font-black ${paletteCls[eff]} ${i === cur ? "outline outline-2 outline-[#451A03]" : ""}`}>{i + 1}</button>;
            })}
          </div>
          <div className="mt-3 space-y-1 text-[.75rem] font-bold">{paletteLabel.map(([s, l]) => <p key={s} className="flex items-center gap-2"><span className={`inline-block h-3.5 w-3.5 rounded ${paletteCls[s]}`} />{l}: {counts[s] ?? 0}</p>)}</div>
          <button onClick={() => setConfirm(true)} className="btn-gold mt-4 w-full !min-h-[46px]">Submit Test ✔</button>
        </aside>
      </div>

      {confirm && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center bg-[#451A03]/50 p-3 sm:items-center" role="dialog" aria-modal="true">
          <div className="card-gold w-full max-w-md p-6">
            <h3 className="text-xl font-black text-[var(--color-cocoa)]">Submit Test? 🤔</h3>
            <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[.82rem] font-bold">
              <p className="rounded-xl bg-[#F7FEE7] p-2.5">✅ Answered<br /><span className="text-lg font-black">{(counts["answered"] ?? 0) + (counts["answered-marked"] ?? 0) + (pendingSel !== null && status[cur] !== "answered" && status[cur] !== "answered-marked" ? 1 : 0)}</span></p>
              <p className="rounded-xl bg-[#FEF3C7] p-2.5">🏷 Marked<br /><span className="text-lg font-black">{(counts["marked"] ?? 0) + (counts["answered-marked"] ?? 0)}</span></p>
              <p className="rounded-xl bg-[#FFF1E6] p-2.5">⏭ Not Answered<br /><span className="text-lg font-black">{(counts["not-answered"] ?? 0) + (counts["not-visited"] ?? 0)}</span></p>
            </div>
            <p className="mt-3 text-[.9rem] font-medium">You cannot change answers after submitting. ⏱ Time left: {mm}:{ss}</p>
            <div className="mt-4 flex gap-2"><button onClick={() => setConfirm(false)} className="btn-cream flex-1 !min-h-[48px]">← Keep Writing</button><button onClick={() => { setAns((a) => { const n = [...a]; n[cur] = pendingSel; return n; }); setConfirm(false); setTimeout(() => setSubmitted(true), 50); }} className="btn-gold flex-1 !min-h-[48px]">Yes, Submit ✔</button></div>
          </div>
        </div>
      )}
    </div>
  );
}
