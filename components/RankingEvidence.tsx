"use client";
import { useEffect, useState } from "react";
import RankingTransfer from "@/components/RankingTransfer";
import { FIRST, REVISION, KEY, WAIT_MS, compare, readEvidence, score, type Attempt, type Evidence, type EvidenceQuestion } from "@/lib/rankingEvidence";

/* A separate opt-in activity. Never writes to canonical lesson progress. */
export default function RankingEvidence() {
  const [loaded, setLoaded] = useState(false);
  const [evidence, setEvidence] = useState<Evidence | null>(null);
  const [storageIssue, setStorageIssue] = useState("");
  const [picked, setPicked] = useState<(number | null)[]>([null, null, null]);
  const [now, setNow] = useState(0);
  useEffect(() => {
    setNow(Date.now());
    try {
      const raw = localStorage.getItem(KEY); const parsed = readEvidence(raw);
      if (raw && !parsed) setStorageIssue("A saved pilot record could not be read. It has not been changed; this activity cannot safely save a new result.");
      setEvidence(parsed);
    } catch { setStorageIssue("Device storage is unavailable. Results cannot be saved, so the later comparison is unavailable."); }
    setLoaded(true);
  }, []);
  const save = (e: Evidence) => {
    try {
      const raw = JSON.stringify(e); localStorage.setItem(KEY, raw);
      if (localStorage.getItem(KEY) !== raw) throw new Error("not saved");
      setEvidence(e); setStorageIssue(""); setPicked([null, null, null]);
    } catch { setStorageIssue("Could not save your result on this device. Reload to try again; you will need to re-enter your answers. A later comparison is unavailable until saving works."); }
  };
  const ready = !!evidence && now >= evidence.first.at && now - evidence.first.at >= WAIT_MS;
  const questions = evidence ? REVISION : FIRST;
  const submit = () => {
    if (storageIssue || picked.some(n => n === null) || (evidence && (!ready || evidence.revision))) return;
    const a: Attempt = { at: Date.now(), answers: picked as number[] };
    if (evidence && (a.at < evidence.first.at || a.at - evidence.first.at < WAIT_MS)) { setNow(a.at); return; }
    save(evidence ? { ...evidence, revision: a } : { version: 1, first: a });
    setNow(a.at);
  };
  const result = (a: Attempt, qs: EvidenceQuestion[], title: string) => <div className="mt-4 rounded-xl border border-[var(--color-gold)] bg-[#FFFDF5] p-4">
    <h4 className="font-black">{title}: {score(a.answers, qs)}/{qs.length}</h4>
    {qs.map((q, i) => <p className="mt-2 text-sm" key={q.tier}><strong>{q.tier}:</strong> {a.answers[i] === q.answer ? "Correct." : `Not quite. Your answer: ${q.options[a.answers[i]]}. Correct: ${q.options[q.answer]}.`} {q.why}</p>)}
  </div>;
  return <section className="card-gold mt-6 p-5 md:p-6" aria-labelledby="ranking-evidence-title">
    <h2 id="ranking-evidence-title" className="text-lg font-black text-[var(--color-cocoa)]">🌱 Ranking: check, explain and revisit</h2>
    <p className="mt-2 font-medium">Optional activity: try three original questions without feedback until you submit. The later set uses different numbers after at least 24 hours. It is practice, not a mastery or exam-readiness test.</p>
    <p className="mt-2 text-sm">Your selected answers and timestamps are stored only on this device, separately from lesson progress. Clearing browser data removes them; device time changes can affect the wait. Do not use these results as a secure exam score.</p>
    <details className="mt-4 rounded-xl bg-[#FEF3C7] p-4"><summary className="cursor-pointer font-bold">Explain in your own words (optional)</summary><p className="mt-2">Why do we subtract one when adding one person’s ranks from the left and right? Say or write your explanation privately before opening the guide below. Nothing you write elsewhere is collected here.</p><details className="mt-2"><summary className="cursor-pointer font-bold">Show a self-check guide</summary><p className="mt-2">Both counts include the same person. Adding them counts that person twice, so subtract one. Check that your explanation identifies both counts and the duplicated person. This is self-assessment, not an automatically graded answer.</p></details></details>
    {!loaded && <p className="mt-3">Loading your activity…</p>}
    {storageIssue && <p role="alert" className="mt-3 font-bold text-[var(--color-copper)]">{storageIssue}</p>}
    {loaded && evidence && result(evidence.first, FIRST, "First attempt")}
    {loaded && evidence?.revision && result(evidence.revision, REVISION, "Later revision")}
    {loaded && evidence?.revision && <p className="mt-3 font-bold">{compare(evidence.first.answers, evidence.revision.answers)}. These are only three questions per set, with one question per editorial difficulty level. A difference may reflect the questions, memory or other factors; it does not establish improvement or exam readiness.</p>}
    {loaded && evidence && !evidence.revision && !ready && <div className="mt-4"><p>Later revision is available at least 24 hours after your first saved attempt. Revisit this lesson on the same device. A reminder is not evidence of revision.</p><button className="btn-cream mt-3" onClick={() => setNow(Date.now())}>Check if revision is ready</button></div>}
    {loaded && !storageIssue && (!evidence || (ready && !evidence.revision)) && <div className="mt-4">
      <h3 className="font-black">{evidence ? "Later revision — different questions" : "First attempt"}</h3>
      {questions.map((q, i) => <fieldset key={q.tier} className="mt-4 rounded-xl border border-[var(--color-champagne)] p-4"><legend className="font-bold">{q.tier} · Question {i + 1}</legend><p className="font-medium">{q.q}</p>{q.options.map((o, j) => <label key={o} className="mt-2 flex min-h-[44px] items-center gap-2"><input type="radio" name={`ranking-pilot-${i}`} checked={picked[i] === j} onChange={() => setPicked(old => old.map((v, k) => k === i ? j : v))} />{o}</label>)}</fieldset>)}
      <button className="btn-gold mt-4 w-full" disabled={picked.some(n => n === null)} onClick={submit}>Submit and save {evidence ? "revision" : "first attempt"}</button>
    </div>}
    {loaded && evidence && <div className="mt-4 text-sm"><p className="font-bold">Suggested next steps, based on your latest set:</p>
      {(() => { const a = (evidence.revision ?? evidence.first).answers; const qs = evidence.revision ? REVISION : FIRST; const advice = ["Foundation: draw a short row and count the person once when combining ranks.", "Application: review total − left rank + 1, then check that the two ranks add to total + 1.", "More demanding: mark the positions of the two people and count the gap before combining B’s ranks."]; const missed = advice.filter((_, i) => a[i] !== qs[i].answer); return missed.length ? <ul className="mt-1 list-disc pl-5">{missed.map(v => <li key={v}>{v}</li>)}</ul> : <p>Explain the method without the guide, then try a different problem; a perfect short score alone is not mastery.</p>; })()}
    </div>}
    <RankingTransfer />
  </section>;
}
