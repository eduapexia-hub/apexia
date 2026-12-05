// APEXIA · scripts/jobs-build.mjs — F2 Jobs presentation (static HTML, no framework).
//
// Reads ONLY committed data:
//   public/data/jobs/{authorities,exams,posts,registers}.json  (existing, unchanged)
//   public/data/jobs/relations.json                             (relations exported from the jobs schema)
//   docs/NUMBERS.json                                           (counts; every count shown is checked against it)
// Recreates generated pages under public/jobs/**. The repo .gitignore does not ignore this whole tree; run only in a disposable/clean worktree after checking for user files.
// Fails the build (exit 1) on any count mismatch, dangling relation, or unexpected JS.
//
// Rules applied: no data invented; "Official" is the only trust word; missing data is
// omitted or labelled as absent from the record, never filled in. Records are never hidden.

import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync, readdirSync, statSync, copyFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";
import * as C from "./composites.mjs";
import { generate as generateFeeds, csvParse } from "./feeds.mjs";
import {
  EXAM_AUTHORITY_ROLE_LABELS,
  isVerifiedCycleAuthority,
  renderFamilyExamSource,
  renderDataCoverageDisclosure,
  isHttpsSource,
} from "./exam-contract.mjs";
import { vacancyNoticeSourceLinks, recordedNoticeState } from "./vacancy-notice-detail.mjs";
import { renderAuthorityIdentity, renderAuthorityContacts, renderAuthorityRecordStatus, AUTHORITY_PROFILE_ROLE_LABELS } from "./authority-profile.mjs";
import { renderDetailState } from "./detail-state.mjs";

// TEST-ONLY hook (M2-T8): APEXIA_BUILD_ROOT builds the same templates from another root (a fixture).
// Unset in production, where ROOT is the repository. Nothing in production data is read from it.
const ROOT = process.env.APEXIA_BUILD_ROOT ? resolve(process.env.APEXIA_BUILD_ROOT) : resolve(dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
// Departments are WITHHELD from every public page until their count is reconciled (owner ruling).
const DEPTS_PUBLISHED = false;
// Build date (Asia/Kolkata): used only for time-relative application-window status (M3).
const TODAY = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
const OUT = join(ROOT, "public", "jobs");
const rd = (p) => JSON.parse(readFileSync(join(ROOT, p), "utf8"));

const A = rd("public/data/jobs/authorities.json");
const E = rd("public/data/jobs/exams.json");
const P = rd("public/data/jobs/posts.json");
const R = rd("public/data/jobs/registers.json");
const REL = rd("public/data/jobs/relations.json");
const EXAM_CYCLES = Array.isArray(REL.exam_cycles) ? REL.exam_cycles : [];
const EXAM_CYCLE_AUTHORITY = Array.isArray(REL.exam_cycle_authority) ? REL.exam_cycle_authority : [];
const CYCLE_BY_ID = new Map(EXAM_CYCLES.map((cycle) => [cycle.cycle_id, cycle]));
const VERIFIED_CYCLE_AUTHORITY = EXAM_CYCLE_AUTHORITY.filter((edge) =>
  isVerifiedCycleAuthority(edge, CYCLE_BY_ID.get(edge.cycle_id))
);
const cycleRolesForExam = (slug) => VERIFIED_CYCLE_AUTHORITY.filter((edge) =>
  CYCLE_BY_ID.get(edge.cycle_id)?.exam_slug === slug
);
const cycleRolesForAuthority = (slug) => VERIFIED_CYCLE_AUTHORITY.filter((edge) =>
  edge.authority_slug === slug
);
const NUMS = rd("docs/NUMBERS.json").numbers;
const num = (id) => {
  const x = NUMS.find((n) => n.id === id);
  if (!x) throw new Error(`NUMBERS id missing: ${id}`);
  return x.value;
};

// ---------------------------------------------------------------- integrity
const fails = [];
const eq = (label, got, want) => { if (got !== want) fails.push(`${label}: built ${got}, NUMBERS ${want}`); };
eq("authorities.total", A.length, num("authorities.total"));
eq("authorities.corpus+named+added", A.filter((a) => a.origin === "corpus").length, num("authorities.corpus"));
eq("authorities.named_no_url", A.filter((a) => a.origin === "named-no-URL").length, num("authorities.named_no_url"));
eq("authorities.research_added", A.filter((a) => a.origin === "research-added").length, num("authorities.research_added"));
eq("posts listed (public file)", P.length, num("files.posts_json"));
eq("posts stored = listed + internal-only", P.length + REL.meta.internal_only_posts_excluded, num("posts.total"));
eq("exams.total", E.length, num("exams.total"));
eq("registers.total", R.length, num("registers.total"));
// DEPARTMENT FIGURE WITHHELD: DB 50 vs NUMBERS category 46 vs handover 47 are unreconciled. No count is published.
eq("departments withheld (public)", REL.meta.withheld_from_public.includes("departments") ? 1 : 0, 1);
eq("post_department db", REL.meta.db_counts.post_department, num("posts.post_department"));
eq("authority_post db", REL.meta.db_counts.authority_post, num("posts.authority_post"));
eq("exam_post db", REL.meta.db_counts.exam_post, num("exams.exam_post"));
eq("exam_post public = db - internal-only links", REL.exam_post.length, REL.meta.public_counts.exam_post);
eq("exam_authority", REL.exam_authority.length, num("exams.exam_authority"));
eq("register_member", REL.register_member.length, num("register.members"));
eq("notices", REL.notices.length, num("notices.total"));
eq("vacancies", REL.vacancy.length, num("vacancies.total"));
eq("notice_vacancy", REL.notice_vacancy.length, num("notices.notice_vacancy"));
eq("vacancy application-window", REL.vacancy.filter((v) => v.kind === "application-window").length, num("vacancies.application_window"));
eq("vacancy panel", REL.vacancy.filter((v) => v.kind === "panel").length, num("vacancies.panel"));
eq("vacancy cancellation", REL.vacancy.filter((v) => v.kind === "cancellation").length, num("vacancies.cancellation"));
eq("contacts published", A.filter((a) => a.phone || a.email || a.address).length, num("contacts.published"));
// The post page states that no window is linked to a post. That sentence holds only while vacancy_post is empty.
eq("vacancy_post (post-page wording depends on 0)", REL.vacancy_post.length, 0);

rmSync(join(ROOT, "public", "jobs"), { recursive: true, force: true });
const authSlugs = new Set(A.map((a) => a.slug));
const postSlugs = new Set(P.map((p) => p.slug));
const examSlugs = new Set(E.map((e) => e.slug));
const deptSlugs = new Set(REL.departments.map((d) => d.slug));
const regKeys = new Set(R.map((r) => r.key));
const vacSlugs = new Set(REL.vacancy.map((v) => v.slug));
// Notice identity (Purulia fix, 2026-11-19): notice_key is unique; slugs may collide (80-char cut).
// A notice_vacancy row keyed by slug is ambiguous, so it is rejected, not guessed.
const noticeKeys = REL.notices.map((n) => n.notice_key);
if (noticeKeys.some((k) => !k)) fails.push("notice without notice_key");
if (new Set(noticeKeys).size !== noticeKeys.length) fails.push("notice_key is not unique");
const noticeKeySet = new Set(noticeKeys);
const dangling = (label, pairs, ok) => pairs.forEach((p) => { if (!ok(p)) fails.push(`dangling ${label}: ${JSON.stringify(p)}`); });
dangling("post_department.post", REL.post_department, (r) => postSlugs.has(r.post_slug));
dangling("post_department.dept", REL.post_department, (r) => deptSlugs.has(r.department_slug));
dangling("authority_post.auth", REL.authority_post, (r) => authSlugs.has(r.authority_slug));
dangling("authority_post.post", REL.authority_post, (r) => postSlugs.has(r.post_slug));
dangling("exam_post.exam", REL.exam_post, (r) => examSlugs.has(r.exam_slug));
dangling("exam_post.post", REL.exam_post, (r) => postSlugs.has(r.post_slug));
dangling("exam_authority.exam", REL.exam_authority, (r) => examSlugs.has(r.exam_slug));
dangling("exam_authority.auth", REL.exam_authority, (r) => authSlugs.has(r.authority_slug));
for (const cycle of EXAM_CYCLES) {
  if (!cycle.cycle_id || !examSlugs.has(cycle.exam_slug)) fails.push(`exam_cycles: invalid cycle identity or exam endpoint for ${cycle.cycle_id ?? "(missing id)"}`);
}
for (const edge of EXAM_CYCLE_AUTHORITY) {
  const cycle = CYCLE_BY_ID.get(edge.cycle_id);
  if (!cycle) fails.push(`exam_cycle_authority: unresolved cycle_id ${edge.cycle_id}`);
  if (!authSlugs.has(edge.authority_slug)) fails.push(`exam_cycle_authority: unresolved authority_slug ${edge.authority_slug}`);
  if (!EXAM_AUTHORITY_ROLE_LABELS[edge.role]) fails.push(`exam_cycle_authority: unsupported role ${edge.role}`);
  if (edge.verification_status === "verified" && !isVerifiedCycleAuthority(edge, cycle)) {
    fails.push(`exam_cycle_authority: verified edge lacks exact primary evidence/scope: ${edge.cycle_id} / ${edge.authority_slug}`);
  }
}
dangling("register_member.reg", REL.register_member, (r) => regKeys.has(r.register_key));
dangling("register_member.auth", REL.register_member, (r) => authSlugs.has(r.authority_slug));
dangling("vacancy.auth", REL.vacancy, (r) => !r.authority_slug || authSlugs.has(r.authority_slug));
dangling("notice_vacancy.notice", REL.notice_vacancy, (r) => noticeKeySet.has(r.notice_key));
dangling("notice_vacancy.vac", REL.notice_vacancy, (r) => vacSlugs.has(r.vacancy_slug));
if (fails.length) {
  console.error("jobs-build: integrity failed\n  " + fails.join("\n  "));
  process.exit(1);
}

// ---------------------------------------------------------------- derived sets
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const slugify = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const byName = (a, b) => a.name.localeCompare(b.name, "en");
const authBy = new Map(A.map((a) => [a.slug, a]));
const postBy = new Map(P.map((p) => [p.slug, p]));
const examBy = new Map(E.map((e) => [e.slug, e]));
const deptBy = new Map(REL.departments.map((d) => [d.slug, d]));
const regBy = new Map(R.map((r) => [r.key, r]));
const vacBy = new Map(REL.vacancy.map((v) => [v.slug, v]));
const noticeBy = new Map(REL.notices.map((n) => [n.notice_key, n]));
// Vacancy → notice is joined by the notice memo, not by slug.
// DATA DEFECT (recorded, not repaired here): two notices share the slug
//   "recruitment-notification-under-department-of-health-family-welfare-office-of-the"
// (the slug is cut at 80 characters), so notice_vacancy cannot tell them apart.
// The memo (exact text) and the notice_ref on the vacancy identify each notice uniquely.
const norm = (s) => String(s ?? "").replace(/\s+/g, " ").trim().toLowerCase();
const slugCollisions = REL.notices.length - new Set(REL.notices.map((n) => n.slug)).size;
const vacNotice = new Map();
const usedNotice = new Map();
for (const v of REL.vacancy) {
  let hits = REL.notices.filter((n) => norm(n.memo) && norm(n.memo) === norm(v.notice_ref));
  if (hits.length === 0) hits = REL.notices.filter((n) => !n.memo && norm(n.title) === norm(v.title));
  if (hits.length !== 1) { fails.push(`vacancy ${v.slug} matches ${hits.length} notices (need exactly 1)`); continue; }
  vacNotice.set(v.slug, hits[0]);
  const pos = REL.notices.indexOf(hits[0]);
  usedNotice.set(pos, (usedNotice.get(pos) ?? 0) + 1);
}
for (const [k, n] of usedNotice) if (n !== 1) fails.push(`notice #${k} linked to ${n} vacancies`);
if (vacNotice.size !== REL.notices.length) fails.push(`${vacNotice.size} vacancies linked to notices, ${REL.notices.length} notices exist`);
if (fails.length) { console.error("jobs-build: notice join failed\n  " + fails.join("\n  ")); process.exit(1); }
// The window status is DERIVED from today (M3), never read from the stored public_state.
// It is shown only when the notice memo agrees with the vacancy's own notice reference.
const windowState = (v) => {
  const n = vacNotice.get(v.slug);
  if (!n) return null;
  if (v.kind === "application-window" && norm(n.memo) !== norm(v.notice_ref)) return null;
  const key = { Open: "open", "Closing soon": "closing-soon", Closed: "closed", Cancelled: "cancelled", "Panel published": "panel" };
  return key[C.windowStatus(v, TODAY).label] ?? null;
};

// Only exact, first-party, cycle-scoped exam_conducting_body edges count as verified conductors.
// The legacy v1 graph and corpus role strings remain compatibility-only, not public role proof.
const verifiedConductorSlugs = new Set(VERIFIED_CYCLE_AUTHORITY
  .filter((edge) => edge.role === "exam_conducting_body")
  .map((edge) => edge.authority_slug));
const conductsBasis = (slug) => verifiedConductorSlugs.has(slug)
  ? "supported by an exact first-party, cycle-scoped relationship"
  : null;
const conducts = A.filter((a) => verifiedConductorSlugs.has(a.slug)).sort(byName);
const otherAuthorities = A.filter((a) => !verifiedConductorSlugs.has(a.slug)).sort(byName);
eq("conducts + other authorities", conducts.length + otherAuthorities.length, A.length);

const ROLE_LABEL = {
  notices: "Publishes notices",
  employer: "Employer",
  conducts: "Corpus role: conducts (not cycle-verified)",
  apply: "Takes applications",
  master: "Master (corpus role)",
};
// legacy = a retired domain (Blueprint: "6 retired domains"; F2 task 3 badge "Retired domain").
const STATUS_LABEL = { active: "Active", declared: "Declared", legacy: "Retired domain", "merger-pending": "Merger pending" };
const categories = [...new Set(A.map((a) => a.category))].sort((x, y) => x.localeCompare(y, "en"));
const catSlug = new Map(categories.map((c) => [c, slugify(c)]));
const letterOf = (name) => { const c = name.trim().charAt(0).toUpperCase(); return /[A-Z]/.test(c) ? c : "#"; };
const LETTERS = [...Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i))];

