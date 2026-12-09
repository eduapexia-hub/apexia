"use client";
/* 🎯 3-step target-exam onboarding (Sprint S5, Steps 525-526).
   Step 1: pick target exams (multi). Step 2: category/qualification/language
   (category feeds the Eligibility Meter + age relaxations). Step 3: email
   alert preferences (powers the S6 Brevo lifeline). Saves locally, syncs to
   Supabase profiles when a signed-in session exists. Never blocks: Skip works. */
import { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { exams } from "@/lib/exams";
import { getProfile, saveProfile, saveFollows, type Profile } from "@/lib/student";
import { getSupabase } from "@/lib/supabase";

const CATEGORIES = ["General", "SC", "ST", "OBC-A", "OBC-B", "EWS", "PwD"];
const QUALS = ["Class 8", "Madhyamik", "Higher Secondary", "Graduate", "Post Graduate"];
const DISTRICTS = ["Alipurduar", "Bankura", "Birbhum", "Cooch Behar", "Dakshin Dinajpur", "Darjeeling", "Hooghly", "Howrah", "Jalpaiguri", "Jhargram", "Kalimpong", "Kolkata", "Malda", "Murshidabad", "Nadia", "North 24 Parganas", "Paschim Bardhaman", "Paschim Medinipur", "Purba Bardhaman", "Purba Medinipur", "Purulia", "South 24 Parganas", "Uttar Dinajpur", "Outside West Bengal"];

export default function OnboardingWizard() {
  const router = useRouter();
  const existing = useMemo(() => getProfile(), []);
  const [step, setStep] = useState(1);
  const [name, setName] = useState(existing?.name ?? "");
  const [targets, setTargets] = useState<string[]>(existing?.targets?.length ? existing.targets : existing?.targetExam ? [existing.targetExam] : []);
  const [category, setCategory] = useState(existing?.category ?? "General");
  const [district, setDistrict] = useState("");
  const [qualification, setQualification] = useState(existing?.qualification ?? "Madhyamik");
  const [lang, setLang] = useState<"en" | "bn" | "hi">(existing?.lang ?? "en");
  const [email, setEmail] = useState(existing?.email ?? "");
  const [alerts, setAlerts] = useState(existing?.emailAlerts ?? true);
  const [digest, setDigest] = useState(existing?.emailDigest ?? true);
  const [q, setQ] = useState("");
  const [msg, setMsg] = useState("");
  const [syncBusy, setSyncBusy] = useState(false);
  const [finishStatus, setFinishStatus] = useState<"synced" | "local-only" | "unavailable" | null>(null);
  const finishing = useRef(false);

  const shown = exams.filter((e) => !q || (e.name + " " + e.body).toLowerCase().includes(q.toLowerCase()));
  const toggle = (slug: string) => setTargets((t) => t.includes(slug) ? t.filter((x) => x !== slug) : [...t, slug]);

  const finish = async () => {
    if (!name.trim()) { setMsg("Please write your name — we greet you by it every day 😊"); setStep(2); return; }
    if (finishing.current) return;
    finishing.current = true;
    setSyncBusy(true);
    const chosen = targets.length ? targets : ["wb-police-constable"];
    const profile: Profile = {
      name: name.trim(), targetExam: chosen[0], targets: chosen, qualification, lang,
      category, email: email.trim() || undefined, emailAlerts: alerts, emailDigest: digest, onboarded: true,
    };
    saveProfile(profile);
    saveFollows(chosen);
    let syncStatus: "synced" | "local-only" | "unavailable" = "local-only";
    try {
      const sb = getSupabase();
      const user = (await sb?.auth.getUser())?.data.user;
      if (sb && user) {
        let geo: { city?: string; region?: string } = {};
        try {
          const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 2500);
          const g = await (await fetch("https://ipapi.co/json/", { signal: ctl.signal })).json();
          clearTimeout(t); geo = { city: g?.city, region: g?.region };
        } catch { /* optional area lookup; profile sync can continue without it */ }
        const { error: profileSyncError } = await sb.from("profiles").upsert({
          id: user.id, name: profile.name, target_exam: profile.targetExam, target_exams: chosen,
          qualification, lang, applicant_category: category, alert_email: email.trim() || null,
          email_alerts: alerts, email_digest: digest, onboarded_at: new Date().toISOString(),
          district: district || null, signup_city: geo.city ?? null, signup_region: geo.region ?? null,
          last_seen_at: new Date().toISOString(),
        });
        if (profileSyncError) throw profileSyncError;
        syncStatus = "synced";
      }
    } catch { syncStatus = "unavailable"; }
    setFinishStatus(syncStatus);
    setSyncBusy(false);
  };

  if (finishStatus) {
    return (
      <div className="card-gold hero-glow p-6 md:p-8">
        <section role="status" aria-live="polite">
          <h2 className="text-2xl font-black text-[var(--color-cocoa)]">
            {finishStatus === "synced" ? "Profile saved and synced" : "Profile saved on this device"}
          </h2>
          <p className="mt-3 font-medium">
            {finishStatus === "synced"
              ? "Your profile was saved on this device and the account sync request succeeded."
              : finishStatus === "local-only"
                ? "You are not signed in, so no account sync was completed. Your profile is saved on this device."
                : "The account sync request failed. Your profile is saved on this device, but it may not be available on your other devices."}
          </p>
        </section>
        <button type="button" onClick={() => router.push("/dashboard")} className="btn-gold mt-5 w-full !min-h-[48px]">Continue to dashboard</button>
      </div>
    );
  }

  return (
    <div className="card-gold hero-glow p-6 md:p-8">
      <div className="flex items-center gap-2" aria-label={`Step ${step} of 3`}>
        {[1, 2, 3].map((n) => (
          <span key={n} className={`h-2.5 flex-1 rounded-full ${n <= step ? "bg-gradient-to-r from-[#FFC400] to-[#F59E0B]" : "bg-[#FEF3C7]"}`} />
        ))}
      </div>
      <p className="mt-2 text-[.75rem] font-black tracking-wide text-[var(--color-toffee)]">STEP {step} OF 3 · 20 SECONDS</p>

      {step === 1 && (
        <>
          <h1 className="mt-3 text-2xl font-black text-[var(--color-cocoa)]">🎯 Which exams are <span className="gold-text">you preparing for?</span></h1>
          <p className="mt-1.5 font-medium">Pick one or more to personalize your dashboard and target-exam views. Some alert and deadline features may depend on published data or later delivery work; this selection does not guarantee that every update will be detected.</p>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="🔍 Search — e.g. Police, WBCS, Primary, Clerkship…" className="mt-4 w-full rounded-2xl border border-[var(--color-champagne)] bg-[#FFFDF5] px-4 py-3 font-medium text-[var(--color-cocoa)] outline-none placeholder:text-[var(--color-toffee)] focus:border-[var(--color-gold)]" />
          <div className="mt-3 max-h-[320px] space-y-2 overflow-auto pr-1">
            {shown.map((e) => {
              const on = targets.includes(e.slug);
              return (
                <button key={e.slug} onClick={() => toggle(e.slug)} aria-pressed={on} className={`flex w-full items-center gap-3 rounded-2xl border p-3.5 text-left transition ${on ? "border-[var(--color-gold)] bg-[#FEF3C7] shadow-[0_6px_16px_rgba(146,64,14,.15)]" : "border-[var(--color-champagne)] bg-[#FFFDF5]"}`}>
                  <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[.85rem] font-black ${on ? "bg-gradient-to-b from-[#FFE066] to-[#F59E0B] text-[var(--color-cocoa)]" : "bg-[#FEF3C7] text-[var(--color-toffee)]"}`}>{on ? "✓" : "+"}</span>
                  <span className="flex-1"><span className="block font-black leading-tight text-[var(--color-cocoa)]">{e.name}</span><span className="text-[.75rem] font-bold text-[var(--color-toffee)]">{e.body} · {e.qualification}</span></span>
                </button>
              );
            })}
            {!shown.length && <p className="py-4 text-center font-bold text-[var(--color-toffee)]">No match — try a shorter word.</p>}
          </div>
          <p className="mt-3 font-bold text-[var(--color-copper)]">{targets.length} exam{targets.length === 1 ? "" : "s"} selected</p>
          <button disabled={!targets.length} onClick={() => setStep(2)} className="btn-gold mt-3 w-full !text-lg disabled:opacity-50">Continue →</button>
        </>
      )}

      {step === 2 && (
        <>
          <h1 className="mt-3 text-2xl font-black text-[var(--color-cocoa)]">🙋 A little <span className="gold-text">about you</span></h1>
          <p className="mt-1.5 font-medium">Your category decides your age relaxation and cut-off guidance — we check eligibility honestly for YOU, not for an average student.</p>
          <label className="mt-5 block font-black text-[var(--color-cocoa)]">Your name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Priya Sharma" className="mt-1.5 w-full rounded-2xl border border-[var(--color-champagne)] bg-[#FFFDF5] px-4 py-3 font-medium text-[var(--color-cocoa)] outline-none placeholder:text-[var(--color-toffee)] focus:border-[var(--color-gold)]" />
          <label className="mt-4 block font-black text-[var(--color-cocoa)]">My category</label>
          <div className="mt-1.5 flex flex-wrap gap-2">
            {CATEGORIES.map((c) => <button key={c} onClick={() => setCategory(c)} className={category === c ? "btn-gold !min-h-[40px] !px-3.5 !text-[.82rem]" : "btn-cream !min-h-[40px] !px-3.5 !text-[.82rem]"}>{c}</button>)}
          </div>
          <label className="mt-4 block font-black text-[var(--color-cocoa)]">My qualification</label>
          <div className="mt-1.5 flex flex-wrap gap-2">
            {QUALS.map((x) => <button key={x} onClick={() => setQualification(x)} className={qualification === x ? "btn-gold !min-h-[40px] !px-3.5 !text-[.82rem]" : "btn-cream !min-h-[40px] !px-3.5 !text-[.82rem]"}>{x}</button>)}
          </div>
          <label className="mt-4 block font-black text-[var(--color-cocoa)]">My district <span className="text-[.78rem] font-bold text-[var(--color-toffee)]">(optional — unlocks district-level job news for your area)</span></label>
          <select value={district} onChange={(e) => setDistrict(e.target.value)} className="mt-1.5 w-full rounded-2xl border border-[var(--color-champagne)] bg-[#FFFDF5] px-4 py-3 font-medium text-[var(--color-cocoa)] outline-none">
            <option value="">Choose district (optional)</option>
            {DISTRICTS.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
          <label className="mt-4 block font-black text-[var(--color-cocoa)]">I learn best in</label>
          <div className="mt-1.5 flex gap-2">
            {([["en", "English"], ["bn", "বাংলা"], ["hi", "हिन्दी"]] as const).map(([v, l]) => <button key={v} onClick={() => setLang(v)} className={lang === v ? "btn-gold !min-h-[40px] !px-4 !text-[.85rem]" : "btn-cream !min-h-[40px] !px-4 !text-[.85rem]"}>{l}</button>)}
          </div>
          {msg && <p className="mt-4 rounded-xl bg-[#FEF3C7] px-4 py-2.5 text-[.9rem] font-bold text-[var(--color-copper)]">{msg}</p>}
          <div className="mt-5 flex gap-2">
            <button onClick={() => setStep(1)} className="btn-cream !min-h-[52px] !px-5">← Back</button>
            <button onClick={() => setStep(3)} className="btn-gold flex-1 !text-lg">Continue →</button>
          </div>
        </>
      )}

      {step === 3 && (
        <>
          <h1 className="mt-3 text-2xl font-black text-[var(--color-cocoa)]">📬 Never miss <span className="gold-text">your exam&apos;s news</span></h1>
          <p className="mt-1.5 font-medium">These are your preferences for future email alerts. Email alert delivery is not active yet; choosing options here does not subscribe you to a live notification service.</p>
          <label className="mt-5 block font-black text-[var(--color-cocoa)]">Email for alerts (optional)</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="mt-1.5 w-full rounded-2xl border border-[var(--color-champagne)] bg-[#FFFDF5] px-4 py-3 font-medium text-[var(--color-cocoa)] outline-none placeholder:text-[var(--color-toffee)] focus:border-[var(--color-gold)]" />
          <div className="mt-4 space-y-2.5">
            {([
              ["⚡ Instant alerts", "Preference: send an instant email alert when supported exam updates are available", alerts, setAlerts],
              ["📰 Morning digest", "Preference: include supported deadlines, current affairs and new items in a daily digest", digest, setDigest],
            ] as const).map(([t, d, val, set]) => (
              <button key={t} onClick={() => set(!val)} aria-pressed={val} className={`flex w-full items-center gap-3 rounded-2xl border p-4 text-left ${val ? "border-[var(--color-gold)] bg-[#FEF3C7]" : "border-[var(--color-champagne)] bg-[#FFFDF5]"}`}>
                <span className="flex-1"><span className="block font-black text-[var(--color-cocoa)]">{t}</span><span className="text-[.82rem] font-medium">{d}</span></span>
                <span className={`rounded-full px-3 py-1 text-[.72rem] font-black text-white ${val ? "bg-[#65A30D]" : "bg-[#A16207]"}`}>{val ? "ON" : "OFF"}</span>
              </button>
            ))}
          </div>
          <p className="mt-3 rounded-xl bg-[#FEF3C7] px-4 py-2.5 text-[.85rem] font-bold text-[var(--color-copper)]">🔒 These are saved alert preferences only. Delivery, frequency and unsubscribe controls depend on the email-alert service being implemented and activated.</p>
          <div className="mt-5 flex gap-2">
            <button onClick={() => setStep(2)} className="btn-cream !min-h-[52px] !px-5">← Back</button>
            <button onClick={finish} disabled={syncBusy} className="btn-gold flex-1 !text-lg disabled:opacity-50">{syncBusy ? "Saving your profile…" : "🚀 Build My Dashboard"}</button>
          </div>
        </>
      )}

      <p className="mt-4 text-center text-[.8rem] font-medium text-[var(--color-toffee)]">
        In a hurry? <Link href="/dashboard" className="font-black text-[var(--color-bronze)] underline">Skip for now</Link> — you can do this anytime from your dashboard.
      </p>
    </div>
  );
}
