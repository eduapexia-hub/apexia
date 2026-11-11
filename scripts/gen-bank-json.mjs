/* Step 578 (Architecture Directive Step 2): build-time question-bank sharding.
   Aggregates the EXISTING bank exactly as lib/questionbank.ts does (server-side
   only), then emits small static JSON slices under public/bank/ so no client
   page ever downloads the whole bank as a JS bundle again.
   - manifest.json : subjects, topics, counts, shard files (tiny)
   - s<i>.json     : one shard per subject (full BankQ fields + stable id)
   - sampler.json  : stratified small pool for Daily Quiz (<=50/subject)
   - integrity.json: counts / duplicates / per-subject-topic distribution
   No question text, answer, explanation or metadata is altered. Stable IDs are
   assigned deterministically in bankUnique order: q000001, q000002, ... */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { createRequire } from "node:module";
import Module from "node:module";

const root = process.cwd();
const require = createRequire(import.meta.url);
const ts = require("typescript");

// --- minimal TS require hook (transpile-only; types are checked by tsc) ---
const compile = (module, filename) => {
  const src = fs.readFileSync(filename, "utf8");
  const out = ts.transpileModule(src, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true },
    fileName: filename,
  }).outputText;
  module._compile(out, filename);
};
Module._extensions[".ts"] = compile;
Module._extensions[".tsx"] = compile;
const origResolve = Module._resolveFilename;
Module._resolveFilename = function (request, ...args) {
  if (request.startsWith("@/")) request = path.join(root, request.slice(2));
  try { return origResolve.call(this, request, ...args); }
  catch {
    for (const ext of [".ts", ".tsx", ".js", ".json"]) {
      const p = path.join(root, request) + ext;
      if (fs.existsSync(p)) return p;
      const idx = path.join(root, request, "index" + ext);
      if (fs.existsSync(idx)) return idx;
    }
    // extensionless relative imports inside lib/
    const parent = args[0] && args[0].filename ? path.dirname(args[0].filename) : root;
    for (const ext of [".ts", ".tsx"]) { const p = path.resolve(parent, request) + ext; if (fs.existsSync(p)) return p; }
    throw new Error("Cannot resolve " + request);
  }
};

const { bankUnique, questionBank } = require(path.join(root, "lib/questionbank.ts"));
const { topicBankQuestions } = require(path.join(root, "lib/topicBank.ts"));

const outDir = path.join(root, "public/bank");
fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

/* Step 582: controlled subject normalisation (owner-approved). Variant
   labels map to canonical subjects in the SHARD OUTPUT ONLY; the record
   keeps its original label in `subjectRaw` for provenance, and source
   bank files are untouched, so this is fully reversible. */
const aliasDoc = JSON.parse(fs.readFileSync(path.join(root, "scripts/subject-aliases.json"), "utf8"));
const variantToCanonical = new Map();
for (const [canon, variants] of Object.entries(aliasDoc.canonical)) for (const v of variants) variantToCanonical.set(v, canon);
export const canonicalOf = (subject) => {
  if (variantToCanonical.has(subject)) return variantToCanonical.get(subject);
  if (subject.startsWith("Pedagogy (") && subject !== "Pedagogy (Child Dev & Teaching)") return "Pedagogy";
  if (subject.startsWith("West Bengal (")) return "West Bengal GK";
  if (subject.startsWith("History (")) return "History";
  return subject;
};
const normalised = bankUnique.map((q, i) => { const c = canonicalOf(q.subject); const id = "q" + String(i + 1).padStart(6, "0"); return c === q.subject ? { id, ...q } : { id, ...q, subject: c, subjectRaw: q.subject }; });
const subjects = [...new Set(normalised.map((q) => q.subject))].sort();
const manifest = { v: 1, total: bankUnique.length, subjects: [] };
const integrity = {
  generatedBy: "scripts/gen-bank-json.mjs (Step 578)",
  rawAggregated: questionBank.length,
  uniqueByText: bankUnique.length,
  duplicatesRemovedByText: questionBank.length - bankUnique.length,
  bank2TopicBank: topicBankQuestions.length,
  normalisation: { beforeSubjects: [...new Set(bankUnique.map((q) => q.subject))].length, afterSubjects: subjects.length, remappedQuestions: normalised.filter((q) => q.subjectRaw).length },
  subjects: {},
};
const hash = crypto.createHash("sha256");

subjects.forEach((subject, i) => {
  const rows = normalised.filter((q) => q.subject === subject);
  const file = `s${i}.json`;
  fs.writeFileSync(path.join(outDir, file), JSON.stringify(rows));
  const topics = {};
  for (const r of rows) topics[r.topic] = (topics[r.topic] ?? 0) + 1;
  integrity.subjects[subject] = { count: rows.length, topics };
  // manifest stays tiny: topics are derived client-side from the loaded shard.
  manifest.subjects.push({ name: subject, file, count: rows.length });
  hash.update(JSON.stringify(rows.map((r) => r.id + r.q)));
});

// sampler: deterministic seeded shuffle, up to 12 per subject (Daily Quiz pool)
let seed = 578578;
const rnd = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
const sampler = [];
for (const subject of subjects) {
  const rows = normalised.filter((q) => q.subject === subject);
  const idx = rows.map((_, i) => i);
  for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  for (const k of idx.slice(0, 12)) sampler.push(rows[k]);
}
fs.writeFileSync(path.join(outDir, "sampler.json"), JSON.stringify(sampler));
manifest.sampler = { file: "sampler.json", count: sampler.length };
manifest.hash = hash.digest("hex").slice(0, 16);
manifest.totalRaw = questionBank.length;
fs.writeFileSync(path.join(outDir, "manifest.json"), JSON.stringify(manifest, null, 1));
fs.writeFileSync(path.join(root, "bank-integrity.generated.json"), JSON.stringify(integrity, null, 1));
console.log(`bank shards: ${subjects.length} subjects, ${bankUnique.length} unique questions (raw ${questionBank.length}), sampler ${sampler.length}, hash ${manifest.hash}`);
