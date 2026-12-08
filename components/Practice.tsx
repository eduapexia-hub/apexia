"use client";
import { useEffect, useRef, useState } from "react";
import type { PracticeQ } from "@/lib/lessons";
import { recordResult, getProgress, getState, STATE_META } from "@/lib/learnProgress";

/* lessonKey identifies this exercise for mistake logging; progressKey identifies
   the underlying lesson shared by its embedded and follow-on checks. */
export default function Practice({ questions, lessonKey, progressKey }: { questions: PracticeQ[]; lessonKey: string; progressKey?: string }) {
  const key = progressKey ?? lessonKey;
  const [picked, setPicked] = useState<(number | null)[]>(Array(questions.length).fill(null));
  const [submitted, setSubmitted] = useState(false);
  const [stateLabel, setStateLabel] = useState("");
  const [hadPrevious, setHadPrevious] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const finishRef = useRef(false);
  const sig = `${questions.length}|${questions[0]?.q ?? ""}|${questions[questions.length - 1]?.q ?? ""}`;
  useEffect(() => { setPicked(Array(questions.length).fill(null)); setSubmitted(false); setSaveError(false); finishRef.current = false; }, [sig, questions.length, lessonKey]);
  useEffect(() => {
    setHadPrevious(Boolean(getProgress(key)?.finishedAt));
    setStateLabel(STATE_META[getState(key)].label);
  }, [key]);
  if (!questions.length) return <p className="font-medium">Practice questions arrive with the full lesson. Check back soon!</p>;
  const score = picked.reduce((acc: number, p, i) => acc + (p === questions[i].answer ? 1 : 0), 0);
  const answered = picked.filter((p) => p !== null).length;
  const finish = () => {
    if (answered !== questions.length || submitted || finishRef.current) return;
    finishRef.current = true;
    setSaveError(false);
    try {
      recordResult(key, score, questions.length);
      setStateLabel(STATE_META[getState(key)].label);
      setHadPrevious(true);
      setSubmitted(true);
      import("@/lib/student").then(m => m.logStudyDay()).catch(() => {});
    } catch {
      finishRef.current = false;
      setSaveError(true);
    }
  };
  const retry = () => { finishRef.current = false; setSaveError(false); setPicked(Array(questions.length).fill(null)); setSubmitted(false); };

  return (
    <div>
      <div className="sticky top-[4.5rem] z-30 mb-4 flex items-center justify-between rounded-full border border-[var(--color-champagne)] bg-[#FFFDF5]/95 px-4 py-2 shadow-[0_10px_24px_rgba(146,64,14,.18)] backdrop-blur">
        <span className="text-[.88rem] font-black text-[var(--color-cocoa)]">✅ Answered {answered}/{questions.length}</span>
        <span className="chip !text-[.75rem]">Score this attempt: {score}</span>
        {submitted && <span className="chip !text-[.75rem]">✔ Check submitted</span>}
      </div>
      {hadPrevious && !submitted && <p className="mb-4 text-[.88rem] font-medium">You have a previous result for this lesson on this device. This is a new attempt; its score starts at zero.</p>}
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
                  return <button key={oi} disabled={revealed} onClick={() => { setPicked(picked.map((x, xi) => xi === i ? oi : x)); if (oi !== q.answer) import("@/lib/student").then((m) => m.logMistake(q.q, q.options[q.answer], lessonKey)).catch(() => {}); }} className={cls}>{String.fromCharCode(65 + oi)}. {o}</button>;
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
      {saveError && <p className="mt-3 rounded-xl bg-[#FFF7D6] p-3 text-sm font-semibold" role="alert">This check could not be saved on this device. Your answers are still on this page; retry the save after checking browser storage settings.</p>}
      {answered === questions.length && !submitted && <button type="button" onClick={finish} className="btn-gold mt-5 w-full">Finish this check — {score}/{questions.length}</button>}
      {submitted && <div className="card-gold mt-5 p-5 text-center"><p className="font-black text-[var(--color-cocoa)]">Check submitted: {score}/{questions.length}</p><p className="mt-1 font-medium">Latest lesson state: <strong>{stateLabel}</strong>. A short check can guide revision; repeating the same questions does not by itself prove mastery.</p><button type="button" onClick={retry} className="btn-cream mt-3">Try this check again</button></div>}
    </div>
  );
}
