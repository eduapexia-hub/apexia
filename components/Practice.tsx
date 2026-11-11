"use client";
import { useEffect, useState } from "react";
import type { PracticeQ } from "@/lib/lessons";
import { recordResult, getState, STATE_META } from "@/lib/learnProgress";

export default function Practice({ questions, lessonKey }: { questions: PracticeQ[]; lessonKey: string }) {
  const [picked, setPicked] = useState<(number | null)[]>(Array(questions.length).fill(null));
  const [done, setDone] = useState(false);
  /* Step 538 flaw-sweep: if the question set itself changes under the same
     lessonKey (e.g. /practice pool grows when Admin questions load), reset
     picks so answers can never misalign with new questions. */
  const sig = `${questions.length}|${questions[0]?.q ?? ""}|${questions[questions.length - 1]?.q ?? ""}`;
  useEffect(() => { setPicked(Array(questions.length).fill(null)); }, [sig, questions.length]);
  useEffect(() => { const d = localStorage.getItem("apexia-done-" + lessonKey) === "1"; setDone(d); if (d) setStateLabel(STATE_META[getState(lessonKey)].label); }, [lessonKey]);
  if (!questions.length) return <p className="font-medium">Practice questions arrive with the full lesson. Check back soon!</p>;
  const score = picked.reduce((acc: number, p, i) => acc + (p === questions[i].answer ? 1 : 0), 0);
  const answered = picked.filter((p) => p !== null).length;

  const [stateLabel, setStateLabel] = useState("");
  const finish = () => { recordResult(lessonKey, score, questions.length); setStateLabel(STATE_META[getState(lessonKey)].label); import("@/lib/student").then(m => m.logStudyDay()); setDone(true); window.scrollTo({ top: document.getElementById("practice")?.offsetTop ?? 0, behavior: "smooth" }); };

  return (
    <div>
      <div className="sticky top-[4.5rem] z-30 mb-4 flex items-center justify-between rounded-full border border-[var(--color-champagne)] bg-[#FFFDF5]/95 px-4 py-2 shadow-[0_10px_24px_rgba(146,64,14,.18)] backdrop-blur">
        <span className="text-[.88rem] font-black text-[var(--color-cocoa)]">✅ Answered {answered}/{questions.length}</span>
        <span className="chip !text-[.75rem]">🏆 Score so far: {score}</span>
        {done && <span className="chip !text-[.75rem]">✔ Lesson Completed</span>}
      </div>
      <div className="space-y-4">
        {questions.map((q, i) => {
          const p = picked[i]; const revealed = p !== null;
          return (
            <div key={i} className="card-gold p-5">
              <p className="font-black text-[var(--color-cocoa)]">Q{i + 1}. {q.q}</p>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {q.options.map((o, oi) => {
                  let cls = "btn-cream !min-h-[46px] !justify-start !text-[.9rem]";
                  if (revealed && oi === q.answer) cls = "btn-gold !min-h-[46px] !justify-start !text-[.9rem]";
                  else if (revealed && oi === p) cls = "!flex !min-h-[46px] items-center rounded-full border border-[#EA580C] bg-[#FFF1E6] px-5 text-left text-[.9rem] font-bold text-[#9A3412] shadow";
                  return <button key={oi} disabled={revealed} onClick={() => { setPicked(picked.map((x, xi) => xi === i ? oi : x)); if (oi !== q.answer) import("@/lib/student").then((m) => m.logMistake(q.q, q.options[q.answer], lessonKey)); }} className={cls}>{String.fromCharCode(65 + oi)}. {o}</button>;
                })}
              </div>
              {revealed && (
                <div className={`mt-3 rounded-xl px-3 py-2 text-[.88rem] font-medium ${p === q.answer ? "bg-[#F7FEE7] text-[#3F6212]" : "bg-[#FFF7ED] text-[#9A3412]"}`}>
                  {p === q.answer ? "🎉 Correct! " : `❌ Not quite — correct answer is ${String.fromCharCode(65 + q.answer)}. `}{q.why}{q.trick ? <span className="block pt-1 font-bold">{q.trick}</span> : null}
                </div>
              )}
            </div>
          );
        })}
      </div>
      {answered === questions.length && !done && <button onClick={finish} className="btn-gold mt-5 w-full">🎉 Finish Lesson — I scored {score}/{questions.length}</button>}
      {done && <div className="card-gold mt-5 p-5 text-center"><p className="font-black text-[var(--color-cocoa)]">🏆 Lesson Completed! Score: {score}/{questions.length}</p><p className="mt-1 font-medium">Your learning state: <strong>{stateLabel || "recorded"}</strong> (saved on this device). Scoring 70%+ demonstrates understanding; 90%+ on a repeat try demonstrates mastery — finishing alone never does.</p></div>}
    </div>
  );
}