const KIND_LABEL = { "application-window": "Application window", panel: "Panel", cancellation: "Cancellation" };
const PILL = { open: ["pill--open", "Open"], "closing-soon": ["pill--closing", "Closing soon"], closed: ["pill--closed", "Closed"], cancelled: ["pill--cancelled", "Cancelled"], panel: ["pill--panel", "Panel published"] };
const pill = (state) => {
  const p = PILL[state];
  return p ? `<span class="pill ${p[0]}" data-state="${esc(state)}">${p[1]}</span>` : `<span class="tag">${esc(state)}</span>`;
};
const tag = (t) => `<span class="tag">${esc(t)}</span>`;
const officialLink = (url, label = "Official site") =>
  url ? `<a class="jb-meta" href="${esc(url)}" rel="noopener noreferrer" target="_blank">${esc(label)} <span aria-hidden="true">↗</span><span class="vh"> (opens in a new tab)</span></a>` : "";
const authLink = (slug, label) => `<a href="/jobs/authority/${esc(slug)}/">${esc(label ?? authBy.get(slug).name)}</a>`;
const postLink = (slug) => `<a href="/jobs/post/${esc(slug)}/">${esc(postBy.get(slug).name)}</a>`;
const examLink = (slug) => `<a href="/jobs/exam/${esc(slug)}/">${esc(examBy.get(slug).name)}</a>`;
const deptLink = (slug) => `<a href="/jobs/department/${esc(slug)}/">${esc(deptBy.get(slug).name)}</a>`;

// ---------------------------------------------------------------- page shell
const NAV = [
  ["/jobs/sites/", "Job websites"],
  ["/jobs/exams/", "Examinations"],
  ["/jobs/posts/", "Posts"],
  ["/jobs/notices/", "Notices"],
  ["/jobs/registers/", "Registers"],
  ["/jobs/search/", "Search"],
];

