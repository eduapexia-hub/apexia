"use client";
/* Apexia · Live database strips (STEP 15).
   Published rows the owner adds in the Admin Content Editors appear here
   instantly — no redeploy. Seed content below/above is untouched; if the
   database is empty or unreachable these strips simply render nothing. */
import { useEffect, useState } from "react";
import Link from "next/link";
import { dbPublishedStrict, type DbRow } from "@/lib/bridge";
import { exams as seedExams } from "@/lib/exams";

const fmt = (v: unknown) => {
  if (!v) return "";
  const d = new Date(String(v));
  return Number.isNaN(d.getTime()) ? String(v) : d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
};

export function DbPublishedNotices() {
  const [rows, setRows] = useState<DbRow[]>([]);
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);
  const [retry, setRetry] = useState(0);
  useEffect(() => { let on = true; setBusy(true); setError(false); dbPublishedStrict("notifications_posts", { order: "published_date", limit: 30 }).then((r) => { if (on) setRows(r.slice().reverse()); }).catch(() => { if (on) setError(true); }).finally(() => { if (on) setBusy(false); }); return () => { on = false; }; }, [retry]);
  return (
    <section className="mt-8">
      {error && <div className="mb-3 rounded-xl border border-[var(--color-champagne)] bg-[#FFF7D6] p-3 text-[.85rem] font-medium" role="status" aria-live="polite"><p>Live notices could not be reached. This does not mean there are no published notices.</p>{rows.length > 0 && <p className="mt-1 font-semibold">Previously loaded notices remain visible and may be out of date.</p>}<button type="button" disabled={busy} onClick={() => setRetry((n) => n + 1)} className="btn-cream mt-2 !min-h-[40px] !px-4 !text-[.82rem] disabled:opacity-50">{busy ? "Retrying…" : "Retry live notices"}</button></div>}
      {busy && rows.length > 0 && <p className="mb-2 text-[.82rem] font-medium" role="status" aria-live="polite">Refreshing live notices; previously loaded notices remain visible until the request completes.</p>}
      {busy && rows.length > 0 && <p className="mb-2 text-[.82rem] font-medium" role="status" aria-live="polite">Refreshing live exam additions; previously loaded entries remain visible until the request completes.</p>}
      {busy && !rows.length && <p className="mb-3 text-[.85rem] font-medium" role="status" aria-live="polite">Loading published notices…</p>}
      {!rows.length && !error && !busy && <p className="text-[.82rem] font-medium text-[var(--color-toffee)]">No additional admin-published notices are available right now.</p>}
      {rows.length > 0 && <><h2 className="text-xl font-black text-[var(--color-cocoa)]">✅ Verified & Published by Admin <span className="chip ml-1 !text-[.65rem]">LIVE FROM DATABASE</span></h2>
      <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
        {rows.map((r) => (
          <article key={String(r.id)} className="card-gold p-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="chip !text-[.68rem]">{String(r.post_type ?? "Notification")}</span>
              {r.published_date ? <span className="text-[.75rem] font-bold text-[var(--color-toffee)]">Published {fmt(r.published_date)}</span> : null}
            </div>
            <h3 className="mt-2 font-black leading-snug text-[var(--color-cocoa)]">{String(r.title_en ?? "")}</h3>
            {r.title_bn ? <p className="text-[.85rem] font-bold text-[var(--color-toffee)]">{String(r.title_bn)}</p> : null}
            {r.body_en ? <p className="mt-2 text-[.9rem] font-medium">{String(r.body_en)}</p> : null}
            <dl className="mt-3 space-y-1 text-[.85rem] font-medium">
              {r.vacancy ? <div>👥 Vacancies: <strong className="text-[var(--color-cocoa)]">{String(r.vacancy)}</strong></div> : null}
              {r.fee_text ? <div>💰 Fee: {String(r.fee_text)}</div> : null}
              {r.apply_start ? <div>🟢 Apply from: <strong className="text-[var(--color-cocoa)]">{fmt(r.apply_start)}</strong></div> : null}
              {r.apply_last ? <div>🔴 Last date: <strong className="text-[var(--color-cocoa)]">{fmt(r.apply_last)}</strong></div> : null}
              {r.exam_date ? <div>📝 Exam date: <strong className="text-[var(--color-cocoa)]">{fmt(r.exam_date)}</strong></div> : null}
            </dl>
            <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[var(--color-champagne)] pt-3 text-[.78rem] font-bold">
              {r.source_url && String(r.source_url) !== "DRAFT-NO-SOURCE" ? <a href={String(r.source_url)} target="_blank" rel="noopener noreferrer" className="chip !text-[.7rem]">🔗 Official Source</a> : null}
              {r.notification_no ? <span>📄 {String(r.notification_no)}</span> : null}
              {r.last_verified_at ? <span className="text-[var(--color-toffee)]">Last verified {fmt(r.last_verified_at)}</span> : null}
            </div>
          </article>
        ))}
      </div></>}
    </section>
  );
}

