"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import Practice from "@/components/Practice";
import { fetchBankManifest, fetchSubjectShard, fetchSampler, type BankManifest, type ShardQ } from "@/lib/bankClient";
import { fetchDbQuestions } from "@/lib/livepool";
import { useLang } from "@/lib/lang";

/* Step 578: the bank arrives as small static JSON slices (public/bank/).
   Mixed practice starts from a light sampler; picking a subject loads only
   that subject's shard. The whole bank is never bundled or pre-downloaded. */
export default function PracticePage() {
  const [subject, setSubject] = useState("Mixed");
  const [topic, setTopic] = useState("All");
  const [diff, setDiff] = useState("All");
  const [q, setQ] = useState("");
  const [pyqOnly, setPyqOnly] = useState(false);
  const [session, setSession] = useState(0);
  const [manifest, setManifest] = useState<BankManifest | null>(null);
  const [pool, setPool] = useState<ShardQ[]>([]);
  const [dbExtra, setDbExtra] = useState(0);
  const [samplerFallback, setSamplerFallback] = useState(false);
  const [retry, setRetry] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadErr, setLoadErr] = useState(false);
  /* Step 537: TOPIC SET MODE — /practice?kw=a,b&title=X&subject=Mathematics */
  const [topicSet, setTopicSet] = useState<{ title: string; kws: string[]; subject: string } | null>(null);

  useEffect(() => {
    try {
      const p = new URLSearchParams(window.location.search);
      const kw = p.get("kw");
      if (kw) setTopicSet({ title: p.get("title") ?? "Topic Practice", kws: kw.split(",").map((s) => s.trim().toLowerCase()).filter(Boolean), subject: p.get("subject") ?? "" });
    } catch { /* plain practice mode */ }
  }, []);

  /* Load the right slice: topic-set -> its subject shard(s); plain -> sampler
     first, then the chosen subject shard. DB-published questions merge in. */
  useEffect(() => {
    let on = true;
    setLoading(true); setLoadErr(false); setSamplerFallback(false); setDbExtra(0);
    (async () => {
      try {
        const m = await fetchBankManifest();
        if (!on) return;
        setManifest(m);
        let rows: ShardQ[] = [];
        if (topicSet) {
          const needle = topicSet.subject.toLowerCase().replace("mathematics", "math");
          const names = m.subjects.map((s) => s.name).filter((n) => !needle || n.toLowerCase().includes(needle));
          const parts = await Promise.all(names.map((n) => fetchSubjectShard(n).catch(() => [] as ShardQ[])));
          rows = parts.flat();
          if (!rows.length) { rows = await fetchSampler(); if (on) setSamplerFallback(true); }
        } else if (subject === "Mixed") {
          rows = await fetchSampler();
        } else {
          rows = await fetchSubjectShard(subject);
        }
        if (!on) return;
        try {
          const db = await fetchDbQuestions();
          if (on && db.length) {
            const seen = new Set(rows.map((x) => x.q));
            const extra = db.filter((d) => !seen.has(d.q)) as ShardQ[];
            setDbExtra(extra.length);
            rows = [...rows, ...extra];
          }
        } catch { /* seed pool still works offline */ }
        if (on) { setPool(rows); setLoading(false); }
      } catch { if (on) { setLoadErr(true); setLoading(false); } }
    })();
    return () => { on = false; };
  }, [topicSet, subject, retry]);

  const topicQs = useMemo(() => {
    if (!topicSet) return null;
    let matched = pool.filter((x) => { const hay = `${x.topic} ${x.subject} ${x.q}`.toLowerCase(); return topicSet.kws.some((k) => hay.includes(k)); });
    matched = [...matched].sort((a, b) => (a.topic === topicSet.title ? 0 : 1) - (b.topic === topicSet.title ? 0 : 1)); // Bank 2.0 dedicated set first
    const usedFallback = matched.length === 0 && pool.length > 0;
    if (usedFallback) matched = pool;
    const off = (session * 50) % Math.max(1, matched.length);
    const rotated = [...matched.slice(off), ...matched.slice(0, off)];
    return { questions: rotated.slice(0, 50), usedFallback, available: matched.length };
  }, [topicSet, pool, session]);
  const subjects = useMemo(() => manifest?.subjects.map((s) => s.name) ?? [], [manifest]);

  const filtered = useMemo(() => pool.filter((x) =>
    (topic === "All" || x.topic === topic) &&
    (diff === "All" || x.difficulty === Number(diff)) &&
    (!pyqOnly || x.sourceType === "PYQ") &&
    (x.q + x.subject + x.topic).toLowerCase().includes(q.toLowerCase())
  ), [topic, diff, q, pyqOnly, pool]);

  const topicsForSubject = useMemo(() => [...new Set(pool.map((x) => x.topic))].sort(), [pool]);
  const lang = useLang();
  const practiceQs = (topicQs?.questions ?? filtered.slice(0, 15)).map((x) => {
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
        <p className="mt-2 font-medium">{manifest ? manifest.total.toLocaleString("en-IN") : "…"} explained questions ready now — every one with a reason. Pick a subject and only that subject loads, so practice opens fast even on slow networks. Real PYQs join this same bank with exam+year tags after verification.{dbExtra > 0 && <> <span className="chip !text-[.68rem]">🆕 {dbExtra} live from Admin</span></>}</p>

        {topicSet && (
          <div className="card-gold hero-glow mt-6 p-5">
            <span className="chip">🏋️ {loading ? "Loading practice…" : `${topicQs?.questions.length ?? 0} ${(topicQs?.questions.length ?? 0) === 1 ? "question" : "questions"} in this set`}</span>
            <h2 className="mt-2 text-xl font-black text-[var(--color-cocoa)]">{topicSet.title}</h2>
            <p className="mt-1 font-medium">{loading ? "Finding available questions…" : !topicQs?.available ? "No questions are available in the loaded pool." : topicQs.usedFallback ? "No keyword matches were found. Showing questions from the available wider pool instead; these may be from other topics or subjects." : "Questions are selected by keyword and may include related topics. A set has up to 50 questions; rotating may repeat questions when fewer are available."}</p>
            {!loading && samplerFallback && <p className="mt-2 font-medium">The requested subject pool was unavailable or empty; the general sampler is being used and can include other subjects.</p>}
            <div className="mt-3 flex flex-wrap gap-2">
              <button onClick={() => setSession((s) => s + 1)} className="btn-gold !min-h-[46px]">🔀 Rotate Questions</button>
              <button onClick={() => setTopicSet(null)} className="btn-cream !min-h-[46px]">Open Full Question Bank</button>
            </div>
          </div>
        )}

        {!topicSet && <div className="card-gold mt-6 space-y-3 p-5">
          <div className="flex items-center gap-2 rounded-full border border-[var(--color-champagne)] bg-[#FFFDF5] px-4 py-2.5">
            <span>🔍</span><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search questions in this subject…" className="w-full bg-transparent font-medium outline-none placeholder:text-[var(--color-toffee)]" aria-label="Search questions" />
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            <select value={subject} onChange={(e) => { setSubject(e.target.value); setTopic("All"); }} className="rounded-full border border-[var(--color-champagne)] bg-[#FFFDF5] px-4 py-2.5 font-bold text-[var(--color-cocoasoft)] outline-none" aria-label="Subject">
              <option value="Mixed">⭐ Mixed — Quick Start</option>{subjects.map((s) => <option key={s} value={s}>{s}</option>)}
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
            <span className="chip">{loading ? "Loading questions…" : `${filtered.length} questions found`}</span>
            <button onClick={() => setSession(session + 1)} className="btn-cream !min-h-[40px] !px-4 !text-[.82rem]">🔀 New Set</button>
            <Link href="/tests" className="chip">🏆 Timed mode? Give a Mock →</Link>
          </div>
        </div>}

        {loadErr && (
          <div className="card-gold mt-5 p-5 text-center"><span className="text-4xl">📶</span><p className="mt-2 font-medium"><strong className="font-black text-[var(--color-cocoa)]">Questions could not load.</strong> Check your connection and retry. This question bank requires successful requests; offline availability is not guaranteed.</p><button onClick={() => setRetry((n) => n + 1)} className="btn-gold mt-3 !min-h-[44px]">↻ Retry</button></div>
        )}

        {!topicSet && pyqOnly && !loading && filtered.length === 0 && (
          <div className="card-gold mt-5 p-5 text-center"><span className="text-4xl">🛡️</span><p className="mt-2 font-medium"><strong className="font-black text-[var(--color-cocoa)]">No verified PYQs in this slice yet — by design.</strong> Real PYQs appear only with official exam+year attribution (see <Link href="/pyq" className="font-black text-[var(--color-bronze)] underline">PYQ Library</Link>). Till then, untick PYQ Only and practise the explained originals.</p></div>
        )}

        <div className="mt-6" key={session + subject + topic + diff + String(pyqOnly)}>
          {loading ? <p className="card-gold p-5 text-center font-medium">⏳ Loading your questions — just this subject, nothing extra…</p>
          : practiceQs.length ? <Practice questions={session % 2 === 0 ? practiceQs : [...practiceQs].reverse()} lessonKey={`bank-${subject}-${topic}-${diff}-${session}`} />
          : (!pyqOnly || !!topicSet) && !loadErr && <p className="card-gold p-5 text-center font-medium">{topicSet ? "No questions are available in this set." : "No questions match. Try clearing the search or choosing ‘All’."}</p>}
        </div>
      </main>
      <BottomNav />
    </>
  );
}
