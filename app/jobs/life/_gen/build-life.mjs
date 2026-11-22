// APEXIA · M3 Life Engine — static build.
// Run AFTER app/jobs/_gen/build.mjs (that script clears public/jobs/).
//   node app/jobs/_gen/build.mjs && node app/jobs/life/_gen/build-life.mjs
//
// Reads ONLY committed files:
//   docs/m3/rules/{rules,coverage,windows,directory_patterns}.json
//   docs/m3/notices/*.pdf (hash-checked), public/data/jobs/exams.json, authorities.json,
//   docs/f1/syllabus_completeness.csv
// Writes public/jobs/life/** and public/jobs/assets/life*.{js,mjs,css}.
// Fails the build on any validation error. Makes no network request; output contains no third-party URL.
import { readFileSync, writeFileSync, mkdirSync, existsSync, copyFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import * as E from "../_engine/engine.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../../../..");
const OUT = join(ROOT, "public", "jobs", "life");
const ASSETS = join(ROOT, "public", "jobs", "assets");
const rd = (p) => JSON.parse(readFileSync(join(ROOT, p), "utf8"));
// Build date (India time). Defaults to the session date given to the project (2026-11-19).
// Two separate notions of time:
//  - BUILD_AT: the instant the build ran (ISO timestamp, recorded for provenance only).
//  - TODAY: the India (Asia/Kolkata) calendar date used for the static "as built" snapshot. It comes from the
//    build clock unless APEXIA_TODAY (YYYY-MM-DD) pins it for a reproducible build. The browser recomputes
//    every date from the visitor's own clock at runtime, so this value only affects the static fallback text.
const BUILD_AT = new Date().toISOString();
const TODAY = process.env.APEXIA_TODAY || E.istDate(new Date());
if (!E.isValidISODate(TODAY)) { console.error("APEXIA_TODAY must be a real YYYY-MM-DD date"); process.exit(1); }
const fails = [];
const must = (cond, msg) => { if (!cond) fails.push(msg); };

const EXAMS = rd("public/data/jobs/exams.json");
const AUTH = rd("public/data/jobs/authorities.json");
const RULESF = rd("docs/m3/rules/rules.json");
const RULES = RULESF.rules;
const COVERAGE = rd("docs/m3/rules/coverage.json").exams;
const WINDOWS = rd("docs/m3/rules/windows.json").windows;
const PATTERNS = rd("docs/m3/rules/directory_patterns.json").patterns;
const SLUGS = new Set(EXAMS.map((e) => e.slug));
const AUTH_BY = Object.fromEntries(AUTH.map((a) => [a.slug, a]));
const STATES = new Set(RULESF.verification_states);
// Official hosts only. A source URL on any other host fails the build.
const OFFICIAL_HOSTS = ["psc.wb.gov.in", "wbcsc.org.in", "westbengalssc.com", "mscwb.org", "prb.wb.gov.in", "wbbeprimary.org", "wbsedcl.in", "wbpolice.gov.in", "calcuttahighcourt.gov.in", "hrb.wb.gov.in", "wbhrb.in", "wbpsc.gov.in", "wbbpe.wb.gov.in"];

