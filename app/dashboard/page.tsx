"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { getProfile, getStreak, getLessonProgress, getTestHistory, weakAreas, getFollows, saveFollows, logStudyDay, getMistakes, clearMistake, revisionPlan, profileTargets, type Profile, type TestRecord, type Mistake } from "@/lib/student";
import TargetShelf from "@/components/TargetShelf";
import { examBySlug, exams } from "@/lib/exams";
import { mockTests } from "@/lib/tests";

export default function DashboardPage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [history, setHistory] = useState<TestRecord[]>([]);
  const [lessons, setLessons] = useState(0);
  const [streak, setStreak] = useState({ streak: 0, totalDays: 0, studiedToday: false });
  const [follows, setFollows] = useState<string[]>([]);
  const [mistakes, setMistakes] = useState<Mistake[]>([]);

  useEffect(() => {
    logStudyDay();
    const prof = getProfile(); setProfile(prof); setHistory(getTestHistory());
    setLessons(getLessonProgress().length); setStreak(getStreak());
    const saved = getFollows(); setFollows(saved.length ? saved : (prof ? [prof.targetExam] : []));
    setMistakes(getMistakes());
    setLoaded(true);
  }, []);

  if (!loaded) return (<><Header /><main className="mx-auto max-w-3xl px-4 pt-16 text-center font-bold">Loading your golden dashboard… ✨</main><BottomNav /></>);

  if (!profile) return (
    <><Header /><main className="mx-auto max-w-xl px-4 pt-10 pb-16"><div className="card-gold hero-glow p-8 text-center">
      <span className="text-5xl">👋</span><h1 className="mt-3 text-2xl font-black text-[var(--color-cocoa)]">Namaskar! Let&apos;s set up your study home</h1>
      <p className="mt-2 font-medium">20 seconds — your name, your dream exam, your language. Then this page shows this browser's study profile, local progress, streak, weak areas &amp; next steps.</p>
      <Link href="/login" className="btn-gold mt-6 w-full">🚀 Create My Study Profile</Link>
      <Link href="/learn" className="btn-cream mt-3 w-full">Or explore lessons first →</Link>
    </div></main><BottomNav /></>
  );

  const target = examBySlug(profile.targetExam);
  const weak = weakAreas(history);
  const best = history.length ? Math.max(...history.map((h) => h.max ? Math.round(h.score / h.max * 100) : 0)) : 0;
  const toggleFollow = (slug: string) => { const n = follows.includes(slug) ? follows.filter((f) => f !== slug) : [...follows, slug]; setFollows(n); saveFollows(n); };
  const todaysDone = lessons > 0 || history.length > 0;

  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-4 pt-6 pb-16">
        <section className="card-gold hero-glow p-6 md:p-7">
          <div className="flex flex-wrap items-center gap-4">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-b from-[#FFE066] to-[#F59E0B] text-3xl font-black text-[var(--color-cocoa)] shadow-[inset_0_2px_2px_#fff,inset_0_-3px_0_#B45309,0_10px_22px_rgba(146,64,14,.3)]">{profile.name.charAt(0).toUpperCase()}</span>
            <div className="flex-1">
              <h1 className="text-2xl font-black text-[var(--color-cocoa)]">Namaskar, {profile.name.split(" ")[0]}! 👋</h1>
              <p className="font-medium">🎯 Dream: <strong className="text-[var(--color-copper)]">{target?.name ?? "Explore exams"}</strong> · 🎓 {profile.qualification} · {profile.lang === "bn" ? "বাংলা" : profile.lang === "hi" ? "हिन्दी" : "English"}</p>
            </div>
            <div className="flex gap-2 text-center">
              <div className="rounded-2xl border border-[var(--color-champagne)] bg-[#FFFDF5] px-4 py-2"><p className="text-xl font-black text-[var(--color-cocoa)]">🔥 {streak.streak}</p><p className="text-[.65rem] font-black text-[var(--color-toffee)]">DAY STREAK</p></div>
              <div className="rounded-2xl border border-[var(--color-champagne)] bg-[#FFFDF5] px-4 py-2"><p className="text-xl font-black text-[var(--color-cocoa)]">{streak.totalDays}</p><p className="text-[.65rem] font-black text-[var(--color-toffee)]">STUDY DAYS</p></div>
            </div>
          </div>
          <p className="mt-4 rounded-xl bg-[#FFFDF5]/85 px-4 py-2.5 font-bold text-[var(--color-copper)]">{streak.studiedToday ? "✅ You studied today. Streak protected! Come back tomorrow to keep the fire burning 🔥" : "⏰ You haven't studied today yet. Even 5 minutes protects your streak!"}</p>
        </section>

        {!profile.onboarded && (
          <Link href="/onboarding" className="card-gold hero-glow mt-6 flex items-center gap-4 p-5">
            <span className="text-4xl">🎯</span>
            <span className="flex-1"><span className="block font-black text-[var(--color-cocoa)]">Personalise Apexia in 20 seconds</span><span className="text-[.88rem] font-medium">Choose target exams to personalize available dashboard views. Apexia has scheduled email processing, but delivery to your address is not verified or guaranteed; exam dates depend on published information.</span></span>
            <span className="btn-gold !min-h-[44px] shrink-0 !px-4 !text-[.85rem]">Start →</span>
          </Link>
        )}

        <TargetShelf targets={profileTargets(profile)} />

        <section className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[["📚 Lessons Done", lessons, "/learn"], ["🏆 Tests Given", history.length, "/tests"], ["🥇 Best Score", history.length ? best + "%" : "—", "/tests"], ["🎯 Weak Topics", weak.filter((w) => w.pct < 60).length, "#weak"]].map(([t, v, href]) => (
            <Link key={t as string} href={href as string} className="card-gold p-4 text-center"><p className="text-[.72rem] font-black tracking-wide text-[var(--color-toffee)]">{t}</p><p className="mt-1 text-3xl font-black text-[var(--color-cocoa)]">{v}</p><p className="text-[.75rem] font-bold text-[var(--color-bronze)]">View →</p></Link>
          ))}
        </section>

        <section className="card-gold mt-6 p-5 md:p-6">
          <h2 className="text-lg font-black text-[var(--color-cocoa)]">☀️ Today&apos;s Plan — 27 Minutes</h2>
          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {[["📰", "Current Affairs — 5 min", "/current-affairs", false], ["⚡", "Daily Practice Lesson", "/learn", lessons > 0], ["🏆", "Give a Mock Test", "/tests", history.length > 0], ["🔁", "Revise Weak Topics", "#weak", false]].map(([i, t, href, done]) => (
              <Link key={t as string} href={href as string} className="flex items-center gap-3 rounded-2xl border border-[var(--color-champagne)] bg-[#FFFDF5] p-3.5">
                <span className="text-2xl">{i}</span><span className="flex-1 text-[.88rem] font-black text-[var(--color-cocoa)]">{t}</span><span>{done ? "✅" : "▶"}</span>
              </Link>
            ))}
          </div>
          {!todaysDone && <p className="mt-3 font-medium">🌱 Tip: start with the <Link href="/learn/mathematics/percentage/percentage-basics" className="font-black text-[var(--color-bronze)] underline">Percentage lesson</Link> — it finishes in 12 minutes and unlocks many Maths marks.</p>}
        </section>

        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
          <section id="weak" className="card-gold scroll-mt-28 p-5 md:p-6">
            <h2 className="text-lg font-black text-[var(--color-cocoa)]">🧭 My Weak Areas & Revision List</h2>
            {weak.length ? <div className="mt-3 space-y-2.5">{weak.slice(0, 8).map((w) => (
              <div key={w.topic}><div className="flex justify-between text-[.85rem] font-bold"><span>{w.pct < 35 ? "🔴" : w.pct < 60 ? "🟡" : "🟢"} {w.topic}</span><span>{w.pct}% of {w.t}</span></div>
              <div className="mt-1 h-3 overflow-hidden rounded-full bg-[#FEF3C7]"><div className={`h-full ${w.pct < 35 ? "bg-[#EA580C]" : w.pct < 60 ? "bg-[#F59E0B]" : "bg-[#65A30D]"}`} style={{ width: w.pct + "%" }} /></div></div>))}
              <p className="pt-1 text-[.85rem] font-medium">Study the 🔴 topics first in <Link href="/learn" className="font-black text-[var(--color-bronze)] underline">Learn</Link>, then re-test. Watch them turn green!</p></div>
            : <p className="mt-2 font-medium">No test data yet. Give the <Link href="/tests/wb-police-free-mock-1" className="font-black text-[var(--color-bronze)] underline">free WB Police mock</Link> and Apexia will map your weak topics automatically.</p>}
          </section>

          <section className="card-gold p-5 md:p-6">
            <h2 className="text-lg font-black text-[var(--color-cocoa)]">🏆 My Test History</h2>
            {history.length ? <div className="mt-3 space-y-2">{history.slice(0, 6).map((h, i) => (
              <div key={i} className="flex items-center gap-3 rounded-xl bg-[#FEF3C7]/70 px-3.5 py-2.5"><span className="flex-1"><span className="block text-[.88rem] font-black text-[var(--color-cocoa)]">{h.title}</span><span className="text-[.72rem] font-bold text-[var(--color-toffee)]">{new Date(h.date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</span></span><span className="chip">{h.score}/{h.max}</span></div>))}
              <Link href="/tests" className="btn-gold mt-2 w-full !min-h-[44px]">Give Another Test →</Link></div>
            : <><p className="mt-2 font-medium">No tests yet. Your first mock takes 20 minutes — and instantly shows your level.</p><Link href="/tests" className="btn-gold mt-4 w-full !min-h-[46px]">▶ Start First Free Mock</Link></>}
          </section>
        </div>

        <section className="card-gold mt-6 p-5 md:p-6">
          <h2 className="text-lg font-black text-[var(--color-cocoa)]">🔁 My Smart Revision Plan</h2>
          {revisionPlan(history).length ? <div className="mt-3 space-y-2">{revisionPlan(history).map((r) => (
            <div key={r.topic} className="flex flex-wrap items-center gap-3 rounded-xl bg-[#FEF3C7]/70 px-4 py-3">
              <span className="font-black text-[var(--color-cocoa)]">{r.pct < 35 ? "🔴" : r.pct < 60 ? "🟡" : "🟢"} {r.topic}</span>
              <span className="chip !text-[.7rem]">{r.pct}% · {r.t} attempted</span>
              <span className="flex-1 font-medium">{r.action}</span>
              <Link href="/practice" className="btn-gold !min-h-[38px] !px-3 !text-[.78rem]">Practise →</Link>
            </div>))}
            <p className="text-[.85rem] font-medium">Weakest first — that is the fastest way marks rise. Clear the 🔴 topics this week!</p></div>
          : <p className="mt-2 font-medium">Give a mock test and Apexia will build your personal revision plan automatically — weakest topics first, one clear action each.</p>}
        </section>

        <section className="card-gold mt-6 p-5 md:p-6">
          <h2 className="text-lg font-black text-[var(--color-cocoa)]">📕 My Mistake Notebook <span className="text-[.8rem] font-bold text-[var(--color-toffee)]">({mistakes.length} saved — revise these first, they are your hidden marks)</span></h2>
          {mistakes.length ? <div className="mt-3 space-y-2">{mistakes.slice(0, 10).map((m) => (
            <div key={m.q} className="flex flex-wrap items-center gap-3 rounded-xl bg-[#FFF7ED] px-4 py-3">
              <span className="flex-1"><span className="block text-[.9rem] font-bold text-[var(--color-cocoa)]">{m.q}</span><span className="text-[.8rem] font-black text-[#3F6212]">✔ Correct answer: {m.correct}</span></span>
              <button onClick={() => { clearMistake(m.q); setMistakes(getMistakes()); }} className="btn-cream !min-h-[38px] !px-3 !text-[.78rem]">✅ I know this now</button>
            </div>))}
            {mistakes.length > 10 && <p className="text-[.85rem] font-medium">+ {mistakes.length - 10} more saved. Re-attempt lessons in <Link href="/learn" className="font-black text-[var(--color-bronze)] underline">Learn</Link> to clear them all.</p>}</div>
          : <p className="mt-2 font-medium">No mistakes saved yet — wonderful, or you haven&apos;t practised lessons yet! Any wrong answer in a lesson practice is saved here automatically for revision.</p>}
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-black text-[var(--color-cocoa)]">🔔 My Followed Exams <span className="text-[.8rem] font-bold text-[var(--color-toffee)]">(countdowns activate with verified official dates)</span></h2>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {exams.slice(0, 9).map((e) => { const on = follows.includes(e.slug); return (
              <div key={e.slug} className="card-gold flex items-center gap-3 p-4">
                <Link href={`/exams/${e.slug}`} className="flex-1"><span className="block font-black leading-tight text-[var(--color-cocoa)]">{e.name}</span><span className="text-[.75rem] font-bold text-[var(--color-toffee)]">{e.body}</span></Link>
                <button onClick={() => toggleFollow(e.slug)} className={on ? "btn-gold !min-h-[38px] !px-3 !text-[.78rem]" : "btn-cream !min-h-[38px] !px-3 !text-[.78rem]"}>{on ? "🔔 Following" : "Follow"}</button>
              </div>); })}
          </div>
        </section>

        <section className="card-gold mt-6 flex flex-col items-center gap-3 p-5 text-center md:flex-row md:text-left">
          <span className="text-4xl">👑</span>
          <p className="flex-1 font-medium"><strong className="font-black text-[var(--color-cocoa)]">Your Plan: FREE</strong> — you enjoy 80–90% of Apexia free, forever. Premium (complete test series, downloadable notes, advanced analytics) launches later, only if you choose it.</p>
          <span className="chip">No payment needed</span>
        </section>
      </main>
      <BottomNav />
    </>
  );
}
