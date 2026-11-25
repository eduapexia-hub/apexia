import Link from "next/link";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Formula & Tricks Vault — Last-Minute Revision | Apexia", description: "Every important formula, shortcut and memory trick for West Bengal government exams in one golden vault: Maths, Reasoning, English, Science and Polity." };

const vault: { icon: string; title: string; items: { k: string; v: string }[] }[] = [
  { icon: "🔢", title: "Maths — Percentage, Profit & Interest", items: [
    { k: "% to fraction", v: "50%=1/2 · 25%=1/4 · 20%=1/5 · 10%=1/10 · 12.5%=1/8 · 33⅓%=1/3" },
    { k: "Profit % / Loss %", v: "Always on Cost Price. SP = CP × (100±p)/100" },
    { k: "Successive discounts a% + b%", v: "Pay (100−a)/100 × (100−b)/100 — never just add them" },
    { k: "Simple Interest", v: "SI = P×R×T/100 · Amount = P + SI" },
    { k: "Compound Interest (2 yrs)", v: "CI − SI difference = P×(R/100)²" },
    { k: "Marked price & discount", v: "Discount is always on Marked Price, profit on Cost Price" },
  ]},
  { icon: "⚡", title: "Maths — Speed, Work & Averages", items: [
    { k: "km/h → m/s", v: "Multiply by 5/18 · m/s → km/h multiply by 18/5" },
    { k: "Train crossing a pole", v: "Distance = train's own length · Crossing a platform: train + platform" },
    { k: "Two workers together", v: "Days = (a×b)/(a+b) · Or LCM method: total work = LCM of days" },
    { k: "Man-days rule", v: "M1×D1×H1 = M2×D2×H2 for the same job" },
    { k: "Average shortcut", v: "Equal-gap series: average = middle term · Sum 1..n = n(n+1)/2" },
    { k: "Ratio sharing", v: "One part = Total ÷ (sum of ratio parts)" },
  ]},
  { icon: "🧩", title: "Reasoning — Pattern Toolkit", items: [
    { k: "Number series order", v: "1) Differences 2) × patterns 3) Squares/cubes 4) ± mixed" },
    { k: "EJOTY anchors", v: "E=5, J=10, O=15, T=20, Y=25 · Opposite letters add to 27" },
    { k: "Squares & cubes", v: "Squares to 20²=400 · Cubes to 10³=1000 — memorise cold" },
    { k: "Calendar odd days", v: "Ordinary year +1, leap year +2 · 100 days = 14 weeks + 2" },
    { k: "Clock angle", v: "Hour hand 0.5°/min, minute hand 6°/min · At H:M → |30H − 5.5M|" },
    { k: "Blood relations", v: "Draw the tree: □ male, ○ female, = married, children go down" },
  ]},
  { icon: "📖", title: "English — Rules That Never Change", items: [
    { k: "Since vs For", v: "Since + point of time (Monday, 2020) · For + duration (3 days)" },
    { k: "Passive voice (past)", v: "was/were + past participle: 'A letter was written by her'" },
    { k: "Reported speech", v: "will→would, today→that day, am/is→was" },
    { k: "Articles with sound", v: "An honest man (vowel sound) · A university (consonant 'yu' sound)" },
    { k: "One of…", v: "One of my friends IS… (singular verb) · Neither…nor: verb follows nearer subject" },
    { k: "Comparison irregulars", v: "good→better→best · bad→worse→worst · little→less→least" },
  ]},
  { icon: "🔬", title: "Science — Numbers Exams Love", items: [
    { k: "Human body", v: "206 bones · Heart ~72 beats/min · BP 120/80 · Blood ≈5 litres · Temp 37°C" },
    { k: "Vitamin map", v: "A→night blindness · B1→beri-beri · C→scurvy · D→rickets · Iron→anaemia · Iodine→goitre" },
    { k: "Units", v: "Force=Newton · Energy=Joule · Power=Watt · Pressure=Pascal · Current=Ampere" },
    { k: "pH scale", v: "7 neutral · below 7 acid · above 7 base · Water boils at 373 K" },
    { k: "Blood groups", v: "O− universal donor · AB+ universal receiver · RBC life ≈120 days" },
    { k: "Light & sound", v: "Sound ≈340 m/s in air · Echo needs ≈17 m · Light fastest in vacuum" },
  ]},
  { icon: "🏛️", title: "Polity & GK — Golden Pairs", items: [
    { k: "Constitution dates", v: "Adopted 26 Nov 1949 · In force 26 Jan 1950 · Originally 395 Articles, 22 Parts, 8 Schedules" },
    { k: "Rights count", v: "Fundamental Rights: Part III, Art 12–35 · 6 today (Property removed by 44th Amendment)" },
    { k: "Ages", v: "Lok Sabha 25 · Rajya Sabha 30 · President/Governor 35 · Voting 18" },
    { k: "WB pairs", v: "23 districts, 5 divisions · 42 Lok Sabha seats · 294 Assembly seats" },
    { k: "History ladder", v: "1757 Plassey → 1857 Revolt → 1885 Congress → 1905 Partition → 1919 Jallianwala → 1930 Dandi → 1942 Quit India → 1947 Freedom" },
    { k: "Firsts from Bengal", v: "First metro: Kolkata 1984 · First GI tag: Darjeeling tea 2004 · First Asian Nobel (Literature): Tagore 1913" },
  ]},
];

export default function FormulasPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-4 pt-8 pb-16">
        <span className="chip">🧮 Formula & Tricks Vault · Revise in Minutes</span>
        <h1 className="mt-4 text-3xl font-black text-[var(--color-cocoa)] md:text-4xl">The Golden Vault of <span className="gold-text">Formulas & Tricks</span></h1>
        <p className="mt-2 max-w-2xl font-medium">The night before the exam, this one page is your best friend. Every formula, shortcut and memory hook from Apexia lessons — organised, simple, unforgettable. Bookmark it.</p>
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {vault.map((g) => (
            <section key={g.title} className="card-gold p-5 md:p-6">
              <h2 className="font-black text-[var(--color-cocoa)]"><span className="text-2xl">{g.icon}</span> {g.title}</h2>
              <dl className="mt-3 space-y-2.5">
                {g.items.map((it) => (
                  <div key={it.k} className="rounded-xl bg-[#FFFDF5] px-4 py-2.5">
                    <dt className="text-[.8rem] font-black tracking-wide text-[var(--color-bronze)]">{it.k}</dt>
                    <dd className="font-medium leading-relaxed">{it.v}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
        <div className="card-gold mt-8 flex flex-col items-center gap-3 p-5 text-center md:flex-row md:text-left">
          <span className="text-4xl">🎯</span>
          <p className="flex-1 font-medium"><strong className="font-black text-[var(--color-cocoa)]">Formulas stick only with practice.</strong> Do 10 questions right after reading each card — that is the Apexia method.</p>
          <Link href="/practice" className="btn-gold !min-h-[44px]">Practise Now →</Link>
        </div>
      </main>
      <BottomNav />
    </>
  );
}
