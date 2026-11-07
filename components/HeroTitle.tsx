"use client";
import { useSiteSettings } from "@/components/SiteChrome";
export default function HeroTitle() {
  const s = useSiteSettings();
  return (<>
    <h1 className="mx-auto mt-5 max-w-3xl text-4xl font-black leading-[1.08] text-[var(--color-cocoa)] md:text-6xl">{s.heroTitle1}<br /><span className="gold-text">{s.heroTitle2}</span></h1>
    <p className="mx-auto mt-4 max-w-2xl text-base font-medium leading-relaxed text-[var(--color-cocoasoft)] md:text-lg">{s.heroSub} <strong className="text-[var(--color-copper)]">In simple words. Always.</strong></p>
  </>);
}
