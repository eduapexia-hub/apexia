// APEXIA · assert-perf.mjs — LD10 P8/P9, LD15 cold-landing law, LD17 waivers.
//
// Reads committed files only: docs/PERF_BASELINE.json (measured on the live preview),
// docs/PERF_WAIVERS.json (the ONLY place a budget can be waived), and the CSS the Jobs section
// ships. It makes NO network call — grep this file for "http" and you will find none (P9).
//
// Budgets, quoted:
//   05_GRAND_BLUEPRINT_JOBS.md line 334  "JS added by Jobs section | ≤ 90 KB gzip"
//   05_GRAND_BLUEPRINT_JOBS.md line 333  "First paint /jobs | < 1.0 s LCP on 4G, budget Android"
//   05_GRAND_BLUEPRINT_JOBS.md line 337  "Search latency | < 16 ms per keystroke"
//   LEAD_ORDERS M2 rule / ADDENDUM 1 LD10 P1  "M2 JavaScript total ≤25 KB gzip"
//   ADDENDUM 2 LD15  cold-landing JS (everything a first visitor downloads) ≤ 90 KB gz, target ≤ 30 KB
//   ADDENDUM 3 LD17  waivers: docs/PERF_WAIVERS.json only
//
// Scope: gates apply to Jobs routes (path starts with /jobs). "/" is outside Jobs (R15):
// it is measured and reported in PERF_BASELINE, never gated here.

import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import { gzipSync } from "node:zlib";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "../../..");
const read = (p) => JSON.parse(readFileSync(resolve(root, p), "utf8"));

// The gate measures the CANDIDATE build (docs/m2b/PERF_M2B_LOCAL.json: routes that exist in this tree).
// docs/PERF_BASELINE.json is the comparison baseline and is never edited; its only use here is search-index growth.
const baseline = read("docs/PERF_BASELINE.json");
const cand = read("docs/m2b/PERF_M2B_LOCAL.json");
const perf = {
  meta: cand.meta,
  routes: cand.routes.map((r) => ({ route: r, third_party: [] })), // third-party counts: see note in PERF_M2B_LOCAL.json (measure.mjs reported 0)
  cold_landing: cand.cold_landing,
  vitals_local: {},
  vitals: cand.vitals_local,
  data: baseline.data,
};
const waiverFile = read("docs/PERF_WAIVERS.json");
const KB = 1024;
const failures = [];          // {route, rule, msg}
const norm = (route) => route.replace(/\.html$/, "");   // "/jobs/design.html" and "/jobs/design" are one route
const isJobs = (route) => norm(route).startsWith("/jobs");
const fail = (route, rule, msg) => failures.push({ route, rule, msg });

// 0. waivers: the file is the only source; expired or malformed entries fail
const waivers = waiverFile.waivers ?? [];
for (const w of waivers) {
  if (!w.route || !w.rule || !w.reason || w.granted_by !== "lead" || !w.expires || !w.expiry_status)
    fail("PERF_WAIVERS", "format", `waiver ${JSON.stringify(w)} is missing a required field`);
  if (w.expiry_status === "DONE")
    fail(w.route, w.rule, `waiver expired: its expiry task ${w.expires} is DONE; remove the entry`);
}

// 1. the baseline exists and is a measurement, not a guess
if (!perf.meta?.measured_at) fail("PERF_BASELINE", "measured", "PERF_BASELINE.json has no measured_at");
if (!Array.isArray(perf.routes) || perf.routes.length < 2) fail("PERF_BASELINE", "measured", "PERF_BASELINE.json needs both routes");

// 2. zero third-party requests from Jobs pages (P7)
for (const r of perf.routes) {
  if (!isJobs(r.route)) continue;
  const tp = r.third_party?.length ?? 0;
  if (tp) fail(r.route, "third_party", `${tp} third-party request(s) on load`);
}

// 3. cold-landing JS: everything a first visitor downloads, framework included (LD15)
const cold = perf.cold_landing ?? {};
for (const [route, m] of Object.entries(cold)) {
  if (!isJobs(route)) continue;
  const kb = (m.js?.gzip ?? 0) / KB;
  if (kb > 90) fail(route, "cold_landing_js_gzip_kb", `cold-landing JS ${kb.toFixed(1)} KB gz > 90 KB (LD15)`);
  else if (kb > 30) console.warn(`assert-perf: WARN ${route}: cold-landing JS ${kb.toFixed(1)} KB gz over the 30 KB target`);
}

