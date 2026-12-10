"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { loadSettings, saveSettings, themePresets, type SiteSettings } from "@/lib/site";
import { exams } from "@/lib/exams";
import { subjectsFull } from "@/lib/lessons";
import { mockTests } from "@/lib/tests";
import { fetchBankManifest } from "@/lib/bankClient";
import { examFamilies } from "@/lib/data";
import dynamic from "next/dynamic";
import OwnerGate from "@/components/OwnerGate";
const BlueprintInspector = dynamic(() => import("@/components/BlueprintInspector"), { ssr: false });
/* STEP 32 speed: heavy panels load ONLY when first opened, then stay mounted
   (hidden) — Admin opens instantly and tab switches never re-fetch. */
const AdminBridge = dynamic(() => import("@/components/AdminBridge"), { ssr: false, loading: () => <p className="mt-6 font-black text-[var(--color-cocoa)]">Opening Live Bridge…</p> });
const AdminEditors = dynamic(() => import("@/components/AdminEditors"), { ssr: false, loading: () => <p className="mt-6 font-black text-[var(--color-cocoa)]">Opening Content Editors…</p> });
const ResourcesEditorLazy = dynamic(() => import("@/components/AdminEditors").then((m) => m.ResourcesEditor), { ssr: false, loading: () => <p className="mt-6 font-black text-[var(--color-cocoa)]">Opening Resources…</p> });
const FeedQueueLazy = dynamic(() => import("@/components/FeedQueue"), { ssr: false, loading: () => <p className="mt-6 font-black text-[var(--color-cocoa)]">Opening Auto-Intelligence…</p> });
const AdminStudentsLazy = dynamic(() => import("@/components/AdminStudents"), { ssr: false, loading: () => <p className="mt-6 font-black text-[var(--color-cocoa)]">Opening Students register…</p> });
const SyllabusMapLazy = dynamic(() => import("@/components/SyllabusMapEditor"), { ssr: false, loading: () => <p className="mt-6 font-black text-[var(--color-cocoa)]">Opening Syllabus Map…</p> });

const PIN_KEY = "apexia-v1-admin-pin";
type Tab = "overview" | "bridge" | "editors" | "resources" | "site" | "exams" | "content" | "plans" | "engine" | "students" | "syllabus" | "blueprint";

export default function AdminPage() { return <OwnerGate><AdminStudio /></OwnerGate>; }

