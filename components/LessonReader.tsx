"use client";
/* Apexia · Trilingual lesson reader (STEP 20). Renders a seed lesson's title,
   IN-SHORT and sections in the student's chosen language when a BN/HI edition
   exists; otherwise English with an honest badge. Practice stays below in the
   page (its own component).
   STEP 25: Listen button — the device's free built-in voice reads the lesson
   aloud in the chosen language (en-IN / bn-IN / hi-IN). No audio files, no cost. */
import { useEffect, useRef, useState } from "react";
import type { Lesson } from "@/lib/lessons";
import { useLang } from "@/lib/lang";

export default function LessonReader({ lesson }: { lesson: Lesson }) {
  const lang = useLang();
  const [speaking, setSpeaking] = useState(false);
  const utterRef = useRef<SpeechSynthesisUtterance[]>([]);
  useEffect(() => () => { try { window.speechSynthesis?.cancel(); } catch {} }, []);
  const stop = () => { try { window.speechSynthesis?.cancel(); } catch {} setSpeaking(false); };
  const listen = (title: string, inShort: string, sections: { h: string; body: string; example?: string; trick?: string }[]) => {
    try {
      const synth = window.speechSynthesis; if (!synth) return;
      synth.cancel();
      const clean = (s: string) => s.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}📌💡✨✔🎉❌🔴🟡🟢]/gu, "").replace(/\s+/g, " ").trim();
      const text = [title, inShort, ...sections.flatMap((s) => [s.h, s.body, s.example ?? "", s.trick ?? ""])].map(clean).filter(Boolean).join(". ");
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang === "bn" ? "bn-IN" : lang === "hi" ? "hi-IN" : "en-IN";
      u.rate = 0.92;
      const voice = synth.getVoices().find((v) => v.lang?.toLowerCase().startsWith(u.lang.slice(0, 2)));
      if (voice) u.voice = voice;
      u.onend = () => setSpeaking(false); u.onerror = () => setSpeaking(false);
      utterRef.current = [u]; setSpeaking(true); synth.speak(u);
    } catch { setSpeaking(false); }
  };
  const bn = lang === "bn" && !!lesson.learnBn?.length;
  const hi = lang === "hi" && !!lesson.learnHi?.length;
  const title = bn ? lesson.titleBn! : hi ? lesson.titleHi! : lesson.title;
  const inShort = bn ? lesson.inShortBn! : hi ? lesson.inShortHi! : lesson.inShort;
  const sections = bn ? lesson.learnBn! : hi ? lesson.learnHi! : lesson.learn;
  const translated = lang === "en" || bn || hi;
  return (
    <>
      <h1 className="mt-4 text-3xl font-black leading-tight text-[var(--color-cocoa)]">{title}</h1>
      {!translated && <p className="mt-2"><span className="chip !text-[.68rem]">{lang === "bn" ? "English · বাংলা সংস্করণ শীঘ্রই আসছে" : "English · हिन्दी संस्करण जल्द आ रहा है"}</span></p>}
      {(bn || hi) && <p className="mt-2"><span className="chip !text-[.68rem]">{bn ? "✍️ বাংলা সংস্করণ" : "✍️ हिन्दी संस्करण"}</span></p>}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {!speaking
          ? <button onClick={() => listen(title, inShort, sections)} className="btn-gold !min-h-[42px] !px-4 !text-[.85rem]">🎧 Listen to this lesson</button>
          : <button onClick={stop} className="btn-cream !min-h-[42px] !px-4 !text-[.85rem]">⏹ Stop listening</button>}
        <span className="text-[.78rem] font-bold text-[var(--color-toffee)]">Free · read aloud by your phone in {lang === "bn" ? "বাংলা" : lang === "hi" ? "हिन्दी" : "English"}</span>
      </div>
      <div className="mt-5 rounded-2xl border border-[var(--color-gold)] bg-[#FFFDF5] p-5 shadow-[0_12px_28px_rgba(146,64,14,.15)]">
        <p className="text-[.8rem] font-black tracking-wide text-[var(--color-bronze)]">✨ IN SHORT — THE WHOLE LESSON IN 20 SECONDS</p>
        <p className="mt-1.5 font-medium leading-relaxed">{inShort}</p>
      </div>
      <div className="mt-6 space-y-5">
        {sections.map((sec) => (
          <section key={sec.h} className="card-gold p-5 md:p-6">
            <h2 className="text-lg font-black text-[var(--color-cocoa)]">{sec.h}</h2>
            <p className="mt-2 font-medium leading-[1.75]">{sec.body}</p>
            {sec.example && <p className="mt-3 rounded-xl bg-[#FEF3C7] px-4 py-3 font-bold text-[var(--color-copper)]">{sec.example}</p>}
            {sec.trick && <p className="mt-3 rounded-xl border border-dashed border-[var(--color-gold)] bg-[#FFFDF5] px-4 py-3 font-bold text-[var(--color-bronze)]">{sec.trick}</p>}
          </section>
        ))}
      </div>
    </>
  );
}
