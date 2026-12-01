import Image from "next/image";
import Link from "next/link";
import { AnnouncementBar } from "@/components/SiteChrome";
import LangSwitch from "@/components/LangSwitch";

export default function Header({ mobileWrap = false }: { mobileWrap?: boolean }) {
  return (
    <><AnnouncementBar />
    <header className="sticky top-0 z-50 border-b border-[var(--color-champagne)] bg-[#FFFBEB]/90 backdrop-blur-md">
      <div className={`mx-auto flex h-16 max-w-6xl items-center gap-3 px-4${mobileWrap ? " apexia-mobile-wrap" : ""}`}>
        <Link href="/" className="flex items-center gap-2.5">
          <Image src="/brand/icon-192.png" alt="Apexia logo" width={42} height={42} className="rounded-xl shadow-[0_6px_16px_rgba(146,64,14,.3)]" />
          <span className="leading-none">
            <span className="gold-text block text-[1.45rem] font-black tracking-wide">APEXIA</span>
            <span className="block text-[.6rem] font-bold tracking-[.14em] text-[var(--color-toffee)]">OUR EFFORTS · YOUR ACHIEVEMENTS</span>
          </span>
        </Link>
        <nav className="ml-8 hidden items-center gap-6 text-[.95rem] font-bold text-[var(--color-cocoasoft)] md:flex">
          <a className="hover:text-[var(--color-bronze)]" href="#exams">Exams</a>
          <Link className="hover:text-[var(--color-bronze)]" href="/learn">Today&apos;s Study</Link>
          <Link className="hover:text-[var(--color-bronze)]" href="/learn">Subjects</Link>
          <Link className="hover:text-[var(--color-bronze)]" href="/tests">Tests</Link>
          <Link className="hover:text-[var(--color-bronze)]" href="/current-affairs">Current Affairs</Link>
          <Link className="hover:text-[var(--color-bronze)]" href="/notifications">Updates</Link>
          <Link className="hover:text-[var(--color-bronze)]" href="/calendar">Calendar</Link>
          <Link className="hover:text-[var(--color-bronze)]" href="/pyq">PYQ</Link>
          <Link className="hover:text-[var(--color-bronze)]" href="/practice">Practice</Link>
          <Link className="hover:text-[var(--color-bronze)]" href="/eligibility">Eligibility ✅</Link>
          <Link className="hover:text-[var(--color-bronze)]" href="/daily-quiz">Daily Quiz</Link>
          <a className="hover:text-[var(--color-bronze)]" href="#why">Why Apexia</a>
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <LangSwitch />
          <Link href="/login" className="btn-gold !min-h-[42px] shrink-0 whitespace-nowrap !px-4 !text-[.88rem]">Start Free ▶</Link>
        </div>
      </div>
    </header></>
  );
}