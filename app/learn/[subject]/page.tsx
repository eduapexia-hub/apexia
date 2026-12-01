import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { subjectBySlug, subjectsFull } from "@/lib/lessons";

export function generateStaticParams() { return subjectsFull.map((s) => ({ subject: s.slug })); }

export default async function SubjectPage({ params }: { params: Promise<{ subject: string }> }) {
  const { subject } = await params;
  const s = subjectBySlug(subject);
  if (!s) notFound();
  return (
    <>
      <Header mobileWrap={subject === "reasoning"} />
      <main className="mx-auto max-w-6xl px-4 pt-6 pb-16">
        <Link href="/learn" className="chip">← All Subjects</Link>
        <div className="mt-4 flex items-center gap-4">
          <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-b from-[#FFE066] to-[#F59E0B] text-4xl shadow-[inset_0_2px_2px_rgba(255,255,255,.8),inset_0_-3px_0_#B45309,0_8px_18px_rgba(146,64,14,.28)]">{s.icon}</span>
          <div><h1 className="text-3xl font-black text-[var(--color-cocoa)]">{s.name}</h1><p className="font-medium">{s.tagline} · {s.chapters.length} chapters</p></div>
        </div>
        <div className="card-gold mt-5 flex flex-col items-start gap-3 p-4 md:flex-row md:items-center">
          <span className="text-3xl">🧭</span>
          <p className="flex-1 font-medium"><strong className="font-black text-[var(--color-cocoa)]">Preparing for one specific exam?</strong> You may not need every chapter below. Your exam hub filters this subject into 🔴 Must Do → 🟡 Important → 🟢 If Time Permits — study in that order and skip the rest with a clear conscience.</p>
          <Link href="/exams" className="btn-gold shrink-0 !min-h-[46px]">See My Exam Path →</Link>
        </div>
        <div className="mt-7 space-y-6">
          {s.chapters.map((c, ci) => (
            <section key={c.slug}>
              <h2 className="font-black text-[var(--color-cocoa)]"><span className="chip mr-2 !text-[.7rem]">Chapter {ci + 1}</span>{c.title}</h2>
              <div className="mt-3 space-y-2.5">
                {c.lessons.map((l) => (
                  <Link key={l.slug} href={`/learn/${s.slug}/${c.slug}/${l.slug}`} className="card-gold flex items-center gap-3 p-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#FFE066] to-[#F59E0B] text-lg shadow-[inset_0_1px_1px_#fff,inset_0_-2px_0_#B45309]">{l.practice.length ? "▶" : "✍️"}</span>
                    <span className="flex-1"><span className="block font-black text-[var(--color-cocoa)]">{l.title}</span><span className="text-[.8rem] font-bold text-[var(--color-toffee)]">⏱ {l.mins} min · {l.practice.length ? `${l.practice.length} practice questions` : "Full lesson coming"}</span></span>
                    <span className="chip !text-[.7rem]">{l.free ? "FREE" : "🔒 Premium"}</span>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>
      <BottomNav />
    </>
  );
}
