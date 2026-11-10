"use client";
/* 🤖 Auto-Intelligence panel (Sprint S2) — Admin Studio tab.
   Shows engine health (sources) + the one-tap approval queue.
   Official items the engine auto-published are listed too.
   If step515 SQL is not applied yet, this panel explains exactly that —
   it never crashes and never fakes engine data. */
import { useCallback, useEffect, useState } from "react";
import type { DbRow } from "@/lib/bridge";
import { feedPublished, feedQueue, feedAct, feedSources } from "@/lib/feed";

const fmt = (v: unknown) => (v ? String(v).slice(0, 10) : "—");

/* 📬 Email Lifeline counter (S6): Brevo free cap is 300/day; engine self-caps at 250. */
function MailToday() {
  const [n, setN] = useState<number | null>(null);
  useEffect(() => {
    let on = true;
    (async () => {
      try {
        const { getSupabase } = await import("@/lib/supabase");
        const sb = getSupabase();
        const { data } = await (sb as unknown as { rpc: (f: string) => Promise<{ data: unknown }> }).rpc("mail_sent_today");
        if (on && typeof data === "number") setN(data);
      } catch { /* counter hides silently if RPC not live yet */ }
    })();
    return () => { on = false; };
  }, []);
  if (n === null) return null;
  return (
    <p className="mt-3 rounded-xl border border-[var(--color-champagne)] bg-[#FFFDF5] px-4 py-2.5 font-bold text-[var(--color-cocoa)]">
      📬 Email Lifeline: <strong>{n}</strong> emails sent today · free-plan headroom {Math.max(0, 300 - n)}/300 · instant alerts run every 30 min, morning digest 8:00 AM IST.
    </p>
  );
}

