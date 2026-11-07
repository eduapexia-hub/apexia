import Image from "next/image";
import { AnnouncementBar } from "@/components/SiteChrome";

export default function Header() {
  return (
    <><AnnouncementBar />
    <header className="sticky top-0 z-50 border-b border-[var(--color-champagne)] bg-[#FFFBEB]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4">
        <a href="/" className="flex items-center gap-2.5">
          <Image src="/brand/icon-192.png" alt="Apexia logo" width={42} height={42} className="rounded-xl shadow-[0_6px_16px_rgba(146,64,14,.3)]" />
          <span className="leading-none">
            <span className="gold-text block text-[1.45rem] font-black tracking-wide">APEXIA</span>
            <span className="block text-[.6rem] font-bold tracking-[.14em] text-[var(--color-toffee)]">OUR EFFORTS · YOUR ACHIEVEMENTS</span>
          </span>
        </a>
        <nav className="ml-8 hidden items-center gap-6 text-[.95rem] font-bold text-[var(--color-cocoasoft)] md:flex">
          <a className="hover:text-[var(--color-bronze)]" href="#exams">Exams</a>
          <a className="hover:text-[var(--color-bronze)]" href="/learn">Today&apos;s Study</a>
          <a className="hover:text-[var(--color-bronze)]" href="/learn">Subjects</a>
          <a className="hover:text-[var(--color-bronze)]" href="/tests">Tests</a>
          <a className="hover:text-[var(--color-bronze)]" href="/current-affairs">Current Affairs</a>
          <a className="hover:text-[var(--color-bronze)]" href="/notifications">Updates</a>
          <a className="hover:text-[var(--color-bronze)]" href="/calendar">Calendar</a>
          <a className="hover:text-[var(--color-bronze)]" href="/pyq">PYQ</a>
          <a className="hover:text-[var(--color-bronze)]" href="/practice">Practice</a>
          <a className="hover:text-[var(--color-bronze)]" href="/daily-quiz">Daily Quiz</a>
          <a className="hover:text-[var(--color-bronze)]" href="#why">Why Apexia</a>
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <span className="chip hidden sm:inline-flex">EN · বাংলা · हिन्दी</span>
          <a href="/login" className="btn-gold !min-h-[44px] !px-5 !text-[.95rem]">Start Free ▶</a>
        </div>
      </div>
    </header></>
  );
}