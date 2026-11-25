/* Step 578 route + bank-integrity gate (static export). */
import fs from "node:fs";
import path from "node:path";
const out = path.join(process.cwd(), "out");
const required = ["index.html", "practice.html", "daily-quiz.html", "pyq.html", "tests.html", "tests/auto.html", "tests/exam.html", "tests/series.html", "exams.html", "learn.html", "sw.js", "bank/manifest.json", "bank/sampler.json"];
let fail = false;
for (const r of required) { const ok = fs.existsSync(path.join(out, r)); console.log(`${ok ? "ok" : "FAIL"} ${r}`); if (!ok) fail = true; }
const m = JSON.parse(fs.readFileSync(path.join(out, "bank/manifest.json"), "utf8"));
let sum = 0; const ids = new Set(); let dup = 0;
for (const s of m.subjects) {
  const rows = JSON.parse(fs.readFileSync(path.join(out, "bank", s.file), "utf8"));
  if (rows.length !== s.count) { console.log(`FAIL count mismatch ${s.name}`); fail = true; }
  sum += rows.length;
  for (const r of rows) { if (ids.has(r.id)) dup++; ids.add(r.id); if (!r.q || !Array.isArray(r.options) || r.options.length < 2 || typeof r.answer !== "number" || !r.why) { console.log(`FAIL malformed ${r.id}`); fail = true; break; } }
}
console.log(`subjects=${m.subjects.length} shardSum=${sum} manifestTotal=${m.total} uniqueIds=${ids.size} dupIds=${dup} hash=${m.hash}`);
if (sum !== m.total || dup) fail = true;
process.exit(fail ? 1 : 0);