// LD15 / P4 (content-visibility:auto on long lists) + P5 (zero layout shift).
// Each list is the content-visibility element. Its placeholder height (contain-intrinsic-size) is the
// height it has at first paint: the first-page rows (rows past the page are jb-extra, hidden by JS) times a
// measured row height. Measured 2026-11-21 at 390 px: compact row 69 px; row with metadata 144 px.
const ROW_PX_COMPACT = 69;
const ROW_PX_RICH = 144;
function sizeLists(html) {
  return html.replace(/<(ul|ol) class="jb-list">([\s\S]*?)<\/\1>/g, (m, tag, body) => {
    const rows = body.match(/<li class="jb-row[^"]*"/g) || [];
    if (!rows.length) return m;
    const visible = rows.filter((r) => !r.includes("jb-extra")).length;
    const px = visible * (/jb-meta|<div/.test(body) ? ROW_PX_RICH : ROW_PX_COMPACT);
    return `<${tag} class="jb-list" style="contain-intrinsic-size:auto ${px}px">${body}</${tag}>`;
  });
}
const pagesWritten = [];
function layout({ file, title, desc, crumbs = [], h1, lead = "", body, js = false, enh = false, current = "", headExtra = "" }) {
  const canon = "/jobs/" + file.replace(/index\.html$/, "");
  const crumbHtml = crumbs.length
    ? `<nav class="jb-crumbs" aria-label="Breadcrumb"><ol>${[["/jobs/", "Jobs"], ...crumbs].map(([h, l], i, arr) =>
        i === arr.length - 1 ? `<li aria-current="page">${esc(l)}</li>` : `<li><a href="${esc(h)}">${esc(l)}</a></li>`).join("")}</ol></nav>`
    : "";
  const isDetailRoute = /^(authority|exam|post|vacancy)\/[^/]+\/index\.html$/.test(file);
  const detailStateHtml = isDetailRoute
    ? renderDetailState("stale-source", {
        relationsExportedOn: REL.meta.exported_on,
        numbersGeneratedAt: rd("docs/NUMBERS.json").meta.generated_at,
        buildDate: TODAY,
      })
    : "";
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} · Apexia Jobs</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="noindex, nofollow, noarchive">
<link rel="canonical" href="${esc(canon)}">
<link rel="stylesheet" href="/jobs/assets/jobs.css">
${headExtra}
<meta name="theme-color" content="#FFC400">
<link rel="alternate" type="application/rss+xml" title="Apexia Jobs: notices, windows and panels" href="/jobs/rss.xml">
</head>
<body class="apexia-design">
<a class="jb-skip" href="#main">Skip to content</a>
<header class="jb-top"><div class="jb-wrap">
  <a class="jb-brand" href="/jobs/"${current === "/jobs/" ? ' aria-current="page"' : ""}>Apexia Jobs<small>West Bengal</small></a>
  <nav class="jb-nav" aria-label="Jobs sections">${NAV.map(([h, l]) => `<a href="${h}"${current === h ? ' aria-current="page"' : ""}>${esc(l)}</a>`).join("")}</nav>
</div></header>
<main id="main" class="jb-wrap">
${crumbHtml}
<h1>${esc(h1)}</h1>
${lead ? `<p class="jb-lead">${lead}</p>` : ""}
${detailStateHtml}
${body}
</main>
<footer class="jb-foot"><div class="jb-wrap">
  <nav aria-label="Footer">
    <a href="/jobs/"${current === "/jobs/" ? ' aria-current="page"' : ""}>Jobs home</a>${DEPTS_PUBLISHED ? `<a href="/jobs/departments/"${current === "/jobs/departments/" ? ' aria-current="page"' : ""}>Departments</a>` : ""}<a href="/jobs/registers/"${current === "/jobs/registers/" ? ' aria-current="page"' : ""}>Registers</a><a href="/jobs/downloads/"${current === "/jobs/downloads/" ? ' aria-current="page"' : ""}>Downloads (CSV)</a><a href="/jobs/about/"${current === "/jobs/about/" ? ' aria-current="page"' : ""}>About this data</a>
  </nav>
  <p>Every organisation listed is shown as an official body, as the corpus declares it. Counts come from the committed NUMBERS snapshot and are checked against committed data at build time. Apexia additions are labelled as additions.</p>
</div></footer>
${js ? '<script src="/jobs/assets/search.js" defer></script>' : ""}${enh ? '<script src="/jobs/assets/jobs.js" defer></script>' : ""}
</body>
</html>
`;
  const dest = join(OUT, file);
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, sizeLists(html));
  pagesWritten.push({ file, html });
}

// Notices linked to an examination through its posts (vacancy_post). Only database links are used; none is guessed.
const examNotices = (slug) => {
  const posts = new Set(REL.exam_post.filter((r) => r.exam_slug === slug).map((r) => r.post_slug));
  const vs = new Set(REL.vacancy_post.filter((r) => posts.has(r.post_slug)).map((r) => r.vacancy_slug));
  return REL.vacancy.filter((v) => vs.has(v.slug)).sort((a, b) => String(a.deadline ?? "9999").localeCompare(String(b.deadline ?? "9999")));
};
const LIFE_LINK = (slug, name) => `<a href="/jobs/life/exam/${esc(slug)}/">View recorded cycle-specific coverage and source status for ${esc(name)}</a>`;
// ---------------------------------------------------------------- row components
function authRow(a) {
  const sourceLabel = String(a.source_url ?? "").includes("web.archive.org/web/") ? "Historical source snapshot" : "Recorded website/source";
  return C.authorityRow({ slug: a.slug, name: a.name, category: a.category, host: a.host, roles: a.roles.split(",").map((t) => t.trim()).filter(Boolean), sourceUrl: a.source_url, roleLabels: ROLE_LABEL, officialLinkHtml: (u) => officialLink(u, sourceLabel) });
}
function letterGroups(list, idPrefix) {
  const groups = new Map();
  for (const a of list) { const L = letterOf(a.name); if (!groups.has(L)) groups.set(L, []); groups.get(L).push(a); }
  const rail = C.azRail(LETTERS.concat(["#"]), new Set(groups.keys()), idPrefix);
  const sections = [...groups.keys()].sort((x, y) => (x === "#" ? 1 : y === "#" ? -1 : x.localeCompare(y))).map((L) =>
    `<h3 class="jb-letter" id="${idPrefix}${L}">${L} <span class="jb-sub">(${groups.get(L).length})</span></h3><ul class="jb-list">${groups.get(L).map(authRow).join("")}</ul>`).join("");
  return rail + sections;
}

// ---------------------------------------------------------------- HOME
const corpusCount = num("authorities.corpus") + num("authorities.named_no_url");
const addedCount = num("authorities.research_added");
eq("corpus + added", corpusCount + addedCount, num("authorities.total"));
eq("retired domains (legacy) = badge count", A.filter((a) => a.status === "legacy").length, 6);
const openWindows = REL.vacancy.filter((v) => v.kind === "application-window" && ["open", "closing-soon"].includes(windowState(v)))
  .sort((a, b) => String(a.deadline).localeCompare(String(b.deadline)));

layout({
  file: "index.html",
  title: "Jobs",
  desc: "West Bengal government recruitment: the bodies that hire, the examinations they run, the posts in the corpus and the notices that open or close them.",
  h1: "Jobs",
  current: "/jobs/",
  lead: "West Bengal government recruitment, in one place: the bodies that hire, the examinations they run, the posts listed in the corpus, and the notices that open or close them.",
  body: `
${C.judgeStrip([
  { value: num("authorities.total"), label: `bodies: ${corpusCount} from the corpus + ${addedCount} added by Apexia` },
  { value: num("exams.total"), label: "examinations" },
  { value: num("posts.total"), label: `posts in the corpus (${num("posts.with_exam_link")} linked to an examination)` },
  { value: num("notices.total"), label: `notices: ${num("vacancies.application_window")} windows, ${num("vacancies.panel")} panels, ${num("vacancies.cancellation")} cancellation` },
  { value: num("registers.total"), label: `registers with ${num("register.members")} named members` },
])}

<section aria-labelledby="shelves">
${C.shelfHeader({ id: "shelves", title: "Start here", count: null })}
<div class="jb-shelves">
  ${C.shelfCard({ href: "/jobs/sites/#conducts", title: "Bodies that conduct exams", count: conducts.length, desc: "Websites that run examinations, listed first." })}
  ${C.shelfCard({ href: "/jobs/sites/", title: "Every job website, A–Z", count: A.length, desc: "All bodies, with category filters and a letter index." })}
  ${C.shelfCard({ href: "/jobs/exams/", title: "Examinations and their subjects", count: E.length, desc: "Stages and subjects as stated in the corpus, with the bodies that run them." })}
</div>
</section>

<ul class="jb-links" aria-label="More in Jobs">
  <li><a href="/jobs/posts/">Posts (${P.length})</a></li>
  <li><a href="/jobs/notices/">Notices and windows (${REL.vacancy.length})</a></li>
  ${DEPTS_PUBLISHED ? '<li><a href="/jobs/departments/">Departments</a></li>' : ""}
  <li><a href="/jobs/registers/">Registers (${R.length})</a></li>
  <li><a href="/jobs/downloads/">Downloads (CSV)</a></li>
</ul>

<section aria-labelledby="search-h">
<h2 id="search-h">Search</h2>
<form class="jb-search" role="search" action="/jobs/search/" method="get">
  <label class="vh" for="home-q">Search Jobs</label>
  <input id="home-q" type="search" name="q" placeholder="Name, post, examination, town" autocomplete="off">
  <button type="submit">Search</button>
