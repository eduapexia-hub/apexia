import Link from "next/link";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import LiveBoard from "@/components/LiveBoard";

import type { Metadata } from "next";
export const metadata: Metadata = { title: "Exam Calendar & Countdowns", description: "Verified West Bengal exam dates, application deadlines and countdowns. No rumour dates — official sources only." };

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
// November 2026: Nov 1, 2026 is a Sunday. Calendar rendered from real date math — no fake exam dates.
const year = 2026, month = 10; // 0-based November
const firstDay = new Date(year, month, 1).getDay(); // 0=Sun
const offset = (firstDay + 6) % 7; // Monday-start offset
const daysInMonth = new Date(year, month + 1, 0).getDate();
const todayDate = new Date().getDate();
const isThisMonth = new Date().getFullYear() === year && new Date().getMonth() === month;
const cells: (number | null)[] = [...Array(offset).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];

export default function CalendarPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-4xl px-4 pt-8 pb-16">
        <span className="chip">📅 Exam Calendar · Countdowns</span>
        <h1 className="mt-4 text-3xl font-black text-[var(--color-cocoa)] md:text-4xl">November 2026 — <span className="gold-text">Your Exam Month</span></h1>
        <p className="mt-2 font-medium">Exam dates, application deadlines &amp; admit-card days appear on this calendar <strong>only</strong> after official verification — each with a live countdown chip. No rumour dates, ever.</p>
        <LiveBoard limit={6} heading={false} />

        <div className="card-gold mt-6 p-4 md:p-6">
          <div className="grid grid-cols-7 gap-1.5 text-center">
            {DAYS.map((d) => <p key={d} className="py-1 text-[.75rem] font-black tracking-wide text-[var(--color-bronze)]">{d}</p>)}
            {cells.map((d, i) => (
              <div key={i} className={`flex min-h-[52px] flex-col items-center justify-start rounded-xl p-1.5 text-[.85rem] font-bold md:min-h-[72px] ${d === null ? "" : "border border-[var(--color-champagne)] bg-[#FFFDF5]"} ${d !== null && isThisMonth && d === todayDate ? "!border-[var(--color-gold)] bg-gradient-to-b from-[#FFE066] to-[#FFC400] text-[var(--color-cocoa)] shadow-[inset_0_1px_1px_#fff,0_8px_18px_rgba(146,64,14,.3)]" : "text-[var(--color-cocoasoft)]"}`}>
                {d ?? ""}
                {d !== null && isThisMonth && d === todayDate && <span className="mt-0.5 rounded-full bg-[#FFFDF5] px-1.5 text-[.58rem] font-black text-[var(--color-copper)]">TODAY</span>}
              </div>
            ))}
          </div>
          <p className="mt-4 text-center text-[.85rem] font-medium">📌 Verified exam events will appear as golden markers with countdowns like <span className="chip !text-[.7rem]">⏳ 12 days left</span> the moment the Admin desk publishes them from official notifications.</p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[["⏳", "Countdown Chips", "Every followed exam shows days-left on your Dashboard so you never miss a deadline"], ["🔔", "Deadline Alerts", "Last-date reminders 7 days & 1 day before — with free account alerts in the Dashboard step"], ["🗓️", "Month & List Views", "Switch between calendar and upcoming-events list (with Admin publishing)"]].map(([i, t, d]) => (
            <div key={t} className="card-gold p-5 text-center"><span className="text-3xl">{i}</span><h3 className="mt-2 font-black text-[var(--color-cocoa)]">{t}</h3><p className="mt-1 text-[.86rem] font-medium">{d}</p></div>
          ))}
        </div>
        <div className="mt-6 text-center"><Link href="/exams" className="btn-gold">🎯 Follow an Exam for Countdowns</Link></div>
      </main>
      <BottomNav />
    </>
  );
}
