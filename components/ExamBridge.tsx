/* Step 585 (Learn Directive §11): the Examination Intelligence Learning
   Bridge on every lesson — which exam profiles require this unit, at what
   priority, and which actual exams that means. Data comes from the
   validated syllabus export (lib/syllabus-export.json, generated every
   build); priorities are Apexia's syllabus-shape mapping, honestly
   labelled provisional until the owner publishes verified DB mappings. */
import { exams } from "@/lib/exams";
import { profileForExam, PRIORITY_META, type Priority } from "@/lib/examPaths";
import syllabusExport from "@/lib/syllabus-export.json";

const SUBJECT_KEY: Record<string, string> = {
  mathematics: "mathematics", reasoning: "reasoning", science: "science",
  english: "english", "gk-wb-special": "gk",
};

export default function ExamBridge({ subjectSlug, unitSlug }: { subjectSlug: string; unitSlug: string }) {
  const key = SUBJECT_KEY[subjectSlug];
  if (!key) return null;
  if ((syllabusExport as { source?: string }).source === "examPaths-fallback") {
    return (
      <section className="card-gold mt-6 p-5">
        <span className="chip">🌉 Exam connection</span>
        <p className="mt-2 font-medium">Exam-specific requirements for this topic have not yet been verified and published here. Check the official syllabus for your examination and cycle; a provisional profile does not establish that this topic is required or determine eligibility.</p>
      </section>
    );
  }
  const profiles = (syllabusExport as { profiles: Record<string, Record<string, Record<string, string>>> }).profiles ?? {};
  const hits: { profile: string; priority: Priority; examNames: string[] }[] = [];
  for (const [profileId, subjects] of Object.entries(profiles)) {
    const pr = subjects?.[key]?.[unitSlug];
    if (pr === "must" || pr === "important" || pr === "advanced") {
      const examNames = exams.filter((e) => profileForExam(e).id === profileId).map((e) => e.name);
      hits.push({ profile: profileId, priority: pr, examNames });
    }
  }
  if (!hits.length) return null;
  const order: Record<Priority, number> = { must: 0, important: 1, advanced: 2 };
  hits.sort((a, b) => order[a.priority] - order[b.priority]);
  return (
    <section className="card-gold hero-glow mt-6 p-5">
      <span className="chip">🌉 Exam Bridge — Who Needs This Topic?</span>
      <p className="mt-2 font-medium">This one lesson serves every exam below — learn it once, and it counts everywhere. (Priorities come from Apexia's syllabus mapping, currently <strong>provisional</strong> until each exam's mapping is verified and published by the owner. This is about syllabus, never about eligibility.)</p>
      <div className="mt-3 space-y-2">
        {hits.map((h) => (
          <div key={h.profile} className="rounded-2xl bg-[#FEF3C7]/70 p-3.5">
            <p className="font-black text-[var(--color-cocoa)]">{PRIORITY_META[h.priority].chip} <span className="text-[.8rem] font-bold text-[var(--color-toffee)]">· {h.profile} exams</span></p>
            <p className="mt-0.5 text-[.85rem] font-medium">{h.examNames.slice(0, 6).join(" · ")}{h.examNames.length > 6 ? ` · +${h.examNames.length - 6} more` : ""}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
