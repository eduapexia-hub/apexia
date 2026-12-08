"use client";
/* Apexia · Public live-database sections (STEP 16).
   Everything here renders ONLY when the owner has published matching rows in
   the Admin Content Editors; otherwise it renders nothing and the seed pages
   stand as before. This is the read-bridge: Admin → Database → Student. */
import { useEffect, useState } from "react";
import Link from "next/link";
import { dbPublishedStrict, fetchPublishedResources, type DbRow, type ResourceRow } from "@/lib/bridge";
import { fetchDbLearnTree, fetchDbQuestions, fetchDbTests, fetchExamHubData, type DbSubject, type DbLesson, type ExamHubData } from "@/lib/livepool";
import { useLang, type Lang } from "@/lib/lang";

const pickLesson = (l: DbLesson, lang: Lang) => {
  if (lang === "bn" && (l.titleBn || l.inShortBn || l.bodyBn)) return { title: l.titleBn || l.title, inShort: l.inShortBn || l.inShort, body: l.bodyBn || l.body, translated: true };
  if (lang === "hi" && (l.titleHi || l.inShortHi || l.bodyHi)) return { title: l.titleHi || l.title, inShort: l.inShortHi || l.inShort, body: l.bodyHi || l.body, translated: true };
  return { title: l.title, inShort: l.inShort, body: l.body, translated: lang === "en" };
};
import type { BankQ } from "@/lib/questionbank";
import type { MockTest } from "@/lib/tests";

const fmt = (v: unknown) => { if (!v) return ""; const d = new Date(String(v)); return Number.isNaN(d.getTime()) ? String(v) : d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }); };
const S = (v: unknown, d = "") => (v === null || v === undefined ? d : String(v));

