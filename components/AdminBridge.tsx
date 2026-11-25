"use client";
/* Apexia Admin · Live Bridge panel (STEP 14).
   Total-control surface: connection diagnostics, owner session, one-tap publish
   of settings+plans to the live database, exam-catalogue sync, and the RLS
   security state — every result reported honestly, nothing faked. */
import { useCallback, useEffect, useState } from "react";
import type { SiteSettings } from "@/lib/site";
import {
  fetchLiveSettings, liveSettingsUpdatedAt, publishSettings, fetchLivePlans, publishPlans,
  probeTables, probeWrite, pushExamCatalogue, getOwnerSession, sendOwnerMagicLink, ownerSignOut,
  type LivePlan, type TableHealth,
} from "@/lib/bridge";

type Props = { s: SiteSettings; onApplyLive: (s: SiteSettings) => void };

export default function AdminBridge({ s, onApplyLive }: Props) {
  const [health, setHealth] = useState<TableHealth[] | null>(null);
  const [writeOk, setWriteOk] = useState<boolean | null>(null);
  const [livePlans, setLivePlans] = useState<LivePlan[] | null>(null);
  const [liveAt, setLiveAt] = useState<string | null>(null);
  const [session, setSession] = useState<{ email: string | null; role: string | null }>({ email: null, role: null });
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState("");

  const refresh = useCallback(async () => {
    const [h, lp, at, sess] = await Promise.all([probeTables(), fetchLivePlans(), liveSettingsUpdatedAt(), getOwnerSession()]);
    setHealth(h); setLivePlans(lp.ok ? (lp.data ?? []) : []); setLiveAt(at); setSession(sess);
  }, []);
  useEffect(() => { void refresh(); }, [refresh]);

  const run = async (label: string, fn: () => Promise<string>) => {
    setBusy(label); setMsg("");
    try { setMsg(await fn()); } catch (e) { setMsg(`❌ ${e instanceof Error ? e.message : String(e)}`); }
    setBusy(""); void refresh();
  };

  const diagnostics = () => run("diag", async () => {
    const w = await probeWrite(); setWriteOk(w.ok);
    return w.ok
      ? "🩺 Diagnostics done: database reachable, tables readable, write channel OPEN (see security note below)."
      : `🩺 Diagnostics done: reads OK. Writes currently blocked (${w.error ?? "RLS"}) — normal after the lock-down migration until you sign in as owner.`;
  });

  const publishAll = () => run("pub", async () => {
    const a = await publishSettings(s);
    if (!a.ok) return `❌ Settings publish rejected by database: ${a.error}. If the lock-down migration is applied, sign in below with the owner email first — then publish again. Your device copy is safe either way.`;
    const b = await publishPlans(s);
    if (!b.ok) return `⚠️ Settings published live ✅, but plans were rejected: ${b.error}`;
    return "🚀 PUBLISHED LIVE! Homepage text/theme/announcement + all 4 plan prices are now served from the database to every visitor.";
  });

  const pullLive = () => run("pull", async () => {
    const live = await fetchLiveSettings(true);
    if (!live) return "ℹ️ No live settings row yet — the database is still using built-in defaults. Edit here, then Publish to create it.";
    onApplyLive(live);
    return "⬇ Live database settings loaded into this desk (and applied on this device).";
  });

  const pushExams = () => run("exams", async () => {
    const r = await pushExamCatalogue();
    if (!r.ok) return `❌ Exam catalogue push rejected: ${r.error}. (After lock-down, this needs owner sign-in.)`;
    return `🏛️ Catalogue synced: ${r.data?.families} families + ${r.data?.exams} exams now live in the database.`;
  });

  const magic = () => run("magic", async () => {
    if (!email.includes("@")) return "Type the owner email first.";
    const r = await sendOwnerMagicLink(email.trim());
    return r.ok ? `✉️ Magic link sent to ${email.trim()} — open it on this device, you'll land back here signed in.` : `❌ ${r.error}`;
  });

  const anonWriteOpen = writeOk === true && !session.email;

  return (
    <div className="mt-6 space-y-5">
      <div className="card-gold hero-glow p-6">
        <h2 className="font-black text-[var(--color-cocoa)]">🌉 Live Bridge — Admin ⇄ Database Control</h2>
        <p className="mt-1 text-[.92rem] font-medium">This desk talks to the live Supabase database. <strong>Publish</strong> sends your settings & prices to every visitor instantly; <strong>Pull</strong> loads what is currently live. Device copies remain the safety net — the site works even if the database is down.</p>
        <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <div className="rounded-2xl bg-[#FEF3C7]/70 p-4 text-center"><p className="text-[.72rem] font-black text-[var(--color-toffee)]">DATABASE</p><p className="mt-1 font-black text-[var(--color-cocoa)]">{health ? (health.every((h) => h.readable) ? "🟢 Connected" : "🟠 Partial") : "…"}</p></div>
          <div className="rounded-2xl bg-[#FEF3C7]/70 p-4 text-center"><p className="text-[.72rem] font-black text-[var(--color-toffee)]">LIVE SETTINGS</p><p className="mt-1 font-black text-[var(--color-cocoa)]">{liveAt ? `✅ ${new Date(liveAt).toLocaleDateString("en-IN")}` : "Defaults"}</p></div>
          <div className="rounded-2xl bg-[#FEF3C7]/70 p-4 text-center"><p className="text-[.72rem] font-black text-[var(--color-toffee)]">PLANS IN DB</p><p className="mt-1 font-black text-[var(--color-cocoa)]">{livePlans ? `${livePlans.length} rows` : "…"}</p></div>
          <div className="rounded-2xl bg-[#FEF3C7]/70 p-4 text-center"><p className="text-[.72rem] font-black text-[var(--color-toffee)]">OWNER SESSION</p><p className="mt-1 font-black text-[var(--color-cocoa)]">{session.email ? `👑 ${session.role ?? "student"}` : "Not signed in"}</p></div>
        </div>
        {msg && <p className="mt-4 rounded-xl bg-[#FFF8E1] px-4 py-3 font-bold text-[var(--color-cocoasoft)]">{msg}</p>}
        <div className="mt-4 flex flex-wrap gap-2">
          <button disabled={!!busy} onClick={publishAll} className="btn-gold !min-h-[46px]">{busy === "pub" ? "Publishing…" : "🚀 Publish Settings + Plans LIVE"}</button>
          <button disabled={!!busy} onClick={pullLive} className="btn-cream !min-h-[46px]">{busy === "pull" ? "Pulling…" : "⬇ Pull Live Settings"}</button>
          <button disabled={!!busy} onClick={pushExams} className="btn-cream !min-h-[46px]">{busy === "exams" ? "Syncing…" : "🏛️ Sync Exam Catalogue (43)"}</button>
          <button disabled={!!busy} onClick={diagnostics} className="btn-cream !min-h-[46px]">{busy === "diag" ? "Testing…" : "🩺 Run Diagnostics"}</button>
        </div>
      </div>

      {anonWriteOpen && (
        <div className="rounded-3xl border-2 border-[#F59E0B] bg-[#FFF7E0] p-5">
          <h3 className="font-black text-[#92400E]">⚠️ Security action pending (one-time, 1 minute)</h3>
          <p className="mt-1 text-[.9rem] font-medium text-[#78350F]">Diagnostics show the database write channel is still open to the public key. The fix is ready in <strong>supabase/step14_bridge_policies.sql</strong> — ask your developer/agent to run it via the Supabase Management API (no phone work for you), then sign in below as owner. Until then, Publish works instantly; afterwards, only your owner login can publish.</p>
        </div>
      )}

      <div className="card-gold p-6">
        <h3 className="font-black text-[var(--color-cocoa)]">👑 Owner Account (required for writes after lock-down)</h3>
        {session.email ? (
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <span className="chip">Signed in: {session.email}</span>
            <span className="chip">Role: {session.role ?? "student"}</span>
            <button onClick={async () => { await ownerSignOut(); setSession({ email: null, role: null }); setMsg("Signed out."); }} className="btn-cream !min-h-[40px] !px-4 !text-[.82rem]">Sign out</button>
            {session.role !== "owner" && session.role !== "admin" && <p className="w-full text-[.88rem] font-medium">This account is not owner/admin yet — after your first sign-in, the one-time role promotion (step 8 of the migration file) makes it the owner. Publishing may still work before lock-down.</p>}
          </div>
        ) : (
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="owner email" className="min-w-[240px] flex-1 rounded-xl border border-[var(--color-champagne)] bg-[#FFFDF5] px-3.5 py-2.5 font-medium outline-none" />
            <button disabled={!!busy} onClick={magic} className="btn-gold !min-h-[44px]">{busy === "magic" ? "Sending…" : "✉️ Send Magic Link"}</button>
            <p className="w-full text-[.85rem] font-medium">Passwordless — the link signs you in and returns you to this desk. Use the SAME email every time.</p>
          </div>
        )}
      </div>

      <div className="card-gold p-6">
        <h3 className="font-black text-[var(--color-cocoa)]">🩺 Database Tables (live read probe)</h3>
        {!health ? <p className="mt-2 font-medium">Probing…</p> : (
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {health.map((h) => (
              <div key={h.table} className="rounded-xl border border-[var(--color-champagne)] bg-[#FFFDF5] px-3 py-2">
                <p className="text-[.82rem] font-black text-[var(--color-cocoa)]">{h.readable ? "🟢" : "🔴"} {h.table}</p>
                <p className="text-[.75rem] font-medium text-[var(--color-toffee)]">{h.readable ? `${h.rows ?? 0} rows visible` : (h.error ?? "unreadable")}</p>
              </div>
            ))}
          </div>
        )}
        {livePlans && livePlans.length > 0 && (
          <p className="mt-3 text-[.88rem] font-medium">💾 Plans currently in database: {livePlans.map((p) => `${p.name} ₹${p.price}${p.enabled ? "" : " (off)"}`).join(" · ")}</p>
        )}
        <p className="mt-2 text-[.82rem] font-medium text-[var(--color-toffee)]">Row counts show what the public key may see (published content only). Drafts stay invisible to visitors — exactly as designed.</p>
      </div>
    </div>
  );
}
