// APEXIA · app/jobs/_gen/feeds.mjs — M4 P2 (vacancies CSV), P3 (RSS), P4 (sitemap).
//
// Writes exactly three files:
//   public/data/jobs/vacancies.csv   (P2) one row per vacancy record
//   public/jobs/rss.xml              (P3) one item per vacancy record
//   public/sitemap.xml               (P4) the one sitemap robots.txt declares: existing app entries kept,
//                                    robots-disallowed paths removed, one URL per generated Jobs page added
// Also removes the retired public/jobs/sitemap.xml if it exists.
//
// Reads only committed data: public/data/jobs/relations.json, and the generated Jobs HTML tree
// under public/jobs (for the sitemap). Output is deterministic: no timestamps, no machine-local
// values, no network. It is invoked by app/jobs/_gen/build.mjs after that script rebuilds public/jobs.
//
// Source rules: values are copied from the records. A missing value is an EMPTY cell (CSV) or an
// omitted element (RSS). Status (open / closing / closed) is worked out from the build date and is
// not stored, so it is not in the CSV. Dates are copied as stated (YYYY-MM-DD).

import { readFileSync, writeFileSync, readdirSync, existsSync, unlinkSync } from "node:fs";
import { join, dirname, resolve, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

export const SITE = "https://apexiawb.pages.dev"; // the origin in public/robots.txt
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const KIND_LABEL = { "application-window": "Application window", panel: "Panel", cancellation: "Cancellation" };

// ---------------------------------------------------------------- CSV (RFC 4180)
// A field is quoted when it contains a comma, double quote, CR or LF. Quotes inside are doubled.
// Missing (null/undefined/empty) is an empty field. Lines end with CRLF, matching the other Jobs CSVs.
export function csvField(x) {
  if (x === null || x === undefined || x === "") return "";
  const s = String(x);
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}
export function csvText(header, rows) {
  return [header, ...rows].map((r) => r.map(csvField).join(",")).join("\r\n") + "\r\n";
}

// Minimal RFC 4180 parser, used by the tests and by the downloads row count. Returns arrays of fields.
export function csvParse(text) {
  const out = [];
  let row = [], field = "", i = 0, q = false;
  while (i < text.length) {
    const c = text[i];
    if (q) {
      if (c === '"') { if (text[i + 1] === '"') { field += '"'; i += 2; continue; } q = false; i++; continue; }
      field += c; i++; continue;
    }
    if (c === '"') { q = true; i++; continue; }
    if (c === ",") { row.push(field); field = ""; i++; continue; }
    if (c === "\r" || c === "\n") {
      row.push(field); out.push(row); row = []; field = "";
      if (c === "\r" && text[i + 1] === "\n") i += 2; else i++;
      continue;
    }
    field += c; i++;
  }
  if (q) throw new Error("csvParse: unterminated quoted field");
  if (field !== "" || row.length) { row.push(field); out.push(row); }
  return out;
}

// ---------------------------------------------------------------- XML
export function xmlEscape(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" }[c]));
}
// "2026-02-08" -> "Sun, 08 Feb 2026 00:00:00 +0530". The record has a date only; it is shown at
// midnight Asia/Kolkata (+05:30). Computed in UTC arithmetic so the result never depends on the machine.
const DAY = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export function rfc822FromDate(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso ?? ""));
  if (!m) return null;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const t = new Date(Date.UTC(y, mo - 1, d));
  if (t.getUTCFullYear() !== y || t.getUTCMonth() !== mo - 1 || t.getUTCDate() !== d) return null; // rejects 2026-02-30
  const p = (n) => String(n).padStart(2, "0");
  return `${DAY[t.getUTCDay()]}, ${p(d)} ${MON[mo - 1]} ${y} 00:00:00 +0530`;
}

