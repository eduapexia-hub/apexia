"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import Practice from "@/components/Practice";
import { bankUnique, bankSubjects } from "@/lib/questionbank";

export default function PracticePage() {
  const [subject, setSubject] = useState("All");
  const [topic, setTopic] = useState("All");
  const [diff, setDiff] = useState("All");
  const [q, setQ] = useState("");
  const [pyqOnly, setPyqOnly] = useState(false);
  const [session, setSession] = useState(0);

  const filtered = useMemo(() => bankUnique.filter((x) =>
    (subject === "All" || x.subject === subject) &&
    (topic === "All" || x.topic === topic) &&
    (diff === "All" || x.difficulty === Number(diff)) &&
    (!pyqOnly || x.sourceType === "PYQ") &&
    (x.q + x.subject + x.topic).toLowerCase().includes(q.toLowerCase())
  ), [subject, topic, diff, q, pyqOnly]);

  const topicsForSubject = useMemo(() => [...new Set(bankUnique.filter((x) => subject === "All" || x.subject === subject).map((x) => x.topic))], [subject]);
  const practiceQs = filtered.slice(0, 15).map((x) => ({ q: x.q, options: x.options, answer: x.answer, why: `${x.why}  ·  (${x.subject} · ${x.topic} · ${x.sourceType === "PYQ" ? "PYQ" : "Apexia Original"})` }));

  return (
    <>
      <Header />
      <main className="mx-auto max-w-4xl px-4 pt-8 pb-16">
        <span className="chip">⚡ Question Bank · Practise Anytime</span>
        <h1 className="mt-4 text-3xl font-black text-[var(--color-cocoa)] md:text-4xl">Practise <span className="gold-text">Question by Question</span></h1>
        <p className="mt-2 font-medium">{bankUnique.length} explained questions ready now — every one original with a reason. Filter by subject, topic, difficulty. Real PYQs join this same bank with exam+year tags after verification.</p>

        <div className="card-gold mt-6 space-y-3 p-5">
          <div className="flex items-center gap-2 rounded-full border border-[var(--color-champagne)] bg-[#FFFDF5] px-4 py-2.5">
            <span>🔍</span><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search questions… e.g. percentage, river, series" className="w-full bg-transparent font-medium outline-none placeholder:text-[var(--color-toffee)]" aria-label="Search questions" />
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            <select value={subject} onChange={(e) => { setSubject(e.target.value); setTopic("All"); }} className="rounded-full border border-[var(--color-champagne)] bg-[#FFFDF5] px-4 py-2.5 font-bold text-[var(--color-cocoasoft)] outline-none" aria-label="Subject">
              <option>All</option>{bankSubjects.map((s) => <option key={s}>{s}</option>)}
            </select>
            <select value={topic} onChange={(e) => setTopic(e.target.value)} className="rounded-full border border-[var(--color-champagne)] bg-[#FFFDF5] px-4 py-2.5 font-bold text-[var(--color-cocoasoft)] outline-none" aria-label="Topic">
              <option>All</option>{topicsForSubject.map((s) => <option key={s}>{s}</option>)}
            </select>
            <select value={diff} onChange={(e) => setDiff(e.target.value)} className="rounded-full border border-[var(--color-champagne)] bg-[#FFFDF5] px-4 py-2.5 font-bold text-[var(--color-cocoasoft)] outline-none" aria-label="Difficulty">
              <option value="All">All Levels</option><option value="1">🟢 Easy</option><option value="2">🟡 Medium</option><option value="3">🔴 Hard</option>
            </select>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button onClick={() => setPyqOnly(!pyqOnly)} className={pyqOnly ? "btn-gold !min-h-[40px] !px-4 !text-[.82rem]" : "btn-cream !min-h-[40px] !px-4 !text-[.82rem]"}>📄 PYQ Only {pyqOnly ? "ON" : "OFF"}</button>
            <span className="chip">{filtered.length} questions found</span>
            <button onClick={() => setSession(session + 1)} className="btn-cream !min-h-[40px] !px-4 !text-[.82rem]">🔀 New Set</button>
            <Link href="/tests" className="chip">🏆 Timed mode? Give a Mock →</Link>
          </div>
        </div>

        {pyqOnly && filtered.length === 0 && (
          <div className="card-gold mt-5 p-5 text-center"><span className="text-4xl">🛡️</span><p className="mt-2 font-medium"><strong className="font-black text-[var(--color-cocoa)]">No verified PYQs in the bank yet — by design.</strong> Real PYQs appear here only with official exam+year attribution (see <Link href="/pyq" className="font-black text-[var(--color-bronze)] underline">PYQ Library</Link>). Till then, untick PYQ Only and practise the explained originals.</p></div>
        )}

        <div className="mt-6" key={session + subject + topic + diff + String(pyqOnly)}>
          {practiceQs.length ? <Practice questions={session % 2 === 0 ? practiceQs : [...practiceQs].reverse()} lessonKey={`bank-${subject}-${topic}-${diff}-${session}`} />
          : !pyqOnly && <p className="card-gold p-5 text-center font-medium">No questions match. Try clearing the search or choosing “All”.</p>}
        </div>
      </main>
      <BottomNav />
    </>
  );
}