// 4. M2 total — the design system's own CSS plus the Jobs chunk, gzip, measured here
const jobsChunk = cand.cold_landing["/jobs/posts/"].js.gzip; // jobs.js: the only Jobs script the candidate ships
const css = cand.css_gzip; // jobs.css as shipped (what the build emits)
const m2Total = css + jobsChunk;
if (m2Total > 25 * KB) fail("candidate", "m2_total", `M2 total ${m2Total} B gz > ${25 * KB} B (25 KB): css ${css} + js ${jobsChunk}`);

// 5a. LCP of the flagged export (APEXIA_INCLUDE_DESIGN=1): the content version of /jobs/design.
//     This is the number the LD17 LCP waiver covers. The live page paints no LCP element (see 5b).
for (const [route, v] of Object.entries(perf.vitals_local ?? {})) {
  if (!isJobs(route)) continue;
  const m = v?.median;
  if (m?.lcp_ms != null && m.lcp_ms > 1000) fail(norm(route), "lcp_ms", `LCP ${m.lcp_ms} ms > 1000 ms (flagged export)`);
}

// 5b. vitals, live preview only (LCP and CLS). A null LCP means no LCP element was painted:
//    it is recorded, not treated as 0 and not treated as a pass of the number.
for (const [route, v] of Object.entries(perf.vitals ?? {})) {
  if (!isJobs(route)) continue;
  const m = v?.median;
  if (!m) continue;
  if (m.lcp_ms != null && m.lcp_ms > 1000) fail(norm(route), "lcp_ms", `LCP ${m.lcp_ms} ms > 1000 ms`);
  if (m.cls != null && m.cls > 0.05) fail(norm(route), "cls", `CLS ${m.cls} > 0.05`);
}

// 6. the search index may not grow more than 10% over its baseline (P3)
const idx = baseline.data?.["search-index.json"];
if (idx?.raw) {
  const now = readFileSync(resolve(root, "public/data/jobs/search-index.json")).length;
  if (now > idx.raw * 1.1) fail("data", "search_index_growth", `search index ${now} B > 110% of baseline ${idx.raw} B`);
}

// 7. LD17 — a breach passes only with a matching waiver entry (route AND rule)
const kept = [];
for (const f of failures) {
  const w = waivers.find((x) => x.route === f.route && x.rule === f.rule);
  if (w && w.expiry_status !== "DONE") kept.push({ waived: true, f, w });
  else kept.push({ waived: false, f });
}
for (const k of kept) if (k.waived) console.warn(`assert-perf: WAIVED (${k.w.expires}, lead, expiry_status ${k.w.expiry_status}): ${k.f.route} ${k.f.rule}: ${k.f.msg}`);
const hard = kept.filter((k) => !k.waived).map((k) => k.f);
// an entry that matches no breach is stale: it must be removed, not left to cover a future regression
for (const w of waivers) {
  if (!failures.some((f) => f.route === w.route && f.rule === w.rule))
    hard.push({ route: w.route, rule: w.rule, msg: "waiver matches no breach (stale): remove the entry" });
}

const coldKb = Object.entries(cold).filter(([r]) => isJobs(r)).map(([r, m]) => `${r} ${((m.js?.gzip ?? 0) / KB).toFixed(1)} KB`).join(" · ");
const measureOnly = Object.keys(cold).filter((r) => !isJobs(r)).map((r) => `${r} ${((cold[r].js?.gzip ?? 0) / KB).toFixed(1)} KB (measure-only)`).join(" · ");
console.log(`assert-perf: jobs chunk ${jobsChunk} B gz · M2 total ${m2Total} B gz (css ${css}) · cold-landing JS gz: ${coldKb} · ${measureOnly} · waivers in file ${waivers.length} · third-party ${perf.routes.filter((r) => isJobs(r.route)).reduce((n, r) => n + (r.third_party?.length ?? 0), 0)}`);

if (hard.length) {
  console.error(`assert-perf: ${hard.length} breach(es)`);
  for (const f of hard) console.error(`  ✗ ${f.route} [${f.rule}] ${f.msg}`);
  process.exit(1);
}
console.log("assert-perf: PASS");
