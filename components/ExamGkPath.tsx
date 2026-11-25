/* 🧭 Your Syllabus Path — Science (Step 551). Server-rendered on the exam
   hub: ONLY the units this exam needs, sorted 🔴→🟡→🟢, each with its topic
   count and a door into the first lesson. The full library stays one tap
   away for students who want more than their exam demands. */
import Link from "next/link";
import { syllabusExportMeta } from "@/lib/syllabusExport";
import { gkPathForExam, PRIORITY_META, type GkPathUnit as PathUnit } from "@/lib/examPaths";
import { subjectBySlug } from "@/lib/lessons";
import type { Exam } from "@/lib/exams";

function firstLessonSlug(unitSlug: string): string | null {
  const subj = subjectBySlug("gk-wb-special");
  const ch = subj?.chapters.find((c) => c.slug === unitSlug);
  return ch?.lessons[0]?.slug ?? null;
}

export default function ExamGkPath({ exam }: { exam: Exam }) {
  if (syllabusExportMeta.source === "examPaths-fallback") {
    return <section className="card-gold mt-8 p-5"><h2 className="text-xl font-black text-[var(--color-cocoa)]">🧭 GK & WB Special learning library</h2><p className="mt-2 font-medium">An exam-specific topic path has not yet been verified and published. Check the official syllabus for your examination and cycle; an unlisted topic cannot be assumed unnecessary.</p><Link href="/learn/gk-wb-special" className="btn-cream mt-3 !min-h-[44px]">Browse GK & WB Special lessons →</Link></section>;
  }
  const { profileLabel, units, totalTopics } = gkPathForExam(exam);
  if (!units.length) return null;
  const groups = (["must", "important", "advanced"] as const)
    .map((p) => ({ p, list: units.filter((u) => u.priority === p) }))
    .filter((g) => g.list.length);
  return (
    <section id="gk-path" className="mt-8 scroll-mt-24">
      <span className="chip">🧭 Your Syllabus Path · GK & WB Special</span>
      <h2 className="mt-3 text-xl font-black text-[var(--color-cocoa)]">Study ONLY What {exam.name} Needs — <span className="gold-text">{totalTopics} Topics, In Order</span></h2>
      <p className="mt-1.5 max-w-3xl font-medium">
        Matched to your exam profile (<strong>{profileLabel}</strong>). Work top-down: finish every 🔴 before chasing 🟢.
        Anything not listed here is <em>not needed for this exam</em> — the full library stays open below for the curious, but your marks live in this path.
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {(["must", "important", "advanced"] as const).map((p) => (
          <span key={p} className="chip !text-[.7rem]">{PRIORITY_META[p].chip} — {units.filter((u) => u.priority === p).reduce((n, u) => n + u.topics, 0)} topics</span>
        ))}
      </div>
      {groups.map(({ p, list }) => (
        <div key={p} className="mt-6">
          <h3 className="font-black text-[var(--color-cocoa)]">{PRIORITY_META[p].chip} <span className="text-[.85rem] font-bold text-[var(--color-toffee)]">· {PRIORITY_META[p].label}</span></h3>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((u: PathUnit) => {
              const first = firstLessonSlug(u.slug);
              return (
                <article key={u.slug} className="card-gold flex flex-col p-4">
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-2xl">{u.icon}</span>
                    <span className={`rounded-full px-2.5 py-1 text-[.64rem] font-black text-white ${p === "must" ? "bg-[#DC2626]" : p === "important" ? "bg-[#D97706]" : "bg-[#65A30D]"}`}>{PRIORITY_META[p].chip}</span>
                  </div>
                  <h4 className="mt-2 font-black leading-tight text-[var(--color-cocoa)]">{u.title}</h4>
                  <p className="text-[.78rem] font-bold text-[var(--color-toffee)]">{u.level} · {u.topics} topics</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {first && <Link href={`/learn/gk-wb-special/${u.slug}/${first}`} className="btn-gold !min-h-[40px] !px-3.5 !text-[.8rem]">▶ Start Unit</Link>}
                    <Link href="/learn/gk-wb-special" className="btn-cream !min-h-[40px] !px-3.5 !text-[.8rem]">All Topics</Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      ))}
      <p className="mt-5 rounded-2xl bg-[#FEF3C7] px-4 py-3 font-bold text-[var(--color-copper)]">
        🧭 Confused anywhere? Your exam decides your path — always. Open your exam, follow 🔴 → 🟡 → 🟢, and take the
        50-question topic set at the end of every lesson. The full library (<Link href="/learn" className="underline">Learn</Link>) is for exploring beyond your exam, never a compulsion.
      </p>
    </section>
  );
}
