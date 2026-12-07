import Link from "next/link";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
export default function NotFound() {
  return (<><Header /><main className="mx-auto max-w-xl px-4 pt-12 pb-16 text-center">
    <div className="card-gold hero-glow p-8">
      <span className="text-6xl">🧭</span>
      <h1 className="mt-4 text-3xl font-black text-[var(--color-cocoa)]">This page took a wrong turn</h1>
      <p className="mt-2 font-medium">No worries — even toppers get lost sometimes. Let&apos;s get you back to your preparation in one tap.</p>
      <div className="mt-6 flex flex-col gap-2.5">
        <Link href="/" className="btn-gold w-full">🏠 Back to Home</Link>
        <Link href="/exams" className="btn-cream w-full">🏛️ Browse Exams</Link>
        <Link href="/jobs/" className="btn-cream w-full">📋 Browse Jobs</Link>
        <Link href="/daily-quiz" className="btn-cream w-full">⚡ Today&apos;s Quiz</Link>
      </div>
    </div>
  </main><BottomNav /></>);
}
