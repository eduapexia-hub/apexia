"use client";
/* Apexia Admin · Content Editors (STEP 15).
   Full add / edit / delete for Exams, Subjects→Chapters→Lessons, Questions,
   Tests (+question attach), Notifications (source-blocked) and Current Affairs.
   All writes travel through lib/bridge with the owner's session; Postgres RLS
   owner-write policies are the real gate. Every result is reported honestly. */
import { useCallback, useEffect, useRef, useState } from "react";
import { dbList, dbInsert, dbUpdate, dbDelete, getOwnerSession, uploadResourceFile, deleteResourceFile, type DbRow } from "@/lib/bridge";
import { getSupabase } from "@/lib/supabase";

type F = Record<string, string>;
const INP = "mt-1 w-full rounded-xl border border-[var(--color-champagne)] bg-[#FFFDF5] px-3.5 py-2.5 font-medium outline-none";
const LBL = "font-black text-[var(--color-cocoa)] text-[.88rem]";

function Txt({ label, f, k, set, type = "text", ph }: { label: string; f: F; k: string; set: (f: F) => void; type?: string; ph?: string }) {
  return <div><label className={LBL}>{label}</label><input type={type} value={f[k] ?? ""} placeholder={ph} onChange={(e) => set({ ...f, [k]: e.target.value })} className={INP} /></div>;
}
function Area({ label, f, k, set, rows = 3, ph }: { label: string; f: F; k: string; set: (f: F) => void; rows?: number; ph?: string }) {
  return <div><label className={LBL}>{label}</label><textarea value={f[k] ?? ""} rows={rows} placeholder={ph} onChange={(e) => set({ ...f, [k]: e.target.value })} className={INP} /></div>;
}
function Sel({ label, v, set, options }: { label: string; v: string; set: (v: string) => void; options: [string, string][] }) {
  return <div><label className={LBL}>{label}</label><select value={v} onChange={(e) => set(e.target.value)} className={INP}>{options.map(([val, lab]) => <option key={val} value={val}>{lab}</option>)}</select></div>;
}
function StatusSel({ f, set }: { f: F; set: (f: F) => void }) {
  return <Sel label="Status (draft = hidden, published = live)" v={f.status ?? "draft"} set={(v) => set({ ...f, status: v })} options={[["draft", "📝 Draft"], ["published", "🟢 Published"], ["archived", "🗄️ Archived"]]} />;
}
function Msg({ m }: { m: string }) {
  if (!m) return null;
  return <p role="status" aria-live="polite" className={`mt-3 rounded-xl px-4 py-2.5 font-bold ${m.startsWith("❌") || m.startsWith("⚠️") ? "bg-[#FFF1E6] text-[#9A3412]" : "bg-[#F7FEE7] text-[#3F6212]"}`}>{m}</p>;
}
function LoadRetry({ message, onRetry }: { message: string; onRetry: () => void }) {
  const retryAction = useActionLock();
  if (!message) return null;
  return <div role="alert" aria-live="assertive" className="mt-3 rounded-xl border border-[#F59E0B] bg-[#FFF7E0] p-3"><p className="text-sm font-bold">{message}</p><button onClick={() => void retryAction.run(onRetry)} disabled={retryAction.busy} className="btn-cream mt-2 !min-h-[38px]">{retryAction.busy ? "⏳ Retrying…" : "↻ Retry loading"}</button></div>;
}
function EmptyNotice({ empty, label }: { empty: boolean; label: string }) {
  return empty ? <p role="status" className="mt-2 text-sm font-medium text-[var(--color-toffee)]">No {label} found yet.</p> : null;
}
function ListHead({ title, n, onNew }: { title: string; n: number; onNew: () => void }) {
  return <div className="flex flex-wrap items-center gap-3"><h3 className="font-black text-[var(--color-cocoa)]">{title} <span className="text-[.8rem] text-[var(--color-toffee)]">({n})</span></h3><button onClick={onNew} className="btn-gold ml-auto !min-h-[40px] !px-4 !text-[.82rem]">➕ New</button></div>;
}
function useActionLock() {
  const lock = useRef(false);
  const [busy, setBusy] = useState(false);
  const run = useCallback(async (action: () => unknown | Promise<unknown>) => {
    if (lock.current) return;
    lock.current = true;
    setBusy(true);
    try { await action(); }
    finally { lock.current = false; setBusy(false); }
  }, []);
  return { busy, run };
}
function RowItem({ title, sub, status, onEdit, onDel }: { title: string; sub?: string; status?: string; onEdit: () => void; onDel: () => unknown | Promise<unknown> }) {
  const deleteAction = useActionLock();
  const handleDelete = () => {
    if (window.confirm(`Delete "${title}" permanently from the database?`)) void deleteAction.run(onDel);
  };
  return (
    <div className="flex flex-wrap items-center gap-2 rounded-xl border border-[var(--color-champagne)] bg-[#FFFDF5] px-3.5 py-2.5">
      <span className="min-w-[180px] flex-1"><span className="block text-[.9rem] font-bold text-[var(--color-cocoasoft)]">{title}</span>{sub && <span className="block text-[.75rem] font-medium text-[var(--color-toffee)]">{sub}</span>}</span>
      {status && <span className="chip !text-[.65rem]">{status === "published" ? "🟢 Published" : status === "archived" ? "🗄️ Archived" : "📝 Draft"}</span>}
      <button onClick={onEdit} disabled={deleteAction.busy} className="btn-cream !min-h-[36px] !px-3 !text-[.78rem]">✏️ Edit</button>
      <button onClick={handleDelete} disabled={deleteAction.busy} aria-label={deleteAction.busy ? `Deleting ${title}` : `Delete ${title}`} className="btn-cream !min-h-[36px] !px-3 !text-[.78rem]">{deleteAction.busy ? "⏳" : "🗑️"}</button>
    </div>
  );
}
const nil = (v: string) => (v === "" ? null : v);
const today = () => new Date().toISOString().slice(0, 10);
/** Minimal CSV parser (quotes + commas) for bulk question import. */
function parseCsv(text: string): string[][] {
  const rows: string[][] = []; let row: string[] = []; let cell = ""; let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) { if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else quoted = false; } else cell += c; }
    else if (c === '"') quoted = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") { if (c === "\r" && text[i + 1] === "\n") i++; row.push(cell); cell = ""; if (row.some((x) => x.trim())) rows.push(row); row = []; }
    else cell += c;
  }
  row.push(cell); if (row.some((x) => x.trim())) rows.push(row);
  return rows;
}