</form>
</section>

<section aria-labelledby="open-h">
<h2 id="open-h">Application windows open now</h2>
${openWindows.length ? `<ul class="jb-list">${openWindows.map((v) => {
  const n = vacNotice.get(v.slug);
  return `<li class="jb-row"><a class="jb-name" href="/jobs/notices/#${esc(v.slug)}">${esc(n ? n.title : v.title)}</a>
  <div class="jb-meta">${pill(windowState(v))}<span>Deadline: ${esc(v.deadline ?? "not stated")}</span><span>${authLink(v.authority_slug, authBy.get(v.authority_slug).name)}</span></div></li>`;
}).join("")}</ul>` : `<p class="jb-empty">No application window is open in the database.</p>`}
<p><a href="/jobs/notices/">All notices, panels and cancellations</a></p>
</section>

<section aria-labelledby="recent-h">
<h2 id="recent-h">Recent notices</h2>
<ul class="jb-list">${[...REL.vacancy].sort((a, b) => String(vacNotice.get(b.slug)?.start_date ?? "").localeCompare(String(vacNotice.get(a.slug)?.start_date ?? ""))).map((v) => {
  const np = (x) => (x ? esc(x) : "Not published");
  return `<li class="jb-row"><a class="jb-name" href="/jobs/notices/#${esc(v.slug)}">${esc(v.title)}</a> <div class="jb-meta"><span>${esc(v.kind)}</span><span>Starts: ${np(vacNotice.get(v.slug)?.start_date)}</span><span>Ends: ${np(vacNotice.get(v.slug)?.end_date)}</span></div></li>`;
}).join("")}</ul>
<p><a href="/jobs/notices/">All ${REL.vacancy.length} notices</a></p>
</section>
`,
});

// ---------------------------------------------------------------- SITES
const conductsBasisNote = `Only an exact, first-party, cycle-scoped exam_conducting_body relationship is counted as verified conduct. Legacy exam links and corpus role strings are retained for compatibility but are not proof of a conducting role.`;
layout({
  file: "sites/index.html",
  title: "Job websites",
  desc: `All ${A.length} West Bengal job websites and bodies in the Jobs database, with ${conducts.length} verified cycle-scoped exam-conducting relationships.`,
  h1: "Job websites",
  crumbs: [["/jobs/sites/", "Job websites"]],
  current: "/jobs/sites/",
  enh: true,
  lead: `${A.length} bodies in total. <a href="#conducts">${conducts.length} have verified cycle-scoped exam-conducting evidence</a>; <a href="#publishes">${otherAuthorities.length} have no verified exam-conducting relationship recorded</a>.`,
  body: `
${C.switcher({ current: "", items: [{ href: "#conducts", label: `Conduct exams (${conducts.length})` }, { href: "#publishes", label: `No verified conductor link (${otherAuthorities.length})` }, { href: "#categories", label: "Categories" }] })}
${C.scamShieldLine()}
<div class="jb-note"><p>${esc(conductsBasisNote)}</p></div>
<h2 id="conducts">Bodies that conduct exams (${conducts.length})</h2>
${letterGroups(conducts, "c-")}
${C.folder({ id: "publishes", title: "Other job websites and bodies (no verified conducting link recorded)", count: otherAuthorities.length, body: letterGroups(otherAuthorities, "p-") })}
<h2 id="categories">By category</h2>
<ul class="jb-chips">${categories.map((c) => `<li><a class="chip" href="/jobs/category/${catSlug.get(c)}/">${esc(c)} (${A.filter((a) => a.category === c).length})</a></li>`).join("")}</ul>
`,
});

layout({
  file: "category/index.html",
  title: "Categories",
  desc: "Job websites by category.",
  h1: "Categories",
  crumbs: [["/jobs/sites/", "Job websites"], ["/jobs/category/", "Categories"]],
  current: "/jobs/sites/",
  body: `<ul class="jb-list">${categories.map((c) => `<li class="jb-row"><a class="jb-name" href="/jobs/category/${catSlug.get(c)}/">${esc(c)}</a> <span class="jb-sub">${A.filter((a) => a.category === c).length}</span></li>`).join("")}</ul>`,
});
for (const c of categories) {
  const list = A.filter((a) => a.category === c).sort(byName);
  layout({
    file: `category/${catSlug.get(c)}/index.html`,
    title: c,
    desc: `${list.length} bodies in the category ${c}.`,
    h1: c,
    crumbs: [["/jobs/sites/", "Job websites"], ["/jobs/category/", "Categories"], [`/jobs/category/${catSlug.get(c)}/`, c]],
    current: "/jobs/sites/",
    lead: `${list.length} bodies in this category.`,
    body: `<ul class="jb-list">${list.map(authRow).join("")}</ul>`,
  });
}

layout({
  file: "sites/conducts/index.html",
  title: "Bodies that conduct exams",
  desc: `${conducts.length} bodies have an exact, verified cycle-scoped exam-conducting relationship recorded.`,
  h1: "Bodies that conduct exams",
  crumbs: [["/jobs/sites/", "Job websites"], ["/jobs/sites/conducts/", "Conduct exams"]],
  current: "/jobs/sites/",
  lead: `${conducts.length} verified bodies. The list remains empty until exact cycle-scoped first-party evidence is recorded.`,
  body: `<div class="jb-note"><p>${esc(conductsBasisNote)}</p></div>${letterGroups(conducts, "c-")}`,
});

// ---------------------------------------------------------------- AUTHORITY pages
const contactState = new Map(REL.authority_contact.map((r) => [r.slug, r.contact_state]));
for (const a of A) {
  const regs = REL.register_member.filter((m) => m.authority_slug === a.slug).map((m) => regBy.get(m.register_key).title);
  const legacyExamAssociations = REL.exam_authority.filter((r) => r.authority_slug === a.slug).map((r) => examBy.get(r.exam_slug)).sort(byName);
  const verifiedCycleRoles = cycleRolesForAuthority(a.slug);
  const posts = REL.authority_post.filter((r) => r.authority_slug === a.slug).map((r) => postBy.get(r.post_slug)).sort(byName);
  const vacs = REL.vacancy.filter((v) => v.authority_slug === a.slug);
  const evidence = REL.research_added_evidence.find((e) => e.slug === a.slug)?.evidence_url;
  const basis = conductsBasis(a.slug);
  const recordedRoles = a.roles.split(",").map((t) => t.trim()).filter(Boolean);
  const body = `
${a.name_bn ? `<p class="jb-bn" lang="bn">${esc(a.name_bn)}</p>` : ""}
${renderAuthorityIdentity({ authority: a, evidenceUrl: evidence })}
<dl class="jb-facts">
  <dt>Category</dt><dd>${esc(a.category)}</dd>
  <dt>Roles in the source record</dt><dd><span class="jb-pills">${recordedRoles.map((role) => C.tag(AUTHORITY_PROFILE_ROLE_LABELS[role] ?? `Role in source record: ${role}`)).join("")}</span></dd>
  <dt>Record status</dt><dd>${renderAuthorityRecordStatus({ status: a.status, label: STATUS_LABEL[a.status] ?? a.status })}</dd>
