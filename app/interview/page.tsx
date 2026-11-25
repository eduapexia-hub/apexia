import Link from "next/link";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Interview Preparation — WBCS, Police, Teaching | Apexia", description: "Simple, honest interview preparation for West Bengal government jobs: what boards really test, common questions with approach, do's and don'ts, and a 7-day preparation plan." };

const stages = [
  { icon: "🏛️", name: "WBCS Personality Test", detail: "A board of experienced members talks with you for roughly 20–30 minutes. They test clarity of thought, honesty, awareness of Bengal and India, and whether you can serve the public calmly. Your answers matter less than how honestly and steadily you think." },
  { icon: "🛡️", name: "Police SI / Sergeant Interviews", detail: "Boards look for confidence, discipline, physical bearing, quick honest judgement and respect for law and citizens. Questions often mix your background, current policing issues and simple situation reactions." },
  { icon: "📚", name: "Teacher Interviews (SLST / Primary)", detail: "Expect your subject, how you would teach a real class, handling slow learners, and why you chose teaching. A 3-minute demo lesson in simple language often decides more than long speeches." },
  { icon: "🗂️", name: "Clerkship & Other Boards", detail: "Short, practical conversations: your studies, computer basics, willingness to work anywhere in Bengal, and simple questions about the department you are joining." },
];

const questions = [
  { q: "\"Tell us about yourself.\"", a: "The golden frame: Name → place → education → one strength → why this job. 60–90 seconds. Never recite your whole bio-data; end with why you fit THIS service." },
  { q: "\"Why do you want this government job?\"", a: "Be honest and specific: job security is fine to accept, but add service, stability to grow, and respect for public work. Never say 'no other option' or criticise private jobs bitterly." },
  { q: "\"What are your strengths and weaknesses?\"", a: "Strength: one true quality + a tiny example. Weakness: one real but harmless weakness + what you are doing to improve it. Never claim fake weaknesses like 'I work too much'." },
  { q: "\"Tell us about your district / West Bengal.\"", a: "Boards love home-ground questions. Know your district's rivers, crops, famous places, MP/MLA level facts at headline level, plus WB symbols, districts and current schemes — Apexia's WB CA packs cover these." },
  { q: "\"What will you do if a senior orders something wrong?\"", a: "Show balance: respect the chain of command, verify politely, put facts in writing if needed, never argue publicly or disobey blindly. Calm + rules + honesty is the winning line." },
  { q: "\"Where do you see yourself in 5 years?\"", a: "Growing inside the same service: learning the work, taking responsibility, serving people better. Boards fear candidates who plan to leave immediately." },
  { q: "A question you don't know", a: "Say it simply: \"Sorry Sir/Madam, I do not know this, but I will learn it.\" One honest answer wins more marks than three guesses. Boards test honesty deliberately." },
];

const dos = [
  "Dress neat and simple — clean formal wear, polished shoes, no strong perfume or flashy items.",
  "Greet the board politely, sit only when asked or with permission, keep gentle eye contact with all members.",
  "Answer in the language you are most honest in — many WB boards happily accept Bengali or Hindi mixed with English.",
  "Keep answers 30–90 seconds; let the board lead. Listening is also being tested.",
  "Carry documents in a neat file; sleep well the previous night; reach the venue early.",
];
const donts = [
  "Never argue with a board member, even when provoked — smile, state your view once, gracefully accept theirs.",
  "Never bluff facts, dates or your bio-data; boards verify and bluffing ends interviews.",
  "Avoid criticising governments, parties, religions, castes or other candidates.",
  "Do not touch the table items, shake legs, look at the clock or check your phone.",
  "Never lie about why you left a job/course or about attempts and marks.",
];

const plan = [
  ["Day 1–2", "Write and speak your 90-second introduction 10 times. Record on your phone; fix speed and filler words."],
  ["Day 3", "Your district + West Bengal day: rivers, districts, symbols, schemes, famous persons (Apexia WB CA packs + WB-at-a-Glance lesson)."],
  ["Day 4", "Your subject/graduation basics: 20 most common questions from your own degree or school subjects."],
  ["Day 5", "Situation practice: 10 'what will you do if…' questions — answer calmly in 4–5 lines each."],
  ["Day 6", "Mock interview with a friend/family member in formal dress. Ask them to interrupt and cross-question."],
  ["Day 7", "Documents file, dress ready, route planned. Light revision only. Sleep early — a fresh mind beats a crowded one."],
];

export default function InterviewPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-4 pt-8 pb-16">
        <span className="chip">🎤 Interview Preparation · After the Written Exam</span>
        <h1 className="mt-4 text-3xl font-black text-[var(--color-cocoa)] md:text-4xl">Face the Board With a <span className="gold-text">Calm Smile</span></h1>
        <p className="mt-2 max-w-2xl font-medium">An interview is not another exam — it is a conversation to see the honest, steady person behind the marks. Boards select people they would trust in a real office, police station, classroom or court. This page shows exactly how to become that person in 7 days.</p>

        <section className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {stages.map((s) => (
            <article key={s.name} className="card-gold p-5 md:p-6">
              <h2 className="font-black text-[var(--color-cocoa)]"><span className="text-2xl">{s.icon}</span> {s.name}</h2>
              <p className="mt-2 font-medium leading-relaxed">{s.detail}</p>
            </article>
          ))}
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-black text-[var(--color-cocoa)]">❓ Questions Every Board Asks — <span className="gold-text">and How to Answer</span></h2>
          <div className="mt-4 space-y-3">
            {questions.map((it) => (
              <article key={it.q} className="card-gold p-5">
                <h3 className="font-black text-[var(--color-cocoa)]">{it.q}</h3>
                <p className="mt-1.5 font-medium leading-relaxed">🎯 {it.a}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="card-gold p-5 md:p-6">
            <h2 className="font-black text-[var(--color-cocoa)]">✅ Always Do</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 font-medium">{dos.map((d) => <li key={d}>{d}</li>)}</ul>
          </div>
          <div className="card-gold p-5 md:p-6">
            <h2 className="font-black text-[var(--color-cocoa)]">🚫 Never Do</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 font-medium">{donts.map((d) => <li key={d}>{d}</li>)}</ul>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-black text-[var(--color-cocoa)]">🗓️ Your 7-Day Interview Plan</h2>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {plan.map(([d, t]) => (
              <div key={d} className="card-gold p-5"><span className="chip !text-[.68rem]">{d}</span><p className="mt-2 font-medium leading-relaxed">{t}</p></div>
            ))}
          </div>
          <div className="card-gold mt-6 flex flex-col items-center gap-3 p-5 text-center md:flex-row md:text-left">
            <span className="text-4xl">💛</span>
            <p className="flex-1 font-medium"><strong className="font-black text-[var(--color-cocoa)]">Remember:</strong> the board is not searching for a genius. They are searching for an honest, calm, trainable officer, teacher or clerk from Bengal. Be exactly yourself — prepared.</p>
            <Link href="/learn/gk-wb-special/wb-introduction/wb-at-a-glance" className="btn-gold !min-h-[44px]">Revise WB Facts →</Link>
          </div>
        </section>
      </main>
      <BottomNav />
    </>
  );
}
