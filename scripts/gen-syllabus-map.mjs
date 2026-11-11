/* Step 579 (Directive Step 4): syllabus-map reconciliation + static export.
   Pipeline: Supabase syllabus_map (published rows, public read via
   publishable key) -> lib/syllabus-export.json -> exam hubs at prerender.
   If the DB has no published rows yet, the export is derived from the
   reconciled examPaths profiles (all 43 exams x 6 profiles x 5 subjects)
   and marked source="examPaths-fallback", verification provisional.
   Also emits supabase/seed_syllabus_map_v2.generated.sql (draft rows,
   idempotent upserts on requirement_key) for owner-approved application
   via the Management API, and validates every referenced unit slug
   exists in its universe. Never invents a mapping. */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { createRequire } from "node:module";
import Module from "node:module";

const root = process.cwd();
const require = createRequire(import.meta.url);
const ts = require("typescript");
const compile = (module, filename) => {
  const src = fs.readFileSync(filename, "utf8");
  module._compile(ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true }, fileName: filename }).outputText, filename);
};
Module._extensions[".ts"] = compile; Module._extensions[".tsx"] = compile;
const origResolve = Module._resolveFilename;
Module._resolveFilename = function (request, ...args) {
  if (request.startsWith("@/")) request = path.join(root, request.slice(2));
  try { return origResolve.call(this, request, ...args); } catch {
    const parent = args[0] && args[0].filename ? path.dirname(args[0].filename) : root;
    for (const base of [path.join(root, request), path.resolve(parent, request)])
      for (const ext of [".ts", ".tsx", ".js", ".json"]) { if (fs.existsSync(base + ext)) return base + ext; if (fs.existsSync(path.join(base, "index" + ext))) return path.join(base, "index" + ext); }
    throw new Error("Cannot resolve " + request);
  }
};

const { exams } = require(path.join(root, "lib/exams.ts"));
const ep = require(path.join(root, "lib/examPaths.ts"));
const universes = {
  mathematics: require(path.join(root, "lib/mathsUniverse.ts")).mathsUnits,
  reasoning: require(path.join(root, "lib/reasoningUniverse.ts")).reasoningUnits,
  science: require(path.join(root, "lib/scienceUniverse.ts")).scienceUnits,
  english: require(path.join(root, "lib/englishUniverse.ts")).englishUnits,
  gk: require(path.join(root, "lib/gkUniverse.ts")).gkUnits,
};

// 1) Try the authoritative DB layer (published rows only, RLS-enforced).
let dbRows = [];
try {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://grpljrehqhauydoxvgwx.supabase.co";
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || "sb_publishable_EG0F5204d1wKZrw-hka1DA_u6Qf0p1T";
  const res = await fetch(`${url}/rest/v1/syllabus_map?select=exam_slug,subject_slug,chapter_slug,priority,status&status=eq.published&limit=10000`, { headers: { apikey: key, Authorization: `Bearer ${key}` } });
  if (res.ok) { const j = await res.json(); if (Array.isArray(j)) dbRows = j.filter((r) => r.exam_slug && r.subject_slug && r.chapter_slug && r.priority); }
} catch { /* offline build: fallback below */ }

// 2) Build profile assignments.
const profiles = {};
const profileIds = ep.PROFILES.map((p) => p.id);
if (dbRows.length) {
  // DB rows are exam-level; group them onto each exam's current profile.
  for (const id of profileIds) profiles[id] = ep.profileAssignments(id);
  for (const exam of exams) {
    const prof = ep.profileForExam(exam).id;
    for (const r of dbRows.filter((x) => x.exam_slug === exam.slug))
      if (profiles[prof]?.[r.subject_slug]) profiles[prof][r.subject_slug][r.chapter_slug] = r.priority;
  }
} else {
  for (const id of profileIds) profiles[id] = ep.profileAssignments(id);
}

// 3) Exam-level reconciliation + validation.
const examOut = {}; let totalRows = 0; const invalid = [];
const sharing = new Map();
for (const exam of exams) {
  const prof = ep.profileForExam(exam);
  const a = profiles[prof.id];
  let count = 0;
  for (const [subject, map] of Object.entries(a)) for (const slug of Object.keys(map)) {
    count++;
    const key = `${subject}:${slug}`; sharing.set(key, (sharing.get(key) ?? 0) + 1);
    if (!universes[subject]?.some((u) => u.slug === slug)) invalid.push(`${exam.slug}:${subject}:${slug}`);
  }
  examOut[exam.slug] = { profile: prof.id, profileLabel: prof.label, assignments: count };
  totalRows += count;
}
if (invalid.length) { console.error("INVALID unit slugs:", invalid.slice(0, 10)); process.exit(1); }

const payload = {
  version: 2,
  source: dbRows.length ? "supabase-syllabus_map-published" : "examPaths-fallback",
  verification: dbRows.length ? "as-recorded-in-db" : "provisional — profiles reconciled from lib/examPaths.ts; several official syllabi still secondary (C-4)",
  exams: examOut, profiles,
};
payload.hash = crypto.createHash("sha256").update(JSON.stringify({ profiles, exams: examOut })).digest("hex").slice(0, 16);
fs.writeFileSync(path.join(root, "lib/syllabus-export.json"), JSON.stringify(payload, null, 1));

// 4) Seed SQL (draft, idempotent) for owner-approved DB application.
const esc = (s) => String(s).replace(/'/g, "''");
const lines = ["-- GENERATED by scripts/gen-syllabus-map.mjs (Step 579). Draft rows only; publish via Admin (Step 580).", "begin;"];
for (const exam of exams) {
  const prof = ep.profileForExam(exam);
  for (const [subject, map] of Object.entries(profiles[prof.id])) for (const [slug, priority] of Object.entries(map)) {
    const rk = `${exam.slug}:${subject}:${slug}`;
    const coverage = (sharing.get(`${subject}:${slug}`) ?? 0) > 1 ? "shared" : "unique";
    lines.push(`insert into public.syllabus_map (requirement_key, exam_slug, subject_slug, chapter_slug, priority, coverage, source_ref, verification_status, status) values ('${esc(rk)}','${esc(exam.slug)}','${subject}','${slug}','${priority}','${coverage}','lib/examPaths.ts profile ${prof.id} (Step 579 reconciliation)','provisional','draft') on conflict (requirement_key) where requirement_key is not null do update set priority=excluded.priority, coverage=excluded.coverage, updated_at=now();`);
  }
}
lines.push("commit;");
fs.writeFileSync(path.join(root, "supabase/seed_syllabus_map_v2.generated.sql"), lines.join("\n") + "\n");
console.log(`syllabus export: source=${payload.source} exams=${exams.length} profiles=${profileIds.length} examAssignments=${totalRows} hash=${payload.hash} seedRows=${lines.length - 3}`);