</dl>
${renderAuthorityContacts({ state: contactState.get(a.slug), phone: a.phone, email: a.email, address: a.address, source: a.contact_source, name: a.name })}
${basis ? `<h2>Verified exam-conducting role</h2><p>${esc(basis)}</p>` : ""}
${verifiedCycleRoles.length ? `<h2>Verified cycle-scoped roles (${verifiedCycleRoles.length})</h2><ul class="jb-list">${verifiedCycleRoles.map((edge) => { const cycle = CYCLE_BY_ID.get(edge.cycle_id); return `<li class="jb-row">${examLink(cycle.exam_slug)} — ${esc(cycle.cycle_label)} — ${esc(EXAM_AUTHORITY_ROLE_LABELS[edge.role])} ${officialLink(edge.source_url, "Evidence source")}</li>`; }).join("")}</ul>` : ""}
${legacyExamAssociations.length ? `<h2>Legacy exam associations — role not verified (${legacyExamAssociations.length})</h2><p class="jb-sub">These older links are retained for compatibility. They do not establish that this body conducted or recruited for each examination.</p><ul class="jb-list">${legacyExamAssociations.map((e) => `<li class="jb-row">${examLink(e.slug)}</li>`).join("")}</ul>` : ""}
${regs.length ? `<h2>Registers (${regs.length})</h2><ul class="jb-list">${regs.map((t) => `<li class="jb-row">${esc(t)}</li>`).join("")}</ul>` : ""}
${vacs.length ? `<h2>Notices and windows (${vacs.length})</h2>${vacs.map((v) => vacCard(v)).join("")}` : ""}
<h2>Posts linked in the database (${posts.length})</h2>
<p class="jb-sub">These are exam-family associations from the committed relation data; they do not indicate a current vacancy.</p>
${posts.length ? `<ul class="jb-list">${posts.map((p) => `<li class="jb-row"><a class="jb-name" href="/jobs/post/${esc(p.slug)}/">${esc(p.name)}</a></li>`).join("")}</ul>` : `<p class="jb-empty">No post in the database is linked to this body.</p>`}
`;
  layout({
    file: `authority/${a.slug}/index.html`,
    title: a.name,
    desc: `${a.name}: authority identity, recorded website, roles, contacts and linked records in the Jobs database.`,
    h1: a.name,
    crumbs: [["/jobs/sites/", "Job websites"], [`/jobs/authority/${a.slug}/`, a.name]],
    current: "/jobs/sites/",
    body,
  });
}

function vacCard(v) {
  const n = vacNotice.get(v.slug);
  return C.noticeCard({ slug: v.slug, title: n ? n.title : v.title, memo: n?.memo ?? null, state: C.windowStatus(v, TODAY), deadline: v.deadline, kind: v.kind,
    authorityName: authBy.get(v.authority_slug).name, authorityHref: `/jobs/authority/${v.authority_slug}/` })
    + `<p class="jb-meta"><a href="/jobs/vacancy/${esc(v.slug)}/">Notice record and official source</a></p>`;
}

// ---------------------------------------------------------------- EXAMS
const examConductors = (slug) => [...new Set(cycleRolesForExam(slug).filter((edge) => edge.role === "exam_conducting_body").map((edge) => edge.authority_slug))]
  .map((authoritySlug) => authBy.get(authoritySlug)).filter(Boolean).sort(byName);
function examLetterGroups(list, idPrefix) {
  const groups = new Map();
  for (const e of list) { const L = letterOf(e.name); if (!groups.has(L)) groups.set(L, []); groups.get(L).push(e); }
  const rail = C.azRail(LETTERS.concat(["#"]), new Set(groups.keys()), idPrefix);
  const sections = [...groups.keys()].sort((x, y) => (x === "#" ? 1 : y === "#" ? -1 : x.localeCompare(y))).map((L) =>
    `<h2 class="jb-letter" id="${idPrefix}${L}">${L} <span class="jb-sub">(${groups.get(L).length})</span></h2><ul class="jb-list">${groups.get(L).map((e) => C.examRow({ slug: e.slug, name: e.name, bodies: examConductors(e.slug).length })).join("")}</ul>`).join("");
  return rail + sections;
}
const examPosts = (slug) => REL.exam_post.filter((r) => r.exam_slug === slug).map((r) => postBy.get(r.post_slug)).sort(byName);
layout({
  file: "exams/index.html",
  title: "Examinations",
  desc: `${E.length} exam-family records in the Jobs database; cycle-specific evidence and eligibility coverage are shown separately where recorded.`,
  h1: "Examinations",
  crumbs: [["/jobs/exams/", "Examinations"]],
  current: "/jobs/exams/",
  lead: `${E.length} exam-family records, A to Z. Each detail page separates corpus stages and subjects from cycle-specific evidence.`,
  body: examLetterGroups([...E].sort((a, b) => a.name.localeCompare(b.name, "en")), "exam-"),
});
for (const e of E) {
  const cycleRoles = cycleRolesForExam(e.slug);
  const legacyAssociations = REL.exam_authority.filter((edge) => edge.exam_slug === e.slug);
  const posts = examPosts(e.slug);
  const stages = e.stages.split(" | "), subjects = e.subjects.split(" | "), covered = e.posts_covered.split(" | ");
  const aligned = stages.length === subjects.length && subjects.length === covered.length;
  const variants = aligned
    ? stages.map((s, i) => `<section class="jb-note" aria-label="Source row ${i + 1} of ${stages.length}">
        ${stages.length > 1 ? `<p class="jb-sub">Source row ${i + 1} of ${stages.length}</p>` : ""}
        <dl class="jb-facts"><dt>Stages</dt><dd>${esc(s.trim()).split(" -&gt; ").join(" → ")}</dd>
        <dt>Subjects</dt><dd>${esc(subjects[i].trim())}</dd>
        <dt>Posts covered</dt><dd>${esc(covered[i].trim())}</dd></dl></section>`).join("")
    : `<section class="jb-note"><p class="jb-sub">The stages, subjects and posts for this examination have different row counts in the corpus, so they are shown exactly as stated.</p>
        <dl class="jb-facts"><dt>Stages</dt><dd>${esc(e.stages)}</dd><dt>Subjects</dt><dd>${esc(e.subjects)}</dd><dt>Posts covered</dt><dd>${esc(e.posts_covered)}</dd></dl></section>`;
  const body = `
<h2>Verified cycle-scoped authority roles</h2>
${cycleRoles.length ? `<ul class="jb-list">${cycleRoles.map((edge) => { const cycle = CYCLE_BY_ID.get(edge.cycle_id); const authority = authBy.get(edge.authority_slug); return `<li class="jb-row"><a class="jb-name" href="/jobs/authority/${esc(authority.slug)}/">${esc(authority.name)}</a> — ${esc(EXAM_AUTHORITY_ROLE_LABELS[edge.role])} — ${esc(cycle.cycle_label)} ${officialLink(edge.source_url, "Evidence source")}</li>`; }).join("")}</ul>` : `<p class="jb-empty">No verified cycle-scoped authority role is recorded for this examination.</p>`}
${legacyAssociations.length ? `<h2>Legacy authority associations — role not verified</h2><p class="jb-sub">These compatibility links do not establish that each listed organisation conducted or recruited for this examination.</p><ul class="jb-list">${legacyAssociations.map((edge) => { const authority = authBy.get(edge.authority_slug); return `<li class="jb-row">${authLink(authority.slug, authority.name)}</li>`; }).join("")}</ul>` : ""}
<section class="jb-note" aria-labelledby="exam-family-record"><h2 id="exam-family-record">Exam-family information</h2><p>Stages, subjects and post coverage below are recorded at exam-family level in the source corpus. They are not the dates, eligibility, scheme, result, vacancies or conducting authority for a particular recruitment cycle.</p></section>
<h2>Stages, subjects and posts (exam-family record)</h2>
${variants}
${renderFamilyExamSource(e.source_url, officialLink)}
<h2>Topic-level syllabus mapping</h2>
<p class="jb-empty">Not published in this Jobs exam-family record. The Life Engine may show cycle-specific source coverage and available official preparation documents, but it does not establish a complete topic-level syllabus. Deeper syllabus and learning handoff is tracked separately.</p>
<h2>Cycle-specific eligibility coverage</h2>
<p>${LIFE_LINK(e.slug, e.name)}. The Life Engine shows recorded cycle labels, rule coverage, verification status and source references. Some examinations have no mapped rule or only partial/conflicting evidence; this family page does not imply a current recruitment cycle or a complete eligibility determination.</p>
<h2>Recruitment notices and application windows</h2>
${examNotices(e.slug).length ? `<ul class="jb-list">${examNotices(e.slug).map((v) => `<li class="jb-row"><a class="jb-name" href="/jobs/vacancy/${esc(v.slug)}/">${esc(v.title)}</a> ${C.statusPill(C.windowStatus(v, TODAY).label)}</li>`).join("")}</ul>` : `<p class="jb-empty">No recruitment notice is linked to this examination in the database, so none is shown against it. Published notices are on <a href="/jobs/notices/">the notices page</a>.</p>`}
<h2>Posts linked in the database (${posts.length})</h2>
${posts.length ? `<ul class="jb-list">${posts.map((p) => `<li class="jb-row"><a class="jb-name" href="/jobs/post/${esc(p.slug)}/">${esc(p.name)}</a></li>`).join("")}</ul>` : `<p class="jb-empty">No post in the database is linked to this examination.</p>`}
`;
  layout({
    file: `exam/${e.slug}/index.html`,
    title: e.name,
    desc: `${e.name}: exam-family stages, subjects and post associations as recorded; cycle-specific evidence and coverage are separate.`,
    h1: e.name,
    crumbs: [["/jobs/exams/", "Examinations"], [`/jobs/exam/${e.slug}/`, e.name]],
    current: "/jobs/exams/",
    body,
  });
}

// ---------------------------------------------------------------- POSTS
const GROUP_LABEL = { A: "Group A", B: "Group B", C: "Group C", D: "Group D" };
const postDept = new Map();
for (const r of REL.post_department) postDept.set(r.post_slug, r.department_slug);
const postAuths = (slug) => REL.authority_post.filter((r) => r.post_slug === slug).map((r) => authBy.get(r.authority_slug)).sort(byName);
const postExams = (slug) => REL.exam_post.filter((r) => r.post_slug === slug).map((r) => examBy.get(r.exam_slug)).sort(byName);
const groupKey = (p) => (p.group_code && GROUP_LABEL[p.group_code] ? p.group_code : "none");
const postGroups = ["A", "B", "C", "D", "none"];
const groupTitle = { A: "Group A", B: "Group B", C: "Group C", D: "Group D", none: "Group not stated in the corpus" };
layout({
  file: "posts/index.html",
  title: "Posts",
  desc: `${P.length} posts listed in the corpus, grouped by stated group. Department mappings are withheld pending reconciliation; a post listing is not an open vacancy.`,
  h1: "Posts",
  crumbs: [["/jobs/posts/", "Posts"]],
  current: "/jobs/posts/",
  lead: `${P.length} posts listed in the corpus by stated group. Department mappings are not published pending reconciliation. A post on this list is a listing, not an open vacancy. Open application windows are on <a href="/jobs/notices/">the notices page</a>.`,
  body: (() => {
    let index = 0;
    const PAGE = 60;
    const groupsHtml = postGroups.map((g) => {
      const list = P.filter((p) => groupKey(p) === g).sort(byName);
      if (!list.length) return "";
      return `<h2 id="g-${g}">${groupTitle[g]} (${list.length})</h2><ul class="jb-list">${list.map((p) => {
        const extra = index++ >= PAGE ? " jb-extra" : "";
        return `<li class="jb-row${extra}">${C.postRow({ slug: p.slug, name: p.name, group: undefined })}</li>`;
      }).join("")}</ul>`;
    }).join("");
    return groupsHtml + C.loadMore({ shown: Math.min(PAGE, P.length), total: P.length, step: PAGE });
  })(),
  enh: true,
});
for (const p of P) {
  const auths = postAuths(p.slug), exams = postExams(p.slug);
  const dept = postDept.get(p.slug);
  const departmentField = DEPTS_PUBLISHED
    ? `<dt>Department</dt><dd>${dept ? deptLink(dept) : "Not stated in the corpus"}</dd>`
    : `<dt>Department mapping</dt><dd>Not published — department/post relationships remain withheld pending reconciliation.</dd>`;
  const sourceField = p.source_url
    ? (isHttpsSource(p.source_url) ? officialLink(p.source_url, "Recorded source reference") : "Recorded source URL not displayed; an HTTPS source is required.")
    : "No source URL recorded in this data snapshot.";
  const body = `
