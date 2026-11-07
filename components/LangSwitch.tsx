"use client";
/* Apexia · Language switcher (STEP 19). One tap changes the whole site's
   language preference: navigation, database lessons and translated questions. */
import { LANGS, saveLang, useLang } from "@/lib/lang";

export default function LangSwitch() {
  const cur = useLang();
  return (
    <div className="flex items-center gap-1 rounded-full border border-[var(--color-champagne)] bg-[#FFFDF5] p-1" role="group" aria-label="Language">
      {LANGS.map((l) => (
        <button key={l.id} onClick={() => saveLang(l.id)} aria-pressed={cur === l.id}
          className={cur === l.id
            ? "rounded-full bg-gradient-to-b from-[#FFE066] to-[#FFC400] px-2.5 py-1 text-[.72rem] font-black text-[var(--color-cocoa)] shadow-[inset_0_1px_1px_#fff,0_3px_8px_rgba(146,64,14,.3)]"
            : "rounded-full px-2.5 py-1 text-[.72rem] font-black text-[var(--color-toffee)]"}>
          {l.short}
        </button>
      ))}
    </div>
  );
}
