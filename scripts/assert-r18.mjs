// W2b R18 — after `next build`, every typed count on the Jobs surface must be a NUMBERS value.
// A count that is not in NUMBERS (stale) fails the build. Scope: out/jobs-skeleton.html and out/jobs/**.
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";
const numbers = JSON.parse(readFileSync("docs/NUMBERS.json", "utf8")).numbers;
const allowed = new Set(numbers.map((n) => String(n.value)));
const files = [];
const walk = (d) => { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : p.endsWith(".html") && files.push(p); } };
if (existsSync("out/jobs-skeleton.html")) files.push("out/jobs-skeleton.html");
if (existsSync("out/jobs")) walk("out/jobs");
const NOUN = "(authorities|posts|exams|hosts|departments|registers|members|notices|entries|rows|DAs)";
const re = new RegExp(`(\\d[\\d,]*)\\s+${NOUN}\\b|\\bof (\\d[\\d,]*)\\b(?=["'\\s<])`, "g");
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
if (bad.length) { console.error("assert-r18: FAIL\n  " + bad.slice(0, 20).join("\n  ")); process.exit(1); }
console.log(`assert-r18: PASS — ${checked} typed counts in ${files.length} Jobs pages, all NUMBERS values`);