<p><button type="button" class="jb-btn" data-copy-path="/jobs/post/${esc(p.slug)}/">Copy link to this post</button></p>${C.toast("copy-toast")}
<dl class="jb-facts">
  <dt>Group</dt><dd>${p.group_code && GROUP_LABEL[p.group_code] ? esc(GROUP_LABEL[p.group_code]) + " (as stated in the corpus)" : "Not stated in the corpus"}</dd>
  ${departmentField}
  <dt>Source reference</dt><dd>${sourceField}</dd>
</dl>
<p class="jb-sub">A recorded source reference is not proof that a vacancy is currently open. Current application windows are shown only where a supported vacancy relationship exists.</p>
<div class="jb-note"><p><strong>Listing, not a vacancy.</strong> This post is in the corpus. No recruitment window is linked to this post in the database. Open windows and their deadlines are on <a href="/jobs/notices/">the notices page</a>.</p></div>
<h2>Authorities linked in the database (${auths.length})</h2>
<p class="jb-sub">These explicit database associations do not establish current recruiting or appointing responsibility for this post.</p>
${auths.length ? `<ul class="jb-list">${auths.map((a) => `<li class="jb-row"><a class="jb-name" href="/jobs/authority/${esc(a.slug)}/">${esc(a.name)}</a></li>`).join("")}</ul>` : `<p class="jb-empty">No authority is linked to this post in the database.</p>`}
<h2>Examinations linked in the database (${exams.length})</h2>
<p class="jb-sub">These are exam-family associations; they do not establish a current recruitment cycle or a vacancy.</p>
${exams.length ? `<ul class="jb-list">${exams.map((e) => `<li class="jb-row"><a class="jb-name" href="/jobs/exam/${esc(e.slug)}/">${esc(e.name)}</a> · ${LIFE_LINK(e.slug, e.name)}</li>`).join("")}</ul>` : `<p class="jb-empty">No examination is linked to this post in the database.</p>`}
`;
  layout({
    file: `post/${p.slug}/index.html`,
    title: p.name,
    desc: `${p.name}: post identity, recorded source reference and database-linked authorities and exam families; a listing, not a vacancy.`,
    h1: p.name,
    crumbs: [["/jobs/posts/", "Posts"], [`/jobs/post/${p.slug}/`, p.name]],
    current: "/jobs/posts/",
    body,
    enh: true,
  });
}

// ---------------------------------------------------------------- DEPARTMENTS
const deptPostList = (slug) => REL.post_department.filter((r) => r.department_slug === slug).map((r) => postBy.get(r.post_slug)).sort(byName);
layout({
  file: "departments/index.html",
  title: "Departments",
  desc: "Departments in the Jobs database.",
  h1: "Departments",
  crumbs: [["/jobs/departments/", "Departments"]],
  current: "/jobs/departments/",
  lead: "Departments in the corpus. Each page lists the posts recorded under it.",
  body: `<ul class="jb-list">${[...REL.departments].sort((a, b) => a.name.localeCompare(b.name, "en")).map((d) => `<li class="jb-row">
  <a class="jb-name" href="/jobs/department/${esc(d.slug)}/">${esc(d.name)}</a>
  <div class="jb-meta"><span>${deptPostList(d.slug).length} posts</span>${d.parent_slug ? `<span>Parent: ${esc(deptBy.get(d.parent_slug)?.name ?? d.parent_slug)}</span>` : ""}</div></li>`).join("")}</ul>`,
});
if (DEPTS_PUBLISHED) for (const d of REL.departments) {
  const list = deptPostList(d.slug);
  layout({
    file: `department/${d.slug}/index.html`,
    title: d.name,
    desc: `${d.name}: posts recorded under this department.`,
    h1: d.name,
    crumbs: [["/jobs/departments/", "Departments"], [`/jobs/department/${d.slug}/`, d.name]],
    current: "/jobs/departments/",
    body: `<dl class="jb-facts">${d.parent_slug ? `<dt>Parent</dt><dd>${deptLink(d.parent_slug)}</dd>` : ""}${d.source_url ? `<dt>Official site</dt><dd>${officialLink(d.source_url)}</dd>` : ""}</dl>
<h2>Posts (${list.length})</h2>${list.length ? `<ul class="jb-list">${list.map((p) => `<li class="jb-row"><a class="jb-name" href="/jobs/post/${esc(p.slug)}/">${esc(p.name)}</a></li>`).join("")}</ul>` : `<p class="jb-empty">No post is recorded under this department.</p>`}`,
  });
}

// ---------------------------------------------------------------- NOTICES & WINDOWS
const sectionFor = (kind) => REL.vacancy.filter((v) => v.kind === kind).sort((a, b) => String(a.deadline ?? "9999").localeCompare(String(b.deadline ?? "9999")));
layout({
  file: "notices/index.html",
  title: "Notices, windows and panels",
  desc: "Recruitment notices in the Jobs database: application windows, panels and cancellations, kept apart.",
  h1: "Notices, windows and panels",
  crumbs: [["/jobs/notices/", "Notices"]],
  current: "/jobs/notices/",
  enh: true,
  lead: `${REL.notices.length} notices. Application windows, panels and cancellations are listed separately, because they mean different things. A window is open only until its deadline.`,
  body: `
