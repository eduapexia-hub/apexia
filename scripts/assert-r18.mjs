// W2b R18 (extended by FX15 / K7) — every typed count on the Jobs surface must be a NUMBERS value.
// Jobs surface (FAILS on a non-NUMBERS count): out/jobs-skeleton.html, out/jobs/**, public/jobs-skeleton.html.
// Whole built site (REPORTED, not failed; R15 — the site home `/` is outside Jobs and is not edited):
// every .html and .txt under out/ and public/*.html.
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";
import { runGate } from "../app/jobs/_tests/m2b/gallery-gate.mjs";
const numbers = JSON.parse(readFileSync("docs/NUMBERS.json", "utf8")).numbers;
const allowed = new Set(numbers.map((n) => String(n.value)));
const walk = (d, out = []) => { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p, out) : out.push(p); } return out; };
const jobsFiles = [];
if (existsSync("out/jobs-skeleton.html")) jobsFiles.push("out/jobs-skeleton.html");
if (existsSync("public/jobs-skeleton.html")) jobsFiles.push("public/jobs-skeleton.html");
if (existsSync("out/jobs")) walk("out/jobs").filter((p) => p.endsWith(".html")).forEach((p) => jobsFiles.push(p));
const siteFiles = [
  ...(existsSync("out") ? walk("out") : []),
  ...readdirSync("public").filter((f) => f.endsWith(".html")).map((f) => join("public", f)),
].filter((p) => p.endsWith(".html") || p.endsWith(".txt"));
const NOUN = "(authorities|posts|exams|hosts|departments|registers|members|notices|entries|rows|DAs)";
const re = new RegExp(`(\\d[\\d,]*)\\s+${NOUN}\\b|\\bof (\\d[\\d,]*)\\b(?=["'\\s<])`, "g");
const scan = (files) => {
  const bad = [];
  let checked = 0;
  for (const f of files) {
    const t = readFileSync(f, "utf8").replace(/<[^>]+>/g, " ");   // markup between a number and its noun is still a count
    for (const m of t.matchAll(re)) {
      const num = (m[1] ?? m[3]).replace(/,/g, "");
      checked++;
      if (!allowed.has(num)) bad.push(`${f}: "${m[0]}" is not a NUMBERS value`);
    }
  }
  return { bad, checked };
};
const jobs = scan(jobsFiles);
if (jobs.bad.length) { console.error("assert-r18: FAIL (Jobs surface)\n  " + jobs.bad.slice(0, 20).join("\n  ")); process.exit(1); }
const site = scan(siteFiles);
const outside = site.bad.filter((b) => !jobsFiles.some((j) => b.startsWith(j + ":")));
console.log(`assert-r18: PASS — ${jobs.checked} typed counts in ${jobsFiles.length} Jobs pages, all NUMBERS values`);
console.log(`assert-r18: site scan (out/ + public/*.html, ${siteFiles.length} files): ${site.checked} typed counts, ${outside.length} not NUMBERS values outside Jobs (reported, R15: not edited)`);
// summary by top-level area (learning content is not NUMBERS-governed; listed by area, not per file)
const area = (f) => f.split("/").slice(0, 2).join("/").replace(/\.html?$|\.txt$/, "");
const byArea = {};
for (const b of outside) { const a = area(b.split(":")[0]); byArea[a] = (byArea[a] ?? 0) + 1; }
for (const [a, n] of Object.entries(byArea).sort((x, y) => y[1] - x[1]).slice(0, 8)) console.log(`  OUTSIDE-JOBS ${a}: ${n}`);
const kolkata = siteFiles.filter((f) => /\.(html|txt)$/.test(f) && readFileSync(f, "utf8").includes("5,893 posts"));
console.log(`  OUTSIDE-JOBS "5,893 posts" (Kolkata Police news figure, not a NUMBERS key): ${kolkata.length} files, e.g. ${kolkata.slice(0, 3).join(", ")}`);
// M2b gallery production gate (LD5/LD6): the dev gallery and labelled fixtures must not reach out/.
if (runGate("out").length) process.exit(1);
