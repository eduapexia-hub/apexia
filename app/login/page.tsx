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
    saveProfile(form); router.push("/dashboard");
  };
  const emailLogin = async () => {
    const sb = getSupabase();
    if (!sb) { setMsg("Email login activates at deployment, the moment the Supabase keys are added as server settings. Your free device account below works fully right now — progress merges into your email account later, nothing is lost."); return; }
    const { error } = await sb.auth.signInWithOtp({ email });
    setMsg(error ? "Something went wrong. Check the email and try again." : "✉️ Check your email — we sent you a magic login link!");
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

        <div className="card-gold mt-5 p-6">
          <h2 className="font-black text-[var(--color-cocoa)]">✉️ Continue with Email (Supabase)</h2>
          <p className="mt-1 text-[.9rem] font-medium">{supabaseReady ? "We email you a magic link — no password needed." : "Activates at deployment when the Supabase keys are added. Device account above is fully working today."}</p>
          <div className="mt-3 flex gap-2">
            <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your@email.com" type="email" className="w-full rounded-full border border-[var(--color-champagne)] bg-[#FFFDF5] px-4 py-2.5 font-medium outline-none placeholder:text-[var(--color-toffee)]" />
            <button onClick={emailLogin} className="btn-cream shrink-0 !min-h-[44px]">Send Link</button>
          </div>
        </div>
      </main>
      <BottomNav />
    </>
  );
}
