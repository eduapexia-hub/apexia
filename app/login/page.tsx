"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { saveProfile, type Profile } from "@/lib/student";
import { getSupabase } from "@/lib/supabase";
import { exams } from "@/lib/exams";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState<Profile>({ name: "", targetExam: "wb-police-constable", qualification: "Madhyamik", lang: "en" });
  const [email, setEmail] = useState(""); const [msg, setMsg] = useState("");
  const supabaseReady = true; // Supabase project is live; publishable key ships in the client bundle by design (RLS secures data)

  const start = () => {
    if (!form.name.trim()) { setMsg("Please write your name — we will greet you by it every day 😊"); return; }
    saveProfile(form); router.push("/onboarding");
  };
  const emailLogin = async () => {
    const sb = getSupabase();
    if (!sb) { setMsg("Your free account below works fully right now — connect your email anytime and nothing is ever lost."); return; }
    const { error } = await sb.auth.signInWithOtp({ email });
    setMsg(error ? "Something went wrong. Check the email and try again." : "✉️ Done! Check your inbox — your secure Apexia sign-in link is on its way. One tap and you're in, no password ever.");
  };

  return (
    <>
      <Header />
      <main className="mx-auto max-w-xl px-4 pt-8 pb-16">
        <div className="card-gold hero-glow p-6 md:p-8">
          <span className="chip">👋 Welcome to Apexia</span>
          <h1 className="mt-4 text-3xl font-black text-[var(--color-cocoa)]">Your journey <span className="gold-text">starts here</span></h1>
          <p className="mt-2 font-medium">Create your free account in 20 seconds. No password headache, no fees — just your name and your dream exam.</p>

          <label className="mt-6 block font-black text-[var(--color-cocoa)]">Your name</label>
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Priya Sharma" className="mt-1.5 w-full rounded-2xl border border-[var(--color-champagne)] bg-[#FFFDF5] px-4 py-3 font-medium text-[var(--color-cocoa)] outline-none placeholder:text-[var(--color-toffee)] focus:border-[var(--color-gold)]" />

          <label className="mt-4 block font-black text-[var(--color-cocoa)]">My dream exam</label>
          <select value={form.targetExam} onChange={(e) => setForm({ ...form, targetExam: e.target.value })} className="mt-1.5 w-full rounded-2xl border border-[var(--color-champagne)] bg-[#FFFDF5] px-4 py-3 font-medium text-[var(--color-cocoa)] outline-none">
            {exams.slice(0, 20).map((e) => <option key={e.slug} value={e.slug}>{e.name}</option>)}
          </select>

          <label className="mt-4 block font-black text-[var(--color-cocoa)]">My qualification</label>
          <div className="mt-1.5 flex flex-wrap gap-2">
            {["Class 8", "Madhyamik", "Higher Secondary", "Graduate", "Post Graduate"].map((q) => <button key={q} onClick={() => setForm({ ...form, qualification: q })} className={form.qualification === q ? "btn-gold !min-h-[40px] !px-3.5 !text-[.82rem]" : "btn-cream !min-h-[40px] !px-3.5 !text-[.82rem]"}>{q}</button>)}
          </div>

          <label className="mt-4 block font-black text-[var(--color-cocoa)]">I learn best in</label>
          <div className="mt-1.5 flex gap-2">
            {([["en", "English"], ["bn", "বাংলা"], ["hi", "हिन्दी"]] as const).map(([v, l]) => <button key={v} onClick={() => setForm({ ...form, lang: v })} className={form.lang === v ? "btn-gold !min-h-[40px] !px-4 !text-[.85rem]" : "btn-cream !min-h-[40px] !px-4 !text-[.85rem]"}>{l}</button>)}
          </div>

          {msg && <p className="mt-4 rounded-xl bg-[#FEF3C7] px-4 py-2.5 text-[.9rem] font-bold text-[var(--color-copper)]">{msg}</p>}
          <button onClick={start} className="btn-gold mt-6 w-full !text-lg">🚀 Create My Free Account</button>
          <p className="mt-3 text-center text-[.8rem] font-medium text-[var(--color-toffee)]">Free forever for 80–90% of Apexia. Your data stays on your device until you connect an email.</p>
        </div>

        <div className="card-gold hero-glow mt-5 p-6">
          <span className="chip">🎁 Free Forever · No Password · 20 Seconds</span>
          <h2 className="mt-3 font-black text-[var(--color-cocoa)]">🔐 Your Free Apexia ID — why toppers connect their email</h2>
          <p className="mt-1 text-[.9rem] font-medium">One secure sign-in link arrives in your inbox from Apexia. Tap it once — no password to remember, nothing to type, ever again. Here is everything your Apexia ID unlocks:</p>
          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {[
              ["🏆", "Your Score Vault", "Every mock score & progress report, kept safe — watch your success story grow."],
              ["📕", "Mistake Notebook", "Wrong answers auto-collected. Revise exactly what costs you marks."],
              ["🗓️", "Deadline Guard", "Application, admit-card & result dates for YOUR dream exam — never miss one."],
              ["🎯", "Personal Revision Plan", "We find your weak topics and build the plan. You just follow it."],
              ["🔖", "Continue Learning", "Every lesson picks up exactly where you left it."],
              ["📥", "Member PDF Library", "Notes & resources tied to you — safe even if you change phones."],
              ["⚡", "First-to-Know", "New mocks, notes & exam news reach members first."],
              ["🎓", "Made for WB Aspirants", "Every West Bengal Govt job — one golden home, in EN · বাংলা · हिन्दी."],
            ].map(([icon, title, desc]) => (
              <div key={title} className="flex gap-2.5 rounded-2xl border border-[var(--color-champagne)] bg-[#FFFDF5] p-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#FFE066] to-[#FFC400] text-[1.05rem] shadow-[inset_0_1px_1px_#fff,0_3px_8px_rgba(146,64,14,.25)]">{icon}</span>
                <span><strong className="block text-[.88rem] font-black text-[var(--color-cocoa)]">{title}</strong><span className="text-[.8rem] font-medium leading-snug text-[var(--color-cocoasoft)]">{desc}</span></span>
              </div>
            ))}
          </div>
          <p className="mt-3.5 rounded-xl bg-[#FEF3C7] px-3.5 py-2 text-center text-[.84rem] font-black text-[var(--color-copper)]">Serious aspirants keep their Apexia ID on — one link, lifetime of preparation. 🌟</p>
          <div className="mt-4 flex gap-2">
            <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your@email.com" type="email" className="w-full rounded-full border border-[var(--color-champagne)] bg-[#FFFDF5] px-4 py-2.5 font-medium outline-none placeholder:text-[var(--color-toffee)]" />
            <button onClick={emailLogin} className="btn-gold shrink-0 !min-h-[44px]">Send My Link ✨</button>
          </div>
          <p className="mt-2.5 text-[.78rem] font-medium text-[var(--color-toffee)]">We respect toppers: no spam, no selling your data — only your exam, your progress, your success. {supabaseReady ? "" : "Device account above is fully working today."}</p>
        </div>
      </main>
      <BottomNav />
    </>
  );
}