// ---------------------------------------------------------------- the vacancy rows (P2 source)
// Same join rule as app/jobs/_gen/build.mjs: the notice whose memo equals the vacancy's notice_ref;
// otherwise the notice with no memo and the same title. Exactly one match, or the join is undefined.
const norm = (s) => String(s ?? "").replace(/\s+/g, " ").trim().toLowerCase();
export function noticeFor(v, notices) {
  let hits = notices.filter((n) => norm(n.memo) && norm(n.memo) === norm(v.notice_ref));
  if (hits.length === 0) hits = notices.filter((n) => !n.memo && norm(n.title) === norm(v.title));
  return hits.length === 1 ? hits[0] : null;
}
export function vacancyRows(rel) {
  const authBy = new Map(rel.authorities ? rel.authorities.map((a) => [a.slug, a]) : []);
  return [...rel.vacancy].sort((a, b) => a.slug.localeCompare(b.slug)).map((v) => {
    const n = noticeFor(v, rel.notices);
    const auth = authBy.get(v.authority_slug);
    return {
      slug: v.slug,
      title: n ? n.title : v.title,
      kind: v.kind,
      authority_slug: v.authority_slug,
      authority_name: auth ? auth.name : "",
      posted_on: v.posted_on ?? "",
      deadline: v.deadline ?? "",
      notice_start_date: n?.start_date ?? "",
      notice_end_date: n?.end_date ?? "",
      notice_memo: n?.memo ?? "",
      notice_reference: v.notice_ref ?? "",
      selection_method: v.selection_method ?? "",
      source_url: v.source_url ?? "",
      detail_url: `${SITE}/jobs/vacancy/${v.slug}/`,
      description_kind: KIND_LABEL[v.kind] ?? v.kind,
    };
  });
}

export const CSV_HEADER = [
  "slug", "title", "kind", "authority_slug", "authority_name", "posted_on", "deadline",
  "notice_start_date", "notice_end_date", "notice_memo", "notice_reference", "selection_method",
  "source_url", "detail_url",
];
export function buildVacanciesCsv(rows) {
  return csvText(CSV_HEADER, rows.map((r) => CSV_HEADER.map((k) => r[k])));
}

// ---------------------------------------------------------------- RSS (P3)
export function buildRss(rows) {
  const sorted = [...rows].sort((a, b) => (b.posted_on || "").localeCompare(a.posted_on || "") || a.slug.localeCompare(b.slug));
  const items = sorted.map((r) => {
    const pub = rfc822FromDate(r.posted_on);
    const desc = `${r.description_kind}. Authority: ${r.authority_name}. Deadline: ${r.deadline || "not stated in the record"}.`
      + (r.notice_memo ? ` Memo: ${r.notice_memo}.` : "");
    return [
      "<item>",
      `<title>${xmlEscape(r.title)}</title>`,
      `<link>${xmlEscape(r.detail_url)}</link>`,
      `<guid isPermaLink="true">${xmlEscape(r.detail_url)}</guid>`,
      pub ? `<pubDate>${pub}</pubDate>` : "",
      `<description>${xmlEscape(desc)}</description>`,
      "</item>",
    ].filter(Boolean).join("\n");
  });
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "<channel>",
    "<title>Apexia Jobs: notices, windows and panels</title>",
    `<link>${xmlEscape(SITE)}/jobs/notices/</link>`,
    "<description>Recruitment notices in the Apexia Jobs database: application windows, panels and cancellations, as stated in each record.</description>",
    "<language>en</language>",
    `<atom:link href="${xmlEscape(SITE)}/jobs/rss.xml" rel="self" type="application/rss+xml"/>`,
    ...items,
    "</channel>",
    "</rss>",
    "",
  ].join("\n");
}

