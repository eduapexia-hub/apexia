"use client";
/* Apexia · Syllabus Map Editor (Step 580, Architecture Directive Step 5).
   Owner/editor-only editing of Supabase `syllabus_map` — the authoritative
   exam -> syllabus-requirement layer. Writes go through the signed-in
   owner session; Postgres RLS (is_owner_admin) is the real gatekeeper.
   Publication flow: draft -> published. Published rows are picked up by
   scripts/gen-syllabus-map.mjs on the NEXT site build/deploy and baked
   into the static export — public hubs never query the DB live, so a
   publish can never leave the site permanently stale: it lands with the
   next deployment, and until then the previous export keeps serving. */
import { useEffect, useMemo, useState } from "react";
import { getSupabase } from "@/lib/supabase";
import { getOwnerSession, logAudit } from "@/lib/bridge";

type Row = {
  requirement_key: string; exam_slug: string; subject_slug: string; chapter_slug: string;
  priority: string; coverage: string; verification_status: string; status: string;
  source_ref: string | null; depth_note: string | null;
};

const PRIORITIES = ["must", "important", "advanced"];
const VERIFS = ["provisional", "verified", "historical"];

export default function SyllabusMapEditor() {
  const [role, setRole] = useState<string | null>(null);
  const [exams, setExams] = useState<string[]>([]);
  const [exam, setExam] = useState("");
  const [rows, setRows] = useState<Row[]>([]);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [filter, setFilter] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    (async () => {
      const s = await getOwnerSession();
      setRole(s.role);
      const sb = getSupabase(); if (!sb) return;
      const { data } = await sb.from("syllabus_map").select("exam_slug").limit(10000);
      const list = [...new Set((data ?? []).map((r) => String(r.exam_slug)))].sort();
      setExams(list);
      if (list.length) setExam(list[0]);
    })();
  }, []);

  const load = async (slug: string) => {
    const sb = getSupabase(); if (!sb || !slug) return;
    setBusy(true);
    const { data, error } = await sb.from("syllabus_map")
      .select("requirement_key,exam_slug,subject_slug,chapter_slug,priority,coverage,verification_status,status,source_ref,depth_note")
      .eq("exam_slug", slug).order("subject_slug").order("chapter_slug").limit(1000);
    setBusy(false);
    if (error) { setMsg("❌ " + error.message); return; }
    const rs = (data ?? []) as Row[];
    setRows(rs);
    const c: Record<string, number> = {};
    for (const r of rs) c[r.status] = (c[r.status] ?? 0) + 1;
    setCounts(c);
  };
  useEffect(() => { if (exam) void load(exam); }, [exam]);

  const canWrite = role === "owner" || role === "admin";

  const saveRow = async (r: Row, patch: Partial<Row>) => {
    const sb = getSupabase(); if (!sb) return;
    if (!PRIORITIES.includes(patch.priority ?? r.priority)) { setMsg("❌ Priority is required."); return; }
    const { data: sess } = await sb.auth.getSession();
    const { error } = await sb.from("syllabus_map").update({ ...patch, updated_by: sess.session?.user.id ?? null }).eq("requirement_key", r.requirement_key);
    if (error) { setMsg("❌ " + error.message); return; }
    setRows((prev) => prev.map((x) => (x.requirement_key === r.requirement_key ? { ...x, ...patch } : x)));
    await logAudit("syllabus_map.update", "syllabus_map", r.requirement_key, patch as Record<string, unknown>);
    setMsg(`✅ Saved ${r.requirement_key}`);
  };

  const publishExam = async () => {
    const sb = getSupabase(); if (!sb || !exam) return;
    setBusy(true);
    const { data: sess } = await sb.auth.getSession();
    const { error, count } = await sb.from("syllabus_map")
      .update({ status: "published", updated_by: sess.session?.user.id ?? null }, { count: "exact" })
      .eq("exam_slug", exam).eq("status", "draft");
    setBusy(false);
    if (error) { setMsg("❌ " + error.message); return; }
    await logAudit("syllabus_map.publish_exam", "syllabus_map", exam, { published: count ?? 0 });
    setMsg(`✅ Published ${count ?? 0} mappings for ${exam}. They go live on the website with the next deployment (static export is rebuilt every deploy).`);
    void load(exam);
  };

  const shown = useMemo(() => rows.filter((r) => !filter || `${r.subject_slug} ${r.chapter_slug}`.toLowerCase().includes(filter.toLowerCase())), [rows, filter]);

  return (
    <section className="mt-6">
      <div className="card-gold p-5">
        <h2 className="text-xl font-black text-[var(--color-cocoa)]">🧭 Syllabus Map — Exam → Subjects → Units</h2>
        <p className="mt-1 text-[.88rem] font-medium">The authoritative mapping layer (Supabase <code>syllabus_map</code>). One shared unit serves many exams — never duplicate a lesson. Edit priorities, verify against official syllabi, then publish. <strong>Published rows flow into the public website on the next deployment</strong> via the build-time static export; until then the current export keeps serving, so the site is never left stale or broken.</p>
        <div className="mt-3 flex flex-wrap gap-2 text-[.78rem] font-bold">
          <span className="chip">📝 Draft — saved in database only, students cannot see it</span>
          <span className="chip">🚀 Published — pending next deployment (goes live when the site next deploys; the current site keeps showing the previous export until then)</span>
          <span className="chip">✅ Live — published AND included in a completed deployment</span>
        </div>
        <p className="mt-2 rounded-xl bg-[#FEF3C7] px-4 py-2.5 text-[.82rem] font-bold text-[var(--color-cocoa)]">⚠️ Publishing does NOT change the live website instantly. There is deliberately no automatic deployment hook and no deployment secret in this page. To make published mappings live, deploy the site as usual (any normal deployment rebuilds the export from the database). Never publish a mapping you have not checked against the official syllabus.</p>
        <p className="mt-2 text-[.82rem] font-bold text-[var(--color-toffee)]">Session role: {role ?? "…"} {canWrite ? "· writing enabled" : "· sign in as owner/admin (Live Bridge) to write — RLS blocks all other writes"}</p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <select value={exam} onChange={(e) => setExam(e.target.value)} className="rounded-full border border-[var(--color-champagne)] bg-[#FFFDF5] px-4 py-2.5 font-bold outline-none" aria-label="Exam">
            {exams.map((x) => <option key={x} value={x}>{x}</option>)}
          </select>
          <input value={filter} onChange={(e) => setFilter(e.target.value)} placeholder="Filter units…" className="rounded-full border border-[var(--color-champagne)] bg-[#FFFDF5] px-4 py-2.5 font-medium outline-none" aria-label="Filter units" />
          <span className="chip">{rows.length} mappings</span>
          {Object.entries(counts).map(([k, v]) => <span key={k} className="chip">{k}: {v}</span>)}
          <button disabled={!canWrite || busy} onClick={publishExam} className="btn-gold !min-h-[44px] disabled:opacity-50">🚀 Publish all drafts for this exam</button>
          <button onClick={() => window.location.reload()} className="btn-cream !min-h-[44px]">↻ Reload after sign-in</button>
        </div>
        {msg && <p className="mt-3 rounded-xl bg-[#F7FEE7] px-4 py-2.5 font-bold text-[#3F6212]">{msg}</p>}
      </div>

      <div className="mt-4 space-y-2">
        {busy && <p className="card-gold p-4 font-medium">⏳ Loading…</p>}
        {shown.slice(0, 200).map((r) => (
          <div key={r.requirement_key} className="card-gold flex flex-wrap items-center gap-2 p-4">
            <div className="min-w-[220px] flex-1">
              <p className="font-black text-[var(--color-cocoa)]">{r.subject_slug} · {r.chapter_slug}</p>
              <p className="text-[.72rem] font-bold text-[var(--color-toffee)]">{r.coverage} · {r.source_ref ?? "no source recorded"}</p>
            </div>
            <select defaultValue={r.priority} disabled={!canWrite} onChange={(e) => void saveRow(r, { priority: e.target.value })} className="rounded-full border border-[var(--color-champagne)] bg-[#FFFDF5] px-3 py-2 font-bold outline-none" aria-label="Priority">
              {PRIORITIES.map((p) => <option key={p} value={p}>{p === "must" ? "🔴 must" : p === "important" ? "🟡 important" : "🟢 advanced"}</option>)}
            </select>
            <select defaultValue={r.verification_status} disabled={!canWrite} onChange={(e) => void saveRow(r, { verification_status: e.target.value })} className="rounded-full border border-[var(--color-champagne)] bg-[#FFFDF5] px-3 py-2 font-bold outline-none" aria-label="Verification">
              {VERIFS.map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
            <select defaultValue={r.status} disabled={!canWrite} onChange={(e) => void saveRow(r, { status: e.target.value })} className="rounded-full border border-[var(--color-champagne)] bg-[#FFFDF5] px-3 py-2 font-bold outline-none" aria-label="Status">
              {["draft", "published", "archived", "superseded"].map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>
        ))}
        {shown.length > 200 && <p className="text-center font-medium">Showing first 200 — use the filter to narrow.</p>}
        {!busy && !shown.length && <p className="card-gold p-4 text-center font-medium">No mappings found for this exam yet.</p>}
      </div>
    </section>
  );
}
