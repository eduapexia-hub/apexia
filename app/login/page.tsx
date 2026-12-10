"use client";
import { useRef, useState } from "react";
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
  const [emailBusy, setEmailBusy] = useState(false);
  const emailSubmitting = useRef(false);
  const supabaseReady = true; // Supabase project is live; publishable key ships in the client bundle by design (RLS secures data)

  const start = () => {
    if (!form.name.trim()) { setMsg("Please write your name — we will greet you by it every day 😊"); return; }
    saveProfile(form); router.push("/onboarding");
  };
  const emailLogin = async () => {
    if (emailSubmitting.current) return;
    const address = email.trim();
    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(address)) {
      setMsg("Enter a valid email address before requesting a sign-in link.");
      return;
    }
    const sb = getSupabase();
    if (!sb) { setMsg("Email sign-in is temporarily unavailable. Your device profile remains saved; please try again later."); return; }
    emailSubmitting.current = true;
    setEmailBusy(true);
    setMsg("Requesting your secure sign-in link…");
    try {
      const { error } = await sb.auth.signInWithOtp({ email: address });
      if (error) throw error;
      setMsg("✉️ If this address can receive Apexia sign-in links, check its inbox. You can request another link if it does not arrive.");
    } catch {
      setMsg("Apexia could not complete the sign-in-link request. Your device profile remains saved; check the address and retry.");
    } finally {
      emailSubmitting.current = false;
      setEmailBusy(false);
    }
  };

  return (
    <>
      <Header />
      <main className="mx-auto max-w-xl px-4 pt-8 pb-16">
        <div className="card-gold hero-glow p-6 md:p-8">
          <span className="chip">👋 Welcome to Apexia</span>
          <h1 className="mt-4 text-3xl font-black text-[var(--color-cocoa)]">Your journey <span className="gold-text">starts here</span></h1>
          <p className="mt-2 font-medium">Set up a study profile in 20 seconds. No password or sign-in required for this local profile.</p>

          <label htmlFor="login-name" className="mt-6 block font-black text-[var(--color-cocoa)]">Your name</label>
          <input id="login-name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Priya Sharma" className="mt-1.5 w-full rounded-2xl border border-[var(--color-champagne)] bg-[#FFFDF5] px-4 py-3 font-medium text-[var(--color-cocoa)] outline-none placeholder:text-[var(--color-toffee)] focus:border-[var(--color-gold)]" />

          <label htmlFor="login-target-exam" className="mt-4 block font-black text-[var(--color-cocoa)]">My dream exam</label>
          <select id="login-target-exam" value={form.targetExam} onChange={(e) => setForm({ ...form, targetExam: e.target.value })} className="mt-1.5 w-full rounded-2xl border border-[var(--color-champagne)] bg-[#FFFDF5] px-4 py-3 font-medium text-[var(--color-cocoa)] outline-none">
            {exams.slice(0, 20).map((e) => <option key={e.slug} value={e.slug}>{e.name}</option>)}
          </select>

          <label className="mt-4 block font-black text-[var(--color-cocoa)]">My qualification</label>
          <div className="mt-1.5 flex flex-wrap gap-2">
            {["Class 8", "Madhyamik", "Higher Secondary", "Graduate", "Post Graduate"].map((q) => <button type="button" key={q} onClick={() => setForm({ ...form, qualification: q })} className={form.qualification === q ? "btn-gold !min-h-[40px] !px-3.5 !text-[.82rem]" : "btn-cream !min-h-[40px] !px-3.5 !text-[.82rem]"}>{q}</button>)}
          </div>

          <label className="mt-4 block font-black text-[var(--color-cocoa)]">I learn best in</label>
          <div className="mt-1.5 flex gap-2">
            {([["en", "English"], ["bn", "বাংলা"], ["hi", "हिन्दी"]] as const).map(([v, l]) => <button type="button" key={v} onClick={() => setForm({ ...form, lang: v })} className={form.lang === v ? "btn-gold !min-h-[40px] !px-4 !text-[.85rem]" : "btn-cream !min-h-[40px] !px-4 !text-[.85rem]"}>{l}</button>)}
          </div>

          {msg && <p id="login-status" className="mt-4 rounded-xl bg-[#FEF3C7] px-4 py-2.5 text-[.9rem] font-bold text-[var(--color-copper)]" role="status" aria-live="polite" aria-atomic="true">{msg}</p>}
          <button type="button" onClick={start} className="btn-gold mt-6 w-full !text-lg">🚀 Create My Study Profile</button>
          <p className="mt-3 text-center text-[.8rem] font-medium text-[var(--color-toffee)]">Free study tools are available without signing in. Your profile and study history are stored locally in this browser; signing in does not currently sync all study activity across devices.</p>
        </div>

        <div className="card-gold hero-glow mt-5 p-6">
          <span className="chip">🎁 Free Forever · No Password · 20 Seconds</span>
          <h2 className="mt-3 font-black text-[var(--color-cocoa)]">🔐 Apexia sign-in — account profile access</h2>
          <p className="mt-1 text-[.9rem] font-medium">Request a passwordless sign-in link to access your account profile. Account sign-in does not currently sync browser-local study history or enable the future services listed below.</p>
          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {[
              ["🏆", "Device-local test history", "Mock scores and progress reports are saved in this browser only; they are not synced to your account."],
              ["📕", "Device-local Mistake Notebook", "Some lesson-practice mistakes are collected in this browser for revision; they are not account-synced."],
              ["🗓️", "Exam information", "Browse available exam information and published dates. Apexia cannot guarantee every update is detected or delivered."],
              ["🎯", "Local revision suggestions", "Dashboard suggestions use locally saved test results when available; they are not a synced personal plan."],
              ["🔖", "Continue learning on this browser", "Some lesson progress is stored locally and may not follow you to another device."],
              ["📥", "Study resources", "Browse available study materials. A personal cross-device PDF library is not currently implemented."],
              ["⚡", "Exam-alert preferences", "Apexia has scheduled email and push processing, but delivery to an individual account or browser is not verified or guaranteed. Do not rely on alerts for deadlines or exam updates."],
              ["🎓", "Made for WB Aspirants", "Every West Bengal Govt job — one golden home, in EN · বাংলা · हिन्दी."],
            ].map(([icon, title, desc]) => (
              <div key={title} className="flex gap-2.5 rounded-2xl border border-[var(--color-champagne)] bg-[#FFFDF5] p-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#FFE066] to-[#FFC400] text-[1.05rem] shadow-[inset_0_1px_1px_#fff,0_3px_8px_rgba(146,64,14,.25)]">{icon}</span>
                <span><strong className="block text-[.88rem] font-black text-[var(--color-cocoa)]">{title}</strong><span className="text-[.8rem] font-medium leading-snug text-[var(--color-cocoasoft)]">{desc}</span></span>
              </div>
            ))}
          </div>
          <p className="mt-3.5 rounded-xl bg-[#FEF3C7] px-3.5 py-2 text-center text-[.84rem] font-black text-[var(--color-copper)]">Apexia ID provides account sign-in for supported profile features. It does not currently provide full progress sync, export, or account deletion.</p>
          <div className="mt-4 flex gap-2">
            <label htmlFor="login-email" className="sr-only">Email address</label>
            <input id="login-email" aria-describedby="login-status" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your@email.com" type="email" className="w-full rounded-full border border-[var(--color-champagne)] bg-[#FFFDF5] px-4 py-2.5 font-medium outline-none placeholder:text-[var(--color-toffee)]" />
            <button type="button" onClick={emailLogin} disabled={emailBusy} className="btn-gold shrink-0 !min-h-[44px]">{emailBusy ? "Sending…" : "Send My Link ✨"}</button>
          </div>
          <p className="mt-2.5 text-[.78rem] font-medium text-[var(--color-toffee)]">We do not sell personal data. Email sign-in links are sent by the authentication provider when requested. Study progress remains browser-local unless a feature explicitly states otherwise. {supabaseReady ? "" : "Device account above is fully working today."}</p>
        </div>
      </main>
      <BottomNav />
    </>
  );
}