export default function FeedQueue() {
  const [drafts, setDrafts] = useState<DbRow[] | null>(null);
  const [published, setPublished] = useState<DbRow[]>([]);
  const [sources, setSources] = useState<DbRow[] | null>(null);
  const [msg, setMsg] = useState("");

  const load = useCallback(async () => {
    const [d, p, s] = await Promise.all([feedQueue(), feedPublished(15), feedSources()]);
    setDrafts(d); setPublished(p); setSources(s);
  }, []);
  useEffect(() => { void load(); }, [load]);

  const act = async (id: string, st: "published" | "ignored") => {
    const ok = await feedAct(id, st);
    setMsg(ok ? (st === "published" ? "✅ Published to the Live Board!" : "🗑️ Ignored — the engine will not show it again.") : "⚠️ Could not save. Check owner sign-in / RLS.");
    if (ok) void load();
    setTimeout(() => setMsg(""), 5000);
  };

  const engineLive = sources !== null && sources.length > 0;

  return (
    <div className="mt-6 space-y-5">
      <div className="card-gold p-5">
        <h2 className="font-black text-[var(--color-cocoa)]">🤖 Auto-Intelligence Engine — watches official portals so you never hunt for news</h2>
        <p className="mt-1 font-medium">Every 30 minutes the engine checks WBPSC, WBPRB, Primary Board, Finance Dept &amp; more. <strong className="text-[var(--color-cocoa)]">Official items with notification number + dates publish themselves.</strong> Grey items wait here for your one tap. Duplicates &amp; noise are auto-ignored.</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <span className="chip">{engineLive ? `🟢 Engine live · ${sources!.length} portals watched` : "🟡 Engine tables pending — apply supabase/step515 + step517 SQL, then deploy the feed-fetcher function"}</span>
          <span className="chip">📥 Awaiting approval: {drafts?.length ?? "…"}</span>
          <span className="chip">✅ Auto-published: {published.length}</span>
        </div>
        {msg && <p className="mt-3 rounded-xl bg-[#F7FEE7] px-4 py-2.5 font-bold text-[#3F6212]">{msg}</p>}
        <MailToday />
        <div className="mt-4 rounded-2xl border border-[var(--color-champagne)] bg-[#FFFDF5] p-4">
          <h3 className="font-black text-[var(--color-cocoa)]">⭐ Priority Score — Owner&apos;s Publishing Guideline</h3>
          <ul className="mt-2 space-y-1.5 font-medium">
            <li><strong className="text-[#3F6212]">80–100 · PUBLISH IMMEDIATELY</strong> — registration open/closing soon, rule change, result day for a big exam. These also auto-highlight (mega).</li>
            <li><strong className="text-[var(--color-cocoa)]">60–79 · PUBLISH TODAY</strong> — important official items; check the source link once, then publish.</li>
            <li><strong className="text-[var(--color-cocoa)]">40–59 · CHECK, THEN PUBLISH IF GENUINE</strong> — most real portal items land here (like the KMC lists at 45). Open the source; if it is a real notice/result for WB students, publish it.</li>
            <li><strong className="text-[#9A3412]">25–39 · LOW</strong> — publish only if clearly useful; otherwise Ignore.</li>
            <li><strong className="text-[#9A3412]">Below 25 · IGNORE</strong> — stale, duplicate or low-value; the engine already auto-ignores under 15.</li>
          </ul>
          <p className="mt-2 text-[.82rem] font-semibold text-[var(--color-toffee)]">Rule of thumb: <strong>when in doubt at 40+, open the official source — if it helps even one WB student, publish.</strong> The score sorts your queue; it never replaces your eyes.</p>
        </div>
      </div>

      {sources && sources.length > 0 && (
        <div className="card-gold p-5">
          <h3 className="font-black text-[var(--color-cocoa)]">📡 Portal Health</h3>
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {sources.map((s) => (
              <div key={String(s.id)} className="rounded-2xl border border-[var(--color-champagne)] bg-[#FFFDF5] p-3">
                <p className="text-[.85rem] font-black text-[var(--color-cocoa)]">{String(s.name).replace("APEXIA-", "")}</p>
                <p className="text-[.72rem] font-bold text-[var(--color-toffee)]">Last check: {s.last_checked_at ? new Date(String(s.last_checked_at)).toLocaleString("en-IN") : "not yet"} · {String(s.last_status ?? "—")}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="card-gold p-5">
        <h3 className="font-black text-[var(--color-cocoa)]">👆 One-Tap Approval Queue</h3>
        {drafts === null ? <p className="mt-2 font-medium">Loading queue…</p> : drafts.length === 0 ? (
          <p className="mt-2 font-medium">🎉 Queue empty. When the engine finds a reported or incomplete item, it will wait for you here — prepared and ready, never auto-posted blindly.</p>
        ) : (
          <div className="mt-3 space-y-3">
            {drafts.map((r) => (
              <article key={String(r.id)} className="rounded-2xl border border-[var(--color-champagne)] bg-[#FFFDF5] p-4">
                <div className="flex flex-wrap gap-2">
                  <span className="chip !text-[.68rem]">{String(r.item_type ?? "Notification")}</span>
                  <span className="chip !text-[.68rem]">⭐ Priority {String(r.priority_score ?? 0)}/100</span>
                  {r.notification_no ? <span className="chip !text-[.68rem]">📄 {String(r.notification_no)}</span> : null}
                </div>
                <h4 className="mt-2 font-black leading-snug text-[var(--color-cocoa)]">{String(r.title ?? "")}</h4>
                <p className="mt-1 text-[.8rem] font-bold text-[var(--color-toffee)]">
                  {r.apply_last ? `🔴 Last date ${fmt(r.apply_last)} · ` : ""}{r.exam_date ? `📝 Exam ${fmt(r.exam_date)} · ` : ""}
                  <a href={String(r.source_url ?? "#")} target="_blank" rel="noopener noreferrer" className="underline">🔗 Source</a>
                </p>
                <div className="mt-3 flex gap-2">
                  <button onClick={() => void act(String(r.id), "published")} className="btn-gold !min-h-[42px] !px-4 !text-[.85rem]">✅ Publish</button>
                  <button onClick={() => void act(String(r.id), "ignored")} className="btn-cream !min-h-[42px] !px-4 !text-[.85rem]">Ignore</button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {published.length > 0 && (
        <div className="card-gold p-5">
          <h3 className="font-black text-[var(--color-cocoa)]">✅ Auto-Published by the Engine</h3>
          <ul className="mt-2 space-y-1.5 font-medium">
            {published.map((r) => <li key={String(r.id)}>• {String(r.title ?? "")} <span className="text-[.75rem] font-bold text-[var(--color-toffee)]">(⭐{String(r.priority_score ?? 0)})</span></li>)}
          </ul>
        </div>
      )}
    </div>
  );
}
