"use client";
import { tr, useLang } from "@/lib/lang";

const items = [
  { icon: "🏠", key: "home", href: "#top", active: true },
  { icon: "🏛️", key: "exams", href: "#exams" },
  { icon: "📚", key: "learn", href: "/learn" },
  { icon: "📝", key: "tests", href: "/tests" },
  { icon: "📈", key: "progress", href: "/dashboard" },
] as const;
export default function BottomNav() {
  const lang = useLang();
  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-[var(--color-champagne)] bg-[#FFFDF5]/95 backdrop-blur-md md:hidden" aria-label="Main">
      <div className="mx-auto grid max-w-md grid-cols-5 px-2 py-1.5">
        {items.map((i) => (
          <a key={i.key} href={i.href} className={`flex flex-col items-center gap-0.5 rounded-full py-1.5 text-[.68rem] font-bold ${"active" in i && i.active ? "bg-gradient-to-b from-[#FFE066] to-[#FFC400] text-[var(--color-cocoa)] shadow-[inset_0_1px_1px_#fff,0_4px_10px_rgba(146,64,14,.25)]" : "text-[var(--color-toffee)]"}`}>
            <span className="text-lg leading-none">{i.icon}</span>{tr(i.key, lang)}
          </a>
        ))}
      </div>
    </nav>
  );
}