// ---------------------------------------------------------------- validation
must(EXAMS.length === COVERAGE.length, `coverage rows ${COVERAGE.length} != exams ${EXAMS.length}`);
for (const r of RULES) {
  must(SLUGS.has(r.exam_slug), `${r.id}: unknown exam ${r.exam_slug}`);
  must(STATES.has(r.verification), `${r.id}: verification '${r.verification}' not in the allowed states`);
  must(r.cycle?.label, `${r.id}: missing cycle label`);
  must(r.source?.publisher && r.source?.document && r.source?.locator, `${r.id}: incomplete source`);
  if (r.verification !== "CANNOT BE DETERMINED") must(r.structured !== undefined, `${r.id}: missing structured field`);
  const host = r.source?.url ? new URL(r.source.url).host : "";
  must(OFFICIAL_HOSTS.some((h) => host === h || host.endsWith("." + h)), `${r.id}: host ${host} is not an allowed official host`);
  if (r.source?.file) {
    const p = join(ROOT, r.source.file);
    must(existsSync(p), `${r.id}: retained file missing ${r.source.file}`);
    if (existsSync(p)) {
      const got = createHash("sha256").update(readFileSync(p)).digest("hex");
      must(got === r.source.sha256, `${r.id}: SHA-256 mismatch for ${r.source.file}`);
    }
  } else if (r.source?.retained === false) {
    must(r.source.note || r.source.read_via, `${r.id}: unretained source needs a note`);
  }
}
for (const w of WINDOWS) must(!w.exam_slug || SLUGS.has(w.exam_slug), `${w.id}: unknown exam ${w.exam_slug}`);
for (const p of PATTERNS) must(SLUGS.has(p.exam_slug), `pattern ${p.exam_slug}: unknown exam`);
for (const c of COVERAGE) must(SLUGS.has(c.exam_slug), `coverage ${c.exam_slug}: unknown exam`);
if (fails.length) { console.error("LIFE BUILD FAILED:\n - " + fails.join("\n - ")); process.exit(1); }

// ---------------------------------------------------------------- data for the browser
// Columns are read BY HEADER NAME. (A positional read used column 4, variants_n, as the topic count.)
const sylLines = readFileSync(join(ROOT, "docs/f1/syllabus_completeness.csv"), "utf8").trim().split(/\r?\n/);
const sylHead = sylLines[0].split(",");
const col = (name) => { const i = sylHead.indexOf(name); must(i >= 0, `syllabus csv missing column ${name}`); return i; };
const syllabusRows = sylLines.slice(1).map((l) => l.split(","));
const syllabus = Object.fromEntries(syllabusRows.map((c) => [c[col("exam")], {
  topics: Number(c[col("topics_in_corpus_field")]) || 0,       // published topic count; 0 means none published
  topics_status: c[col("topics_status")],
  status: c[col("status")],
}]));
const exams = EXAMS.map((e) => ({
  slug: e.slug,
  name: e.name,
  stages: e.stages,
  subjects: e.subjects,
  posts_covered: e.posts_covered,
  authorities: e.authority_slugs.split(",").map((s) => s.trim()).filter(Boolean).map((s) => ({ slug: s, name: AUTH_BY[s]?.name || s, host: AUTH_BY[s]?.host || null, url: AUTH_BY[s]?.source_url || null, status: AUTH_BY[s]?.status || null })),
}));
const catalogue = { schema: "apexia.life.catalogue/1", built_for: TODAY, built_at: BUILD_AT, timezone: "Asia/Kolkata", exams, rules: RULES, windows: WINDOWS, coverage: COVERAGE, patterns: PATTERNS, syllabus, verification_states: RULESF.verification_states };

// ---------------------------------------------------------------- HTML helpers
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const NAV = [["/jobs/", "Jobs"], ["/jobs/life/", "Life Engine"], ["/jobs/life/profile/", "Profile"], ["/jobs/life/calendar/", "Calendar"]];
const pages = [];
function shell({ file, title, h1, lead = "", body, current = "", script = false, crumbs = [] }) {
  const crumbHtml = crumbs.length ? `<nav class="jb-crumbs" aria-label="Breadcrumb"><ol>${[["/jobs/", "Jobs"], ["/jobs/life/", "Life Engine"], ...crumbs].map(([h, l], i, a) => i === a.length - 1 ? `<li aria-current="page">${esc(l)}</li>` : `<li><a href="${esc(h)}">${esc(l)}</a></li>`).join("")}</ol></nav>` : "";
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} · Apexia Life Engine</title>
<meta name="description" content="${esc(lead.replace(/<[^>]+>/g, "").slice(0, 150))}">
<meta name="robots" content="noindex, nofollow, noarchive">
<link rel="stylesheet" href="/jobs/assets/jobs.css">
<link rel="stylesheet" href="/jobs/assets/life.css">
<meta name="theme-color" content="#FFC400">
</head>
<body class="apexia-design life">
<a class="jb-skip" href="#main">Skip to content</a>
<header class="jb-top"><div class="jb-wrap">
  <a class="jb-brand" href="/jobs/">Apexia Jobs<small>West Bengal</small></a>
  <nav class="jb-nav" aria-label="Life Engine sections">${NAV.map(([h, l]) => `<a href="${h}"${current === h ? ' aria-current="page"' : ""}>${esc(l)}</a>`).join("")}</nav>
