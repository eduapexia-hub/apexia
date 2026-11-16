import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { examBySlug, exams } from "@/lib/exams";
import { DbExamExtras } from "@/components/DbPublic";
import ExamMathsPath from "@/components/ExamMathsPath";
import ExamReasoningPath from "@/components/ExamReasoningPath";
import ExamSciencePath from "@/components/ExamSciencePath";
import ExamEnglishPath from "@/components/ExamEnglishPath";
import ExamGkPath from "@/components/ExamGkPath";

export function generateStaticParams() { return exams.map((e) => ({ slug: e.slug })); }

export default async function ExamHub({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const exam = examBySlug(slug);
  if (!exam) notFound();

  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-4 pt-6 pb-28 md:pb-16">
        <Link href="/exams" className="chip">← All Exams</Link>

        {/* Header block */}
        <section className="card-gold hero-glow mt-4 p-6 md:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="chip">🏢 {exam.body}</span>
            <span className="chip">{exam.type === "FULL_PREP" ? "🎓 Full Preparation" : exam.type === "SCREENING_PREP" ? "📋 Screening + Guidance" : "ℹ️ Info + How to Join"}</span>
            {exam.model && <span className="chip">⭐ Fully Built Model Hub</span>}
          </div>
          <h1 className="mt-4 text-3xl font-black leading-tight text-[var(--color-cocoa)] md:text-4xl">{exam.name}</h1>
          <p className="mt-1 font-bold text-[var(--color-toffee)]">{exam.nameBn} · 🎓 {exam.qualification}</p>

          {/* IN SHORT — 3-second rule */}
          <div className="mt-5 rounded-2xl border border-[var(--color-gold)] bg-[#FFFDF5]/90 p-4 shadow-[inset_0_1px_0_#fff]">
            <p className="text-[.8rem] font-black tracking-wide text-[var(--color-bronze)]">✨ IN SHORT — READ THIS FIRST</p>
            <p className="mt-1.5 font-medium leading-relaxed">{exam.inShort}</p>
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href="#syllabus" className="btn-gold">📚 See Syllabus</a>
            <a href="#pattern" className="btn-cream">📝 Exam Pattern</a>
            <button className="btn-cream" aria-disabled="true">🔔 Follow This Exam</button>
          </div>
          <p className="mt-4 rounded-xl bg-[#FEF3C7] px-3 py-2 text-[.82rem] font-bold text-[var(--color-copper)]">
            📅 Important dates, vacancy &amp; fees: published here <u>only</u> from the official notification, with source link &amp; “last verified” date. Apexia never guesses these numbers.
          </p>
        </section>

        {/* Who can apply */}
        <section className="mt-8">
          <h2 className="text-xl font-black text-[var(--color-cocoa)]">🙋 Who Can Apply? (Simple Words)</h2>
          <div className="card-gold mt-3 p-5">
            <ul className="space-y-2.5">
              {exam.whoCanApply.map((w) => <li key={w} className="flex gap-2.5 font-medium"><span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#FFE066] to-[#F59E0B] text-[.75rem] font-black text-[var(--color-cocoa)]">✓</span>{w}</li>)}
            </ul>
          </div>
        </section>

        {/* Selection steps */}
        <section className="mt-8">
          <h2 className="text-xl font-black text-[var(--color-cocoa)]">🪜 How Selection Happens — Step by Step</h2>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {exam.selectionSteps.map((s, i) => (
              <div key={s} className="card-gold flex items-center gap-3 p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#FFE066] to-[#F59E0B] font-black text-[var(--color-cocoa)] shadow-[inset_0_1px_1px_#fff,inset_0_-2px_0_#B45309]">{i + 1}</span>
                <span className="font-bold text-[var(--color-cocoasoft)]">{s}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Pattern */}
        <section id="pattern" className="mt-8 scroll-mt-24">
          <h2 className="text-xl font-black text-[var(--color-cocoa)]">📝 Exam Pattern</h2>
          <div className="mt-3 space-y-3">
            {exam.pattern.map((p) => (
              <div key={p.part} className="card-gold p-5">
                <h3 className="font-black text-[var(--color-copper)]">{p.part}</h3>
                <p className="mt-1 font-medium leading-relaxed">{p.detail}</p>
              </div>
            ))}
          </div>
          <p className="mt-2 text-[.8rem] font-bold text-[var(--color-toffee)]">Badge system on Apexia: <span className="chip !text-[.68rem]">OFFICIAL</span> = verified from government notification · <span className="chip !text-[.68rem]">GUIDANCE</span> = Apexia&apos;s preparation advice.</p>
        </section>

        {/* Syllabus */}
        <section id="syllabus" className="mt-8 scroll-mt-24">
          <h2 className="text-xl font-black text-[var(--color-cocoa)]">📚 Suggested study subjects — provisional</h2>
          <p className="mt-1 font-medium">This general study outline is not a verified exam syllabus and may omit or include topics incorrectly. Check your examination’s official notice and syllabus for the applicable cycle. Browse the Learn library for lessons.</p>
          <p className="mt-3"><Link href="/syllabus-prototype" className="btn-cream inline-flex">Browse topic outlines and available visual lessons / শিখতে শুরু করুন →</Link></p><p className="mt-2 text-sm">Choose a portfolio in the explorer. A matching exam route is not automatically asserted.</p>
          <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
            {exam.syllabus.map((s) => (
              <div key={s.subject} className="card-gold p-5">
                <h3 className="flex items-center gap-2 font-black text-[var(--color-cocoa)]"><span className="text-2xl">{s.icon}</span>{s.subject}</h3>
                <ul className="mt-3 space-y-1.5">
                  {s.chapters.map((c) => <li key={c} className="rounded-lg bg-[#FEF3C7]/70 px-3 py-2 text-[.88rem] font-bold text-[var(--color-cocoasoft)]">{c}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Strategy */}
        <section className="mt-8">
          <h2 className="text-xl font-black text-[var(--color-cocoa)]">🎯 Winning Strategy (GUIDANCE)</h2>
          <div className="card-gold mt-3 p-5">
            <ol className="list-decimal space-y-2 pl-5 font-medium">{exam.strategy.map((s) => <li key={s}>{s}</li>)}</ol>
          </div>
        </section>

        {/* Live preparation links (PYQ + mocks shipped in Steps 4/7; DB extras below are Step 20) */}
        <section className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-2">
          <div className="card-gold p-5 text-center">
            <span className="text-4xl">📄</span>
            <h3 className="mt-2 font-black text-[var(--color-cocoa)]">Previous Year Papers</h3>
            <p className="mt-1 text-[.9rem] font-medium">Verified papers with explained answers — each tagged with exam, year &amp; official source.</p>
            <Link href="/pyq" className="btn-cream mt-3 !min-h-[44px]">Open PYQ Library</Link>
          </div>
          <div className="card-gold p-5 text-center">
            <span className="text-4xl">🏆</span>
            <h3 className="mt-2 font-black text-[var(--color-cocoa)]">Free Mock Tests</h3>
            <p className="mt-1 text-[.9rem] font-medium">Full exam-hall experience — timer, palette, negative marking, result analysis.</p>
            <Link href="/tests" className="btn-gold mt-3 !min-h-[44px]">Give a Free Mock</Link>
          </div>
        </section>

        <ExamMathsPath exam={exam} />
        <ExamReasoningPath exam={exam} />
        <ExamSciencePath exam={exam} />
        <ExamEnglishPath exam={exam} />
        <ExamGkPath exam={exam} />

        <DbExamExtras slug={exam.slug} />

        <p className="mt-8 text-center text-[.8rem] font-medium text-[var(--color-toffee)]">Source: Conducting body — {exam.body}. Final dates/vacancy/fees only from the official notification. Apexia is not an official government website.</p>
      </main>

      {/* Sticky mobile action bar */}
      <div className="fixed inset-x-0 bottom-16 z-40 px-3 md:hidden">
        <div className="mx-auto flex max-w-md gap-2 rounded-full border border-[var(--color-champagne)] bg-[#FFFDF5]/95 p-1.5 shadow-[0_14px_30px_rgba(146,64,14,.25)] backdrop-blur">
          <a href="#syllabus" className="btn-gold flex-1 !min-h-[44px] !px-2 !text-[.85rem]">Syllabus</a>
          <a href="#pattern" className="btn-cream flex-1 !min-h-[44px] !px-2 !text-[.85rem]">Pattern</a>
          <Link href="/exams" className="btn-cream flex-1 !min-h-[44px] !px-2 !text-[.85rem]">All Exams</Link>
        </div>
      </div>
      <BottomNav />
    </>
  );
}
