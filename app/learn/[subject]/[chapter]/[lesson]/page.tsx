import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import Practice from "@/components/Practice";
import { subjectBySlug, subjectsFull } from "@/lib/lessons";
import LessonReader from "@/components/LessonReader";
import { bankPractice } from "@/lib/bankPick";
import { deepLessonFor } from "@/lib/deepLessons";
import DeepLesson from "@/components/DeepLesson";
import ExamBridge from "@/components/ExamBridge";
import LessonTracker from "@/components/LessonTracker";

export function generateStaticParams() {
  const out: { subject: string; chapter: string; lesson: string }[] = [];
  for (const s of subjectsFull) for (const c of s.chapters) for (const l of c.lessons) out.push({ subject: s.slug, chapter: c.slug, lesson: l.slug });
  return out;
}

export default async function LessonPage({ params }: { params: Promise<{ subject: string; chapter: string; lesson: string }> }) {
  const { subject, chapter, lesson } = await params;
  const s = subjectBySlug(subject); if (!s) notFound();
  const c = s.chapters.find((x) => x.slug === chapter); if (!c) notFound();
  const l = c.lessons.find((x) => x.slug === lesson); if (!l) notFound();
  // Step 535: universe lessons draw explained practice from the bank by topic.
  const practiceQs = l.practice.length ? l.practice : bankPractice(l.bankKw ?? [], `${subject}-${chapter}-${lesson}`, 8, s.slug, l.title);
  const deep = deepLessonFor(`${subject}/${chapter}/${lesson}`);
  const lessonKey = `${s.slug}-${c.slug}-${l.slug}`;
  const idx = c.lessons.findIndex((x) => x.slug === l.slug);
  const prev = idx > 0 ? c.lessons[idx - 1] : null;
  const next = idx >= 0 && idx < c.lessons.length - 1 ? c.lessons[idx + 1] : null;

  return (
    <>
      <Header mobileWrap={subject === "reasoning"} />
      <main className="mx-auto max-w-3xl px-4 pt-6 pb-16">
        <Link href={`/learn/${s.slug}`} className="chip">← {s.name} · {c.title}</Link>
        <div className="mt-3 flex flex-wrap gap-2"><span className="chip">⏱ {l.mins} minutes</span><span className="chip">{l.free ? "🎁 FREE Lesson" : "🔒 Premium"}</span><span className="chip">📝 {practiceQs.length} Practice Questions</span></div>

        <LessonTracker lessonKey={lessonKey} />
        {deep ? <DeepLesson deep={deep} lessonKey={lessonKey} /> : <LessonReader lesson={l} />}

        {subject === "mathematics" && chapter === "average-data" && lesson === "data-interpretation-tables-bars-pies-3" && (
          <section className="card-gold mt-6 p-5">
            <h2 className="font-black text-[var(--color-cocoa)]">Continue: data sufficiency</h2>
            <p className="mt-1 font-medium">For the historical WBCS 2025 GS-II data-interpretation syllabus, practise deciding whether the information is enough in our shared Reasoning lesson.</p>
            <Link href="/learn/reasoning/rx-syllogism/data-sufficiency-enough-or-not-r5" className="btn-cream mt-3 !min-h-[46px]">Open Data Sufficiency →</Link>
          </section>
        )}
        <ExamBridge subjectSlug={s.slug} unitSlug={c.slug} />

        <section id="practice" className="mt-10 scroll-mt-32">
          <h2 className="text-2xl font-black text-[var(--color-cocoa)]">⚡ Now Practise — {practiceQs.length} Questions</h2>
          <p className="mt-1 font-medium">Tap an answer. Right or wrong, we explain <strong>why</strong> instantly. Learn from every tap!</p>
          <div className="mt-5"><Practice questions={practiceQs} lessonKey={`${s.slug}-${c.slug}-${l.slug}`} /></div>
          {l.bankKw?.length ? (
            <div className="card-gold hero-glow mt-6 p-5 text-center md:text-left">
              <span className="chip">🏋️ Ready for the Full Set?</span>
              <p className="mt-2 font-medium"><strong className="font-black text-[var(--color-cocoa)]">You have {practiceQs.length} warm-up questions here.</strong> Explore up to 50 available questions selected by keywords. Matches can include related topics; when none match, the wider available pool is offered.</p>
              <Link href={`/practice?kw=${encodeURIComponent(l.bankKw.join(","))}&title=${encodeURIComponent(l.title)}&subject=${encodeURIComponent(s.name)}`} className="btn-gold mt-3 !min-h-[50px]">🏋️ Explore More Practice →</Link>
            </div>
          ) : null}
        </section>

        {(prev || next) && (
          <div className="mt-8 flex flex-wrap gap-2">
            {prev && <Link href={`/learn/${s.slug}/${c.slug}/${prev.slug}`} className="btn-cream !min-h-[46px]">← Previous: {prev.title}</Link>}
            {next && <Link href={`/learn/${s.slug}/${c.slug}/${next.slug}`} className="btn-gold !min-h-[46px]">Next Lesson: {next.title} →</Link>}
          </div>
        )}

        <div className="card-gold mt-8 flex flex-col items-center gap-3 p-5 text-center md:flex-row md:text-left">
          <span className="text-4xl">📚</span>
          <p className="flex-1 font-medium"><strong className="font-black text-[var(--color-cocoa)]">Lesson done?</strong> Your tick is saved on this device. Next chapter is waiting in {s.name}.</p>
          <Link href={`/learn/${s.slug}`} className="btn-gold shrink-0 !min-h-[46px]">All Chapters →</Link>
        </div>
      </main>
      <BottomNav />
    </>
  );
}