/* ---------- Learn: database subjects → chapters → lessons ---------- */
export function DbLearnLibrary() {
  const [tree, setTree] = useState<DbSubject[]>([]);
  const [open, setOpen] = useState<string | null>(null);
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);
  const [retry, setRetry] = useState(0);
  const lang = useLang();
  useEffect(() => { let on = true; setBusy(true); setError(false); fetchDbLearnTree(true).then((t) => { if (on) setTree(t); }).catch(() => { if (on) setError(true); }).finally(() => { if (on) setBusy(false); }); return () => { on = false; }; }, [retry]);
  return (
    <section className="mt-12">
      {error && <div className="mb-3 rounded-xl border border-[var(--color-champagne)] bg-[#FFF7D6] p-3 text-[.85rem] font-medium" role="status" aria-live="polite"><p>Published lessons could not be reached. This does not mean the lesson library is empty.</p>{tree.length > 0 && <p className="mt-1 font-semibold">Previously loaded lessons remain visible and may be out of date.</p>}<button type="button" disabled={busy} onClick={() => setRetry((n) => n + 1)} className="btn-cream mt-2 !min-h-[40px] !px-4 !text-[.82rem] disabled:opacity-50">{busy ? "Retrying…" : "Retry lesson library"}</button></div>}
      {busy && tree.length > 0 && <p className="mb-2 text-[.82rem] font-medium" role="status" aria-live="polite">Refreshing published lessons; the previously loaded list remains visible until the request completes.</p>}
      {busy && !tree.length && <p className="mb-3 text-[.85rem] font-medium" role="status" aria-live="polite">Loading published lessons…</p>}
      {!tree.length && !error && !busy && <p className="text-[.82rem] font-medium text-[var(--color-toffee)]">No additional lessons have been published yet.</p>}
      {tree.length > 0 && <><div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-b from-[#FFE066] to-[#F59E0B] text-xl shadow-[inset_0_1px_1px_#fff,inset_0_-2px_0_#B45309,0_6px_14px_rgba(146,64,14,.25)]">🆕</span>
        <div><h2 className="text-xl font-black text-[var(--color-cocoa)]">Fresh Lessons from Admin</h2><p className="text-[.8rem] font-bold text-[var(--color-toffee)]">Published live from the database — tap a lesson to read it here</p></div>
      </div>
      <div className="mt-4 space-y-3">
        {tree.map((s) => (
          <div key={s.id} className="card-gold p-5">
            <h3 className="font-black text-[var(--color-cocoa)]">{s.icon} {s.name}</h3>
            {s.tagline && <p className="text-[.82rem] font-medium text-[var(--color-toffee)]">{s.tagline}</p>}
            {s.chapters.map((c) => (
              <div key={c.id} className="mt-3">
                <p className="font-black text-[.9rem] text-[var(--color-cocoasoft)]">📖 {c.title}</p>
                <div className="mt-2 space-y-2">
                  {c.lessons.map((l) => { const v = pickLesson(l, lang); return (
                    <div key={l.id} className="rounded-xl border border-[var(--color-champagne)] bg-[#FFFDF5]">
                      <button onClick={() => setOpen(open === l.id ? null : l.id)} className="flex w-full items-center gap-2 px-3.5 py-2.5 text-left">
                        <span className="flex-1 font-bold text-[var(--color-cocoasoft)]">{v.title}</span>
                        {!v.translated && <span className="chip !text-[.62rem]">English</span>}
                        <span className="chip !text-[.62rem]">{l.free ? "FREE" : "🔒 Premium"}</span>
                        <span className="chip !text-[.62rem]">{l.mins} min</span>
                        <span>{open === l.id ? "▲" : "▼"}</span>
                      </button>
                      {open === l.id && (
                        <div className="border-t border-[var(--color-champagne)] px-4 py-3">
                          {!v.translated && <p className="text-[.8rem] font-bold text-[var(--color-toffee)]">This lesson is currently available in English; the {lang === "bn" ? "বাংলা" : "हिन्दी"} version is being prepared.</p>}
                          {v.inShort && <div className="mt-2 rounded-xl bg-[#FEF3C7]/80 p-3"><p className="text-[.78rem] font-black text-[var(--color-bronze)]">⚡ IN-SHORT</p><p className="mt-1 font-medium">{v.inShort}</p></div>}
                          {v.body ? <div className="mt-3 space-y-2 font-medium leading-relaxed">{v.body.split(/\n+/).filter(Boolean).map((p, i) => <p key={i}>{p}</p>)}</div>
                            : <p className="mt-2 font-medium">Full lesson text is being prepared by Admin. The summary above covers the key idea.</p>}
                        </div>
                      )}
                    </div>
                  ); })}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div></>}
    </section>
  );
}

/* ---------- PYQ: verified database PYQs ---------- */
export function DbPyqList() {
  const [rows, setRows] = useState<BankQ[]>([]);
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);
  const [retry, setRetry] = useState(0);
  useEffect(() => { let on = true; setBusy(true); setError(false); fetchDbQuestions(true).then((qs) => { if (on) setRows(qs.filter((q) => q.sourceType === "PYQ")); }).catch(() => { if (on) setError(true); }).finally(() => { if (on) setBusy(false); }); return () => { on = false; }; }, [retry]);
  return (
    <section className="mt-10">
      {error && <div className="mb-3 rounded-xl border border-[var(--color-champagne)] bg-[#FFF7D6] p-3 text-[.85rem] font-medium" role="status" aria-live="polite"><p>Published questions could not be reached. This does not mean there are no verified PYQs.</p>{rows.length > 0 && <p className="mt-1 font-semibold">Previously loaded questions remain visible and may be out of date.</p>}<button type="button" disabled={busy} onClick={() => setRetry((n) => n + 1)} className="btn-cream mt-2 !min-h-[40px] !px-4 !text-[.82rem] disabled:opacity-50">{busy ? "Retrying…" : "Retry verified PYQs"}</button></div>}
      {busy && rows.length > 0 && <p className="mb-2 text-[.82rem] font-medium" role="status" aria-live="polite">Refreshing verified questions; the previously loaded list remains visible until the request completes.</p>}
      {busy && rows.length > 0 && <p className="mb-2 text-[.82rem] font-medium" role="status" aria-live="polite">Refreshing current affairs; the previously loaded list remains visible until the request completes.</p>}
      {busy && !rows.length && <p className="mb-3 text-[.85rem] font-medium" role="status" aria-live="polite">Loading verified questions…</p>}
      {!rows.length && !error && !busy && <p className="text-[.82rem] font-medium text-[var(--color-toffee)]">No verified PYQs have been published here yet.</p>}
      {rows.length > 0 && <><h2 className="text-xl font-black text-[var(--color-cocoa)]">📜 Verified PYQs <span className="chip ml-1 !text-[.65rem]">LIVE FROM DATABASE</span></h2>
      <div className="mt-4 space-y-3">
        {rows.map((q, i) => (
          <details key={i} className="card-gold p-5">
            <summary className="cursor-pointer font-bold text-[var(--color-cocoasoft)]">{q.q} <span className="chip ml-1 !text-[.62rem]">{q.source}</span></summary>
            <ul className="mt-3 space-y-1.5 font-medium">{q.options.map((o, j) => <li key={j} className={j === q.answer ? "font-black text-[#3F6212]" : ""}>{String.fromCharCode(65 + j)}. {o}{j === q.answer ? " ✅" : ""}</li>)}</ul>
            <p className="mt-3 rounded-xl bg-[#FEF3C7]/80 p-3 font-medium"><strong className="font-black text-[var(--color-cocoa)]">Why:</strong> {q.why}</p>
          </details>
        ))}
      </div></>}
    </section>
  );
}

/* ---------- Tests: playable database mocks ---------- */
export function DbTestsSection() {
  const [tests, setTests] = useState<MockTest[]>([]);
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);
  const [retry, setRetry] = useState(0);
  useEffect(() => { let on = true; setBusy(true); setError(false); fetchDbTests().then((t) => { if (on) setTests(t); }).catch(() => { if (on) setError(true); }).finally(() => { if (on) setBusy(false); }); return () => { on = false; }; }, [retry]);
  return (
    <section className="mt-10">
      {error && <div className="mb-3 rounded-xl border border-[var(--color-champagne)] bg-[#FFF7D6] p-3 text-[.85rem] font-medium" role="status" aria-live="polite"><p>Published mock tests could not be reached. This does not mean there are no published tests.</p>{tests.length > 0 && <p className="mt-1 font-semibold">Previously loaded tests remain visible and may be out of date.</p>}<button type="button" disabled={busy} onClick={() => setRetry((n) => n + 1)} className="btn-cream mt-2 !min-h-[40px] !px-4 !text-[.82rem] disabled:opacity-50">{busy ? "Retrying…" : "Retry mock tests"}</button></div>}
      {busy && tests.length > 0 && <p className="mb-2 text-[.82rem] font-medium" role="status" aria-live="polite">Refreshing published tests; the previously loaded list remains visible until the request completes.</p>}
      {busy && !tests.length && <p className="mb-3 text-[.85rem] font-medium" role="status" aria-live="polite">Loading published mock tests…</p>}
      {!tests.length && !error && !busy && <p className="text-[.82rem] font-medium text-[var(--color-toffee)]">No published admin mock tests are available yet.</p>}
      {tests.length > 0 && <><h2 className="text-xl font-black text-[var(--color-cocoa)]">🆕 Admin Mock Tests <span className="chip ml-1 !text-[.65rem]">LIVE FROM DATABASE</span></h2>
      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
        {tests.map((t) => (
          <article key={t.slug} className="card-gold flex flex-col p-6">
            <div className="flex items-center gap-2"><span className="chip">{t.free ? "🎁 FREE" : "🔒 Premium"}</span><span className="chip">{t.exam}</span></div>
            <h3 className="mt-3 text-xl font-black text-[var(--color-cocoa)]">{t.title}</h3>
            <div className="mt-4 grid grid-cols-4 gap-2 text-center">
              {[["❓", t.questions.length + " Qs"], ["⏱", t.minutes + " min"], ["🏅", t.questions.length * t.marksPerQ + " marks"], ["➖", "−" + t.negative]].map(([i, v]) => (
                <div key={v} className="rounded-xl bg-[#FEF3C7]/80 p-2"><p>{i}</p><p className="text-[.82rem] font-black text-[var(--color-cocoa)]">{v}</p></div>
              ))}
            </div>
            <Link href={`/tests/live?slug=${encodeURIComponent(t.slug.replace(/^db-/, ""))}`} className="btn-gold mt-4 w-full">▶ Start This Test</Link>
          </article>
        ))}
      </div></>}
    </section>
  );
}

/* ---------- Current Affairs: published database items ---------- */
export function DbCurrentAffairs() {
  const [rows, setRows] = useState<DbRow[]>([]);
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);
  const [retry, setRetry] = useState(0);
  useEffect(() => { let on = true; setBusy(true); setError(false); dbPublishedStrict("current_affairs", { order: "ca_date", limit: 60 }).then((r) => { if (on) setRows(r.slice().reverse()); }).catch(() => { if (on) setError(true); }).finally(() => { if (on) setBusy(false); }); return () => { on = false; }; }, [retry]);
  return (
    <section className="mt-8">
      {error && <div className="mb-3 rounded-xl border border-[var(--color-champagne)] bg-[#FFF7D6] p-3 text-[.85rem] font-medium" role="status" aria-live="polite"><p>Current affairs could not be reached. This does not mean there are no published updates.</p>{rows.length > 0 && <p className="mt-1 font-semibold">Previously loaded updates remain visible and may be out of date.</p>}<button type="button" disabled={busy} onClick={() => setRetry((n) => n + 1)} className="btn-cream mt-2 !min-h-[40px] !px-4 !text-[.82rem] disabled:opacity-50">{busy ? "Retrying…" : "Retry current affairs"}</button></div>}
      {busy && !rows.length && <p className="mb-3 text-[.85rem] font-medium" role="status" aria-live="polite">Loading current affairs…</p>}
      {!rows.length && !error && !busy && <p className="text-[.82rem] font-medium text-[var(--color-toffee)]">No current-affairs updates have been published here yet.</p>}
      {rows.length > 0 && <><h2 className="text-xl font-black text-[var(--color-cocoa)]">📰 Latest Current Affairs <span className="chip ml-1 !text-[.65rem]">LIVE FROM DATABASE</span></h2>
      <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
        {rows.map((r) => (
          <article key={S(r.id)} className="card-gold p-5">
            <div className="flex flex-wrap items-center gap-2"><span className="chip !text-[.68rem]">{S(r.category)}</span><span className="text-[.75rem] font-bold text-[var(--color-toffee)]">{fmt(r.ca_date)}</span></div>
            <h3 className="mt-2 font-black leading-snug text-[var(--color-cocoa)]">{S(r.title_en)}</h3>
            {r.title_bn ? <p className="text-[.85rem] font-bold text-[var(--color-toffee)]">{S(r.title_bn)}</p> : null}
            {Array.isArray(r.points_en) && (r.points_en as unknown[]).length > 0 && <ul className="mt-2 list-disc space-y-1.5 pl-5 font-medium">{(r.points_en as unknown[]).map((p, i) => <li key={i}>{S(p)}</li>)}</ul>}
            {r.why_en ? <p className="mt-3 rounded-xl bg-[#FEF3C7]/80 p-3 font-medium"><strong className="font-black text-[var(--color-cocoa)]">Why it matters:</strong> {S(r.why_en)}</p> : null}
            {r.source_url && S(r.source_url) !== "DRAFT-NO-SOURCE" ? <p className="mt-3 text-[.8rem] font-bold">🔗 <a href={S(r.source_url)} target="_blank" rel="noopener noreferrer" className="underline">{S(r.source_name, "Official source")}</a></p> : null}
          </article>
        ))}
      </div></>}
    </section>
  );
}

/* ---------- Exam Hub extras (STEP 20): live notices, tests & PYQs of one exam.
   Used by BOTH the seed Exam Hubs and the full database Exam Hub — renders
   only the sections that actually have published database content. ---------- */
export function DbExamExtras({ slug }: { slug: string }) {
  const [hub, setHub] = useState<ExamHubData | null>(null);
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);
  const [retry, setRetry] = useState(0);
  useEffect(() => { let on = true; setBusy(true); setError(false); fetchExamHubData(slug, true).then((h) => { if (on) setHub(h); }).catch(() => { if (on) setError(true); }).finally(() => { if (on) setBusy(false); }); return () => { on = false; }; }, [slug, retry]);
  if (!hub) {
    if (!error && !busy) return null;
    if (error) return <section className="mt-8 rounded-xl border border-[var(--color-champagne)] bg-[#FFF7D6] p-4 text-[.85rem] font-medium" role="status" aria-live="polite"><p>Live exam additions could not be reached. This does not mean there are no published updates or questions for this exam.</p>{hub && <p className="mt-1 font-semibold">Previously loaded exam additions remain visible and may be out of date.</p>}<button type="button" disabled={busy} onClick={() => setRetry((n) => n + 1)} className="btn-cream mt-2 !min-h-[40px] !px-4 !text-[.82rem] disabled:opacity-50">{busy ? "Retrying…" : "Retry exam updates"}</button></section>;
    return <p className="mt-3 text-[.85rem] font-medium" role="status" aria-live="polite">Loading exam updates…</p>;
  }
  return (
    <>
      {error && <section className="mt-8 rounded-xl border border-[var(--color-champagne)] bg-[#FFF7D6] p-4 text-[.85rem] font-medium" role="status" aria-live="polite"><p>Live exam additions could not be reached. This does not mean there are no published updates or questions for this exam.</p>{hub && <p className="mt-1 font-semibold">Previously loaded exam additions remain visible and may be out of date.</p>}<button type="button" disabled={busy} onClick={() => setRetry((n) => n + 1)} className="btn-cream mt-2 !min-h-[40px] !px-4 !text-[.82rem] disabled:opacity-50">{busy ? "Retrying…" : "Retry exam updates"}</button></section>}
      {busy && hub && <p className="mt-2 text-[.82rem] font-medium" role="status" aria-live="polite">Refreshing exam additions; previously loaded information remains visible until the request completes.</p>}
      {busy && !hub && <p className="mt-3 text-[.85rem] font-medium" role="status" aria-live="polite">Loading exam updates…</p>}
      {hub && !hub.notices.length && !hub.tests.length && !hub.pyqs.length && !error && <p className="mt-3 text-[.82rem] font-medium text-[var(--color-toffee)]">No additional notices, mock tests or PYQs have been published for this exam yet.</p>}
      {hub.notices.length > 0 && (
        <section className="mt-8">
          <h2 className="text-xl font-black text-[var(--color-cocoa)]">📢 Official Updates for This Exam <span className="chip ml-1 !text-[.65rem]">VERIFIED · LIVE</span></h2>
          <div className="mt-4 space-y-3">
            {hub.notices.map((r) => (
              <article key={S(r.id)} className="card-gold p-5">
                <div className="flex flex-wrap items-center gap-2"><span className="chip !text-[.68rem]">{S(r.post_type, "Notification")}</span>{r.published_date ? <span className="text-[.75rem] font-bold text-[var(--color-toffee)]">Published {fmt(r.published_date)}</span> : null}{r.last_verified_at ? <span className="text-[.75rem] font-bold text-[var(--color-toffee)]">· Verified {fmt(r.last_verified_at)}</span> : null}</div>
                <h3 className="mt-2 font-black leading-snug text-[var(--color-cocoa)]">{S(r.title_en)}</h3>
                {r.body_en ? <p className="mt-1 font-medium">{S(r.body_en)}</p> : null}
                <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[.85rem] font-medium">
                  {r.vacancy ? <span>👥 {S(r.vacancy)} vacancies</span> : null}
                  {r.apply_last ? <span>🔴 Apply by <strong className="text-[var(--color-cocoa)]">{fmt(r.apply_last)}</strong></span> : null}
                  {r.exam_date ? <span>📝 Exam {fmt(r.exam_date)}</span> : null}
                  {r.source_url && S(r.source_url) !== "DRAFT-NO-SOURCE" ? <a href={S(r.source_url)} target="_blank" rel="noopener noreferrer" className="font-black text-[var(--color-bronze)] underline">🔗 Official source</a> : null}
                </p>
              </article>
            ))}
          </div>
        </section>
      )}
      {hub.tests.length > 0 && (
        <section className="mt-8">
          <h2 className="text-xl font-black text-[var(--color-cocoa)]">🏆 Mock Tests for This Exam <span className="chip ml-1 !text-[.65rem]">LIVE FROM DATABASE</span></h2>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {hub.tests.map((t) => (
              <article key={t.slug} className="card-gold flex flex-col p-5">
                <div className="flex gap-2"><span className="chip">{t.free ? "🎁 FREE" : "🔒 Premium"}</span><span className="chip">{t.count} Qs · {t.minutes} min</span></div>
                <h3 className="mt-2 font-black leading-snug text-[var(--color-cocoa)]">{t.title}</h3>
                <Link href={`/tests/live?slug=${encodeURIComponent(t.slug)}`} className="btn-gold mt-4 !min-h-[46px]">▶ Start Test</Link>
              </article>
            ))}
          </div>
        </section>
      )}
      {hub.pyqs.length > 0 && (
        <section className="mt-8">
          <h2 className="text-xl font-black text-[var(--color-cocoa)]">📜 Verified Previous-Year Questions <span className="chip ml-1 !text-[.65rem]">{hub.pyqs.length} LIVE</span></h2>
          <div className="mt-4 space-y-3">
            {hub.pyqs.map((q, i) => (
              <details key={i} className="card-gold p-5">
                <summary className="cursor-pointer font-bold text-[var(--color-cocoasoft)]">{q.q} <span className="chip ml-1 !text-[.62rem]">{q.source}</span></summary>
                <ul className="mt-3 space-y-1.5 font-medium">{q.options.map((o, j) => <li key={j} className={j === q.answer ? "font-black text-[#3F6212]" : ""}>{String.fromCharCode(65 + j)}. {o}{j === q.answer ? " ✅" : ""}</li>)}</ul>
                <p className="mt-3 rounded-xl bg-[#FEF3C7]/80 p-3 font-medium"><strong className="font-black text-[var(--color-cocoa)]">Why:</strong> {q.why}</p>
              </details>
            ))}
          </div>
        </section>
      )}
    </>
  );
}

/* ---------- STEP 28: Owner-uploaded resources (PDFs/images from Admin) ---------- */
export function DbResources() {
  const [rows, setRows] = useState<ResourceRow[]>([]);
  const [loadError, setLoadError] = useState(false);
  const [busy, setBusy] = useState(false);
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    let on = true;
    setLoadError(false);
    setBusy(true);
    fetchPublishedResources().then((items) => { if (on) setRows(items); }).catch(() => { if (on) setLoadError(true); }).finally(() => { if (on) setBusy(false); });
    return () => { on = false; };
  }, [retry]);
  if (loadError && !rows.length) return <section className="card-gold mt-10 p-5" role="status" aria-live="polite"><h2 className="font-black text-[var(--color-cocoa)]">Owner-uploaded resources could not be reached.</h2><p className="mt-1 font-medium">A request failed. This does not mean there are no published files. Retry to check again.</p><button type="button" disabled={busy} onClick={() => setRetry((n) => n + 1)} className="btn-gold mt-3 !min-h-[44px] disabled:opacity-50">{busy ? "Retrying…" : "↻ Retry resources"}</button></section>;
  if (!rows.length && !loadError && busy) return <p className="mt-10 text-[.85rem] font-medium" role="status" aria-live="polite">Loading owner-uploaded resources…</p>;
  if (!rows.length && !loadError) return <p className="mt-10 text-[.82rem] font-medium text-[var(--color-toffee)]">No owner-uploaded resources are currently published.</p>;
  return (
    <section className="mt-10">
      {busy && rows.length > 0 && <p className="mb-2 text-[.82rem] font-medium" role="status" aria-live="polite">Refreshing owner-uploaded files; previously loaded files remain visible until the request completes.</p>}
      {loadError && <div className="mb-3 rounded-xl border border-[var(--color-champagne)] bg-[#FFF7D6] p-3 text-[.85rem] font-medium" role="status" aria-live="polite"><p>Resource refresh failed. Previously loaded files remain visible and may be out of date.</p><button type="button" disabled={busy} onClick={() => setRetry((n) => n + 1)} className="btn-cream mt-2 !min-h-[40px] disabled:opacity-50">{busy ? "Retrying…" : "Retry resources"}</button></div>}
      <span className="chip">📥 From Your Apexia Desk · Owner Uploads</span>
      <h2 className="mt-3 text-2xl font-black text-[var(--color-cocoa)]">Notes & Files <span className="gold-text">Uploaded For You</span></h2>
      <p className="mt-2 max-w-2xl font-medium">Fresh PDFs and images added directly by the Apexia team from the Admin Desk — download and study anywhere.</p>
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {rows.map((r) => (
          <a key={r.id ?? r.file_url} href={r.file_url} target="_blank" rel="noreferrer" className="card-gold block p-4">
            <span className="chip !text-[.65rem]">{r.file_kind}{r.is_premium ? " · 👑 Premium" : " · FREE"}</span>
            <span className="mt-2 block font-black leading-tight text-[var(--color-cocoa)]">{r.title}</span>
            {r.description && <span className="mt-1 block text-[.85rem] font-medium">{r.description}</span>}
            {r.subject && <span className="mt-1 block text-[.75rem] font-bold text-[var(--color-toffee)]">{r.subject}</span>}
            <span className="mt-2 block text-[.85rem] font-black text-[var(--color-bronze)]">⬇ Open / Download</span>
          </a>
        ))}
      </div>
    </section>
  );
}
