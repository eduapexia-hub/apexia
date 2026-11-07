import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import Practice from "@/components/Practice";
import { subjectBySlug, subjectsFull } from "@/lib/lessons";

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

  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-4 pt-6 pb-16">
        <Link href={`/learn/${s.slug}`} className="chip">← {s.name} · {c.title}</Link>
        <h1 className="mt-4 text-3xl font-black leading-tight text-[var(--color-cocoa)]">{l.title}</h1>
        <div className="mt-3 flex flex-wrap gap-2"><span className="chip">⏱ {l.mins} minutes</span><span className="chip">{l.free ? "🎁 FREE Lesson" : "🔒 Premium"}</span><span className="chip">📝 {l.practice.length} Practice Questions</span></div>

        <div className="mt-5 rounded-2xl border border-[var(--color-gold)] bg-[#FFFDF5] p-5 shadow-[0_12px_28px_rgba(146,64,14,.15)]">
          <p className="text-[.8rem] font-black tracking-wide text-[var(--color-bronze)]">✨ IN SHORT — THE WHOLE LESSON IN 20 SECONDS</p>
          <p className="mt-1.5 font-medium leading-relaxed">{l.inShort}</p>
        </div>

        <div className="mt-6 space-y-5">
          {l.learn.map((sec) => (
            <section key={sec.h} className="card-gold p-5 md:p-6">
              <h2 className="text-lg font-black text-[var(--color-cocoa)]">{sec.h}</h2>
              <p className="mt-2 font-medium leading-[1.75]">{sec.body}</p>
              {sec.example && <p className="mt-3 rounded-xl bg-[#FEF3C7] px-4 py-3 font-bold text-[var(--color-copper)]">{sec.example}</p>}
              {sec.trick && <p className="mt-3 rounded-xl border border-dashed border-[var(--color-gold)] bg-[#FFFDF5] px-4 py-3 font-bold text-[var(--color-bronze)]">{sec.trick}</p>}
            </section>
          ))}
        </div>

        <section id="practice" className="mt-10 scroll-mt-32">
          <h2 className="text-2xl font-black text-[var(--color-cocoa)]">⚡ Now Practise — {l.practice.length} Questions</h2>
          <p className="mt-1 font-medium">Tap an answer. Right or wrong, we explain <strong>why</strong> instantly. Learn from every tap!</p>
          <div className="mt-5"><Practice questions={l.practice} lessonKey={`${s.slug}-${c.slug}-${l.slug}`} /></div>
        </section>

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
