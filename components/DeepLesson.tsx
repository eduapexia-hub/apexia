"use client";
/* Step 585: renderer for DEEP lessons (Master Lesson Standard, Directive §8).
   Teaching sections in order, with the knowledge checks embedded as a real
   Practice block — finishing them records an honest learning state. */
import Practice from "@/components/Practice";
import RankingEvidence from "@/components/RankingEvidence";
import NonverbalDiagrams from "@/components/NonverbalDiagrams";
import type { DeepLesson as DL } from "@/lib/deepLessons";

export default function DeepLesson({ deep, lessonKey }: { deep: DL; lessonKey: string }) {
  return (
    <div className="mt-5">
      <div className="rounded-2xl border border-[var(--color-gold)] bg-[#FFFDF5] p-5 shadow-[0_12px_28px_rgba(146,64,14,.15)]">
        <p className="text-[.8rem] font-black tracking-wide text-[var(--color-bronze)]">🎯 WHAT YOU WILL LEARN</p>
        <ul className="mt-2 space-y-1.5">
          {deep.objectives.map((o) => <li key={o} className="font-medium leading-relaxed">✔ {o}</li>)}
        </ul>
        <p className="mt-4 text-[.8rem] font-black tracking-wide text-[var(--color-bronze)]">💡 WHY IT MATTERS</p>
        <p className="mt-1 font-medium leading-relaxed">{deep.whyItMatters}</p>
        <p className="mt-4 text-[.8rem] font-black tracking-wide text-[var(--color-bronze)]">🌱 FOUNDATION FIRST</p>
        <p className="mt-1 font-medium leading-relaxed">{deep.foundation}</p>
      </div>

      <div className="mt-6 space-y-5">
        {deep.steps.map((s) => (
          <section key={s.h} className="card-gold p-5 md:p-6">
            <h2 className="text-lg font-black text-[var(--color-cocoa)]">{s.h}</h2>
            <p className="mt-2 font-medium leading-[1.75]">{s.body}</p>
          </section>
        ))}
      </div>

      <section className="card-gold mt-6 p-5 md:p-6">
        <h2 className="text-lg font-black text-[var(--color-cocoa)]">{deep.visual.title}</h2>
        <NonverbalDiagrams lessonKey={deep.key} />
        <div className="mt-3 overflow-x-auto">
          <table className="w-full border-collapse text-[.9rem]">
            <thead><tr>{deep.visual.head.map((h) => <th key={h} className="border border-[var(--color-champagne)] bg-[#FEF3C7] px-3 py-2 text-left font-black text-[var(--color-cocoa)]">{h}</th>)}</tr></thead>
            <tbody>{deep.visual.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} className="border border-[var(--color-champagne)] px-3 py-2 font-medium">{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className="mt-3 font-medium leading-relaxed">{deep.visual.note}</p>
      </section>

      <div className="mt-6 space-y-5">
        {deep.examples.map((e) => (
          <section key={e.title} className="card-gold p-5 md:p-6">
            <h2 className="text-lg font-black text-[var(--color-cocoa)]">📌 {e.title}</h2>
            <ol className="mt-2 list-decimal space-y-1.5 pl-5">
              {e.steps.map((s) => <li key={s} className="font-medium leading-relaxed">{s}</li>)}
            </ol>
            <p className="mt-3 rounded-xl bg-[#FEF3C7] px-4 py-3 font-black text-[var(--color-copper)]">Answer: {e.answer}</p>
          </section>
        ))}
      </div>

      <section className="card-gold mt-6 p-5 md:p-6">
        <h2 className="text-lg font-black text-[var(--color-cocoa)]">⚠️ Common Mistakes — Read Before You Practise</h2>
        <ul className="mt-2 space-y-1.5">
          {deep.misconceptions.map((m) => <li key={m} className="font-medium leading-relaxed">✖ {m}</li>)}
        </ul>
        <p className="mt-3 rounded-xl border border-dashed border-[var(--color-gold)] bg-[#FFFDF5] px-4 py-3 font-bold text-[var(--color-bronze)]">{deep.memory}</p>
      </section>

      {(deep.key === "reasoning/rx-syllogism-lab/possibility-conclusions-in-syllogism-r1" || deep.key === "reasoning/rx-syllogism-lab/all-some-no-statement-drills-r3") && (
        <section className="card-gold mt-6 p-5 md:p-6" aria-label="Think before revealing">
          <h2 className="text-lg font-black text-[var(--color-cocoa)]">💭 Your turn: think first</h2>
          <p className="mt-2 font-medium leading-relaxed">{deep.key.includes("possibility-conclusions") ? "Some cups are clean. Imagine a case where all cups are clean and another where not all are clean. Can both fit the premise? Explain aloud or in your mind before opening the guide." : "No cups are plates. Can you imagine a case with no cups at all? Does the premise still hold? Explain aloud or in your mind before opening the guide."}</p>
          <details className="mt-3 rounded-xl border border-[var(--color-gold)] bg-[#FFFDF5] p-3"><summary className="cursor-pointer font-bold">Show a possible explanation</summary><p className="mt-2 font-medium">{deep.key.includes("possibility-conclusions") ? "Yes. One clean cup and no others fits both some and all. One clean cup plus one dirty cup fits some but not all. Both models satisfy the stated premise." : "Yes. An empty cup group has no object in common with plates, so the no statement holds even if some plates exist. It does not prove a cup exists."} This is a private self-check, not a scored or saved response.</p></details>
        </section>
      )}

      <section className="mt-8">
        <h2 className="text-2xl font-black text-[var(--color-cocoa)]">🧠 Check Yourself — {deep.checks.length} Quick Questions</h2>
        <p className="mt-1 font-medium">Try these without looking at the answers. Your latest result can help you decide what to revisit; a short check alone cannot prove mastery.</p>
        <div className="mt-5"><Practice questions={deep.checks} lessonKey={lessonKey + "-deepcheck"} progressKey={lessonKey} /></div>
      </section>

      {deep.key === "reasoning/rx-order-seating/rank-from-top-bottom-both-ends-r1" && <RankingEvidence />}

      <section className="card-gold mt-6 p-5 md:p-6">
        <h2 className="text-lg font-black text-[var(--color-cocoa)]">🎓 The Exam Lens</h2>
        <p className="mt-2 font-medium leading-relaxed">{deep.examLens}</p>
        <h3 className="mt-4 font-black text-[var(--color-cocoa)]">🏁 Recap — Remember These</h3>
        <ul className="mt-2 space-y-1.5">
          {deep.recap.map((r) => <li key={r} className="font-medium leading-relaxed">✔ {r}</li>)}
        </ul>
      </section>
    </div>
  );
}