</div></header>
<main id="main" class="jb-wrap">
${crumbHtml}
<h1>${esc(h1)}</h1>
${lead ? `<p class="jb-lead">${lead}</p>` : ""}
<p class="life-status" role="status" aria-live="polite" id="life-status"></p>
${body}
<footer class="jb-foot">
  <p>Everything on these pages is computed in your browser from your own entries and from official sources listed on each record. Apexia does not receive, store or transmit your profile. Apexia's reading of an official rule is not a legal opinion; the official notice decides.</p>
  <nav aria-label="Footer"><a href="/jobs/">Jobs home</a><a href="/jobs/life/">Life Engine</a><a href="/jobs/life/profile/">Your profile</a></nav>
</footer>
</main>
${script ? '<script type="module" src="/jobs/assets/life.js"></script>' : ""}
</body>
</html>
`;
  pages.push({ file, html });
}
const srcLink = (s) => s?.url ? `<a href="${esc(s.url)}" rel="noopener">${esc(s.publisher)}: ${esc(s.document)}</a>` : "source not recorded";
const retained = (s) => s?.file ? `<br><span class="life-mono">${esc(s.file)}</span> · SHA-256 <span class="life-mono">${esc(s.sha256)}</span>` : (s?.retained === false ? `<br><span class="life-note">Not retained: ${esc(s.note || s.read_via || "")}</span>` : "");
const chip = (state) => `<span class="life-chip life-chip--${esc(state.toLowerCase().replace(/[^a-z]+/g, "-"))}">${esc(state)}</span>`;

// ---------------------------------------------------------------- /jobs/life/ dashboard (JS renders the live result)
const coverageCount = (state) => COVERAGE.filter((c) => c.coverage === state).length;
shell({
  file: "index.html",
  title: "Life Engine",
  h1: "Life Engine: what you can apply for",
  current: "/jobs/life/",
  lead: "Enter your details once; Apexia checks them against official rules and lists what fits. Your profile stays on this device.",
  script: true,
  body: `
<section class="life-card" aria-labelledby="needs-profile">
  <h2 id="needs-profile">Your profile</h2>
  <div id="profile-summary"><p>Loading your profile from this device…</p></div>
  <p><a class="life-btn" href="/jobs/life/profile/">Create or edit your profile</a></p>
</section>
<section class="life-card" aria-labelledby="dash-h">
  <h2 id="dash-h">Your dashboard</h2>
  <p class="life-note">Each examination appears once in the three outcome sections (open and eligible, eligible with no open window, not eligible) or in cannot be determined. Upcoming and closing-soon lists are views of published dates and show each exam's outcome. Nothing is guessed.</p>
  <section class="life-sub" aria-labelledby="sec-open">
    <h3 id="sec-open">Open and eligible</h3>
    <p class="life-note">ELIGIBLE on every mandatory official criterion you entered, and an application window is open on a published date.</p>
    <div id="apply-today-body"><p>Loading…</p></div>
  </section>
  <section class="life-sub" aria-labelledby="sec-elig-nowin">
    <h3 id="sec-elig-nowin">Eligible, no open window</h3>
    <p class="life-note">ELIGIBLE on your entries, but no application window is open today on a published date.</p>
    <div id="sec-elig-nowin-body"><p>Loading…</p></div>
  </section>
  <section class="life-sub" aria-labelledby="sec-upcoming">
    <h3 id="sec-upcoming">Upcoming dates</h3>
    <p class="life-note">Published windows that have not opened yet. Outcome shown on each row.</p>
    <div id="sec-upcoming-body"><p>Loading…</p></div>
  </section>
  <section class="life-sub" aria-labelledby="sec-closing">
    <h3 id="sec-closing">Closing soon</h3>
    <p class="life-note">Open published windows that close within 7 days. Outcome shown on each row.</p>
    <div id="sec-closing-body"><p>Loading…</p></div>
  </section>
  <section class="life-sub" aria-labelledby="sec-inelig">
    <h3 id="sec-inelig">Not eligible, with reasons</h3>
    <p class="life-note">A verified official criterion is not met on your entries. Each reason names the rule.</p>
    <div id="sec-inelig-body"><p>Loading…</p></div>
  </section>
  <section class="life-sub" aria-labelledby="sec-cannot">
    <h3 id="sec-cannot">Cannot be determined</h3>
    <p class="life-note">A mandatory criterion is missing from your profile, or no verified official rule covers this exam yet. Not the same as not eligible.</p>
    <div id="sec-cannot-body"><p>Loading…</p></div>
  </section>
