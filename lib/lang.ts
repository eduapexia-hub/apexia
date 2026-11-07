"use client";
/* Apexia Language System — STEP 19 (EN · বাংলা · हिन्दी from day 1, now live).
   One preference, stored on device, broadcast to every component instantly.
   Content rule: translations are used where they exist; English is the honest
   fallback and the UI says so — never machine-guessed silently. */
import { useEffect, useState } from "react";

export type Lang = "en" | "bn" | "hi";
export const LANG_KEY = "apexia-v1-lang";
export const LANGS: { id: Lang; label: string; short: string }[] = [
  { id: "en", label: "English", short: "EN" },
  { id: "bn", label: "বাংলা", short: "বাং" },
  { id: "hi", label: "हिन्दी", short: "हिं" },
];
const EVT = "apexia-lang-change";

export function loadLang(): Lang {
  try { const v = localStorage.getItem(LANG_KEY); if (v === "bn" || v === "hi" || v === "en") return v; } catch {}
  return "en";
}
export function saveLang(l: Lang) {
  try { localStorage.setItem(LANG_KEY, l); } catch {}
  try { window.dispatchEvent(new CustomEvent<Lang>(EVT, { detail: l })); } catch {}
}
export function useLang(): Lang {
  const [lang, setLang] = useState<Lang>("en");
  useEffect(() => {
    setLang(loadLang());
    const on = (e: Event) => setLang((e as CustomEvent<Lang>).detail ?? loadLang());
    window.addEventListener(EVT, on);
    return () => window.removeEventListener(EVT, on);
  }, []);
  return lang;
}

/* Chrome (navigation) dictionary — content itself comes from trilingual fields. */
type ChromeKey = "home" | "exams" | "learn" | "tests" | "progress" | "startFree" | "practice" | "dailyQuiz";
const CHROME: Record<ChromeKey, Record<Lang, string>> = {
  home: { en: "Home", bn: "হোম", hi: "होम" },
  exams: { en: "Exams", bn: "পরীক্ষা", hi: "परीक्षाएँ" },
  learn: { en: "Learn", bn: "শিখুন", hi: "सीखें" },
  tests: { en: "Tests", bn: "টেস্ট", hi: "टेस्ट" },
  progress: { en: "Progress", bn: "অগ্রগতি", hi: "प्रगति" },
  startFree: { en: "Start Free ▶", bn: "ফ্রি শুরু ▶", hi: "मुफ़्त शुरू ▶" },
  practice: { en: "Practice", bn: "অনুশীলন", hi: "अभ्यास" },
  dailyQuiz: { en: "Daily Quiz", bn: "দৈনিক কুইজ", hi: "दैनिक क्विज़" },
};
export const tr = (k: ChromeKey, l: Lang) => CHROME[k][l];