// ---------------------------------------------------------------- sitemap (P4)
// Every generated Jobs HTML page under public/jobs, except the Life Engine tree (a separate tool,
// M3) and any asset/gallery folder. The canonical path is the one the page declares.
const EXCLUDE_TOP = new Set(["life", "assets", "_gallery"]);
export function jobsPageUrls(jobsDir) {
  const urls = new Set();
  const walk = (dir, rel) => {
    for (const e of readdirSync(join(jobsDir, rel), { withFileTypes: true })) {
      const r = rel ? `${rel}/${e.name}` : e.name;
      if (e.isDirectory()) { if (!(rel === "" && EXCLUDE_TOP.has(e.name))) walk(dir, r); }
      else if (e.name === "index.html") {
        urls.add(`${SITE}/jobs/${rel ? rel + "/" : ""}`);
      }
    }
  };
  walk(jobsDir, "");
  return [...urls].sort();
}
// Paths the User-agent: * group of robots.txt disallows. A sitemap must not list them.
export function robotsDisallowed(robotsText) {
  const out = [];
  let inStar = false;
  for (const raw of robotsText.split(/\r?\n/)) {
    const line = raw.replace(/#.*/, "").trim();
    const m = /^([A-Za-z-]+)\s*:\s*(.*)$/.exec(line);
    if (!m) continue;
    if (m[1].toLowerCase() === "user-agent") inStar = m[2].trim() === "*";
    else if (inStar && m[1].toLowerCase() === "disallow" && m[2].trim()) out.push(m[2].trim());
  }
  return out;
}
// Eligible app sitemap entries (M4 owner route policy). The allowlist is generated from
// docs/m4/sitemap_audit/route_classification.json by docs/m4/sitemap_audit/classify.py. robots.txt is a second guard.
export function baseSitemapUrls(allowlistUrls, robotsText) {
  const forbidden = robotsDisallowed(robotsText);
  return allowlistUrls.filter((u) => {
    if (u.startsWith(`${SITE}/jobs/`)) return false;
    const path = u.replace(SITE, "") || "/";
    // A disallow rule matches the exact path or anything beneath it ("/admin" covers "/admin/x").
    return !forbidden.some((d) => path === d || path.startsWith(d.endsWith("/") ? d : d + "/"));
  });
}
export function buildSitemap(urls) {
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map((u) => `<url><loc>${xmlEscape(u)}</loc></url>`),
    "</urlset>",
    "",
  ].join("\n");
}

// ---------------------------------------------------------------- main
export function generate(root = ROOT) {
  const rel = JSON.parse(readFileSync(join(root, "public/data/jobs/relations.json"), "utf8"));
  rel.authorities = JSON.parse(readFileSync(join(root, "public/data/jobs/authorities.json"), "utf8"));
  const rows = vacancyRows(rel);
  if (rows.length !== rel.vacancy.length) throw new Error("feeds: row count does not match vacancy records");
  const jobsDir = join(root, "public", "jobs");
  if (!existsSync(join(jobsDir, "index.html"))) throw new Error("feeds: public/jobs is not generated; run app/jobs/_gen/build.mjs first");
  const jobsUrls = jobsPageUrls(jobsDir);
  // One sitemap: the app entries robots.txt allows, then the Jobs pages. Idempotent: /jobs/ entries are rebuilt, never duplicated.
  const allow = JSON.parse(readFileSync(join(root, "app/jobs/_gen/app_sitemap_allowlist.json"), "utf8")).urls;
  const base = baseSitemapUrls(allow, readFileSync(join(root, "public/robots.txt"), "utf8"));
  const all = [...base, ...jobsUrls];
  if (new Set(all).size !== all.length) throw new Error("feeds: duplicate sitemap URL");
  const files = {
    "public/data/jobs/vacancies.csv": buildVacanciesCsv(rows),
    "public/jobs/rss.xml": buildRss(rows),
    "public/sitemap.xml": buildSitemap(all),
  };
  for (const [p, text] of Object.entries(files)) writeFileSync(join(root, p), text);
  // The separate Jobs-only sitemap is retired: robots.txt declares one sitemap, and it must list the Jobs pages.
  const retired = join(root, "public/jobs/sitemap.xml");
  if (existsSync(retired)) unlinkSync(retired);
  return { rows: rows.length, urls: all.length, jobsUrls: jobsUrls.length, files: Object.keys(files) };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const r = generate();
  console.log(`feeds: PASS — vacancies.csv ${r.rows} rows · rss.xml ${r.rows} items · sitemap.xml ${r.urls} URLs (${r.jobsUrls} Jobs)`);
}