</section>
<section class="life-card" aria-labelledby="timeline-h">
  <h2 id="timeline-h">Your timeline</h2>
  <p class="life-note">Published dates only, plus your own entries. Nothing is guessed.</p>
  <div id="timeline-body"><p>Loading…</p></div>
</section>
<section class="life-card" aria-labelledby="all-exams">
  <h2 id="all-exams">All ${EXAMS.length} examinations</h2>
  <div class="life-filters" role="group" aria-label="Filter by outcome">
    <button type="button" class="life-btn life-btn--ghost" data-filter="all" aria-pressed="true">All</button>
    <button type="button" class="life-btn life-btn--ghost" data-filter="eligible" aria-pressed="false">Eligible</button>
    <button type="button" class="life-btn life-btn--ghost" data-filter="cannot" aria-pressed="false">Cannot be determined</button>
    <button type="button" class="life-btn life-btn--ghost" data-filter="not_eligible" aria-pressed="false">Not eligible</button>
  </div>
  <p class="life-note">Outcomes: <strong>ELIGIBLE</strong> = every mandatory official criterion is checked and met. <strong>NOT ELIGIBLE</strong> = a verified official criterion is not met. <strong>CANNOT BE DETERMINED</strong> = a mandatory criterion is missing from your profile, or no verified official rule covers it yet. Missing data never counts as not eligible. The criteria list on each exam page shows which condition was checked and why.</p>
  <div id="exam-list"><noscript><p>Turn on JavaScript to see your verdicts. The full list of examinations and their official-source status is on each exam page.</p></noscript></div>
</section>
<section class="life-card" aria-labelledby="coverage">
  <h2 id="coverage">Source coverage (as built ${esc(TODAY)})</h2>
  <ul class="life-cover">
    <li>${coverageCount("RULE-BACKED")} with official rule records</li>
    <li>${coverageCount("DIRECTORY PATTERN ONLY")} with a corpus directory pattern only (context, never a verdict)</li>
    <li>${coverageCount("CANNOT BE DETERMINED")} with official host reachable but advertisement not yet read</li>
    <li>${coverageCount("NOT ACCESSIBLE")} whose official host returned an error or timed out</li>
    <li>${coverageCount("NOT PUBLISHED")} with only an indicative advertisement</li>
  </ul>
</section>`,
});

// ---------------------------------------------------------------- /jobs/life/profile/
shell({
  file: "profile/index.html",
  title: "Your profile",
  h1: "Your profile",
  current: "/jobs/life/profile/",
  crumbs: [["/jobs/life/profile/", "Profile"]],
  lead: "Stored only in this browser. Export it as a file to keep a copy or move it to another device. Leave any field blank if you do not want to share it; Apexia will then say what is missing.",
  script: true,
  body: `
