import Image from "next/image";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { examFamilies, dailySteps, subjects } from "@/lib/data";
import { defaultSettings } from "@/lib/site";
import HeroTitle from "@/components/HeroTitle";
import MegaAnnouncement from "@/components/MegaAnnouncement";
import LiveBoard from "@/components/LiveBoard";
import SinceVisit from "@/components/SinceVisit";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        {/* ===== HERO — the 3-second hook ===== */}
        <section className="hero-glow overflow-hidden">
          <div className="mx-auto max-w-6xl px-4 pt-10 pb-8 text-center md:pt-16">
            <span className="chip">🟡 West Bengal Govt Jobs · A to Z · One Home</span>
            <HeroTitle />
            <div className="mx-auto mt-7 flex max-w-xl items-center gap-2 rounded-full border border-[var(--color-champagne)] bg-[#FFFDF5] p-1.5 shadow-[0_14px_30px_rgba(146,64,14,.18),inset_0_1px_0_#fff]">
              <span className="pl-3 text-xl">🔍</span>
              <input aria-label="Search exams" placeholder="Search WBCS, Police Constable, Primary TET…" className="w-full bg-transparent text-[.95rem] font-medium text-[var(--color-cocoa)] outline-none placeholder:text-[var(--color-toffee)]" />
              <button className="btn-gold !min-h-[46px] shrink-0 !px-5 !text-[.95rem]">Search</button>
            </div>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {["WB Police", "Primary TET", "WBCS", "Food SI", "SLST", "Staff Nurse"].map((c) => <a key={c} href="/exams" className="chip hover:brightness-105">{c}</a>)}
            </div>
            <div className="relative mx-auto mt-8 max-w-md">
              <Image src="/brand/logo.png" alt="Apexia — two students shaking hands over an open book, forming the letter A" width={560} height={560} priority className="mx-auto w-64 drop-shadow-[0_24px_36px_rgba(146,64,14,.35)] md:w-80" />
              <p className="mt-2 text-sm font-bold italic text-[var(--color-bronze)]">“Our efforts, your achievements.”</p>
            </div>
          </div>
          {/* Notification ticker — honest placeholder until Admin publishes verified posts */}
          <div className="border-y border-[var(--color-champagne)] bg-[#FFF7D6]/80 py-2.5 overflow-hidden" aria-label="Latest updates">
            <div className="ticker-track px-4 text-[.85rem] font-bold text-[var(--color-copper)]">
              {[0, 1].map((n) => (
                <span key={n} className="flex gap-8 pr-8">
                  <a href="/practice">🏆 50,000+ explained questions now LIVE in the Apexia bank — practise free!</a>
                  <a href="/eligibility">🎂 WB age limit +5 YEARS (Group A 41 · B 44 · C &amp; D 45) — check YOUR eligibility ✅</a>
                  <a href="/notifications">🚨 10,544+ Police &amp; Fire posts announced 7 Nov — official notice awaited, start preparing!</a>
                  <a href="/calendar">📅 Exam calendar &amp; countdowns — see your month</a>
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ===== SINCE-LAST-VISIT RECAP (Sprint S3) + LIVE NOW BOARD (Sprint S1) ===== */}
        <SinceVisit />
        <LiveBoard />

        {/* ===== MEGA ANNOUNCEMENTS — 50,000+ bank + WB +5yr age relaxation (Steps 513+) ===== */}
        <MegaAnnouncement />

        {/* ===== IN SHORT — the golden 4-line box (3–5 second rule) ===== */}
        <section className="mx-auto max-w-6xl px-4 pt-8">
          <div className="card-gold flex flex-col items-start gap-4 p-5 md:flex-row md:items-center md:p-6">
            <span className="text-4xl">✨</span>
            <div className="flex-1">
              <h2 className="text-lg font-black text-[var(--color-cocoa)]">New here? Start in 10 seconds.</h2>
              <p className="mt-1 text-[.95rem] font-medium leading-relaxed">1️⃣ Pick your exam below &nbsp;·&nbsp; 2️⃣ See who can apply, in simple words &nbsp;·&nbsp; 3️⃣ Study free lessons &nbsp;·&nbsp; 4️⃣ Give a free mock test. That&apos;s it. We walk with you, step by step.</p>
            </div>
            <a href="/exams" className="btn-gold shrink-0">Pick My Exam 👇</a>
          </div>
        </section>

        {/* ===== EXAM FAMILIES ===== */}
        <section id="exams" className="mx-auto max-w-6xl scroll-mt-24 px-4 pt-12">
          <div className="flex items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-black text-[var(--color-cocoa)] md:text-3xl">Choose Your Goal 🎯</h2>
              <p className="mt-1 font-medium">Every West Bengal government recruitment — from WBCS to Civic Volunteer. Nothing left out.</p>
            </div>
            <span className="chip hidden shrink-0 md:inline-flex">8 Families · 100+ Posts</span>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {examFamilies.map((f) => (
              <article key={f.slug} className="card-gold group flex flex-col p-5">
                <div className="flex items-start justify-between">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-b from-[#FFE066] to-[#F59E0B] text-3xl shadow-[inset_0_2px_2px_rgba(255,255,255,.8),inset_0_-3px_0_#B45309,0_8px_18px_rgba(146,64,14,.28)]">{f.icon}</span>
                  <span className="chip !text-[.72rem]">{f.count} posts</span>
                </div>
                <h3 className="mt-4 text-[1.05rem] font-black leading-snug text-[var(--color-cocoa)]">{f.title}</h3>
                <p className="text-[.8rem] font-bold text-[var(--color-toffee)]">{f.titleBn}</p>
                <p className="mt-2 flex-1 text-[.88rem] font-medium leading-relaxed">{f.short}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {f.exams.slice(0, 3).map((e) => <span key={e} className="rounded-full bg-[#FEF3C7] px-2 py-0.5 text-[.72rem] font-bold text-[var(--color-copper)]">{e}</span>)}
                </div>
                <a href="/exams" className="btn-cream mt-4 !min-h-[46px] !text-[.9rem]">Explore Exams →</a>
              </article>
            ))}
          </div>
        </section>

        {/* ===== TODAY'S STUDY — daily habit engine ===== */}
        <section id="today" className="mx-auto max-w-6xl scroll-mt-24 px-4 pt-14">
          <h2 className="text-2xl font-black text-[var(--color-cocoa)] md:text-3xl">Today&apos;s Study Plan ☀️</h2>
          <p className="mt-1 font-medium">Just 27 minutes a day. Small steps daily = a government job tomorrow.</p>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {dailySteps.map((s, i) => (
              <article key={s.title} className="card-gold relative overflow-hidden p-5">
                <span className="absolute right-4 top-4 flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-b from-[#FFE066] to-[#F59E0B] text-[.8rem] font-black text-[var(--color-cocoa)] shadow">{i + 1}</span>
                <span className="text-4xl">{s.icon}</span>
                <h3 className="mt-3 font-black text-[var(--color-cocoa)]">{s.title}</h3>
                <p className="mt-1 text-[.88rem] font-medium leading-relaxed">{s.desc}</p>
                <p className="mt-3"><span className="chip">⏱ {s.mins}</span></p>
                <a href="/daily-quiz" className="btn-gold mt-4 w-full !min-h-[46px] !text-[.92rem]">Start Now ▶</a>
              </article>
            ))}
          </div>
          <div className="card-gold mt-5 flex flex-col items-center gap-3 p-5 text-center md:flex-row md:text-left">
            <span className="text-4xl">🔥</span>
            <p className="flex-1 font-medium"><strong className="font-black text-[var(--color-cocoa)]">Your streak starts today.</strong> Study a little every day and Apexia remembers your progress, finds your weak chapters, and tells you exactly what to study next. No confusion. No fear.</p>
            <a href="#why" className="btn-cream shrink-0">How It Works</a>
          </div>
        </section>

        {/* ===== SUBJECTS ===== */}
        <section id="subjects" className="mx-auto max-w-6xl scroll-mt-24 px-4 pt-14">
          <h2 className="text-2xl font-black text-[var(--color-cocoa)] md:text-3xl">Learn Every Subject 📚</h2>
          <p className="mt-1 font-medium">One lesson at a time. Hard topics made so easy, anyone can understand.</p>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {subjects.map((s) => (
              <a key={s.name} href="/learn" className="card-gold flex items-center gap-3 p-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-b from-[#FFE066] to-[#F59E0B] text-xl shadow-[inset_0_1px_1px_#fff,inset_0_-2px_0_#B45309]">{s.icon}</span>
                <span><span className="block text-[.92rem] font-black leading-tight text-[var(--color-cocoa)]">{s.name}</span><span className="text-[.75rem] font-bold text-[var(--color-toffee)]">{s.chapters} chapters</span></span>
              </a>
            ))}
          </div>
        </section>

        {/* ===== WHY APEXIA ===== */}
        <section id="why" className="mx-auto max-w-6xl scroll-mt-24 px-4 pt-14 pb-16">
          <div className="card-gold overflow-hidden">
            <div className="hero-glow p-6 text-center md:p-10">
              <h2 className="text-2xl font-black text-[var(--color-cocoa)] md:text-3xl">Why Students Will Love Apexia 💛</h2>
              <div className="mx-auto mt-7 grid max-w-4xl grid-cols-1 gap-4 text-left sm:grid-cols-2">
                {[
                  ["🧭", "Everything in one place", "Every WB govt job A–Z — permanent, contractual & voluntary. No more hunting 20 websites."],
                  ["🪜", "Made for weak students first", "Class-8 simple English, one small idea at a time. If you can read this, you can learn everything here."],
                  ["✅", "Only true information", "Every date & vacancy shows its official government source. We never guess. You can always trust Apexia."],
                  ["🎁", "Almost everything free", "80–90% of Apexia is free forever. A few special features may be paid later — your choice, always."],
                ].map(([icon, t, d]) => (
                  <div key={t} className="flex gap-3 rounded-2xl border border-[var(--color-champagne)] bg-[#FFFDF5]/85 p-4">
                    <span className="text-3xl">{icon}</span>
                    <span><strong className="block font-black text-[var(--color-cocoa)]">{t}</strong><span className="text-[.9rem] font-medium leading-relaxed">{d}</span></span>
                  </div>
                ))}
              </div>
              <a href="/exams" className="btn-gold mt-8">Begin My Journey 🚀</a>
              <p className="mx-auto mt-6 max-w-xl text-[.78rem] font-medium leading-relaxed text-[var(--color-toffee)]">
                Apexia is a private education platform. It is <strong>not</strong> an official government website. Always confirm final details from the official notification — we link it on every exam page.
              </p>
            </div>
          </div>
        </section>

        {/* ===== APEXIA PREMIER — launch polish (Step 50). Payments OFF by owner rule:
            during launch EVERYTHING is open free; plans below are a preview only. ===== */}
        <section className="mx-auto max-w-6xl px-4 pb-16">
          <div className="card-gold p-6 text-center md:p-10">
            <span className="chip">👑 Apexia Premier · Coming Soon</span>
            <h2 className="mt-4 text-2xl font-black text-[var(--color-cocoa)] md:text-3xl">Almost Everything Free. <span className="gold-text">Forever.</span></h2>
            <p className="mx-auto mt-2 max-w-2xl font-medium">Our promise: <strong className="font-black text-[var(--color-cocoa)]">80–90% of Apexia stays free for every student, always.</strong> Right now, during our launch, <strong className="font-black text-[var(--color-cocoa)]">100% is open</strong> — every lesson, every mock, every note. Enjoy it all.</p>
            <div className="mx-auto mt-7 grid max-w-4xl grid-cols-2 gap-3 lg:grid-cols-4">
              {defaultSettings.plans.map((p) => (
                <div key={p.id} className="rounded-3xl border border-[var(--color-champagne)] bg-[#FFFDF5] p-4">
                  <p className="text-[.72rem] font-black tracking-wide text-[var(--color-toffee)]">{p.name.toUpperCase()}</p>
                  <p className="mt-1 text-2xl font-black text-[var(--color-cocoa)]">₹{p.price}</p>
                  <p className="text-[.75rem] font-bold text-[var(--color-toffee)]">{p.months} month{p.months > 1 ? "s" : ""}</p>
                  <p className="mt-2 inline-block rounded-full bg-[#F7FEE7] px-2.5 py-1 text-[.68rem] font-black text-[#3F6212]">FREE IN LAUNCH 🎉</p>
                </div>
              ))}
            </div>
            <p className="mx-auto mt-5 max-w-xl text-[.8rem] font-medium text-[var(--color-toffee)]">When Premier opens, it will unlock only a few extra-special items (like personal mentorship batches). Your free learning will never shrink. No payment is taken today.</p>
            <a href="/login" className="btn-gold mt-5">Claim My Free Account 🚀</a>
          </div>
        </section>
      </main>
      <footer className="border-t border-[var(--color-champagne)] bg-[#FFF7D6]/70">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-4 py-8 text-center">
          <span className="gold-text text-xl font-black">APEXIA</span>
          <p className="text-sm font-bold italic text-[var(--color-bronze)]">Our efforts, your achievements.</p>
          <p className="text-[.8rem] font-medium text-[var(--color-toffee)]">Made with 💛 for the students of West Bengal · EN · বাংলা · हिन्दी</p>
          <nav className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-[.8rem] font-bold text-[var(--color-bronze)]">
            <a href="/about">About</a><a href="/contact">Contact</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="/disclaimer">Disclaimer</a><a href="/refund">Refunds</a><a href="/admin">Admin Studio</a>
          </nav>
        </div>
      </footer>
      <BottomNav />
    </>
  );
}
