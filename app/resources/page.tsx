import Link from "next/link";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { DbResources } from "@/components/DbPublic";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Books & Free Resources — Official Sources | Apexia", description: "Curated directory of official and free study resources for West Bengal government exams: board textbooks, NCERT, official portals and reference books." };

const groups: { icon: string; title: string; note: string; items: { name: string; for: string; url: string; free: string }[] }[] = [
  { icon: "🏛️", title: "Official Exam Portals (always free, always final)", note: "Notifications, syllabi, admit cards and results are official ONLY here. Apexia never replaces these — we guide you to them.", items: [
    { name: "WBPSC — psc.wb.gov.in", for: "WBCS, Clerkship, Miscellaneous, Food SI", url: "https://psc.wb.gov.in", free: "Free" },
    { name: "WB Police Recruitment Board — wbpolice.gov.in", for: "Constable, SI, Excise, Warder", url: "https://wbpolice.gov.in", free: "Free" },
    { name: "West Bengal School Service Commission — westbengalssc.com", for: "SLST IX–X, XI–XII, Group C/D", url: "https://westbengalssc.com", free: "Free" },
    { name: "WBBPE — wbbpe.wb.gov.in", for: "Primary TET & teacher recruitment", url: "https://wbbpe.wb.gov.in", free: "Free" },
    { name: "WBHRB — wbhrb.in", for: "Nursing, Pharmacist, Health posts", url: "https://wbhrb.in", free: "Free" },
    { name: "WBMSC — mscwb.org", for: "Municipal & urban local body posts", url: "https://mscwb.org", free: "Free" },
  ]},
  { icon: "📚", title: "Free Textbooks (the real syllabus base)", note: "Most WB exam GK, Maths and language questions grow out of school textbooks. These are free and official.", items: [
    { name: "NCERT Textbooks (Classes 6–12) — ncert.nic.in", for: "History, Geography, Polity, Science, Maths, Economy", url: "https://ncert.nic.in", free: "Free PDF" },
    { name: "WBBSE/WBCHSE textbooks — via wb board portals", for: "Bengali, English, History, Geography (WB board pattern)", url: "https://wbbse.wb.gov.in", free: "Free / low cost" },
    { name: "WB Primary Board books — wbbpe.wb.gov.in", for: "Primary TET child pedagogy base", url: "https://wbbpe.wb.gov.in", free: "Free PDF" },
  ]},
  { icon: "📖", title: "Trusted Reference Books (buy once, use for years)", note: "Widely used standard references for WB exams. Buy from any bookshop — Apexia earns nothing from these mentions.", items: [
    { name: "Indian Polity — M. Laxmikanth", for: "Polity for WBCS & all WB exams", url: "https://www.google.com/search?q=Indian+Polity+Laxmikanth", free: "Paid book" },
    { name: "Certificate Physical & Human Geography — Goh Cheng Leong", for: "Geography concepts in simple English", url: "https://www.google.com/search?q=Certificate+Physical+and+Human+Geography+Goh+Cheng+Leong", free: "Paid book" },
    { name: "A Brief History of Modern India — Rajiv Ahir (Spectrum)", for: "Modern History quick revision", url: "https://www.google.com/search?q=Brief+History+of+Modern+India+Spectrum", free: "Paid book" },
    { name: "Quantitative Aptitude — R.S. Aggarwal", for: "Maths & Reasoning practice depth", url: "https://www.google.com/search?q=Quantitative+Aptitude+RS+Aggarwal", free: "Paid book" },
    { name: "Word Power Made Easy — Norman Lewis", for: "English vocabulary building", url: "https://www.google.com/search?q=Word+Power+Made+Easy+Norman+Lewis", free: "Paid book" },
  ]},
];

export default function ResourcesPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-4 pt-8 pb-16">
        <span className="chip">📚 Books & Resources · Official & Free First</span>
        <h1 className="mt-4 text-3xl font-black text-[var(--color-cocoa)] md:text-4xl">Study From the <span className="gold-text">Right Sources</span></h1>
        <p className="mt-2 max-w-2xl font-medium">Apexia lessons cover your daily preparation. For official notices and deep textbook study, use these trusted sources — free wherever possible, honestly labelled where paid.</p>
        {groups.map((g) => (
          <section key={g.title} className="mt-8">
            <h2 className="text-xl font-black text-[var(--color-cocoa)]">{g.icon} {g.title}</h2>
            <p className="mt-1 max-w-2xl font-medium">{g.note}</p>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {g.items.map((it) => (
                <a key={it.name} href={it.url} target="_blank" rel="noreferrer" className="card-gold block p-4">
                  <span className="chip !text-[.65rem]">{it.free}</span>
                  <span className="mt-2 block font-black leading-tight text-[var(--color-cocoa)]">{it.name}</span>
                  <span className="mt-1 block text-[.82rem] font-bold text-[var(--color-toffee)]">Best for: {it.for}</span>
                  <span className="mt-2 block text-[.85rem] font-black text-[var(--color-bronze)]">Open source ↗</span>
                </a>
              ))}
            </div>
          </section>
        ))}
        <DbResources />
        <div className="card-gold mt-10 p-5 text-center">
          <p className="font-medium"><strong className="font-black text-[var(--color-cocoa)]">Remember:</strong> if any website (including ours) ever disagrees with an official portal, the official portal wins. Then come back and <Link href="/learn" className="font-black text-[var(--color-bronze)] underline">study the lesson</Link> — that's the Apexia way. 🎯</p>
        </div>
      </main>
      <BottomNav />
    </>
  );
}