${C.bottomSheet({ id: "how-status", title: "How a status is worked out", openerLabel: "How is the status worked out?", body: "<p>A window's status is worked out from the date the page was built, using the deadline stated in its notice. It is not stored. A window with a deadline 0 to 7 days away is shown as Closing soon. Panels and cancellations have no deadline and no closing status.</p>" })}
${C.snapshotState({ relationsExportedOn: REL.meta.exported_on, numbersGeneratedAt: rd("docs/NUMBERS.json").meta.generated_at, buildDate: TODAY })}
<h2>Application windows (${sectionFor("application-window").length})</h2>
<p class="jb-sub">Deadlines are the dates stated in the notice.</p>
${sectionFor("application-window").map(vacCard).join("") || C.emptyState("No application window in the database.")}
<h2>Panels (${sectionFor("panel").length})</h2>
<p class="jb-sub">A panel is a list of people approved for a post. It is not an application window.</p>
${sectionFor("panel").map(vacCard).join("") || C.emptyState("No panel in the database.")}
<h2>Cancellations (${sectionFor("cancellation").length})</h2>
${sectionFor("cancellation").map(vacCard).join("") || C.emptyState("No cancellation in the database.")}
`,
});

// ---------------------------------------------------------------- VACANCY DETAIL (M4 P1)
// One record page per vacancy. Every value is read from the record. A missing value is said to be
// missing ("Not stated" / "Not published"); it is never filled in. Status is derived from TODAY, never stored.
const orNot = (x, missing = "Not stated in the record") => (x ? esc(x) : missing);
const KIND_NOTE = {
  "application-window": "Deadlines are the dates stated in the notice. The status is worked out from the build date and is not stored.",
  panel: "A panel is a list of people approved for a post. It is not an application window.",
  cancellation: "A cancellation withdraws a notice. It is not an open window.",
};
for (const v of REL.vacancy) {
  const n = vacNotice.get(v.slug);
  const auth = authBy.get(v.authority_slug);
  const title = n ? n.title : v.title;
  const state = windowState(v);
  let statusHtml;
  if (v.kind === "application-window") statusHtml = state ? pill(state) : `<span class="tag">Status not shown: the notice memo does not match this window's reference</span>`;
  else if (v.kind === "panel") statusHtml = pill("panel");
  else statusHtml = pill("cancelled");
  const linkedPosts = REL.vacancy_post.filter((r) => r.vacancy_slug === v.slug);
  const sourceLinks = vacancyNoticeSourceLinks(v, n);
  const src = sourceLinks.length
    ? `<ul class="jb-list">${sourceLinks.map((source) => `<li>${officialLink(source.href, source.label)}</li>`).join("")}</ul>`
    : `<p>No valid HTTPS source document is recorded for this notice.</p>`;
  const noticeState = recordedNoticeState(n);
  layout({
    file: `vacancy/${v.slug}/index.html`,
    title,
    desc: `Notice record: ${KIND_LABEL[v.kind] ?? v.kind} from ${auth.name}, with its dates, status and recorded source document, as stated in the Jobs database.`,
    h1: title,
    crumbs: [["/jobs/notices/", "Notices"], [`/jobs/vacancy/${v.slug}/`, "Notice record"]],
    current: "/jobs/notices/",
    lead: KIND_NOTE[v.kind] ?? "",
    body: `
<section aria-labelledby="facts-h"><h2 id="facts-h">Record</h2>
<dl class="jb-facts">
<dt>Kind</dt><dd>${esc(KIND_LABEL[v.kind] ?? v.kind)}</dd>
<dt>Status</dt><dd>${statusHtml}</dd>
<dt>Authority</dt><dd>${authLink(v.authority_slug, auth.name)}</dd>
<dt>Posted</dt><dd>${orNot(v.posted_on)}</dd>
<dt>Deadline</dt><dd>${orNot(v.deadline)}</dd>
<dt>Notice dates (from the linked notice)</dt><dd>Starts: ${orNot(n?.start_date, "Not published")} · Ends: ${orNot(n?.end_date, "Not published")}</dd>
<dt>Notice reference</dt><dd>${orNot(v.notice_ref)}</dd>
<dt>Memo</dt><dd>${orNot(n?.memo)}</dd>
<dt>Recorded notice state (from the committed notice record)</dt><dd>${orNot(noticeState, "Not published in the linked notice record")}</dd>
<dt>Selection method</dt><dd>${orNot(v.selection_method)}</dd>
</dl></section>
<section aria-labelledby="posts-h"><h2 id="posts-h">Posts</h2>
<p>${linkedPosts.length ? "This notice is linked to posts in the database." : "No post is linked to this notice in the database."}</p></section>
<section aria-labelledby="src-h"><h2 id="src-h">Source documents</h2>
${src}
<p class="jb-sub">This page reads committed data snapshots and does not check recruitment sites live. Application-window status is calculated from the build date and recorded deadline; the linked notice's recorded state is shown separately and is not a live status check.</p>
<p><a href="/jobs/notices/">All notices, windows, panels and cancellations</a></p></section>
`,
  });
}

// ---------------------------------------------------------------- REGISTERS
layout({
  file: "registers/index.html",
  title: "Registers",
  desc: `${R.length} registers of West Bengal bodies, with their named members.`,
  h1: "Registers",
  crumbs: [["/jobs/registers/", "Registers"]],
  current: "/jobs/registers/",
  lead: `${R.length} registers. Each lists its members as stated in the corpus. The stated total and the number named in the corpus are shown as recorded.`,
  body: R.map((r) => {
    const members = REL.register_member.filter((m) => m.register_key === r.key).sort((a, b) => a.ordinal - b.ordinal);
    return `<section aria-labelledby="reg-${esc(r.key)}"><h2 id="reg-${esc(r.key)}">${esc(r.title)}</h2>
    <dl class="jb-facts"><dt>Stated total</dt><dd>${r.total}</dd><dt>Named in the corpus</dt><dd>${r.named}</dd><dt>Members listed here</dt><dd>${members.length}</dd></dl>
    <details class="jb-fold"><summary>Members (${members.length})</summary><div class="jb-fold-body"><ol class="jb-list">${members.map((m) => `<li class="jb-row">${authLink(m.authority_slug)}</li>`).join("")}</ol></div></details></section>`;
  }).join(""),
});

// ---------------------------------------------------------------- DOWNLOADS
const CSV = [
  ["authorities.csv", "Job websites and bodies", A.length],
  ["exams.csv", "Examinations", E.length],
  ["posts.csv", "Posts", P.length],
  ["notices.csv", "Notices", REL.notices.length],
  ["registers.csv", "Registers", R.length],
  ["vacancies.csv", "Notices and windows, with dates and sources", REL.vacancy.length],
];
// RFC 4180 record count (a quoted field may contain a line break, so counting lines is wrong).
const csvRows = (name) => csvParse(readFileSync(join(ROOT, "public/data/jobs", name), "utf8")).length - 1;
for (const [name, , want] of CSV) {
  const got = csvRows(name);
  if (got !== want) { console.error(`jobs-build: ${name} has ${got} rows, expected ${want}`); process.exit(1); }
}
layout({
  file: "downloads/index.html",
  title: "Downloads",
  desc: "CSV downloads of the Jobs database tables.",
  h1: "Downloads (CSV)",
  crumbs: [["/jobs/downloads/", "Downloads"]],
  current: "/jobs/downloads/",
  lead: "Each file is a plain CSV with a header row. Rows match the pages on this site.",
  body: `<ul class="jb-list">${CSV.map(([name, label, n]) => `<li class="jb-row"><a class="jb-name" href="/data/jobs/${esc(name)}" download>${esc(label)}</a> <div class="jb-meta"><span>${n} rows</span><span>${esc(name)}</span></div></li>`).join("")}<li class="jb-row"><a class="jb-name" href="/jobs/rss.xml">RSS feed: notices, windows and panels</a> <div class="jb-meta"><span>Feed</span><span>rss.xml</span></div></li></ul>
<p class="jb-sub">In vacancies.csv, a blank cell means the record does not state that value. Status (open, closing soon, closed) is not stored in the file; it is worked out from the date of viewing.</p>`,
});

