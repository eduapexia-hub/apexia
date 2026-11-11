"use client";
import { useEffect, useState } from "react";
import { TRANSFER, TRANSFER_KEY, parseTransfer, type TransferRecord } from "@/lib/rankingTransfer";

export default function RankingTransfer() {
 const [loaded,setLoaded] = useState(false);
 const [result,setResult] = useState<TransferRecord | null>(null);
 const [problem,setProblem] = useState("");
 const [picks,setPicks] = useState<(number | null)[]>([null,null]);
 useEffect(() => {
  try { const raw=localStorage.getItem(TRANSFER_KEY); const saved=parseTransfer(raw); if(raw && !saved) setProblem("This activity's saved record could not be read. It has not been changed."); setResult(saved); }
  catch { setProblem("Device storage is unavailable; this activity cannot save your answers."); }
  setLoaded(true);
 },[]);
 const submit=() => {
  if(problem || result || picks.some(v=>v===null)) return;
  try {
   const prior=localStorage.getItem(TRANSFER_KEY);
   if(prior!==null) { const saved=parseTransfer(prior); if(saved) setResult(saved); else setProblem("A saved record could not be read. It has not been changed."); return; }
   const record: TransferRecord={version:1,at:Date.now(),answers:picks as number[]}; const raw=JSON.stringify(record);
   localStorage.setItem(TRANSFER_KEY,raw); if(localStorage.getItem(TRANSFER_KEY)!==raw) throw new Error("not saved");
   setResult(record);
  } catch { setProblem("Could not save this attempt. Reload to try again; you will need to re-enter your answers."); }
 };
 return <section className="mt-6 rounded-2xl border border-[var(--color-gold)] bg-[#FFFDF5] p-4" aria-labelledby="ranking-application-title">
  <h3 id="ranking-application-title" className="font-black text-[var(--color-cocoa)]">Apply it: order and swapping</h3>
  <p className="mt-2 text-sm">Try two original application questions; they use different situations from the earlier three-question checks. Feedback appears after you submit both. These are practice, not past papers or an exam-readiness score.</p>
  <p className="mt-2 text-sm">Before selecting an answer, explain your reasoning aloud or privately. Your explanation is not collected or graded. This first application attempt is saved on this device only and is separate from your other lesson results.</p>
  {!loaded && <p className="mt-3">Loading activity…</p>}
  {problem && <p role="alert" className="mt-3 font-bold text-[var(--color-copper)]">{problem}</p>}
  {loaded && !result && !problem && <div>
   {TRANSFER.map((q,i)=><fieldset className="mt-4 rounded-xl border border-[var(--color-champagne)] p-4" key={q.skill}><legend className="font-bold">Application {i+1}: {q.skill}</legend><p>{q.q}</p>{q.options.map((o,j)=><label key={o} className="mt-2 flex min-h-[44px] items-center gap-2"><input type="radio" name={`ranking-transfer-${i}`} checked={picks[i]===j} onChange={()=>setPicks(old=>old.map((v,k)=>k===i?j:v))} />{o}</label>)}</fieldset>)}
   <button className="btn-gold mt-4 w-full" disabled={picks.some(v=>v===null)} onClick={submit}>Submit and save application check</button>
  </div>}
  {result && <div aria-live="polite" className="mt-4"><h4 className="font-black">Application check: {result.answers.filter((n,i)=>n===TRANSFER[i].answer).length}/{TRANSFER.length}</h4>
   {TRANSFER.map((q,i)=><div key={q.skill} className="mt-3 rounded-xl bg-[#FEF3C7] p-3"><p><strong>{q.skill}:</strong> {result.answers[i]===q.answer ? "Correct." : `Not quite. Your answer: ${q.options[result.answers[i]]}. Correct: ${q.options[q.answer]}.`} {q.why}</p><p className="mt-2"><strong>Next step:</strong> {result.answers[i]===q.answer ? "Try explaining why each step is valid without looking at the guide." : q.next}</p></div>)}
   <p className="mt-3 text-sm">One attempt on two questions cannot establish mastery or readiness. Review the worked steps and try additional varied problems.</p>
  </div>}
 </section>;
}