<form id="profile-form" class="life-card" aria-labelledby="pf-h" novalidate>
  <h2 id="pf-h">Eligibility details</h2>
  <div class="life-grid">
    <label>Date of birth <input type="date" name="dob" autocomplete="bday"></label>
    <label>Domicile <select name="domicile"><option value="">Not stated</option><option value="wb">West Bengal</option><option value="other">Other state</option></select></label>
    <label>Category <select name="category"><option value="">Not stated</option><option value="general">General / UR</option><option value="ews">EWS</option><option value="sc">Scheduled Caste</option><option value="st">Scheduled Tribe</option><option value="obc_ncl">OBC (non-creamy layer)</option><option value="pwbd">Person with benchmark disability</option><option value="transgender">Transgender</option></select></label>
    <label>Highest qualification <select name="highest_qualification"><option value="">Not stated</option><option value="below_madhyamik">Below Madhyamik</option><option value="madhyamik">Madhyamik</option><option value="higher_secondary">Higher Secondary</option><option value="graduate">Graduate (degree)</option><option value="post_graduate">Post-graduate (Master's)</option><option value="phd">Ph.D.</option></select></label>
    <label>Gender <select name="gender"><option value="">Not stated</option><option value="female">Female</option><option value="male">Male</option><option value="other">Other / prefer not to say</option></select></label>
    <label>District <input type="text" name="district" maxlength="60" autocomplete="address-level2"></label>
    <label>Ex-serviceman <select name="ex_serviceman"><option value="">Not stated</option><option value="true">Yes</option><option value="false">No</option></select></label>
    <label>Person with disability (PH/PwD) <select name="ph_pwd"><option value="">Not stated</option><option value="true">Yes</option><option value="false">No</option></select></label>
    <label>Graduation percentage <input type="number" name="graduation_percent" min="0" max="100" step="0.01"></label>
    <label>Do you hold a Master's degree? <select name="has_masters"><option value="">Not stated</option><option value="true">Yes</option><option value="false">No</option></select></label>
    <label>Master's percentage <input type="number" name="masters_percent" min="0" max="100" step="0.01"></label>
    <label>Pursuing a Master's now? <select name="pursuing_post_graduate"><option value="">Not stated</option><option value="true">Yes</option><option value="false">No</option></select></label>
    <label>Master's subject <input type="text" name="pg_subject" maxlength="80"></label>
    <label>B.Ed (NCTE recognised) <select name="has_bed"><option value="">Not stated</option><option value="true">Yes</option><option value="false">No</option></select></label>
    <label>B.A.Ed or B.Sc.Ed <select name="has_baed_or_bsced"><option value="">Not stated</option><option value="true">Yes</option><option value="false">No</option></select></label>
    <label>Law degree (LL.B. or equivalent) <select name="law_degree"><option value="">Not stated</option><option value="true">Yes</option><option value="false">No</option></select></label>
    <label>Advocate enrolment date (Judicial Service) <input type="date" name="bar_enrolment_date"></label>
    <label>Years of government service (0–60) <input type="number" name="govt_service_years" min="0" max="60" step="1"></label>
    <label>Bengali reading, writing and speaking <select name="bengali_ability"><option value="">Not stated</option><option value="true">Yes</option><option value="false">No</option></select></label>
    <label>Is your mother tongue Nepali? <select name="nepali_mother_tongue"><option value="">Not stated</option><option value="true">Yes (exempt from the Bengali requirement)</option><option value="false">No</option></select></label>
    <label>Previous attempts at the West Bengal Judicial Service examination (0 if none) <input type="number" name="attempts_judicial" min="0" max="20" step="1"></label>
  </div>
  <fieldset class="life-prefs"><legend>Examinations you are interested in (optional)</legend><div id="pref-list"></div></fieldset>
  <p><button type="submit" class="life-btn">Save on this device</button></p>
</form>
<section class="life-card" aria-labelledby="io-h">
  <h2 id="io-h">Export and import</h2>
  <p><button type="button" id="export-btn" class="life-btn life-btn--ghost">Export profile (JSON file)</button></p>
  <p><label>Import a profile file <input type="file" id="import-file" accept="application/json,.json"></label></p>
  <div id="io-messages" role="alert"></div>
  <p><button type="button" id="clear-btn" class="life-btn life-btn--danger">Delete profile from this device</button></p>
</section>`,
});

// ---------------------------------------------------------------- /jobs/life/calendar/ (static list, JS re-renders with today's date)
const calEvents = E.calendarEvents(WINDOWS, RULES, TODAY, E.CALENDAR_MONTHS);
const calHtml = calEvents.length
  ? `<ol class="life-cal">${calEvents.map((e) => `<li><time datetime="${esc(e.date)}">${esc(e.date)}</time> <strong>${esc(e.kind)}</strong> · ${esc(e.label)} <span class="life-note">Source: ${srcLink(e.source)}</span></li>`).join("")}</ol>`
  : `<p>No published date falls in the next 12 months from ${esc(TODAY)}.</p>`;
shell({
  file: "calendar/index.html",
  title: "Calendar",
  h1: "Calendar: published dates only",
  current: "/jobs/life/calendar/",
  crumbs: [["/jobs/life/calendar/", "Calendar"]],
  lead: "Every date here is taken from an official source listed beside it. Apexia does not estimate dates. Dates are India time (Asia/Kolkata).",
  script: true,
  body: `<section class="life-card" aria-labelledby="grid-h"><h2 id="grid-h">Month view</h2><p class="life-note">Your own entries are marked personal. Official dates are from the source beside them.</p><div id="cal-grid"></div></section>
<section class="life-card" aria-labelledby="cal-h"><h2 id="cal-h">Next 12 months</h2><div id="cal-body">${calHtml}</div></section>
<section class="life-card"><h2>Past published dates in the data</h2><p class="life-note">Shown for context. Entries here are already past as built.</p>
<ul>${WINDOWS.filter((w) => w.close && w.close < TODAY).map((w) => `<li>${esc(w.close)} · ${esc(w.label)} · ${srcLink(w.source)}</li>`).join("") || "<li>None.</li>"}</ul></section>`,
});

// ---------------------------------------------------------------- /jobs/life/exam/<slug>/ (static record + JS verdict)

// Syllabus hook for an exam page. Stages and subjects are shown as recorded in the canonical exam data
// (variants are separated by " | " in the data). Topic-level content is shown only when it exists.
const variantsOf = (t) => String(t || "").replace(/\s+/g, " ").split(" | ").map((x) => x.trim()).filter(Boolean);
function syllabusHtml(e, sy) {
  const stages = variantsOf(e.stages), subjects = variantsOf(e.subjects);
  const list = (items) => `<ul>${items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
  const prep = E.PREP_REFERENCES[e.slug] || [];
  return `<p class="life-note">Canonical examination identity: <span class="life-mono">${esc(e.slug)}</span>. Same record as the eligibility and journey.</p>
<h3>Stages</h3>${stages.length ? `<p>As recorded (${stages.length} variant${stages.length === 1 ? "" : "s"}):</p>${list(stages)}` : "<p>No stage list is recorded for this exam.</p>"}
<h3>Subjects</h3>${subjects.length ? `<p>As recorded (${subjects.length} variant${subjects.length === 1 ? "" : "s"}):</p>${list(subjects)}` : "<p>No subject list is recorded for this exam.</p>"}
<h3>Topics</h3><p>${sy.topics > 0 ? `${sy.topics} topics published in the record.` : "No topic-level syllabus is published in this record. Apexia does not invent topics."} Syllabus status in the data: <span class="life-mono">${esc(sy.status)}</span>.</p>
<h3>Official preparation documents</h3>${prep.length ? `<ul>${prep.map((p) => `<li><a href="${esc(p.url)}" rel="noopener">${esc(p.label)}</a><br><span class="life-note">${esc(p.note)}</span></li>`).join("")}</ul>` : "<p>No official scheme or syllabus document is recorded for this exam.</p>"}`;
}

const dataExamPages = [];
for (const e of exams) {
  const cov = COVERAGE.find((c) => c.exam_slug === e.slug);
  const rs = RULES.filter((r) => r.exam_slug === e.slug);
  const pats = PATTERNS.filter((p) => p.exam_slug === e.slug);
  const win = WINDOWS.filter((w) => w.exam_slug === e.slug);
  const sy = syllabus[e.slug] || { topics: 0, status: "MISSING" };
  const ruleRows = rs.length ? `<table class="life-table"><thead><tr><th scope="col">Criterion</th><th scope="col">Official rule (as published)</th><th scope="col">Cycle</th><th scope="col">Verification</th><th scope="col">Source</th></tr></thead><tbody>${rs.map((r) => `<tr><td>${esc(r.criterion)}${r.scope === "recruitment" ? '<br><span class="life-note">recruitment rule, not this exam</span>' : ""}</td><td>${esc(r.text)}${r.reason ? `<br><span class="life-note">${esc(r.reason)}</span>` : ""}</td><td>${esc(r.cycle?.label || "")}${r.cycle?.advert_no ? ` (Advt ${esc(r.cycle.advert_no)})` : ""}</td><td>${chip(r.verification)}</td><td>${srcLink(r.source)}${retained(r.source)}<br><span class="life-note">${esc(r.source.locator)}</span></td></tr>`).join("")}</tbody></table>` : `<p>No official eligibility rule is recorded for this examination. Apexia does not estimate one.</p>`;
  const patHtml = pats.length ? `<section class="life-card" aria-labelledby="pat-h"><h2 id="pat-h">Corpus directory pattern (context only)</h2><p class="life-note">A general pattern from the corpus directory. It varies by advertisement and is never used as a verdict for a post.</p><ul>${pats.map((p) => `<li>${esc(p.designation)}: qualification ${esc(p.qualification)}; age ${esc(p.age)}${p.status ? ` <strong>(${esc(p.status)}: ${esc(p.age_conflict || "")})</strong>` : ""}. <span class="life-note">${esc(p.source_locator)}</span></li>`).join("")}</ul></section>` : "";
  const winHtml = win.length ? `<ul>${win.map((w) => `<li>${esc(w.label)}: closes ${esc(w.close || "not published")}${w.open ? `, opens ${esc(w.open)}` : ", opening date not published"} · ${srcLink(w.source)}</li>`).join("")}</ul>` : `<p>No application window is published for this examination in the Jobs data.</p>`;
  const auth = e.authorities.map((a) => `<li>${a.host ? `<a href="/jobs/authority/${esc(a.slug)}/">${esc(a.name)}</a>` : esc(a.name)}</li>`).join("");
  // The project record has the post names first, then "|" and other names used for the same posts (shown separately).
const [postPart = "", ...aliasParts] = String(e.posts_covered || "").split("|");
const postList = postPart.split(";").map((x) => x.trim()).filter(Boolean);
const aliasList = aliasParts.join(",").split(/[,;\n]/).map((x) => x.trim()).filter(Boolean);
const postsHtml = `<section class="life-card" aria-labelledby="posts-h"><h2 id="posts-h">Posts covered</h2>
  <p class="life-note">Posts as recorded in the project's examination data. A post-level result is shown only where a post-specific rule is recorded.</p>
  ${postList.length ? `<ul class="life-list">${postList.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : `<p>No post list is recorded for this examination.</p>`}
  ${aliasList.length ? `<p class="life-note">Other names recorded for these posts: ${esc(aliasList.join("; "))}.</p>` : ""}
  ${cov?.post_note ? `<p class="life-note">${esc(cov.post_note)}</p>` : ""}
</section>`;
shell({
    file: `exam/${e.slug}/index.html`,
    title: e.name,
    h1: e.name,
    current: "/jobs/life/",
    crumbs: [["/jobs/life/", "Life Engine"], [`/jobs/life/exam/${e.slug}/`, e.name]],
    lead: `Coverage: <strong>${esc(cov?.coverage || "CANNOT BE DETERMINED")}</strong>. ${esc(cov?.reason || "")}`,
    script: true,
    body: `
<section class="life-card" aria-labelledby="your-h" data-exam="${esc(e.slug)}" id="your-verdict">
  <h2 id="your-h">Your result</h2>
  <div class="life-verdict-body"><p>Enter your details on the <a href="/jobs/life/profile/">profile page</a> to see how the official rules apply to you. Without a profile, this exam is shown as undetermined for you, which means nothing has been checked yet.</p></div>
</section>
${postsHtml}
<section class="life-card" aria-labelledby="journey-h"><h2 id="journey-h">Journey: Discover → Qualify → Prepare → Apply → Admit → Result → Next step</h2><ol class="life-journey" id="journey"></ol>
<p class="life-note">Dates you enter for admit card, examination or result are recorded as your own entries, not as published dates.</p>
<form id="milestone-form" class="life-grid" aria-label="Your milestones for ${esc(e.name)}">
  <label>Applied on <input type="date" name="applied_on"></label>
  <label>Admit card on <input type="date" name="admit_card_on"></label>
  <label>Examination on <input type="date" name="exam_on"></label>
  <label>Result on <input type="date" name="result_on"></label>
  <p><button type="submit" class="life-btn">Save my dates on this device</button></p>
</form></section>
<section class="life-card" aria-labelledby="rules-h"><h2 id="rules-h">Official rules and their sources</h2>${ruleRows}</section>
${patHtml}
<section class="life-card" aria-labelledby="win-h"><h2 id="win-h">Application windows (published)</h2>${winHtml}</section>
<section class="life-card" aria-labelledby="prep-h"><h2 id="prep-h">Syllabus and preparation</h2>${syllabusHtml(e, sy)}</section>
<section class="life-card" aria-labelledby="auth-h"><h2 id="auth-h">Conducting authorities</h2><ul>${auth || "<li>None listed.</li>"}</ul></section>
<script type="application/json" id="exam-data">${JSON.stringify({ slug: e.slug })}</script>`,
  });
  dataExamPages.push(e.slug);
}

// ---------------------------------------------------------------- write
mkdirSync(join(OUT, "data"), { recursive: true });
mkdirSync(ASSETS, { recursive: true });
writeFileSync(join(OUT, "data", "catalogue.json"), JSON.stringify(catalogue));
for (const { file, html } of pages) {
  const dest = join(OUT, file);
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, html);
}
copyFileSync(join(ROOT, "app/jobs/life/_engine/engine.mjs"), join(ASSETS, "life-engine.mjs"));
copyFileSync(join(ROOT, "app/jobs/life/_client/life.js"), join(ASSETS, "life.js"));
copyFileSync(join(ROOT, "app/jobs/life/_client/life.css"), join(ASSETS, "life.css"));
// Service worker: precaches every Life page, the data and the assets it needs, so the Life Engine
// works offline after one online visit. Version = SHA-256 of the precache contents.
{
  const pre = [...pages.map((p) => "/jobs/life/" + p.file.replace(/index\.html$/, "")), "/jobs/life/data/catalogue.json", "/jobs/assets/life.js", "/jobs/assets/life-engine.mjs", "/jobs/assets/life.css", "/jobs/assets/jobs.css"];
  // precache URL -> file on disk; the version hashes the bytes of every precached file
  const fileOf = (u) => join(ROOT, "public", u.endsWith("/") ? u.replace(/^\/jobs\//, "jobs/") + "index.html" : u.replace(/^\/jobs\//, "jobs/"));
  const h = createHash("sha256");
  for (const u of pre) { must(existsSync(fileOf(u)), `precache target missing: ${u}`); h.update(u).update(readFileSync(fileOf(u))); }
  if (fails.length) { console.error("LIFE BUILD FAILED:\n - " + fails.join("\n - ")); process.exit(1); }
  const version = h.digest("hex").slice(0, 12);
  writeFileSync(join(OUT, "sw.js"), `// Apexia Life Engine service worker. Generated by build-life.mjs. Same-origin only.
const CACHE = "apexia-life-${version}";
const PRECACHE = ${JSON.stringify(pre)};
self.addEventListener("install", (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith("apexia-life-") && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== self.location.origin) return;
  if (!(u.pathname.startsWith("/jobs/life/") || PRECACHE.includes(u.pathname))) return;
  e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request).then((res) => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
    return res;
  })));
});
`);
  console.log("life: service worker cache " + version + ", " + pre.length + " precached URLs");
}
writeFileSync(join(OUT, "build-report.json"), JSON.stringify({ built_for: TODAY, built_at: BUILD_AT, pages: pages.length, exams: dataExamPages.length, rules: RULES.length, windows: WINDOWS.length, calendar_events: calEvents.length, validation: "passed" }, null, 1));
console.log(`life: ${pages.length} pages, ${RULES.length} rules, ${WINDOWS.length} windows, validation passed, built for ${TODAY}`);
