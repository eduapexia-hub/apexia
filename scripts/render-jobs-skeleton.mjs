// W2b R18 — the skeleton's counts are read from docs/NUMBERS.json at build time.
// Source: scripts/jobs-skeleton.src.html  →  output: public/jobs-skeleton.html
import { readFileSync, writeFileSync } from "node:fs";
const numbers = JSON.parse(readFileSync("docs/NUMBERS.json", "utf8")).numbers;
const byId = Object.fromEntries(numbers.map((n) => [n.id, n.value]));
const src = readFileSync("scripts/jobs-skeleton.src.html", "utf8");
const missing = [];
const out = src.replace(/\{\{([a-z_.]+)\}\}/g, (_, key) => {
  if (!(key in byId)) { missing.push(key); return "?"; }
  return String(byId[key]);
});
if (missing.length) { console.error("render-jobs-skeleton: unknown NUMBERS keys " + missing.join(", ")); process.exit(1); }
writeFileSync("public/jobs-skeleton.html", out);
console.log("render-jobs-skeleton: wrote public/jobs-skeleton.html from NUMBERS.json");
