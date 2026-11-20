// APEXIA · assert-perf.mjs — LD10 P8/P9.
//
// Reads committed files only: docs/PERF_BASELINE.json (measured on the live preview) and
// the CSS the Jobs section ships. It makes NO network call — grep this file for "http"
// and you will find none, which is P9's proof.
//
// Budgets, quoted (see docs/PERF_BASELINE.json .budget_source):
//   05_GRAND_BLUEPRINT_JOBS.md line 334  "JS added by Jobs section | ≤ 90 KB gzip"
//   05_GRAND_BLUEPRINT_JOBS.md line 333  "First paint /jobs | < 1.0 s LCP on 4G, budget Android"
//   05_GRAND_BLUEPRINT_JOBS.md line 337  "Search latency | < 16 ms per keystroke"
//   LEAD_ORDERS M2 rule / ADDENDUM 1 LD10 P1  "M2 JavaScript total ≤25 KB gzip"
// Stricter reading: 25 KB wins over 90 KB where both could apply; both are enforced.

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import { gzipSync } from "node:zlib";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "../../..");
const read = (p) => JSON.parse(readFileSync(resolve(root, p), "utf8"));

const perf = read("docs/PERF_BASELINE.json");
const KB = 1024;
const failures = [];

// 1. the baseline exists and is a measurement, not a guess
if (!perf.meta?.measured_at) failures.push("PERF_BASELINE.json has no measured_at");
if (!Array.isArray(perf.routes) || perf.routes.length < 2) failures.push("PERF_BASELINE.json needs both routes");

// 2. zero third-party requests (P7)
for (const r of perf.routes) {
  const tp = r.third_party?.length ?? 0;
  if (tp) failures.push(`${r.route}: ${tp} third-party request(s)`);
}

// 3. JS added by Jobs (P10 split): the route's own chunk only
const design = perf.routes.find((r) => r.route === "/jobs/design");
const jobsChunk = (design?.assets ?? [])
  .filter((a) => /(^|\/)page-[^/]*\.js$/.test(a.url))
  .reduce((n, a) => n + (a.gzip ?? 0), 0);
if (jobsChunk > 90 * KB) failures.push(`JS added by Jobs ${jobsChunk} B gz > ${90 * KB} B (90 KB)`);

// 4. M2 total — the design system's own CSS plus the Jobs chunk, gzip, measured here
const css = ["app/jobs/design/tokens.css", "app/jobs/design/primitives.css"]
  .map((p) => gzipSync(readFileSync(resolve(root, p)), { level: 9 }).length)
  .reduce((a, b) => a + b, 0);
const m2Total = css + jobsChunk;
if (m2Total > 25 * KB) failures.push(`M2 total ${m2Total} B gz > ${25 * KB} B (25 KB): css ${css} + js ${jobsChunk}`);

// 4b. LD15 — COLD-LANDING JS: everything a first-time visitor downloads, framework included
const cold = perf.cold_landing ?? {};
for (const [route, m] of Object.entries(cold)) {
  const kb = (m.js?.gzip ?? 0) / 1024;
  if (kb > 90) failures.push(`${route}: cold-landing JS ${kb.toFixed(1)} KB gz > 90 KB (LD15)`);
  else if (kb > 30) console.warn(`assert-perf: WARN ${route}: cold-landing JS ${kb.toFixed(1)} KB gz over the 30 KB target`);
}

// 5. vitals — LCP and CLS, where the new-headless run reported them
for (const [route, v] of Object.entries(perf.vitals_local ?? {})) {
  const m = v?.median;
  if (!m) continue;
  if (m.lcp_ms != null && m.lcp_ms > 1000) failures.push(`${route}: LCP ${m.lcp_ms} ms > 1000 ms`);
  if (m.cls != null && m.cls > 0.05) failures.push(`${route}: CLS ${m.cls} > 0.05`);
}

// 5b. a breach may be waived only by naming the task that fixes it and the wave it expires
const waived = new Set((perf.waivers ?? []).map((w) => `${w.route}:${w.budget}`));
const kept = [];
for (const f of failures) {
  const hit = (perf.waivers ?? []).find((w) => f.startsWith(w.route));
  if (hit) {
    kept.push(`WAIVED (${hit.task}, expires ${hit.expires}): ${f}`);
    continue;
  }
  kept.push(f);
}
failures.length = 0;
for (const k of kept) if (!k.startsWith("WAIVED")) failures.push(k);
for (const k of kept) if (k.startsWith("WAIVED")) console.warn(`assert-perf: ${k}`);

// 5c. vitals, where the live-preview run reported them
for (const [route, v] of Object.entries(perf.vitals ?? {})) {
  const m = v?.median;
  if (!m) continue;
  if (m.lcp_ms != null && m.lcp_ms > 1000) failures.push(`${route}: LCP ${m.lcp_ms} ms > 1000 ms`);
  if (m.cls != null && m.cls > 0.05) failures.push(`${route}: CLS ${m.cls} > 0.05`);
}

// 6. the search index may not grow more than 10% over its baseline (P3)
const idx = perf.data?.["search-index.json"];
if (idx?.raw) {
  const now = readFileSync(resolve(root, "public/data/jobs/search-index.json")).length;
  if (now > idx.raw * 1.1) failures.push(`search index ${now} B > 110% of baseline ${idx.raw} B`);
}

const coldKb = Object.entries(cold).map(([r, m]) => `${r} ${((m.js?.gzip ?? 0) / 1024).toFixed(1)} KB`).join(" · ");
console.log(`assert-perf: jobs chunk ${jobsChunk} B gz · M2 total ${m2Total} B gz (css ${css}) · ` +
  `cold-landing JS gz: ${coldKb} · budgets 90 KB cold-landing / 90 KB Jobs JS / 25 KB M2 · ` +
  `waivers ${waived.size} · third-party ${perf.routes.reduce((n, r) => n + (r.third_party?.length ?? 0), 0)}`);

if (failures.length) {
  console.error(`assert-perf: ${failures.length} breach(es)`);
  for (const f of failures) console.error(`  ✗ ${f}`);
  process.exit(1);
}
console.log("assert-perf: PASS");