function AdminStudio() {
  const [pinSet, setPinSet] = useState<boolean | null>(null);
  const [unlocked, setUnlocked] = useState(false);
  const [pin, setPin] = useState(""); const [pin2, setPin2] = useState(""); const [err, setErr] = useState("");
  const [tab, setTab] = useState<Tab>("overview");
  /* STEP 32: keep visited tabs mounted (hidden) so switching is instant. */
  const [visitedTabs, setVisitedTabs] = useState<Tab[]>(["overview"]);
  const [s, setS] = useState<SiteSettings | null>(null);
  const [saved, setSaved] = useState("");
  const [bankCount, setBankCount] = useState<number | null>(null);
  const [bankError, setBankError] = useState(false);
  const [bankRetry, setBankRetry] = useState(0);
  useEffect(() => {
    let active = true;
    setBankCount(null); setBankError(false);
    fetchBankManifest().then((m) => { if (active) setBankCount(m.total); }).catch(() => { if (active) setBankError(true); });
    return () => { active = false; };
  }, [bankRetry]);

  useEffect(() => { setPinSet(!!localStorage.getItem(PIN_KEY)); setUnlocked(sessionStorage.getItem("apexia-admin") === "1"); setS(loadSettings()); }, []);

  const createPin = () => { if (pin.length < 4) { setErr("PIN must be at least 4 numbers."); return; } if (pin !== pin2) { setErr("PINs do not match. Type both again."); return; } localStorage.setItem(PIN_KEY, pin); sessionStorage.setItem("apexia-admin", "1"); setPinSet(true); setUnlocked(true); };
  const unlock = () => { if (pin === localStorage.getItem(PIN_KEY)) { sessionStorage.setItem("apexia-admin", "1"); setUnlocked(true); } else setErr("Wrong PIN. Try again."); };
  const lock = () => { sessionStorage.removeItem("apexia-admin"); setUnlocked(false); };
  const save = () => { if (s) { saveSettings(s); setSaved("✅ Saved on this device! To send it to EVERY visitor, open 🌉 Live Bridge → 🚀 Publish Settings + Plans LIVE."); setTimeout(() => setSaved(""), 6000); } };

  const lessonCount = subjectsFull.reduce((n, x) => n + x.chapters.reduce((m, c) => m + c.lessons.length, 0), 0);
  const fullLessons = subjectsFull.reduce((n, x) => n + x.chapters.reduce((m, c) => m + c.lessons.filter((l) => l.practice.length > 0).length, 0), 0);

  if (pinSet === null || !s) return (<><Header /><main className="mx-auto max-w-xl px-4 pt-16 text-center font-bold">Opening Admin Studio… 🛠️</main><BottomNav /></>);

  if (!unlocked) return (
    <><Header /><main className="mx-auto max-w-md px-4 pt-10 pb-16">
      <div className="card-gold hero-glow p-7">
        <span className="text-5xl">🛠️</span>
        <h1 className="mt-3 text-2xl font-black text-[var(--color-cocoa)]">Apexia Admin Studio</h1>
        <p className="mt-1 font-medium">{pinSet ? "Enter your local convenience PIN to open the control desk." : "First visit: create a convenience PIN for this browser. It is only a local UI lock, not a security boundary; authenticated owner access and server-side authorization protect privileged operations."}</p>
        <label className="mt-5 block font-black text-[var(--color-cocoa)]">{pinSet ? "Local convenience PIN" : "Create local PIN (4+ numbers)"}</label>
        <input value={pin} onChange={(e) => setPin(e.target.value)} type="password" inputMode="numeric" placeholder="••••" className="mt-1.5 w-full rounded-2xl border border-[var(--color-champagne)] bg-[#FFFDF5] px-4 py-3 text-center text-xl font-black tracking-[.4em] outline-none" />
        {!pinSet && (<><label className="mt-3 block font-black text-[var(--color-cocoa)]">Type PIN again</label>
        <input value={pin2} onChange={(e) => setPin2(e.target.value)} type="password" inputMode="numeric" placeholder="••••" className="mt-1.5 w-full rounded-2xl border border-[var(--color-champagne)] bg-[#FFFDF5] px-4 py-3 text-center text-xl font-black tracking-[.4em] outline-none" /></>)}
        {err && <p className="mt-3 rounded-xl bg-[#FFF1E6] px-3 py-2 text-[.88rem] font-bold text-[#9A3412]">{err}</p>}
        <button onClick={pinSet ? unlock : createPin} className="btn-gold mt-5 w-full">{pinSet ? "🔓 Open Admin Studio" : "🔐 Create PIN & Open Studio"}</button>
        <p className="mt-3 text-center text-[.78rem] font-medium text-[var(--color-toffee)]">This PIN is stored only in this browser. It is not a substitute for authenticated owner sign-in or server-side authorization.</p>
      </div>
    </main><BottomNav /></>
  );

  const tabs: [Tab, string][] = [["overview", "📊 Overview"], ["bridge", "🌉 Live Bridge"], ["engine", "🤖 Auto Engine"], ["students", "👥 Students"], ["editors", "✏️ Content Editors"], ["resources", "📥 Resources"], ["site", "🎨 Site Studio"], ["exams", "🏛️ Exams"], ["content", "📚 Content"], ["plans", "👑 Plans & Premium"], ["syllabus", "🧭 Syllabus Map"], ["blueprint", "📚 Blueprint Inspector"]];
  const openTab = (t: Tab) => { setTab(t); setVisitedTabs((v) => (v.includes(t) ? v : [...v, t])); };

  return (
    <><Header />
    <main className="mx-auto max-w-6xl px-4 pt-6 pb-16">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-black text-[var(--color-cocoa)] md:text-3xl">🛠️ Admin Studio</h1>
        <span className="chip">Owner: apexiawb</span>
        <button onClick={lock} className="btn-cream ml-auto !min-h-[40px] !px-4 !text-[.82rem]">🔒 Lock Desk</button>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">{tabs.map(([t, l]) => <button key={t} onClick={() => openTab(t)} className={tab === t ? "btn-gold !min-h-[42px] !px-4 !text-[.85rem]" : "btn-cream !min-h-[42px] !px-4 !text-[.85rem]"}>{l}</button>)}</div>
      {saved && <p className="mt-4 rounded-xl bg-[#F7FEE7] px-4 py-2.5 font-bold text-[#3F6212]">{saved}</p>}

      {tab === "overview" && (
        <div className="mt-6">
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[["🏛️ Exams live", exams.length], ["📚 Lessons", `${fullLessons} full / ${lessonCount} listed`], ["❓ Questions", bankError ? "Unavailable" : bankCount ?? "Loading…"], ["🏆 Mock Tests", mockTests.length]].map(([k, v]) => (
              <div key={k as string} className="card-gold p-5 text-center"><p className="text-[.75rem] font-black text-[var(--color-toffee)]">{k}</p><p className="mt-1 text-2xl font-black text-[var(--color-cocoa)]">{v}</p></div>
            ))}
          </div>
          {bankError && <div className="mt-3 rounded-xl border border-[var(--color-champagne)] bg-[#FFF7D6] p-3 text-[.85rem] font-medium" role="alert"><p>Question-bank catalogue could not be reached. The count is unavailable, not zero.</p><button type="button" onClick={() => setBankRetry((n) => n + 1)} className="btn-cream mt-2 !min-h-[44px]">Retry question-bank count</button></div>}
          <div className="card-gold mt-5 p-5">
            <h2 className="font-black text-[var(--color-cocoa)]">✅ Publishing Checklist (Honesty System)</h2>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 font-medium">
              <li>Official notifications publish ONLY with: source URL + notification number + published date (enforced by the Apexia system).</li>
              <li>Every official fact shows “Last verified” date; weekly re-verification queue clears stale posts.</li>
              <li>PYQs labelled PYQ only after official-paper verification; otherwise PYQ-PATTERN MODEL.</li>
              <li>Current Affairs items require a source link before publish.</li>
            </ul>
          </div>
          <button onClick={() => openTab("resources")} className="btn-gold mt-5 w-full !min-h-[54px]">📥 Upload Notes / PDF — Open Resources</button>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[["/", "🌐 View Homepage"], ["/dashboard", "📊 Student Dashboard"], ["/exams", "🏛️ Exam Listing"]].map(([href, l]) => <Link key={href} href={href} className="btn-cream !min-h-[50px]">{l}</Link>)}
          </div>
        </div>
      )}

      {visitedTabs.includes("bridge") && <div className={tab === "bridge" ? "" : "hidden"}><AdminBridge s={s} onApplyLive={(v) => { setS(v); saveSettings(v); }} /></div>}

      {visitedTabs.includes("engine") && <div className={tab === "engine" ? "" : "hidden"}><FeedQueueLazy /></div>}

      {visitedTabs.includes("students") && <div className={tab === "students" ? "" : "hidden"}><AdminStudentsLazy /></div>}
      {visitedTabs.includes("blueprint") && <div className={tab === "blueprint" ? "" : "hidden"}><BlueprintInspector /></div>}
      {visitedTabs.includes("syllabus") && <div className={tab === "syllabus" ? "" : "hidden"}><SyllabusMapLazy /></div>}

      {visitedTabs.includes("editors") && <div className={tab === "editors" ? "" : "hidden"}><AdminEditors /></div>}

      {visitedTabs.includes("resources") && <div className={tab === "resources" ? "" : "hidden"}><ResourcesEditorLazy /></div>}

      {tab === "site" && (
        <div className="card-gold mt-6 space-y-5 p-6">
          <h2 className="font-black text-[var(--color-cocoa)]">🎨 Site Studio — text, banner & colours (live on this device)</h2>
          <label className="flex items-center gap-3 font-bold"><input type="checkbox" checked={s.announcementOn} onChange={(e) => setS({ ...s, announcementOn: e.target.checked })} className="h-5 w-5 accent-[#F59E0B]" /> Show announcement bar</label>
          <div><label className="font-black text-[var(--color-cocoa)]">Announcement text</label><input value={s.announcement} onChange={(e) => setS({ ...s, announcement: e.target.value })} className="mt-1 w-full rounded-xl border border-[var(--color-champagne)] bg-[#FFFDF5] px-3.5 py-2.5 font-medium outline-none" /></div>
          <div className="grid gap-3 md:grid-cols-2">
            <div><label className="font-black text-[var(--color-cocoa)]">Hero line 1</label><input value={s.heroTitle1} onChange={(e) => setS({ ...s, heroTitle1: e.target.value })} className="mt-1 w-full rounded-xl border border-[var(--color-champagne)] bg-[#FFFDF5] px-3.5 py-2.5 font-medium outline-none" /></div>
            <div><label className="font-black text-[var(--color-cocoa)]">Hero line 2 (gold)</label><input value={s.heroTitle2} onChange={(e) => setS({ ...s, heroTitle2: e.target.value })} className="mt-1 w-full rounded-xl border border-[var(--color-champagne)] bg-[#FFFDF5] px-3.5 py-2.5 font-medium outline-none" /></div>
          </div>
          <div><label className="font-black text-[var(--color-cocoa)]">Hero description</label><textarea value={s.heroSub} onChange={(e) => setS({ ...s, heroSub: e.target.value })} rows={3} className="mt-1 w-full rounded-xl border border-[var(--color-champagne)] bg-[#FFFDF5] px-3.5 py-2.5 font-medium outline-none" /></div>
          <div><label className="font-black text-[var(--color-cocoa)]">Golden theme (all yellow-family, never black/blue)</label>
            <div className="mt-2 flex flex-wrap gap-2">{themePresets.map((p) => <button key={p.id} onClick={() => setS({ ...s, themeId: p.id })} className={s.themeId === p.id ? "btn-gold !min-h-[42px] !px-4 !text-[.85rem]" : "btn-cream !min-h-[42px] !px-4 !text-[.85rem]"}><span className="mr-1 inline-block h-3.5 w-3.5 rounded-full align-middle" style={{ background: `linear-gradient(180deg, ${p.sunshine}, ${p.gold})` }} />{p.name}</button>)}</div></div>
          <button onClick={save} className="btn-gold">💾 Save & Apply</button>
          <p className="text-[.88rem] font-medium">💡 “Save & Apply” updates <strong>this device instantly</strong>. To send it to <strong>every visitor</strong>, open the <button type="button" onClick={() => openTab("bridge")} className="font-black text-[var(--color-bronze)] underline">🌉 Live Bridge tab → Publish</button>.</p>
        </div>
      )}

      {tab === "exams" && (
        <div className="mt-6 space-y-5">
          <p className="card-gold p-4 font-medium">🏛️ <strong className="font-black text-[var(--color-cocoa)]">{exams.length} exams</strong> across {examFamilies.length} families are live. The catalogue now syncs to the database from the <button type="button" onClick={() => openTab("bridge")} className="font-black text-[var(--color-bronze)] underline">🌉 Live Bridge tab → Sync Exam Catalogue</button> (tables + RLS are live since Step 14). Per-exam add/edit forms with the source-block rule build on the same bridge next — no data will need re-entry.</p>
          {examFamilies.map((f) => (
            <section key={f.slug}><h3 className="font-black text-[var(--color-cocoa)]">{f.icon} {f.title} <span className="text-[.8rem] text-[var(--color-toffee)]">({exams.filter((e) => e.family === f.slug).length})</span></h3>
            <div className="mt-2 space-y-1.5">{exams.filter((e) => e.family === f.slug).map((e) => (
              <div key={e.slug} className="flex items-center gap-2 rounded-xl border border-[var(--color-champagne)] bg-[#FFFDF5] px-3.5 py-2.5"><span className="flex-1 text-[.9rem] font-bold text-[var(--color-cocoasoft)]">{e.name} {e.model && <span className="chip ml-1 !text-[.62rem]">⭐ Model</span>}</span><span className="chip !text-[.65rem]">{e.type.replace("_", " ")}</span><Link href={`/exams/${e.slug}`} className="chip !text-[.65rem]">View →</Link></div>))}
            </div></section>
          ))}
        </div>
      )}

      {tab === "content" && (
        <div className="card-gold mt-6 p-6">
          <h2 className="font-black text-[var(--color-cocoa)]">📚 Content Desk</h2>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[["📖 Subjects", `${subjectsFull.length} subjects · ${lessonCount} lessons (${fullLessons} full with practice)`], ["❓ Question Bank", `${bankError ? "Count unavailable" : bankCount ?? "Loading count…"} explained questions (auto-pooled, shard-delivered)`], ["🏆 Tests", `${mockTests.length} mock tests live`]].map(([t, d]) => <div key={t} className="rounded-2xl bg-[#FEF3C7]/70 p-4"><p className="font-black text-[var(--color-cocoa)]">{t}</p><p className="mt-1 text-[.88rem] font-medium">{d}</p></div>)}
          </div>
          <ul className="mt-4 list-disc space-y-1.5 pl-5 font-medium">
            <li>Rich lesson editor (EN/বাংলা/हिन्दी tabs), question bulk-import (CSV) and PYQ manager arrive with Supabase tables — no content will need re-entry.</li>
            <li>Free/Premium lock per lesson & test is already in the data model (<span className="chip !text-[.65rem]">FREE</span> / <span className="chip !text-[.65rem]">🔒 Premium</span>).</li>
            <li>Current Affairs daily desk + Notification desk (source-blocked publishing) ship with the same phase.</li>
          </ul>
          <div className="mt-4 flex flex-wrap gap-2"><Link href="/learn" className="btn-cream !min-h-[44px]">View Learn</Link><Link href="/practice" className="btn-cream !min-h-[44px]">View Question Bank</Link><Link href="/pyq" className="btn-cream !min-h-[44px]">View PYQ</Link></div>
        </div>
      )}

      {tab === "plans" && (
        <div className="card-gold mt-6 space-y-4 p-6">
          <h2 className="font-black text-[var(--color-cocoa)]">👑 Plans & Premium (payments stay OFF until owner authorises in writing)</h2>
          <label className="flex items-center gap-3 font-bold"><input type="checkbox" checked={s.premiumOn} onChange={(e) => setS({ ...s, premiumOn: e.target.checked })} className="h-5 w-5 accent-[#F59E0B]" /> Premium system visible to students {s.premiumOn ? "(ON — display only, payment gateway still dormant)" : "(OFF — 100% free mode, as at launch)"}</label>
          {s.plans.map((p, i) => (
            <div key={p.id} className="flex flex-wrap items-center gap-3 rounded-2xl border border-[var(--color-champagne)] bg-[#FFFDF5] p-4">
              <span className="w-36 font-black text-[var(--color-cocoa)]">{p.name}</span>
              <span className="font-bold">₹</span>
              <input type="number" value={p.price} onChange={(e) => { const plans = [...s.plans]; plans[i] = { ...p, price: Number(e.target.value) }; setS({ ...s, plans }); }} className="w-24 rounded-lg border border-[var(--color-champagne)] px-2.5 py-1.5 font-bold outline-none" />
              <span className="text-[.85rem] font-medium">/ {p.months} month{p.months > 1 ? "s" : ""}</span>
              <label className="ml-auto flex items-center gap-2 font-bold"><input type="checkbox" checked={p.on} onChange={(e) => { const plans = [...s.plans]; plans[i] = { ...p, on: e.target.checked }; setS({ ...s, plans }); }} className="h-5 w-5 accent-[#F59E0B]" /> Enabled</label>
            </div>
          ))}
          <p className="text-[.88rem] font-medium">Indicative launch thinking: 80–90% of Apexia stays FREE. Prices above are editable placeholders — final pricing is owner-decided near launch. Razorpay activates only on written owner approval.</p>
          <button onClick={save} className="btn-gold">💾 Save Plans</button>
        </div>
      )}
    </main><BottomNav /></>
  );
}