export function DbPublishedExams() {
  const [rows, setRows] = useState<DbRow[]>([]);
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    let on = true;
    setBusy(true); setError(false);
    dbPublishedStrict("exams", { order: "name_en", limit: 200 }).then((r) => {
      if (!on) return;
      const seed = new Set(seedExams.map((e) => e.slug));
      setRows(r.filter((x) => !seed.has(String(x.slug))));
    }).catch(() => { if (on) setError(true); }).finally(() => { if (on) setBusy(false); });
    return () => { on = false; };
  }, [retry]);
  return (
    <section className="mt-10">
      {error && <div className="mb-3 rounded-xl border border-[var(--color-champagne)] bg-[#FFF7D6] p-3 text-[.85rem] font-medium" role="status" aria-live="polite"><p>Live exam additions could not be reached. This does not mean there are no published additions.</p>{rows.length > 0 && <p className="mt-1 font-semibold">Previously loaded exam entries remain visible and may be out of date.</p>}<button type="button" disabled={busy} onClick={() => setRetry((n) => n + 1)} className="btn-cream mt-2 !min-h-[40px] !px-4 !text-[.82rem] disabled:opacity-50">{busy ? "Retrying…" : "Retry live exams"}</button></div>}
      {busy && !rows.length && <p className="mb-3 text-[.85rem] font-medium" role="status" aria-live="polite">Loading published exams…</p>}
      {!rows.length && !error && !busy && <p className="text-[.82rem] font-medium text-[var(--color-toffee)]">No additional admin-published exams are available right now.</p>}
      {rows.length > 0 && <><div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-b from-[#FFE066] to-[#F59E0B] text-xl shadow-[inset_0_1px_1px_#fff,inset_0_-2px_0_#B45309,0_6px_14px_rgba(146,64,14,.25)]">🆕</span>
        <div><h2 className="text-xl font-black text-[var(--color-cocoa)]">Just Added by Admin</h2><p className="text-[.8rem] font-bold text-[var(--color-toffee)]">Live from the database — full Exam Hubs for these open in the next wiring step</p></div>
      </div>
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {rows.map((r) => (
          <article key={String(r.id)} className="card-gold flex flex-col p-5">
            <h3 className="font-black leading-snug text-[var(--color-cocoa)]">{String(r.name_en ?? "")}</h3>
            {r.name_bn ? <p className="text-[.78rem] font-bold text-[var(--color-toffee)]">{String(r.name_bn)}</p> : null}
            {r.body ? <p className="mt-2 text-[.85rem] font-medium">🏢 {String(r.body)}</p> : null}
            {r.qualification ? <p className="text-[.85rem] font-medium">🎓 {String(r.qualification)}</p> : null}
            {r.in_short_en ? <p className="mt-2 text-[.85rem] font-medium">{String(r.in_short_en)}</p> : null}
            <span className="mt-3"><span className="chip !text-[.72rem]">🆕 New — details being built</span></span>
            <Link href={`/exams/live?slug=${encodeURIComponent(String(r.slug))}`} className="btn-cream mt-4 !min-h-[44px] !text-[.88rem]">Open Exam →</Link>
          </article>
        ))}
      </div></>}
    </section>
  );
}