/* ============ EXAMS ============ */
function ExamsEditor() {
  const [rows, setRows] = useState<DbRow[]>([]); const [fams, setFams] = useState<DbRow[]>([]);
  const [f, setF] = useState<F>({ status: "draft" }); const [id, setId] = useState<string | null>(null); const [msg, setMsg] = useState(""); const [loadError, setLoadError] = useState(""); const [loaded, setLoaded] = useState(false);
  const load = useCallback(async () => { const [a, b] = await Promise.all([dbList("exams", { order: "name_en" }), dbList("exam_families", { order: "sort" })]); const errors = [a, b].filter((r) => !r.ok).map((r) => r.error ?? "database request failed"); setLoadError(errors.length ? `Could not load exam editor lists: ${errors.join("; ")}` : ""); if (a.ok) setRows(a.data ?? []); if (b.ok) setFams(b.data ?? []); setLoaded(true); }, []);
  useEffect(() => { void load(); }, [load]);
  const edit = (r: DbRow) => { setId(String(r.id)); setF({ slug: String(r.slug ?? ""), name_en: String(r.name_en ?? ""), name_bn: String(r.name_bn ?? ""), family_id: String(r.family_id ?? ""), body: String(r.body ?? ""), qualification: String(r.qualification ?? ""), exam_type: String(r.exam_type ?? "FULL_PREP"), in_short_en: String(r.in_short_en ?? ""), status: String(r.status ?? "draft"), source_url: String(r.source_url ?? ""), notification_no: String(r.notification_no ?? ""), published_date: String(r.published_date ?? ""), last_verified_at: String(r.last_verified_at ?? "") }); };
  const saveAction = useActionLock();
  const save = async () => {
    if (!f.slug || !f.name_en) { setMsg("❌ Slug and Exam name are required."); return; }
    const row: DbRow = { slug: f.slug.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-"), name_en: f.name_en, name_bn: nil(f.name_bn ?? ""), family_id: nil(f.family_id ?? ""), body: nil(f.body ?? ""), qualification: nil(f.qualification ?? ""), exam_type: f.exam_type || "FULL_PREP", in_short_en: nil(f.in_short_en ?? ""), status: f.status || "draft", source_url: nil(f.source_url ?? ""), notification_no: nil(f.notification_no ?? ""), published_date: nil(f.published_date ?? ""), last_verified_at: nil(f.last_verified_at ?? "") };
    const r = id ? await dbUpdate("exams", id, row) : await dbInsert("exams", row);
    setMsg(r.ok ? `✅ Exam ${id ? "updated" : "added"} in the live database.` : `❌ Database rejected it: ${r.error}`);
    if (r.ok) { setId(null); setF({ status: "draft" }); void load(); }
  };
  return (
    <div className="card-gold mt-5 p-6">
      <ListHead title="🏛️ Exams in Database" n={rows.length} onNew={() => { setId(null); setF({ status: "draft" }); }} />
      <LoadRetry message={loadError} onRetry={() => void load()} />
      <div className="mt-3 space-y-1.5 max-h-[300px] overflow-auto pr-1">{rows.map((r) => <RowItem key={String(r.id)} title={String(r.name_en)} sub={String(r.slug)} status={String(r.status)} onEdit={() => edit(r)} onDel={async () => { const d = await dbDelete("exams", String(r.id)); setMsg(d.ok ? "🗑️ Deleted." : `❌ ${d.error}`); void load(); }} />)}</div>
      <EmptyNotice empty={loaded && rows.length === 0 && !loadError} label="exams" />
      <div className="mt-5 grid gap-3 md:grid-cols-2">
        <Txt label="Slug (auto web address)" f={f} k="slug" set={setF} ph="wb-police-constable" />
        <Txt label="Exam name (English) *" f={f} k="name_en" set={setF} />
        <Txt label="নাম (Bengali)" f={f} k="name_bn" set={setF} />
        <Sel label="Family" v={f.family_id ?? ""} set={(v) => setF({ ...f, family_id: v })} options={[["", "— choose family —"], ...fams.map((x) => [String(x.id), String(x.title_en)] as [string, string])]} />
        <Txt label="Recruiting body" f={f} k="body" set={setF} ph="West Bengal Police Recruitment Board" />
        <Txt label="Qualification" f={f} k="qualification" set={setF} />
        <Sel label="Preparation type" v={f.exam_type ?? "FULL_PREP"} set={(v) => setF({ ...f, exam_type: v })} options={[["FULL_PREP", "🎓 Full Preparation"], ["SCREENING_PREP", "📋 Screening + Guidance"], ["INFO_ONLY", "ℹ️ Info Only"]]} />
        <StatusSel f={f} set={setF} />
      </div>
      <div className="mt-3"><Area label="IN-SHORT (simple summary students read first)" f={f} k="in_short_en" set={setF} rows={2} /></div>
      <div className="mt-3 grid gap-3 md:grid-cols-3">
        <Txt label="Official source URL" f={f} k="source_url" set={setF} ph="https://…" />
        <Txt label="Notification no." f={f} k="notification_no" set={setF} />
        <Txt label="Last verified" f={f} k="last_verified_at" set={setF} type="date" />
      </div>
      <p className="mt-2 text-[.82rem] font-medium text-[var(--color-toffee)]">Honesty rule: only mark Published when the official facts above are verified from the source. Directory exams may stay Published with source fields empty — never invent dates or vacancies.</p>
      <button onClick={() => void saveAction.run(save)} disabled={saveAction.busy} className="btn-gold mt-4">{id ? "💾 Update Exam" : "➕ Add Exam to Database"}</button>
      <Msg m={msg} />
    </div>
  );
}

/* ============ LESSONS (subjects → chapters → lessons) ============ */
function LessonsEditor() {
  const [subs, setSubs] = useState<DbRow[]>([]); const [chas, setChas] = useState<DbRow[]>([]); const [less, setLess] = useState<DbRow[]>([]);
  const [subId, setSubId] = useState(""); const [chaId, setChaId] = useState("");
  const [sf, setSf] = useState<F>({}); const [cf, setCf] = useState<F>({});
  const [f, setF] = useState<F>({ status: "draft", is_free: "yes" }); const [id, setId] = useState<string | null>(null); const [msg, setMsg] = useState(""); const [subjectLoadError, setSubjectLoadError] = useState(""); const [chapterLoadError, setChapterLoadError] = useState(""); const [lessonLoadError, setLessonLoadError] = useState(""); const [loaded, setLoaded] = useState(false); const [lessonsLoaded, setLessonsLoaded] = useState(false);
  const selectionRef = useRef({ subjectId: "", chapterId: "" });
  const chapterRequestRef = useRef(0);
  const lessonRequestRef = useRef(0);
  const changeSubject = (value: string) => { selectionRef.current = { subjectId: value, chapterId: "" }; setSubId(value); setChaId(""); };
  const changeChapter = (value: string) => { selectionRef.current = { ...selectionRef.current, chapterId: value }; setChaId(value); };
  const loadSubs = useCallback(async () => { const r = await dbList("subjects", { order: "sort" }); if (r.ok) { setSubs(r.data ?? []); setSubjectLoadError(""); } else setSubjectLoadError(`Could not load subjects: ${r.error ?? "database request failed"}`); setLoaded(true); }, []);
  useEffect(() => { void loadSubs(); }, [loadSubs]);
  useEffect(() => {
    let active = true;
    const requestId = ++chapterRequestRef.current;
    setChaId(""); setChas([]); setLess([]); setLessonsLoaded(false); setChapterLoadError(""); setLessonLoadError("");
    if (!subId) return () => { active = false; chapterRequestRef.current++; };
    void dbList("chapters", { eq: ["subject_id", subId], order: "sort" }).then((r) => {
      if (!active || requestId !== chapterRequestRef.current) return;
      if (r.ok) { setChas(r.data ?? []); setChapterLoadError(""); }
      else setChapterLoadError(`Could not load chapters: ${r.error ?? "database request failed"}`);
    }).catch((error) => {
      if (active && requestId === chapterRequestRef.current) setChapterLoadError(`Could not load chapters: ${error instanceof Error ? error.message : "request failed"}`);
    });
    return () => { active = false; chapterRequestRef.current++; };
  }, [subId]);
  useEffect(() => {
    let active = true;
    const requestId = ++lessonRequestRef.current;
    if (!chaId) { setLess([]); setLessonsLoaded(false); setLessonLoadError(""); return () => { active = false; lessonRequestRef.current++; }; }
    setLess([]); setLessonsLoaded(false); setLessonLoadError("");
    void dbList("lessons", { eq: ["chapter_id", chaId], order: "sort" }).then((r) => {
      if (!active || requestId !== lessonRequestRef.current) return;
      if (r.ok) { setLess(r.data ?? []); setLessonLoadError(""); }
      else setLessonLoadError(`Could not load lessons: ${r.error ?? "database request failed"}`);
      setLessonsLoaded(true);
    }).catch((error) => {
      if (!active || requestId !== lessonRequestRef.current) return;
      setLessonLoadError(`Could not load lessons: ${error instanceof Error ? error.message : "request failed"}`);
      setLessonsLoaded(true);
    });
    return () => { active = false; lessonRequestRef.current++; };
  }, [chaId]);
  const retryLoad = async () => {
    const requestedSubjectId = selectionRef.current.subjectId;
    const requestedChapterId = selectionRef.current.chapterId;
    await loadSubs();
    if (selectionRef.current.subjectId !== requestedSubjectId) return;
    if (requestedSubjectId) {
      const requestId = ++chapterRequestRef.current;
      const r = await dbList("chapters", { eq: ["subject_id", requestedSubjectId], order: "sort" });
      if (requestId !== chapterRequestRef.current || selectionRef.current.subjectId !== requestedSubjectId) return;
      if (r.ok) { setChas(r.data ?? []); setChapterLoadError(""); }
      else setChapterLoadError(`Could not load chapters: ${r.error ?? "database request failed"}`);
    }
    if (requestedChapterId) {
      const requestId = ++lessonRequestRef.current;
      const r = await dbList("lessons", { eq: ["chapter_id", requestedChapterId], order: "sort" });
      if (requestId !== lessonRequestRef.current || selectionRef.current.subjectId !== requestedSubjectId || selectionRef.current.chapterId !== requestedChapterId) return;
      if (r.ok) { setLess(r.data ?? []); setLessonLoadError(""); }
      else setLessonLoadError(`Could not load lessons: ${r.error ?? "database request failed"}`);
      setLessonsLoaded(true);
    }
  };
  const addSubjectAction = useActionLock();
  const addChapterAction = useActionLock();
  const addSubject = async () => { if (!sf.slug || !sf.name_en) { setMsg("❌ Subject needs slug + name."); return; } const r = await dbInsert("subjects", { slug: sf.slug.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-"), name_en: sf.name_en, name_bn: nil(sf.name_bn ?? ""), icon: nil(sf.icon ?? ""), tagline_en: nil(sf.tagline_en ?? "") }); setMsg(r.ok ? "✅ Subject added." : `❌ ${r.error}`); if (r.ok) { setSf({}); void loadSubs(); } };
  const addChapter = async () => { if (!subId || !cf.slug || !cf.title_en) { setMsg("❌ Pick a subject; chapter needs slug + title."); return; } const r = await dbInsert("chapters", { subject_id: subId, slug: cf.slug.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-"), title_en: cf.title_en }); setMsg(r.ok ? "✅ Chapter added." : `❌ ${r.error}`); if (r.ok) { setCf({}); setChaId(""); } };
  const edit = (r: DbRow) => { setId(String(r.id)); setF({ slug: String(r.slug ?? ""), title_en: String(r.title_en ?? ""), title_bn: String(r.title_bn ?? ""), title_hi: String(r.title_hi ?? ""), in_short_en: String(r.in_short_en ?? ""), in_short_bn: String(r.in_short_bn ?? ""), in_short_hi: String(r.in_short_hi ?? ""), body_en: String(r.body_en ?? ""), body_bn: String(r.body_bn ?? ""), body_hi: String(r.body_hi ?? ""), is_free: r.is_free === false ? "no" : "yes", mins: String(r.mins ?? 10), status: String(r.status ?? "draft") }); };
  const saveAction = useActionLock();
  const save = async () => {
    if (!chaId || !f.slug || !f.title_en) { setMsg("❌ Pick subject + chapter; lesson needs slug + title."); return; }
    const row: DbRow = { chapter_id: chaId, slug: f.slug.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-"), title_en: f.title_en, title_bn: nil(f.title_bn ?? ""), title_hi: nil(f.title_hi ?? ""), in_short_en: nil(f.in_short_en ?? ""), in_short_bn: nil(f.in_short_bn ?? ""), in_short_hi: nil(f.in_short_hi ?? ""), body_en: nil(f.body_en ?? ""), body_bn: nil(f.body_bn ?? ""), body_hi: nil(f.body_hi ?? ""), is_free: f.is_free !== "no", mins: Number(f.mins || 10), status: f.status || "draft" };
    const r = id ? await dbUpdate("lessons", id, row) : await dbInsert("lessons", row);
    setMsg(r.ok ? `✅ Lesson ${id ? "updated" : "added"}.` : `❌ ${r.error}`);
    if (r.ok) { setId(null); setF({ status: "draft", is_free: "yes" }); const l = await dbList("lessons", { eq: ["chapter_id", chaId], order: "sort" }); if (l.ok) setLess(l.data ?? []); }
  };
  return (
    <div className="card-gold mt-5 p-6">
      <h3 className="font-black text-[var(--color-cocoa)]">📚 Subjects → Chapters → Lessons</h3>
      <LoadRetry message={[subjectLoadError, chapterLoadError, lessonLoadError].filter(Boolean).join(" ")} onRetry={() => void retryLoad()} />
      <div className="mt-3 grid gap-3 md:grid-cols-2">
        <Sel label="1 · Subject" v={subId} set={changeSubject} options={[["", "— choose subject —"], ...subs.map((x) => [String(x.id), `${String(x.icon ?? "📘")} ${String(x.name_en)}`] as [string, string])]} />
        <Sel label="2 · Chapter" v={chaId} set={changeChapter} options={[["", subId ? "— choose chapter —" : "pick a subject first"], ...chas.map((x) => [String(x.id), String(x.title_en)] as [string, string])]} />
      </div>
      <div className="mt-3 grid gap-3 rounded-2xl bg-[#FEF3C7]/60 p-4 md:grid-cols-4">
        <Txt label="New subject slug" f={sf} k="slug" set={setSf} ph="mathematics" /><Txt label="New subject name" f={sf} k="name_en" set={setSf} /><Txt label="Icon" f={sf} k="icon" set={setSf} ph="🔢" /><div className="flex items-end"><button onClick={() => void addSubjectAction.run(addSubject)} disabled={addSubjectAction.busy} className="btn-cream !min-h-[44px] w-full">➕ Add Subject</button></div>
        <Txt label="New chapter slug" f={cf} k="slug" set={setCf} ph="percentage" /><Txt label="New chapter title" f={cf} k="title_en" set={setCf} /><div className="flex items-end md:col-span-2"><button onClick={() => void addChapterAction.run(addChapter)} disabled={addChapterAction.busy} className="btn-cream !min-h-[44px] w-full">➕ Add Chapter to selected Subject</button></div>
      </div>
      <div className="mt-4 space-y-1.5 max-h-[260px] overflow-auto pr-1">{less.map((r) => <RowItem key={String(r.id)} title={String(r.title_en)} sub={`${String(r.slug)} · ${r.is_free === false ? "🔒 Premium" : "FREE"} · ${String(r.mins ?? 10)} min`} status={String(r.status)} onEdit={() => edit(r)} onDel={async () => { const d = await dbDelete("lessons", String(r.id)); setMsg(d.ok ? "🗑️ Deleted." : `❌ ${d.error}`); const l = await dbList("lessons", { eq: ["chapter_id", chaId], order: "sort" }); if (l.ok) setLess(l.data ?? []); }} />)}</div>
      <EmptyNotice empty={lessonsLoaded && less.length === 0 && !lessonLoadError && Boolean(chaId)} label="lessons in this chapter" />
      <div className="mt-5 grid gap-3 md:grid-cols-2">
        <Txt label="Lesson slug *" f={f} k="slug" set={setF} /><Txt label="Title (English) *" f={f} k="title_en" set={setF} />
        <Txt label="শিরোনাম (Bengali)" f={f} k="title_bn" set={setF} /><Txt label="शीर्षक (Hindi)" f={f} k="title_hi" set={setF} />
        <Sel label="Access" v={f.is_free ?? "yes"} set={(v) => setF({ ...f, is_free: v })} options={[["yes", "🆓 Free for everyone"], ["no", "🔒 Premium"]]} />
        <div className="grid grid-cols-2 gap-3"><Txt label="Minutes" f={f} k="mins" set={setF} type="number" /><div><StatusSel f={f} set={setF} /></div></div>
      </div>
      <div className="mt-3"><Area label="IN-SHORT — the 30-second summary (simplest words)" f={f} k="in_short_en" set={setF} rows={2} /></div>
      <div className="mt-3"><Area label="Lesson body (sections, tricks, examples — plain text or JSON)" f={f} k="body_en" set={setF} rows={6} ph={"Write like a friend teaching. Short lines win."} /></div>
      <details className="mt-3 rounded-2xl bg-[#FEF3C7]/60 p-4">
        <summary className="cursor-pointer font-black text-[var(--color-cocoa)]">✍️ বাংলা সংস্করণ (IN-SHORT + full lesson in Bengali)</summary>
        <div className="mt-3"><Area label="IN-SHORT (বাংলা)" f={f} k="in_short_bn" set={setF} rows={2} /></div>
        <div className="mt-3"><Area label="পাঠ (Bengali body)" f={f} k="body_bn" set={setF} rows={5} /></div>
      </details>
      <details className="mt-3 rounded-2xl bg-[#FEF3C7]/60 p-4">
        <summary className="cursor-pointer font-black text-[var(--color-cocoa)]">✍️ हिन्दी संस्करण (IN-SHORT + full lesson in Hindi)</summary>
        <div className="mt-3"><Area label="IN-SHORT (हिन्दी)" f={f} k="in_short_hi" set={setF} rows={2} /></div>
        <div className="mt-3"><Area label="पाठ (Hindi body)" f={f} k="body_hi" set={setF} rows={5} /></div>
      </details>
      <button onClick={() => void saveAction.run(save)} disabled={saveAction.busy} className="btn-gold mt-4">{id ? "💾 Update Lesson" : "➕ Add Lesson to Database"}</button>
      <p className="mt-2 text-[.82rem] font-medium text-[var(--color-toffee)]">Lessons saved here live in the database library now; the public lesson player switches to database reading in the next wiring step — seed lessons on the site are untouched.</p>
      <Msg m={msg} />
    </div>
  );
}

/* ============ QUESTIONS ============ */
function QuestionsEditor() {
  const [rows, setRows] = useState<DbRow[]>([]); const [subs, setSubs] = useState<DbRow[]>([]); const [examsDb, setExamsDb] = useState<DbRow[]>([]);
  const [f, setF] = useState<F>({ status: "draft", source_type: "ORIGINAL", difficulty: "1", answer_idx: "0" }); const [id, setId] = useState<string | null>(null); const [msg, setMsg] = useState(""); const [loadError, setLoadError] = useState(""); const [loaded, setLoaded] = useState(false);
  const [csv, setCsv] = useState(""); const [csvStatus, setCsvStatus] = useState("draft");
  const importAction = useActionLock();
  const bulkImport = async () => {
    const parsed = parseCsv(csv);
    if (parsed.length < 2) { setMsg("❌ Paste CSV with a header row + at least one question row."); return; }
    const head = parsed[0].map((h) => h.trim().toLowerCase());
    const gi = (name: string, fb: number) => { const i = head.indexOf(name); return i >= 0 ? i : fb; };
    const iq = gi("question", 0), io1 = gi("option1", 1), io2 = gi("option2", 2), io3 = gi("option3", 3), io4 = gi("option4", 4), ia = gi("answer", 5), iw = gi("why", 6), it = gi("topic", 7), idf = gi("difficulty", 8), isub = gi("subject", 9);
    let ok = 0; const failedRows: string[][] = []; const errs: string[] = [];
    for (let r = 1; r < parsed.length; r++) {
      const c = parsed[r]; const q = (c[iq] ?? "").trim(); const opts = [c[io1], c[io2], c[io3], c[io4]].map((x) => (x ?? "").trim()); const why = (c[iw] ?? "").trim(); const ans = Number(c[ia] ?? 1);
      if (!q || opts.some((x) => !x) || !why || !(ans >= 1 && ans <= 4)) { failedRows.push(c); errs.push(`row ${r + 1}: required question/options/explanation or answer 1–4 missing`); continue; }
      const subj = subs.find((item) => String(item.name_en).toLowerCase() === (c[isub] ?? "").trim().toLowerCase());
      const res = await dbInsert("questions", { q_en: q, options_en: opts, answer_idx: ans - 1, why_en: why, topic: (c[it] ?? "").trim() || null, difficulty: Math.min(3, Math.max(1, Number(c[idf] ?? 1) || 1)), source_type: "ORIGINAL", subject_id: subj ? String(subj.id) : null, status: csvStatus });
      if (res.ok) ok++;
      else { failedRows.push(c); errs.push(`row ${r + 1}: ${res.error ?? "database rejected row"}`); }
    }
    if (failedRows.length) {
      const encode = (value: string) => /[",\r\n]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value;
      setCsv([parsed[0], ...failedRows].map((row) => row.map(encode).join(",")).join("\n"));
      setMsg(`⚠️ Imported ${ok}; ${failedRows.length} row(s) remain in the CSV for retry. Successful rows were removed from the retry payload to prevent duplicate inserts. ${errs.slice(0, 3).join(" · ")}${errs.length > 3 ? ` (+${errs.length - 3} more)` : ""}`);
    } else {
      setCsv("");
      setMsg(`✅ Bulk import complete: ${ok} questions added as ${csvStatus}. The Auto Series engine can use published ones immediately.`);
    }
    if (ok) void load();
  };
  const load = useCallback(async () => { const [a, b, c] = await Promise.all([dbList("questions", { order: "created_at", limit: 200 }), dbList("subjects", { order: "sort" }), dbList("exams", { order: "name_en" })]); const errors = [a, b, c].filter((r) => !r.ok).map((r) => r.error ?? "database request failed"); setLoadError(errors.length ? `Could not load question editor lists: ${errors.join("; ")}` : ""); if (a.ok) setRows((a.data ?? []).slice().reverse()); if (b.ok) setSubs(b.data ?? []); if (c.ok) setExamsDb(c.data ?? []); setLoaded(true); }, []);
  useEffect(() => { void load(); }, [load]);
  const edit = (r: DbRow) => { const o = Array.isArray(r.options_en) ? (r.options_en as string[]) : ["", "", "", ""]; const ob = Array.isArray(r.options_bn) ? (r.options_bn as string[]) : []; const oh = Array.isArray(r.options_hi) ? (r.options_hi as string[]) : []; setId(String(r.id)); setF({ q_en: String(r.q_en ?? ""), o0: String(o[0] ?? ""), o1: String(o[1] ?? ""), o2: String(o[2] ?? ""), o3: String(o[3] ?? ""), answer_idx: String(r.answer_idx ?? 0), why_en: String(r.why_en ?? ""), topic: String(r.topic ?? ""), difficulty: String(r.difficulty ?? 1), source_type: String(r.source_type ?? "ORIGINAL"), pyq_exam_id: String(r.pyq_exam_id ?? ""), pyq_year: String(r.pyq_year ?? ""), subject_id: String(r.subject_id ?? ""), status: String(r.status ?? "draft"), q_bn: String(r.q_bn ?? ""), b0: String(ob[0] ?? ""), b1: String(ob[1] ?? ""), b2: String(ob[2] ?? ""), b3: String(ob[3] ?? ""), why_bn: String(r.why_bn ?? ""), q_hi: String(r.q_hi ?? ""), h0: String(oh[0] ?? ""), h1: String(oh[1] ?? ""), h2: String(oh[2] ?? ""), h3: String(oh[3] ?? ""), why_hi: String(r.why_hi ?? "") }); };
  const saveAction = useActionLock();
  const save = async () => {
    const opts = [f.o0, f.o1, f.o2, f.o3].map((x) => (x ?? "").trim());
    if (!f.q_en?.trim() || opts.some((x) => !x) || !f.why_en?.trim()) { setMsg("❌ Question, all 4 options and the explanation are required — Apexia never publishes unexplained questions."); return; }
    if (f.source_type === "PYQ" && (!f.pyq_exam_id || !f.pyq_year)) { setMsg("❌ PYQ honesty rule: a PYQ must name its exam + year (the database enforces this too)."); return; }
    const ob = [f.b0, f.b1, f.b2, f.b3].map((x) => (x ?? "").trim()); const oh = [f.h0, f.h1, f.h2, f.h3].map((x) => (x ?? "").trim());
    const row: DbRow = { q_en: f.q_en, options_en: opts, answer_idx: Number(f.answer_idx || 0), why_en: f.why_en, topic: nil(f.topic ?? ""), difficulty: Number(f.difficulty || 1), source_type: f.source_type || "ORIGINAL", pyq_exam_id: f.source_type === "PYQ" ? nil(f.pyq_exam_id ?? "") : null, pyq_year: f.source_type === "PYQ" ? Number(f.pyq_year) : null, subject_id: nil(f.subject_id ?? ""), status: f.status || "draft",
      q_bn: nil(f.q_bn ?? ""), options_bn: ob.every(Boolean) ? ob : null, why_bn: nil(f.why_bn ?? ""), q_hi: nil(f.q_hi ?? ""), options_hi: oh.every(Boolean) ? oh : null, why_hi: nil(f.why_hi ?? "") };
    const r = id ? await dbUpdate("questions", id, row) : await dbInsert("questions", row);
    setMsg(r.ok ? `✅ Question ${id ? "updated" : "added"} to the bank.` : `❌ ${r.error}`);
    if (r.ok) { setId(null); setF({ status: "draft", source_type: "ORIGINAL", difficulty: "1", answer_idx: "0" }); void load(); }
  };
  return (
    <div className="card-gold mt-5 p-6">
      <ListHead title="❓ Question Bank (Database)" n={rows.length} onNew={() => { setId(null); setF({ status: "draft", source_type: "ORIGINAL", difficulty: "1", answer_idx: "0" }); }} />
      <LoadRetry message={loadError} onRetry={() => void load()} />
      <div className="mt-3 space-y-1.5 max-h-[300px] overflow-auto pr-1">{rows.map((r) => <RowItem key={String(r.id)} title={String(r.q_en).slice(0, 90)} sub={`${String(r.topic ?? "General")} · ${String(r.source_type)}${r.source_type === "PYQ" ? ` ${String(r.pyq_year ?? "")}` : ""} · L${String(r.difficulty ?? 1)}`} status={String(r.status)} onEdit={() => edit(r)} onDel={async () => { const d = await dbDelete("questions", String(r.id)); setMsg(d.ok ? "🗑️ Deleted." : `❌ ${d.error}`); void load(); }} />)}</div>
      <EmptyNotice empty={loaded && rows.length === 0 && !loadError} label="questions" />
      <div className="mt-5"><Area label="Question (English) *" f={f} k="q_en" set={setF} rows={2} /></div>
      <div className="mt-3 grid gap-3 md:grid-cols-2">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="flex items-center gap-2">
            <input type="radio" name="ans" checked={String(f.answer_idx ?? "0") === String(i)} onChange={() => setF({ ...f, answer_idx: String(i) })} className="h-5 w-5 shrink-0 accent-[#F59E0B]" aria-label={`Mark option ${i + 1} correct`} />
            <div className="flex-1"><Txt label={`Option ${i + 1}${String(f.answer_idx) === String(i) ? " ✅ (correct)" : ""}`} f={f} k={`o${i}`} set={setF} /></div>
          </div>
        ))}
      </div>
      <div className="mt-3"><Area label="Why is it correct? (explanation — compulsory) *" f={f} k="why_en" set={setF} rows={2} /></div>
      <details className="mt-3 rounded-2xl bg-[#FEF3C7]/60 p-4">
        <summary className="cursor-pointer font-black text-[var(--color-cocoa)]">✍️ বাংলা অনুবাদ (optional — students who pick বাংলা see this)</summary>
        <div className="mt-3"><Area label="প্রশ্ন (Bengali)" f={f} k="q_bn" set={setF} rows={2} /></div>
        <div className="mt-3 grid gap-3 md:grid-cols-2">{[0, 1, 2, 3].map((i) => <Txt key={i} label={`বিকল্প ${i + 1}`} f={f} k={`b${i}`} set={setF} />)}</div>
        <div className="mt-3"><Area label="ব্যাখ্যা (Bengali explanation)" f={f} k="why_bn" set={setF} rows={2} /></div>
      </details>
      <details className="mt-3 rounded-2xl bg-[#FEF3C7]/60 p-4">
        <summary className="cursor-pointer font-black text-[var(--color-cocoa)]">✍️ हिन्दी अनुवाद (optional — students who pick हिन्दी see this)</summary>
        <div className="mt-3"><Area label="प्रश्न (Hindi)" f={f} k="q_hi" set={setF} rows={2} /></div>
        <div className="mt-3 grid gap-3 md:grid-cols-2">{[0, 1, 2, 3].map((i) => <Txt key={i} label={`विकल्प ${i + 1}`} f={f} k={`h${i}`} set={setF} />)}</div>
        <div className="mt-3"><Area label="व्याख्या (Hindi explanation)" f={f} k="why_hi" set={setF} rows={2} /></div>
      </details>
      <div className="mt-3 grid gap-3 md:grid-cols-3">
        <Txt label="Topic" f={f} k="topic" set={setF} ph="Percentage" />
        <Sel label="Subject" v={f.subject_id ?? ""} set={(v) => setF({ ...f, subject_id: v })} options={[["", "— none / general —"], ...subs.map((x) => [String(x.id), String(x.name_en)] as [string, string])]} />
        <Sel label="Difficulty" v={f.difficulty ?? "1"} set={(v) => setF({ ...f, difficulty: v })} options={[["1", "😊 Easy"], ["2", "😐 Medium"], ["3", "😤 Hard"]]} />
        <Sel label="Source type" v={f.source_type ?? "ORIGINAL"} set={(v) => setF({ ...f, source_type: v })} options={[["ORIGINAL", "✍️ Original (Apexia)"], ["PYQ", "📜 PYQ (verified paper only)"]]} />
        <Sel label="PYQ exam (if PYQ)" v={f.pyq_exam_id ?? ""} set={(v) => setF({ ...f, pyq_exam_id: v })} options={[["", "—"], ...examsDb.map((x) => [String(x.id), String(x.name_en)] as [string, string])]} />
        <Txt label="PYQ year (if PYQ)" f={f} k="pyq_year" set={setF} type="number" ph="2023" />
      </div>
      <div className="mt-3 max-w-xs"><StatusSel f={f} set={setF} /></div>
      <button onClick={() => void saveAction.run(save)} disabled={saveAction.busy} className="btn-gold mt-4">{id ? "💾 Update Question" : "➕ Add Question to Bank"}</button>
      <div className="mt-6 rounded-2xl border-2 border-[#F59E0B] bg-[#FFF7E0] p-4">
        <p className="font-black text-[#92400E]">📥 Bulk Import — hundreds of questions in one paste (Step 17 engine fuel)</p>
        <p className="mt-1 text-[.85rem] font-medium text-[#78350F]">CSV with header: <code>question,option1,option2,option3,option4,answer,why,topic,difficulty,subject</code> — answer is 1–4; subject must match a Subject name to link it. Rows missing an explanation are rejected (Apexia rule).</p>
        <textarea value={csv} onChange={(e) => setCsv(e.target.value)} rows={5} placeholder={"question,option1,option2,option3,option4,answer,why,topic,difficulty,subject\n\"What is 20% of 250?\",40,50,60,75,2,\"10% of 250 = 25, double = 50.\",Percentage,1,Mathematics"} className="mt-2 w-full rounded-xl border border-[var(--color-champagne)] bg-[#FFFDF5] px-3.5 py-2.5 font-mono text-[.8rem] outline-none" />
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <select value={csvStatus} onChange={(e) => setCsvStatus(e.target.value)} className="rounded-xl border border-[var(--color-champagne)] bg-[#FFFDF5] px-3 py-2.5 font-bold outline-none"><option value="draft">📝 Import as Draft</option><option value="published">🟢 Import as Published</option></select>
          <button onClick={() => void importAction.run(bulkImport)} disabled={importAction.busy} className="btn-gold !min-h-[44px]">{importAction.busy ? "⏳ Importing…" : "📥 Import Questions"}</button>
        </div>
      </div>
      <Msg m={msg} />
    </div>
  );
}

/* ============ TESTS ============ */
function TestsEditor() {
  const [rows, setRows] = useState<DbRow[]>([]); const [examsDb, setExamsDb] = useState<DbRow[]>([]); const [qs, setQs] = useState<DbRow[]>([]); const [linked, setLinked] = useState<Set<string>>(new Set());
  const [f, setF] = useState<F>({ status: "draft", is_free: "yes", minutes: "20", negative: "0.25" }); const [id, setId] = useState<string | null>(null); const [msg, setMsg] = useState(""); const [loadError, setLoadError] = useState(""); const [linkedLoadError, setLinkedLoadError] = useState(""); const [linkedLoading, setLinkedLoading] = useState(false); const [loaded, setLoaded] = useState(false);
  const linkedRequestRef = useRef(0);
  const load = useCallback(async () => { const [a, b, c] = await Promise.all([dbList("tests", { order: "created_at" }), dbList("exams", { order: "name_en" }), dbList("questions", { eq: ["status", "published"], limit: 500 })]); const errors = [a, b, c].filter((r) => !r.ok).map((r) => r.error ?? "database request failed"); setLoadError(errors.length ? `Could not load test editor lists: ${errors.join("; ")}` : ""); if (a.ok) setRows(a.data ?? []); if (b.ok) setExamsDb(b.data ?? []); if (c.ok) setQs(c.data ?? []); setLoaded(true); }, []);
  const loadLinked = useCallback(async (testId: string) => {
    const requestId = ++linkedRequestRef.current;
    setLinkedLoading(true);
    setLinkedLoadError("");
    const sb = getSupabase();
    if (!sb) { setLinkedLoadError("Could not load attached questions: database unavailable."); setLinkedLoading(false); return; }
    try {
      const { data, error } = await sb.from("test_questions").select("question_id").eq("test_id", testId);
      if (requestId !== linkedRequestRef.current) return;
      if (error) { setLinkedLoadError(\`Could not load attached questions: \${error.message}\`); setLinkedLoading(false); return; }
      setLinked(new Set((data ?? []).map((x) => String((x as DbRow).question_id))));
      setLinkedLoadError("");
      setLinkedLoading(false);
    } catch (error) {
      if (requestId === linkedRequestRef.current) {
        setLinkedLoadError(\`Could not load attached questions: \${error instanceof Error ? error.message : "request failed"}\`);
        setLinkedLoading(false);
      }
    }
  }, []);
  useEffect(() => { void load(); }, [load]);
  useEffect(() => {
    if (!id) { linkedRequestRef.current++; setLinked(new Set()); setLinkedLoadError(""); setLinkedLoading(false); return; }
    setLinked(new Set());
    void loadLinked(id);
    return () => { linkedRequestRef.current++; };
  }, [id, loadLinked]);
  const edit = (r: DbRow) => { const nextId = String(r.id); if (nextId !== id) { setLinked(new Set()); setLinkedLoadError(""); setLinkedLoading(true); } setId(nextId); setF({ slug: String(r.slug ?? ""), title_en: String(r.title_en ?? ""), exam_id: String(r.exam_id ?? ""), minutes: String(r.minutes ?? 20), negative: String(r.negative ?? 0.25), is_free: r.is_free === false ? "no" : "yes", status: String(r.status ?? "draft") }); };
  const saveAction = useActionLock();
  const save = async () => {
    if (!f.slug || !f.title_en) { setMsg("❌ Test needs slug + title."); return; }
    const row: DbRow = { slug: f.slug.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-"), title_en: f.title_en, exam_id: nil(f.exam_id ?? ""), minutes: Number(f.minutes || 20), negative: Number(f.negative ?? 0.25), marks_per_q: 1, is_free: f.is_free !== "no", status: f.status || "draft" };
    const r = id ? await dbUpdate("tests", id, row) : await dbInsert("tests", row);
    setMsg(r.ok ? `✅ Test ${id ? "updated" : "created"}. Now tick questions below to attach them.` : `❌ ${r.error}`);
    if (r.ok && !id && r.data?.id) setId(String(r.data.id));
    if (r.ok) void load();
  };
  const [genCount, setGenCount] = useState("10"); const [genPer, setGenPer] = useState("10");
  const generateAction = useActionLock();
  const bulkGenerate = async () => {
    const sb = getSupabase(); if (!sb) { setMsg("❌ Database unavailable."); return; }
    const nTests = Math.min(50, Math.max(1, Number(genCount) || 10)); const per = Math.min(25, Math.max(5, Number(genPer) || 10));
    const { data: qsAll, error } = await sb.from("questions").select("id, subject_id").eq("status", "published").limit(2000);
    if (error || !qsAll?.length) { setMsg(`❌ Published question bank unavailable: ${error?.message ?? "no published questions found"}`); return; }
    const { data: subRows, error: subjectError } = await sb.from("subjects").select("id, name_en");
    if (subjectError) { setMsg(`❌ Could not load subjects: ${subjectError.message}`); return; }
    const nameOf = new Map((subRows ?? []).map((item) => [String((item as DbRow).id), String((item as DbRow).name_en)]));
    const bySubject = new Map<string, string[]>();
    for (const q of qsAll) { const k = String((q as DbRow).subject_id ?? ""); const arr = bySubject.get(k) ?? []; arr.push(String((q as DbRow).id)); bySubject.set(k, arr); }
    const batch = Date.now().toString(36); let made = 0; let failed = 0; let skipped = 0; const orphanIds: string[] = [];
    for (const [sid, ids] of bySubject) {
      if (ids.length < 5) { skipped++; continue; }
      const name = nameOf.get(sid) || "General Mixed"; const slugBase = name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      for (let i = 1; i <= nTests; i++) {
        const picked: string[] = []; const start = ((i - 1) * per) % ids.length;
        for (let j = 0; j < Math.min(per, ids.length); j++) picked.push(ids[(start + j) % ids.length]);
        const ins = await sb.from("tests").insert({ slug: `auto-${slugBase}-${batch}-${i}`, title_en: `${name} — Bulk Mock ${i} (${batch})`, minutes: picked.length, negative: 0.25, marks_per_q: 1, is_free: true, status: "published" }).select("id").single();
        if (ins.error || !ins.data) { failed++; continue; }
        const testId = String((ins.data as DbRow).id);
        const links = picked.map((qid, j) => ({ test_id: testId, question_id: qid, sort: j + 1 }));
        const lr = await sb.from("test_questions").insert(links);
        if (!lr.error) made++;
        else {
          failed++;
          const cleanup = await sb.from("tests").delete().eq("id", testId);
          if (cleanup.error) orphanIds.push(testId);
        }
      }
    }
    const orphanNote = orphanIds.length ? ` Cleanup failed for test IDs: ${orphanIds.join(", ")}.` : "";
    setMsg(made || failed ? `⚠️ Generated ${made} complete published test(s); ${failed} operation(s) failed. Incomplete tests were removed where possible. ${skipped} subject pool(s) had fewer than 5 questions.${orphanNote}` : "❌ Nothing generated — check question pools (need 5+ published per subject).");
    void load();
  };
  const toggleAction = useActionLock();
  const toggleQ = async (qid: string, on: boolean) => {
    const sb = getSupabase(); if (!sb || !id) return;
    await toggleAction.run(async () => {
      const r = on ? await sb.from("test_questions").insert({ test_id: id, question_id: qid, sort: linked.size + 1 }) : await sb.from("test_questions").delete().eq("test_id", id).eq("question_id", qid);
      if (r.error) { setMsg(`❌ ${r.error.message}`); return; }
      setLinked((prev) => { const n = new Set(prev); if (on) n.add(qid); else n.delete(qid); return n; });
    });
  };
  return (
    <div className="card-gold mt-5 p-6">
      <ListHead title="🏆 Mock Tests (Database)" n={rows.length} onNew={() => { setId(null); setF({ status: "draft", is_free: "yes", minutes: "20", negative: "0.25" }); }} />
      <LoadRetry message={[loadError, linkedLoadError].filter(Boolean).join(" ")} onRetry={() => { void load(); if (id) void loadLinked(id); }} />
      <div className="mt-3 space-y-1.5 max-h-[240px] overflow-auto pr-1">{rows.map((r) => <RowItem key={String(r.id)} title={String(r.title_en)} sub={`${String(r.slug)} · ${String(r.minutes)} min`} status={String(r.status)} onEdit={() => edit(r)} onDel={async () => { const d = await dbDelete("tests", String(r.id)); setMsg(d.ok ? "🗑️ Deleted." : `❌ ${d.error}`); void load(); }} />)}</div>
      <EmptyNotice empty={loaded && rows.length === 0 && !loadError} label="tests" />
      <div className="mt-5 grid gap-3 md:grid-cols-2">
        <Txt label="Test slug *" f={f} k="slug" set={setF} /><Txt label="Test title *" f={f} k="title_en" set={setF} />
        <Sel label="For exam" v={f.exam_id ?? ""} set={(v) => setF({ ...f, exam_id: v })} options={[["", "— general —"], ...examsDb.map((x) => [String(x.id), String(x.name_en)] as [string, string])]} />
        <div className="grid grid-cols-3 gap-3"><Txt label="Minutes" f={f} k="minutes" set={setF} type="number" /><Txt label="Negative / wrong" f={f} k="negative" set={setF} type="number" /><Sel label="Access" v={f.is_free ?? "yes"} set={(v) => setF({ ...f, is_free: v })} options={[["yes", "🆓 Free"], ["no", "🔒 Premium"]]} /></div>
      </div>
      <div className="mt-3 max-w-xs"><StatusSel f={f} set={setF} /></div>
      <button onClick={() => void saveAction.run(save)} disabled={saveAction.busy} className="btn-gold mt-4">{id ? "💾 Update Test" : "➕ Create Test"}</button>
      {id && (
        <div className="mt-5">
          <h4 className="font-black text-[var(--color-cocoa)]">🧩 Attach Published Questions ({linkedLoading ? "Loading attached questions…" : `${linked.size} attached · ${qs.length} available`})</h4>
          {qs.length === 0 && <p className="mt-1 text-[.88rem] font-medium">No published questions yet — add some in the ❓ Questions editor and mark them Published.</p>}
          <div className="mt-2 space-y-1.5 max-h-[260px] overflow-auto pr-1">{qs.map((q) => (
            <label key={String(q.id)} className="flex cursor-pointer items-center gap-3 rounded-xl border border-[var(--color-champagne)] bg-[#FFFDF5] px-3.5 py-2">
              <input type="checkbox" checked={linked.has(String(q.id))} disabled={toggleAction.busy || linkedLoading} onChange={(e) => void toggleQ(String(q.id), e.target.checked)} className="h-5 w-5 accent-[#F59E0B]" />
              <span className="text-[.88rem] font-medium">{String(q.q_en).slice(0, 100)} <span className="text-[var(--color-toffee)]">· {String(q.topic ?? "General")}</span></span>
            </label>
          ))}</div>
        </div>
      )}
      <div className="mt-6 rounded-2xl border-2 border-[#F59E0B] bg-[#FFF7E0] p-4">
        <p className="font-black text-[#92400E]">🏭 Bulk Test Generator (Step 17) — the 300-per-subject machine</p>
        <p className="mt-1 text-[.85rem] font-medium text-[#78350F]">Creates published mock tests in the database from published questions, per subject, in rotating windows so every paper differs. Run it again after each CSV import — the library keeps growing toward 300+ per subject.</p>
        <div className="mt-2 flex flex-wrap items-end gap-2">
          <div><label className={LBL}>Tests per subject</label><input type="number" min={1} max={50} value={genCount} onChange={(e) => setGenCount(e.target.value)} className="mt-1 w-28 rounded-xl border border-[var(--color-champagne)] bg-[#FFFDF5] px-3 py-2.5 font-bold outline-none" /></div>
          <div><label className={LBL}>Questions per test</label><input type="number" min={5} max={25} value={genPer} onChange={(e) => setGenPer(e.target.value)} className="mt-1 w-28 rounded-xl border border-[var(--color-champagne)] bg-[#FFFDF5] px-3 py-2.5 font-bold outline-none" /></div>
          <button onClick={() => void generateAction.run(bulkGenerate)} disabled={generateAction.busy} className="btn-gold !min-h-[44px]">{generateAction.busy ? "⏳ Generating…" : "🏭 Generate Tests Now"}</button>
        </div>
      </div>
      <p className="mt-3 text-[.82rem] font-medium text-[var(--color-toffee)]">Tests built here are live immediately (Tests → Admin Mock Tests) via the Step 16 read-bridge. Public Auto Series (generated on tap from the same bank) scale to 300 per subject without filling storage.</p>
      <Msg m={msg} />
    </div>
  );
}

/* ============ NOTICES ============ */
function NoticesEditor() {
  const [rows, setRows] = useState<DbRow[]>([]); const [examsDb, setExamsDb] = useState<DbRow[]>([]);
  const [f, setF] = useState<F>({ status: "draft", post_type: "Notification", last_verified_at: today(), published_date: today() }); const [id, setId] = useState<string | null>(null); const [msg, setMsg] = useState(""); const [loadError, setLoadError] = useState(""); const [loaded, setLoaded] = useState(false);
  const load = useCallback(async () => { const [a, b] = await Promise.all([dbList("notifications_posts", { order: "created_at" }), dbList("exams", { order: "name_en" })]); const errors = [a, b].filter((r) => !r.ok).map((r) => r.error ?? "database request failed"); setLoadError(errors.length ? `Could not load notice editor lists: ${errors.join("; ")}` : ""); if (a.ok) setRows((a.data ?? []).slice().reverse()); if (b.ok) setExamsDb(b.data ?? []); setLoaded(true); }, []);
  useEffect(() => { void load(); }, [load]);
  const edit = (r: DbRow) => { setId(String(r.id)); setF(Object.fromEntries(["slug", "post_type", "title_en", "title_bn", "body_en", "source_url", "notification_no", "status"].map((k) => [k, String(r[k] ?? "")])) as F); setF((p) => ({ ...p, exam_id: String(r.exam_id ?? ""), vacancy: String(r.vacancy ?? ""), fee_text: String(r.fee_text ?? ""), apply_start: String(r.apply_start ?? ""), apply_last: String(r.apply_last ?? ""), exam_date: String(r.exam_date ?? ""), published_date: String(r.published_date ?? ""), last_verified_at: String(r.last_verified_at ?? "") })); };
  const saveAction = useActionLock();
  const save = async () => {
    if (!f.slug || !f.title_en) { setMsg("❌ Slug + title required."); return; }
    if (f.status === "published" && (!f.source_url?.trim() || !f.notification_no?.trim() || !f.published_date)) { setMsg("🛡️ SOURCE-BLOCK: a notice can only go Published with official source URL + notification number + published date. Save as Draft instead, or complete the source block."); return; }
    const row: DbRow = { slug: f.slug.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-"), exam_id: nil(f.exam_id ?? ""), post_type: f.post_type || "Notification", title_en: f.title_en, title_bn: nil(f.title_bn ?? ""), body_en: nil(f.body_en ?? ""), vacancy: f.vacancy ? Number(f.vacancy) : null, fee_text: nil(f.fee_text ?? ""), apply_start: nil(f.apply_start ?? ""), apply_last: nil(f.apply_last ?? ""), exam_date: nil(f.exam_date ?? ""), source_url: f.source_url?.trim() || "DRAFT-NO-SOURCE", notification_no: nil(f.notification_no ?? ""), published_date: f.published_date || today(), last_verified_at: f.last_verified_at || today(), status: f.status || "draft" };
    const r = id ? await dbUpdate("notifications_posts", id, row) : await dbInsert("notifications_posts", row);
    setMsg(r.ok ? `✅ Notice ${id ? "updated" : "saved"}${f.status === "published" ? " — it is LIVE on /notifications now" : " as draft"}.` : `❌ ${r.error}`);
    if (r.ok) { setId(null); setF({ status: "draft", post_type: "Notification", last_verified_at: today(), published_date: today() }); void load(); }
  };
  return (
    <div className="card-gold mt-5 p-6">
      <ListHead title="📢 Notifications / Admit / Results (Database)" n={rows.length} onNew={() => { setId(null); setF({ status: "draft", post_type: "Notification", last_verified_at: today(), published_date: today() }); }} />
      <LoadRetry message={loadError} onRetry={() => void load()} />
      <div className="mt-3 space-y-1.5 max-h-[260px] overflow-auto pr-1">{rows.map((r) => <RowItem key={String(r.id)} title={String(r.title_en)} sub={`${String(r.post_type)} · ${String(r.published_date ?? "")}`} status={String(r.status)} onEdit={() => edit(r)} onDel={async () => { const d = await dbDelete("notifications_posts", String(r.id)); setMsg(d.ok ? "🗑️ Deleted." : `❌ ${d.error}`); void load(); }} />)}</div>
      <EmptyNotice empty={loaded && rows.length === 0 && !loadError} label="notices" />
      <div className="mt-5 grid gap-3 md:grid-cols-2">
        <Txt label="Slug *" f={f} k="slug" set={setF} /><Sel label="Exam" v={f.exam_id ?? ""} set={(v) => setF({ ...f, exam_id: v })} options={[["", "— choose —"], ...examsDb.map((x) => [String(x.id), String(x.name_en)] as [string, string])]} />
        <Txt label="Title (English) *" f={f} k="title_en" set={setF} /><Sel label="Type" v={f.post_type ?? "Notification"} set={(v) => setF({ ...f, post_type: v })} options={[["Notification", "📢 Notification"], ["Admit Card", "🎫 Admit Card"], ["Answer Key", "🔑 Answer Key"], ["Result", "🏆 Result"]]} />
        <Txt label="শিরোনাম (Bengali)" f={f} k="title_bn" set={setF} /><Txt label="Vacancies (number only)" f={f} k="vacancy" set={setF} type="number" />
        <Txt label="Fee (e.g. Gen ₹200 · SC/ST ₹50)" f={f} k="fee_text" set={setF} /><Txt label="Exam date (if announced)" f={f} k="exam_date" set={setF} type="date" />
        <Txt label="Apply starts" f={f} k="apply_start" set={setF} type="date" /><Txt label="Last date to apply" f={f} k="apply_last" set={setF} type="date" />
      </div>
      <div className="mt-3"><Area label="Details (simple words)" f={f} k="body_en" set={setF} rows={3} /></div>
      <div className="mt-3 rounded-2xl border-2 border-[#F59E0B] bg-[#FFF7E0] p-4">
        <p className="font-black text-[#92400E]">🛡️ Source Block — compulsory before publishing</p>
        <div className="mt-2 grid gap-3 md:grid-cols-3">
          <Txt label="Official source URL *" f={f} k="source_url" set={setF} ph="https://wbpolice.gov.in/…" />
          <Txt label="Notification no. *" f={f} k="notification_no" set={setF} />
          <Txt label="Published date *" f={f} k="published_date" set={setF} type="date" />
        </div>
        <div className="mt-3 grid gap-3 md:grid-cols-2"><Txt label="Last verified" f={f} k="last_verified_at" set={setF} type="date" /><div><StatusSel f={f} set={setF} /></div></div>
      </div>
      <button onClick={() => void saveAction.run(save)} disabled={saveAction.busy} className="btn-gold mt-4">{id ? "💾 Update Notice" : "➕ Save Notice"}</button>
      <Msg m={msg} />
    </div>
  );
}

/* ============ CURRENT AFFAIRS ============ */
function CaEditor() {
  const [rows, setRows] = useState<DbRow[]>([]);
  const [f, setF] = useState<F>({ status: "draft", ca_date: today(), category: "West Bengal" }); const [id, setId] = useState<string | null>(null); const [msg, setMsg] = useState(""); const [loadError, setLoadError] = useState(""); const [loaded, setLoaded] = useState(false);
  const load = useCallback(async () => { const r = await dbList("current_affairs", { order: "ca_date" }); if (r.ok) setRows((r.data ?? []).slice().reverse()); setLoadError(r.ok ? "" : `Could not load current affairs: ${r.error ?? "database request failed"}`); setLoaded(true); }, []);
  useEffect(() => { void load(); }, [load]);
  const edit = (r: DbRow) => { setId(String(r.id)); setF({ ca_date: String(r.ca_date ?? ""), category: String(r.category ?? ""), title_en: String(r.title_en ?? ""), title_bn: String(r.title_bn ?? ""), points: Array.isArray(r.points_en) ? (r.points_en as string[]).join("\n") : "", why_en: String(r.why_en ?? ""), source_url: String(r.source_url ?? ""), source_name: String(r.source_name ?? ""), status: String(r.status ?? "draft") }); };
  const saveAction = useActionLock();
  const save = async () => {
    if (!f.title_en?.trim() || !f.ca_date) { setMsg("❌ Date + headline required."); return; }
    if (f.status === "published" && !f.source_url?.trim()) { setMsg("🛡️ SOURCE-BLOCK: Current Affairs can only publish with a source link."); return; }
    const row: DbRow = { ca_date: f.ca_date, category: f.category || "West Bengal", title_en: f.title_en, title_bn: nil(f.title_bn ?? ""), points_en: (f.points ?? "").split("\n").map((x) => x.trim()).filter(Boolean), why_en: nil(f.why_en ?? ""), source_url: f.source_url?.trim() || "DRAFT-NO-SOURCE", source_name: nil(f.source_name ?? ""), status: f.status || "draft" };
    const r = id ? await dbUpdate("current_affairs", id, row) : await dbInsert("current_affairs", row);
    setMsg(r.ok ? `✅ Current Affairs ${id ? "updated" : "saved"}${f.status === "published" ? " — LIVE now" : " as draft"}.` : `❌ ${r.error}`);
    if (r.ok) { setId(null); setF({ status: "draft", ca_date: today(), category: "West Bengal" }); void load(); }
  };
  return (
    <div className="card-gold mt-5 p-6">
      <ListHead title="📰 Current Affairs (Database)" n={rows.length} onNew={() => { setId(null); setF({ status: "draft", ca_date: today(), category: "West Bengal" }); }} />
      <LoadRetry message={loadError} onRetry={() => void load()} />
      <div className="mt-3 space-y-1.5 max-h-[260px] overflow-auto pr-1">{rows.map((r) => <RowItem key={String(r.id)} title={String(r.title_en)} sub={`${String(r.ca_date)} · ${String(r.category)}`} status={String(r.status)} onEdit={() => edit(r)} onDel={async () => { const d = await dbDelete("current_affairs", String(r.id)); setMsg(d.ok ? "🗑️ Deleted." : `❌ ${d.error}`); void load(); }} />)}</div>
      <EmptyNotice empty={loaded && rows.length === 0 && !loadError} label="current affairs items" />
      <div className="mt-5 grid gap-3 md:grid-cols-3">
        <Txt label="Date *" f={f} k="ca_date" set={setF} type="date" />
        <Sel label="Category" v={f.category ?? "West Bengal"} set={(v) => setF({ ...f, category: v })} options={["West Bengal", "India", "Sports", "Awards", "Schemes", "Science", "Economy"].map((c) => [c, c] as [string, string])} />
        <div><StatusSel f={f} set={setF} /></div>
      </div>
      <div className="mt-3"><Txt label="Headline (English) *" f={f} k="title_en" set={setF} /></div>
      <div className="mt-3"><Txt label="শিরোনাম (Bengali)" f={f} k="title_bn" set={setF} /></div>
      <div className="mt-3"><Area label="Key points — one point per line (simple words)" f={f} k="points" set={setF} rows={4} /></div>
      <div className="mt-3"><Area label="Why it matters for your exam" f={f} k="why_en" set={setF} rows={2} /></div>
      <div className="mt-3 grid gap-3 md:grid-cols-2">
        <Txt label="Source URL * (before publish)" f={f} k="source_url" set={setF} ph="https://…" />
        <Txt label="Source name (e.g. PIB, WB Govt)" f={f} k="source_name" set={setF} />
      </div>
      <button onClick={() => void saveAction.run(save)} disabled={saveAction.busy} className="btn-gold mt-4">{id ? "💾 Update Item" : "➕ Save Item"}</button>
      <Msg m={msg} />
    </div>
  );
}

/* ============ RESOURCES (STEP 28: secure owner file uploads) ============ */
export function ResourcesEditor() {
  const [rows, setRows] = useState<DbRow[]>([]);
  const [f, setF] = useState<F>({ status: "published", is_premium: "false" });
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [cleanupPath, setCleanupPath] = useState<string | null>(null);
  const cleanupAction = useActionLock();
  const [msg, setMsg] = useState("");
  const [loadError, setLoadError] = useState(""); const [loaded, setLoaded] = useState(false);
  const load = useCallback(async () => { const r = await dbList("resources", { order: "created_at" }); if (r.ok) setRows((r.data ?? []).slice().reverse()); setLoadError(r.ok ? "" : `Could not load resources: ${r.error ?? "database request failed"}`); setLoaded(true); }, []);
  useEffect(() => { void load(); }, [load]);
  const saveAction = useActionLock();
  const save = async () => {
    if (!f.title?.trim()) { setMsg("❌ Title required."); return; }
    if (!file) { setMsg("❌ Choose a PDF or image file first."); return; }
    if (file.size > 20 * 1024 * 1024) { setMsg("❌ File too large — maximum 20 MB."); return; }
    setBusy(true);
    const up = await uploadResourceFile(file);
    if (!up.ok || !up.data) { setBusy(false); setMsg(`❌ Upload failed: ${up.error} (Are you signed in as owner?)`); return; }
    const kind = file.type === "application/pdf" ? "PDF" : "Image";
    const r = await dbInsert("resources", { title: f.title.trim(), description: nil(f.description ?? ""), file_url: up.data.url, storage_path: up.data.path, file_kind: kind, subject: nil(f.subject ?? ""), exam_slug: nil(f.exam_slug ?? ""), is_premium: f.is_premium === "true", status: f.status || "published" });
    setBusy(false);
    if (!r.ok) {
      const cleanup = await deleteResourceFile(up.data.path);
      if (!cleanup.ok) {
        setCleanupPath(up.data.path);
        setMsg(`⚠️ Could not save resource record: ${r.error}. Storage cleanup also failed: ${cleanup.error}. Retry cleanup below; path ${up.data.path}`);
      } else setMsg(`❌ Could not save resource record: ${r.error}. Uploaded file cleanup succeeded.`);
      return;
    }
    setMsg(`✅ "${f.title}" is LIVE on /resources for students.`); setCleanupPath(null); setF({ status: "published", is_premium: "false" }); setFile(null); void load();
  };
  return (
    <div className="card-gold mt-5 p-6">
      <ListHead title="📥 Resources — Upload Notes & Files (Database)" n={rows.length} onNew={() => { setF({ status: "published", is_premium: "false" }); setFile(null); }} />
      <LoadRetry message={loadError} onRetry={() => void load()} />
      <p className="mt-2 text-[.9rem] font-medium">Upload a PDF or image (max 20 MB). The file is stored securely — only the signed-in owner can upload or delete (database-locked). Published files appear instantly on the student <strong>Resources</strong> page.</p>
      <div className="mt-3 space-y-1.5 max-h-[260px] overflow-auto pr-1">{rows.map((r) => <RowItem key={String(r.id)} title={String(r.title)} sub={`${String(r.file_kind)} · ${r.is_premium ? "👑 Premium" : "FREE"}${r.subject ? " · " + String(r.subject) : ""}`} status={String(r.status)} onEdit={() => setMsg("ℹ️ To change a file, delete it and upload again — safer for students' saved links.")} onDel={async () => { if (r.storage_path) { const cleanup = await deleteResourceFile(String(r.storage_path)); if (!cleanup.ok) { setMsg(`❌ File cleanup failed; resource record retained for retry: ${cleanup.error}`); return; } } const d = await dbDelete("resources", String(r.id)); setMsg(d.ok ? "🗑️ Resource file and record deleted." : `⚠️ File removed but database record remains; retry record deletion: ${d.error}`); void load(); }} />)}</div>
      <EmptyNotice empty={loaded && rows.length === 0 && !loadError} label="resources" />
      <div className="mt-5"><Txt label="Title *" f={f} k="title" set={setF} ph="e.g. WB Police Maths Formula Notes" /></div>
      <div className="mt-3"><Area label="Short description (what will the student get?)" f={f} k="description" set={setF} rows={2} /></div>
      <div className="mt-3 grid gap-3 md:grid-cols-3">
        <Txt label="Subject (optional)" f={f} k="subject" set={setF} ph="Mathematics" />
        <Txt label="Exam slug (optional)" f={f} k="exam_slug" set={setF} ph="wb-police-constable" />
        <Sel label="Access" v={f.is_premium ?? "false"} set={(v) => setF({ ...f, is_premium: v })} options={[["false", "FREE for all"], ["true", "👑 Premium"]]} />
      </div>
      <div className="mt-3 grid gap-3 md:grid-cols-2">
        <div><label className={LBL}>File (PDF / PNG / JPG / WEBP, max 20 MB) *</label><input type="file" accept="application/pdf,image/png,image/jpeg,image/webp" onChange={(e) => setFile(e.target.files?.[0] ?? null)} className={INP} /></div>
        <div><StatusSel f={f} set={setF} /></div>
      </div>
      {file && <p className="mt-2 text-[.85rem] font-bold">📄 Ready: {file.name} ({(file.size / 1024).toFixed(0)} KB)</p>}
      <button onClick={() => void saveAction.run(save)} disabled={saveAction.busy || busy} className="btn-gold mt-4">{busy ? "⏳ Uploading securely…" : "⬆ Upload & Publish Resource"}</button>
      {cleanupPath && <div className="mt-3 rounded-xl border border-[#F59E0B] bg-[#FFF7E0] p-3"><p className="text-sm font-bold">Uploaded file cleanup is still pending.</p><button onClick={() => void cleanupAction.run(async () => { const result = await deleteResourceFile(cleanupPath); if (result.ok) { setCleanupPath(null); setMsg("✅ Orphaned upload cleaned up."); } else setMsg(`⚠️ Cleanup still failed: ${result.error}`); })} disabled={cleanupAction.busy} className="btn-cream mt-2 !min-h-[38px]">{cleanupAction.busy ? "⏳ Retrying cleanup…" : "Retry file cleanup"}</button></div>}
      <Msg m={msg} />
    </div>
  );
}

/* ============ HUB ============ */
const EDITORS = [["exams", "🏛️ Exams"], ["resources", "📥 Resources — Upload PDF/Notes"], ["lessons", "📚 Lessons"], ["questions", "❓ Questions"], ["tests", "🏆 Tests"], ["notices", "📢 Notices"], ["ca", "📰 Current Affairs"]] as const;
type EdKey = (typeof EDITORS)[number][0];

export default function AdminEditors() {
  const [ed, setEd] = useState<EdKey>("exams");
  /* STEP 32 speed: once an editor is opened it STAYS mounted (hidden) — tab
     switches are instant and never re-fetch lists from the database. */
  const [visited, setVisited] = useState<EdKey[]>(["exams"]);
  const openEd = (k: EdKey) => { setEd(k); setVisited((v) => (v.includes(k) ? v : [...v, k])); };
  const [sess, setSess] = useState<{ email: string | null; role: string | null }>({ email: null, role: null });
  useEffect(() => { void getOwnerSession().then(setSess); }, []);
  const isOwner = sess.role === "owner" || sess.role === "admin";
  return (
    <div>
      {!isOwner && (
        <div className="mt-6 rounded-3xl border-2 border-[#F59E0B] bg-[#FFF7E0] p-5">
          <p className="font-black text-[#92400E]">👑 Owner sign-in needed for saving</p>
          <p className="mt-1 text-[.9rem] font-medium text-[#78350F]">You can browse every editor, but the database only accepts writes from the signed-in owner account (RLS). Go to the 🌉 Live Bridge tab → 👑 Owner Account, sign in with the owner email, then return here. {sess.email ? `Currently signed in as ${sess.email} (role: ${sess.role ?? "student"}).` : "Not signed in."}</p>
        </div>
      )}
      <div className="mt-5 flex flex-wrap gap-2">{EDITORS.map(([k, l]) => <button key={k} onClick={() => openEd(k)} className={ed === k ? "btn-gold !min-h-[42px] !px-4 !text-[.85rem]" : "btn-cream !min-h-[42px] !px-4 !text-[.85rem]"}>{l}</button>)}</div>
      {visited.includes("exams") && <div className={ed === "exams" ? "" : "hidden"}><ExamsEditor /></div>}
      {visited.includes("resources") && <div className={ed === "resources" ? "" : "hidden"}><ResourcesEditor /></div>}
      {visited.includes("lessons") && <div className={ed === "lessons" ? "" : "hidden"}><LessonsEditor /></div>}
      {visited.includes("questions") && <div className={ed === "questions" ? "" : "hidden"}><QuestionsEditor /></div>}
      {visited.includes("tests") && <div className={ed === "tests" ? "" : "hidden"}><TestsEditor /></div>}
      {visited.includes("notices") && <div className={ed === "notices" ? "" : "hidden"}><NoticesEditor /></div>}
      {visited.includes("ca") && <div className={ed === "ca" ? "" : "hidden"}><CaEditor /></div>}
    </div>
  );
}