// ---------------------------------------------------------------- ABOUT
const sourceCoverageDisclosure = renderDataCoverageDisclosure({
  examCount: E.length,
  familySourceCount: E.filter((exam) => /^https:\/\//i.test(exam.source_url || "")).length,
  postCount: P.length,
  postSourceCount: P.filter((post) => /^https:\/\//i.test(post.source_url || "")).length,
  legacyAssociationCount: REL.exam_authority.length,
  verifiedCycleRoleCount: VERIFIED_CYCLE_AUTHORITY.length,
});
layout({
  file: "about/index.html",
  title: "About this data",
  desc: "How the Jobs section reads its data: what Official means, how counts are stated, and what the database does not hold.",
  h1: "About this data",
  crumbs: [["/jobs/about/", "About"]],
  current: "/jobs/about/",
  body: `
<h2>What “Official” means here</h2>
<p>Every body listed is shown as an official body, as the corpus declares it. Apexia has not checked each site for accuracy. If a site cannot be read from here, the page says so and links the official site.</p>
<h2>How counts are written</h2>
<p>Counts read “N from the corpus + M added by Apexia”. Apexia additions are kept apart from corpus counts and labelled on each record.</p>
<h2>Posts, windows, panels and cancellations</h2>
<p>A <strong>post</strong> is a listing in the corpus. It is not an open vacancy. An <strong>application window</strong> is a notice that takes applications until its deadline. A <strong>panel</strong> is a list of people approved for a post. A <strong>cancellation</strong> withdraws a notice. These are shown in separate places.</p>
<h2>Examination, post and authority evidence</h2>
<ul>
  ${sourceCoverageDisclosure}
  <li>Source links do not independently verify every other field on a record.</li>
  <li>No Bengali names for bodies or examinations, because none is in the corpus.</li>
  <li>No syllabus topics. Subjects are shown as the corpus states them.</li>
</ul>
<h2>Freshness</h2>
<p>This static site reads committed JSON and count snapshots; it does not query the live Jobs database or check recruitment sites live. Snapshot metadata — relations exported: ${esc(REL.meta.exported_on)}; counts generated: ${esc(rd("docs/NUMBERS.json").meta.generated_at)}. Static site built: ${esc(TODAY)}. Rebuilding the site does not refresh either snapshot. Application-window labels are calculated from the build date and the deadline recorded in the notice, not from a live check.</p>
`,
});

// ---------------------------------------------------------------- SEARCH
const searchEntries = [];
// Search aliases: the only alias source is app/jobs/_data/x8-search-aliases.json (provenance in its README).
const SEARCH_TERMS = JSON.parse(readFileSync(join(ROOT, "app/jobs/_data/x8-search-aliases.json"), "utf8"));
const ALIAS_KEYS_MATCHED = new Set();
for (const a of A) {
  const al = SEARCH_TERMS.aliases[a.slug];
  if (al) ALIAS_KEYS_MATCHED.add(a.slug);
  searchEntries.push(al
    ? { k: "authority", t: a.name, s: a.category, u: `/jobs/authority/${a.slug}/`, q: al.join(" ") }
    : { k: "authority", t: a.name, s: a.category, u: `/jobs/authority/${a.slug}/` });
}
const unmatchedAliasKeys = Object.keys(SEARCH_TERMS.aliases).filter((k) => !ALIAS_KEYS_MATCHED.has(k));
if (unmatchedAliasKeys.length) throw new Error("search aliases with no authority slug: " + unmatchedAliasKeys.join(", "));
for (const e of E) searchEntries.push({ k: "exam", t: e.name, s: "examination", u: `/jobs/exam/${e.slug}/` });
for (const p of P) searchEntries.push({ k: "post", t: p.name, s: p.group_code ? `Group ${p.group_code}` : "post", u: `/jobs/post/${p.slug}/` });
if (DEPTS_PUBLISHED) for (const d of REL.departments) searchEntries.push({ k: "department", t: d.name, s: "department", u: `/jobs/department/${d.slug}/` });
for (const r of R) searchEntries.push({ k: "register", t: r.title, s: "register", u: "/jobs/registers/" });
for (const v of REL.vacancy) searchEntries.push({ k: "notice", t: (vacNotice.get(v.slug)?.title ?? v.title), s: KIND_LABEL[v.kind] ?? v.kind, u: `/jobs/notices/#${v.slug}` });
mkdirSync(join(OUT), { recursive: true });
writeFileSync(join(OUT, "search.json"), JSON.stringify(searchEntries));
writeFileSync(join(OUT, "search-terms.json"), JSON.stringify({ bengali: SEARCH_TERMS.bengali_expansion, query: SEARCH_TERMS.query_expansion }));
layout({
  file: "search/index.html",
  title: "Search",
  desc: "Search bodies, examinations, posts, departments, registers and notices in the Jobs database.",
  h1: "Search",
  crumbs: [["/jobs/search/", "Search"]],
  current: "/jobs/search/",
  js: true,
  // Without JavaScript the form cannot search (the page is static), so it is hidden; the noscript message and browse links remain.
  headExtra: '<noscript><style>#jb-search-form{display:none}</style></noscript>',
  body: `
<form id="jb-search-form" class="jb-search" role="search" action="/jobs/search/" method="get">
  <label class="vh" for="jb-q">Search Jobs</label>
  <input id="jb-q" type="search" name="q" placeholder="Name, post, examination, town" autocomplete="off">
  <button type="submit">Search</button>
</form>
<p id="jb-status" class="jb-sub" aria-live="polite"></p>
<div id="jb-results"></div>
<template id="jb-tpl-skel">${C.skeletonState("Loading the search index")}</template>
<template id="jb-tpl-error">${C.errorState("Search could not load right now. Browse the job websites, examinations or posts directly.")}</template>
<template id="jb-tpl-offline">${C.offlineState()}</template>
<noscript><div class="jb-note"><p>Search needs JavaScript. You can still browse the <a href="/jobs/sites/">job websites</a>, <a href="/jobs/exams/">examinations</a>, <a href="/jobs/posts/">posts</a> and <a href="/jobs/notices/">notices</a>.</p></div></noscript>
`,
});

// ---------------------------------------------------------------- assets
const ASSET = join(OUT, "assets");
mkdirSync(ASSET, { recursive: true });
const minCss = (s) => s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s*\n\s*/g, "\n").replace(/[ \t]+/g, " ").replace(/\n+/g, "\n").trim();
const cssSrc = ["app/jobs/_shared/tokens.css", "app/jobs/_shared/primitives.css", "app/jobs/pages/jobs.css"]
  .map((p) => readFileSync(join(ROOT, p), "utf8")).join("\n");
const css = minCss(cssSrc);
writeFileSync(join(ASSET, "jobs.css"), css + "\n");
copyFileSync(join(ROOT, "app/jobs/pages/search.js"), join(ASSET, "search.js"));
copyFileSync(join(ROOT, "app/jobs/pages/jobs.js"), join(ASSET, "jobs.js"));

// ---------------------------------------------------------------- report
const gz = (buf) => gzipSync(buf, { level: 9 }).length;
let htmlMaxGz = 0, htmlMaxFile = "", htmlCount = 0, htmlRaw = 0, jsFiles = [];
for (const { file, html } of pagesWritten) {
  htmlCount++; htmlRaw += Buffer.byteLength(html);
  const g = gz(Buffer.from(html));
  if (g > htmlMaxGz) { htmlMaxGz = g; htmlMaxFile = file; }
  if (/<script[\s>]/.test(html)) jsFiles.push(file);
}
const scriptPages = jsFiles;
const ENH = new RegExp("^(search/index|sites/index|notices/index|posts/index|post/[^/]+/index)\\.html$");
const bad = scriptPages.filter((f) => f !== "search/index.html" && !ENH.test(f));
if (bad.length) { console.error(`jobs-build: unexpected script on ${bad.join(", ")}`); process.exit(1); }
const report = {
  pages: htmlCount, html_raw_bytes: htmlRaw,
  html_max_gz: { file: htmlMaxFile, bytes: htmlMaxGz, budget_bytes: 25600 },
  css_raw: Buffer.byteLength(css), css_gz: gz(Buffer.from(css)),
  search_js_raw: statSync(join(ASSET, "search.js")).size,
  search_js_gz: gz(readFileSync(join(ASSET, "search.js"))),
  search_json_raw: statSync(join(OUT, "search.json")).size,
  search_json_gz: gz(readFileSync(join(OUT, "search.json"))),
  pages_with_script: scriptPages,
  data_defects_recorded: { notice_slug_collisions: slugCollisions, note: 'vacancy→notice joined by memo; see scripts/jobs-build.mjs' },
};
writeFileSync(join(OUT, "build-report.json"), JSON.stringify(report, null, 1));
// Final enforcement. Checks recorded after the early gate (above) must not be silently dropped.
if (fails.length) {
  console.error("jobs-build: integrity failed (late checks)\n  " + fails.join("\n  "));
  process.exit(1);
}
console.log(`jobs-build: PASS — ${htmlCount} pages · every count shown equals its docs/NUMBERS.json value · relations have no dangling slugs`);
console.log(`jobs-build: css ${report.css_raw} B raw / ${report.css_gz} B gz · search.js ${report.search_js_gz} B gz · search.json ${report.search_json_gz} B gz`);
console.log(`jobs-build: largest page gz ${htmlMaxGz} B (${htmlMaxFile}) · scripts only on ${scriptPages.join(", ")}`);

// M4 P2–P4: vacancies CSV, RSS and sitemap (deterministic; removes retired Jobs-only sitemap if present).
const feeds = generateFeeds(ROOT);
console.log(`jobs-build: feeds — ${feeds.rows} vacancy rows (CSV, RSS) · ${feeds.urls} sitemap URLs`);
