"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import Practice from "@/components/Practice";
import { bankUnique } from "@/lib/questionbank";
import { fetchDbQuestions } from "@/lib/livepool";
import { useLang } from "@/lib/lang";

export default function PracticePage() {
  const [subject, setSubject] = useState("All");
  const [topic, setTopic] = useState("All");
  const [diff, setDiff] = useState("All");
  const [q, setQ] = useState("");
  const [pyqOnly, setPyqOnly] = useState(false);
  const [session, setSession] = useState(0);
  /* Step 16: seed bank + owner's published DB questions, merged & de-duplicated. */
  const [pool, setPool] = useState(bankUnique);
  useEffect(() => { let on = true; fetchDbQuestions().then((db) => { if (!on || !db.length) return; setPool((prev) => { const seen = new Set(prev.map((x) => x.q)); return [...prev, ...db.filter((d) => !seen.has(d.q))]; }); }).catch(() => {}); return () => { on = false; }; }, []);
  /* Step 537: TOPIC SET MODE — /practice?kw=a,b&title=X&subject=Mathematics
     builds a full 50-question set for one lesson topic (keyword-focused,
     subject-pool reinforced). "New set" rotates to the next 50. */
  const [topicSet, setTopicSet] = useState<{ title: string; kws: string[]; subject: string } | null>(null);
  useEffect(() => {
    try {
      const p = new URLSearchParams(window.location.search);
      const kw = p.get("kw");
      if (kw) setTopicSet({ title: p.get("title") ?? "Topic Practice", kws: kw.split(",").map((s) => s.trim().toLowerCase()).filter(Boolean), subject: p.get("subject") ?? "" });
    } catch { /* plain practice mode */ }
  }, []);
  const topicQs = useMemo(() => {
    if (!topicSet) return null;
    let matched = pool.filter((x) => { const hay = `${x.topic} ${x.subject} ${x.q}`.toLowerCase(); return topicSet.kws.some((k) => hay.includes(k)); });
    matched = [...matched].sort((a, b) => (a.topic === topicSet.title ? 0 : 1) - (b.topic === topicSet.title ? 0 : 1)); // Bank 2.0 dedicated set first
    if (matched.length < 50 && topicSet.subject) {
      const subj = pool.filter((x) => x.subject.toLowerCase().includes(topicSet.subject.toLowerCase().replace("mathematics", "math")));
      const seen = new Set(matched.map((x) => x.q));
      matched = [...matched, ...subj.filter((x) => !seen.has(x.q))];
    }
    if (!matched.length) matched = pool;
    const off = (session * 50) % Math.max(1, matched.length);
    const rotated = [...matched.slice(off), ...matched.slice(0, off)];
    return rotated.slice(0, 50);
  }, [topicSet, pool, session]);
  const subjects = useMemo(() => [...new Set(pool.map((x) => x.subject))], [pool]);

  const filtered = useMemo(() => pool.filter((x) =>
    (subject === "All" || x.subject === subject) &&
    (topic === "All" || x.topic === topic) &&
    (diff === "All" || x.difficulty === Number(diff)) &&
    (!pyqOnly || x.sourceType === "PYQ") &&
    (x.q + x.subject + x.topic).toLowerCase().includes(q.toLowerCase())
  ), [subject, topic, diff, q, pyqOnly, pool]);

  const topicsForSubject = useMemo(() => [...new Set(pool.filter((x) => subject === "All" || x.subject === subject).map((x) => x.topic))], [subject, pool]);
  const lang = useLang();
  const practiceQs = (topicQs ?? filtered.slice(0, 15)).map((x) => {
    const bn = lang === "bn" && !!x.qBn && x.optionsBn?.length === x.options.length;
    const hi = lang === "hi" && !!x.qHi && x.optionsHi?.length === x.options.length;
    return {
      q: bn ? x.qBn! : hi ? x.qHi! : x.q,
      options: bn ? x.optionsBn! : hi ? x.optionsHi! : x.options,
      answer: x.answer,
      why: `${(bn && x.whyBn) || (hi && x.whyHi) || x.why}  ·  (${x.subject} · ${x.topic} · ${x.sourceType === "PYQ" ? "PYQ" : "Apexia Original"}${bn ? " · বাংলা" : hi ? " · हिन्दी" : ""})`,
    };
  });

  return (
    <>
      <Header />
      <main className="mx-auto max-w-4xl px-4 pt-8 pb-16">
        <span className="chip">⚡ Question Bank · Practise Anytime</span>
        <h1 className="mt-4 text-3xl font-black text-[var(--color-cocoa)] md:text-4xl">Practise <span className="gold-text">Question by Question</span></h1>
        <p className="mt-2 font-medium">{pool.length} explained questions ready now — every one with a reason. Filter by subject, topic, difficulty. Real PYQs join this same bank with exam+year tags after verification.{pool.length > bankUnique.length && <> <span className="chip !text-[.68rem]">🆕 {pool.length - bankUnique.length} live from Admin</span></>}</p>

        {topicSet && (
          <div className="card-gold hero-glow mt-6 p-5">
            <span className="chip">🏋️ Topic Practice Set · 50 Questions</span>
            <h2 className="mt-2 text-xl font-black text-[var(--color-cocoa)]">{topicSet.title}</h2>
            <p className="mt-1 font-medium">A full 50-question set on this topic — topic-focused questions first, reinforced by the wider {topicSet.subject || "subject"} bank. Finish it, then spin a fresh set. (Dedicated per-topic depth grows to 25+ per topic in the Bank 2.0 marathon — docs/09.)</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button onClick={() => setSession((s) => s + 1)} className="btn-gold !min-h-[46px]">🔀 New Set of 50</button>
              <button onClick={() => setTopicSet(null)} className="btn-cream !min-h-[46px]">Open Full Question Bank</button>
            </div>
          </div>
        )}

        <div className="card-gold mt-6 space-y-3 p-5">
          <div className="flex items-center gap-2 rounded-full border border-[var(--color-champagne)] bg-[#FFFDF5] px-4 py-2.5">
            <span>🔍</span><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search questions… e.g. percentage, river, series" className="w-full bg-transparent font-medium outline-none placeholder:text-[var(--color-toffee)]" aria-label="Search questions" />
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            <select value={subject} onChange={(e) => { setSubject(e.target.value); setTopic("All"); }} className="rounded-full border border-[var(--color-champagne)] bg-[#FFFDF5] px-4 py-2.5 font-bold text-[var(--color-cocoasoft)] outline-none" aria-label="Subject">
              <option>All</option>{subjects.map((s) => <option key={s}>{s}</option>)}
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
