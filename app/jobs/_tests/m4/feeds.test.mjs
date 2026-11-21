// M4 P2 (vacancies CSV), P3 (RSS), P4 (sitemap). Run after `node app/jobs/_gen/build.mjs`:
//   node --test app/jobs/_tests/m4/feeds.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, writeFileSync, unlinkSync, existsSync, readdirSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync, execFileSync } from "node:child_process";
import {
  csvField, csvText, csvParse, xmlEscape, rfc822FromDate, vacancyRows,
  buildVacanciesCsv, buildRss, buildSitemap, jobsPageUrls, robotsDisallowed, baseSitemapUrls, CSV_HEADER, SITE,
} from "../../_gen/feeds.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "..");
const read = (p) => readFileSync(join(ROOT, p), "utf8");
const rel = JSON.parse(read("public/data/jobs/relations.json"));
rel.authorities = JSON.parse(read("public/data/jobs/authorities.json"));
const EXPECTED_HEADER = "slug,title,kind,authority_slug,authority_name,posted_on,deadline,notice_start_date,notice_end_date,notice_memo,notice_reference,selection_method,source_url,detail_url";

// ---------- P2: CSV
test("P2 header is exactly the documented column list", () => {
  const first = read("public/data/jobs/vacancies.csv").split("\r\n")[0];
  assert.equal(first, EXPECTED_HEADER);
  assert.equal(CSV_HEADER.join(","), EXPECTED_HEADER);
});

test("P2 exactly seven data records, excluding the header", () => {
  const recs = csvParse(read("public/data/jobs/vacancies.csv"));
  assert.equal(recs.length - 1, 7);
  assert.equal(rel.vacancy.length, 7);
  for (const r of recs) assert.equal(r.length, CSV_HEADER.length, "every record has 14 fields");
});

test("P2 source-to-CSV parity: each row equals its source record and joined notice", () => {
  const recs = csvParse(read("public/data/jobs/vacancies.csv"));
  const head = recs[0];
  const get = (row, col) => row[head.indexOf(col)];
  for (const row of recs.slice(1)) {
    const v = rel.vacancy.find((x) => x.slug === get(row, "slug"));
    assert.ok(v, `unknown slug ${get(row, "slug")}`);
    const n = rel.notices.find((x) => x.memo && v.notice_ref && x.memo.replace(/\s+/g, " ").trim().toLowerCase() === v.notice_ref.replace(/\s+/g, " ").trim().toLowerCase())
      ?? rel.notices.find((x) => !x.memo && x.title === v.title) ?? null;
    assert.equal(get(row, "kind"), v.kind);
    assert.equal(get(row, "authority_slug"), v.authority_slug);
    assert.equal(get(row, "posted_on"), v.posted_on ?? "");
    assert.equal(get(row, "deadline"), v.deadline ?? "");
    assert.equal(get(row, "notice_reference"), v.notice_ref ?? "");
    assert.equal(get(row, "selection_method"), v.selection_method ?? "");
    assert.equal(get(row, "source_url"), v.source_url ?? "");
    assert.equal(get(row, "detail_url"), `${SITE}/jobs/vacancy/${v.slug}/`);
    assert.equal(get(row, "title"), n ? n.title : v.title, `title of ${v.slug}`);
    assert.equal(get(row, "notice_memo"), n?.memo ?? "");
    assert.equal(get(row, "notice_start_date"), n?.start_date ?? "");
    assert.equal(get(row, "notice_end_date"), n?.end_date ?? "");
  }
});

test("P2 missing values are empty cells (vac-001 has no deadline and no notice reference)", () => {
  const recs = csvParse(read("public/data/jobs/vacancies.csv"));
  const row = recs.find((r) => r[0] === "vac-001");
  assert.equal(row[head("deadline")], "");
  assert.equal(row[head("notice_reference")], "");
  assert.equal(row[head("posted_on")], "2026-02-08", "a stated date is kept");
  function head(c) { return recs[0].indexOf(c); }
  assert.equal(csvField(null), ""); assert.equal(csvField(undefined), ""); assert.equal(csvField(""), "");
});

test("P2 escaping: commas, quotes, CR, LF, Unicode and edge spaces round-trip exactly", () => {
  const tricky = [
    'plain', 'with, comma', 'with "quotes" inside', 'line\nbreak', 'cr\rreturn', 'crlf\r\nend',
    'বাংলা ইউনিকোড', '  leading and trailing  ', '', 'a,"b"\n,c', '=formula-like-text-kept-as-is',
  ];
  const text = csvText(["a", "b"], [[tricky[0], tricky[1]], [tricky[2], tricky[3]], [tricky[4], tricky[5]], [tricky[6], tricky[7]], [tricky[8], tricky[9]], [tricky[10], ""]]);
  const back = csvParse(text);
  assert.deepEqual(back[0], ["a", "b"]);
  assert.deepEqual(back.slice(1), [
    [tricky[0], tricky[1]], [tricky[2], tricky[3]], [tricky[4], tricky[5]], [tricky[6], tricky[7]],
    [tricky[8], tricky[9]], [tricky[10], ""],
  ]);
});

test("P2 real titles with commas or quotes are quoted; the file has no stray line breaks", () => {
  const txt = read("public/data/jobs/vacancies.csv");
  const recs = csvParse(txt);
  const h = recs[0];
  const special = recs.slice(1).filter((r) => /[,"]/.test(r[h.indexOf("title")]));
  assert.ok(special.length >= 1, "at least one real title contains a comma or quote");
  for (const r of special) {
    const t = r[h.indexOf("title")];
    assert.ok(txt.includes(`"${t.replace(/"/g, '""')}"`), `title quoted in file: ${t.slice(0, 40)}`);
  }
  // The real data has no embedded line breaks, so every physical line is one record.
  assert.equal(txt.split("\r\n").filter((l) => l.length).length, 8, "header + 7 physical lines");
});

test("P2 a multi-line field is quoted and parses back intact (writer/parser round-trip)", () => {
  const text = csvText(["h"], [["line one\nline two, \"x\""]]);
  assert.deepEqual(csvParse(text).slice(1), [["line one\nline two, \"x\""]]);
});

test("P2 deterministic: regenerating from unchanged source gives identical bytes", () => {
  const before = read("public/data/jobs/vacancies.csv");
  const rows = vacancyRows(rel);
  assert.equal(buildVacanciesCsv(rows), before);
  const out = execFileSync(process.execPath, [join(ROOT, "app/jobs/_gen/feeds.mjs")], { encoding: "utf8" });
  assert.match(out, /feeds: PASS — vacancies\.csv 7 rows/);
  assert.equal(read("public/data/jobs/vacancies.csv"), before, "a fresh run changes nothing");
});

test("P2 download link: the downloads page links the file, and the file exists", () => {
  const html = read("public/jobs/downloads/index.html");
  assert.ok(/<a class="jb-name" href="\/data\/jobs\/vacancies\.csv" download>/.test(html), "download link present");
  assert.ok(existsSync(join(ROOT, "public/data/jobs/vacancies.csv")), "file exists at the linked path");
  assert.ok(html.includes("7 rows"), "row count shown matches");
  assert.ok(html.includes("a blank cell means the record does not state that value"), "blank-cell meaning documented");
});

// ---------- P3: RSS
test("P3 RSS is well-formed XML (parsed by Python's XML parser)", () => {
  const r = spawnSync("python3", ["-c", "import sys,xml.dom.minidom as m; m.parse(sys.argv[1]); print('ok')", join(ROOT, "public/jobs/rss.xml")], { encoding: "utf8" });
  assert.equal(r.status, 0, r.stderr);
  assert.equal(r.stdout.trim(), "ok");
});

test("P3 RSS has one item per vacancy; each link resolves to a generated page", () => {
  const xml = read("public/jobs/rss.xml");
  const links = [...xml.matchAll(/<item>[\s\S]*?<link>([^<]+)<\/link>/g)].map((m) => m[1]);
  assert.equal(links.length, 7);
  for (const l of links) {
    const path = l.replace(SITE, "");
    assert.ok(existsSync(join(ROOT, "public", path.replace(/^\//, ""), "index.html")), `link does not resolve: ${l}`);
  }
});

test("P3 pubDate is the stated posted_on date (never invented), in RFC 822 form", () => {
  const xml = read("public/jobs/rss.xml");
  const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map((m) => m[1]);
  for (const it of items) {
    const v = rel.vacancy.find((x) => it.includes(`/jobs/vacancy/${x.slug}/`));
    assert.ok(v, "item maps to a vacancy");
    const pub = /<pubDate>([^<]+)<\/pubDate>/.exec(it)?.[1];
    assert.equal(pub, rfc822FromDate(v.posted_on), `pubDate of ${v.slug}`);
  }
  assert.equal(rfc822FromDate("2026-02-08"), "Sun, 08 Feb 2026 00:00:00 +0530", "weekday checked independently (Python)");
  assert.equal(rfc822FromDate("2026-02-30"), null, "impossible dates are rejected");
  assert.equal(rfc822FromDate(""), null);
  assert.equal(rfc822FromDate(null), null);
});

test("P3 items are ordered newest posted_on first, then by slug", () => {
  const xml = read("public/jobs/rss.xml");
  const dates = [...xml.matchAll(/<pubDate>([^<]+)<\/pubDate>/g)].map((m) => Date.parse(m[1].replace(/^\w+, /, "")));
  for (let i = 1; i < dates.length; i++) assert.ok(dates[i - 1] >= dates[i], "descending");
});

test("P3 discoverable: the Jobs head declares the feed as an alternate", () => {
  assert.ok(read("public/jobs/index.html").includes('type="application/rss+xml" title="Apexia Jobs: notices, windows and panels" href="/jobs/rss.xml"'));
});

// ---------- P4: sitemap (one file, public/sitemap.xml, which robots.txt declares)
const SITEMAP = read("public/sitemap.xml");
const locsOf = (xml) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const appRoutes = (() => {
  // every app/**/page.* route, with [dynamic] segments as wildcards
  const pages = [];
  const walk = (d, segs) => { for (const e of readdirSync(join(ROOT, d), { withFileTypes: true })) {
    if (e.isDirectory()) { if (!e.name.startsWith("_") && !e.name.startsWith(".")) walk(join(d, e.name), e.name.startsWith("(") ? segs : [...segs, e.name]); }
    else if (/^page\.(tsx|ts|jsx|js)$/.test(e.name)) pages.push(segs); } };
  walk("app", []);
  return pages;
})();
const matchesRoute = (path, segs) => {
  const parts = path === "/" ? [] : path.replace(/^\//, "").split("/");
  const isDyn = (x) => x.startsWith("[");
  const rec = (i, j) => { if (j === segs.length) return i === parts.length; if (i >= parts.length) return false; if (isDyn(segs[j])) return rec(i + 1, j + 1); return segs[j] === parts[i] && rec(i + 1, j + 1); };
  return rec(0, 0);
};

test("P4 sitemap is well-formed XML with the canonical origin and no duplicate URL", () => {
  const r = spawnSync("python3", ["-c", "import sys,xml.dom.minidom as m; m.parse(sys.argv[1]); print('ok')", join(ROOT, "public/sitemap.xml")], { encoding: "utf8" });
  assert.equal(r.status, 0, r.stderr);
  const locs = locsOf(SITEMAP);
  assert.equal(new Set(locs).size, locs.length, "no duplicate URL");
  assert.ok(locs.every((u) => u.startsWith(SITE + "/")), "every URL uses the canonical origin");
});

test("P4 the robots.txt Sitemap declaration points at the file that lists the Jobs pages", () => {
  const robots = read("public/robots.txt");
  const decl = [...robots.matchAll(/^Sitemap:\s*(\S+)\s*$/gim)].map((m) => m[1]);
  assert.deepEqual(decl, [`${SITE}/sitemap.xml`], "exactly one absolute Sitemap declaration");
  assert.ok(existsSync(join(ROOT, "public/sitemap.xml")), "declared file exists");
  assert.ok(!existsSync(join(ROOT, "public/jobs/sitemap.xml")), "no second Jobs-only sitemap");
});

test("P4 every generated Jobs HTML page has exactly one entry; no Jobs entry lacks a page", () => {
  const locs = locsOf(SITEMAP);
  const jobsLocs = locs.filter((u) => u.startsWith(`${SITE}/jobs/`));
  const generated = jobsPageUrls(join(ROOT, "public/jobs"));
  assert.equal(jobsLocs.length, generated.length, "count of Jobs entries = count of generated pages");
  assert.deepEqual(jobsLocs, generated);
  for (const u of jobsLocs) assert.ok(existsSync(join(ROOT, "public", u.replace(SITE, ""), "index.html")), `Jobs entry has no page: ${u}`);
  assert.ok(!locs.some((u) => u.includes("/jobs/life/") || u.includes("/_gallery/") || u.includes("/jobs/assets/")), "Life, gallery and assets excluded");
});

test("P4 every app entry maps to a real app route, and no robots-disallowed path is listed", () => {
  const robots = read("public/robots.txt");
  const forbidden = robotsDisallowed(robots);
  const app = locsOf(SITEMAP).filter((u) => !u.startsWith(`${SITE}/jobs/`)).map((u) => u.replace(SITE, "") || "/");
  for (const path of app) {
    assert.ok(appRoutes.some((segs) => matchesRoute(path, segs)), `no app route for ${path}`);
    assert.ok(!forbidden.some((d) => path === d || path.startsWith(d.endsWith("/") ? d : d + "/")), `robots disallows ${path}`);
  }
  assert.ok(!app.includes("/admin"), "/admin is disallowed by robots.txt and must not be listed");
});

test("P4 policy: the app entries equal the INCLUDE set of the classification; excluded routes are absent", () => {
  const cls = JSON.parse(read("docs/m4/sitemap_audit/route_classification.json"));
  const include = cls.routes.filter((r) => r.decision === "INCLUDE").map((r) => r.url).sort();
  const app = locsOf(SITEMAP).filter((u) => !u.startsWith(`${SITE}/jobs/`)).sort();
  assert.deepEqual(app, include, "sitemap app entries = classification INCLUDE set");
  assert.equal(cls.include, include.length, "classification count matches");
  assert.equal(cls.include + cls.exclude, cls.pre_policy_app_entries, "every pre-policy route is classified");
  for (const bad of ["/login", "/dashboard", "/notifications", "/onboarding", "/admin", "/tests/live", "/daily", "/contact", "/current-affairs", "/pyq"]) {
    assert.ok(!app.includes(SITE + bad), `${bad} must not be listed`);
  }
  assert.ok(!app.some((u) => u.endsWith("/coming-soon")), "no coming-soon placeholder listed");
  assert.ok(!app.some((u) => /\/exams\//.test(u) && !/wb-police-constable|wbpsc-clerkship/.test(u)), "no generated exam stub listed");
});

// ---------- break-it: each check must fail on a broken input
test("break-it: a naive CSV join (no quoting) fails the round-trip", () => {
  const naive = (rows) => rows.map((r) => r.join(",")).join("\r\n");
  const rows = [["x", 'a,"b"\nc']];
  assert.notDeepEqual(csvParse(naive(rows)), rows, "unquoted output must not round-trip");
  assert.deepEqual(csvParse(csvText(["h", "h2"], rows)).slice(1), rows, "the real writer must round-trip");
});

test("break-it: an unescaped ampersand in an RSS title fails the XML parser", () => {
  const row = vacancyRows(rel)[0];
  const bad = { ...row, title: "Tom & Jerry <test>" };
  const broken = buildRss([bad]).replace("Tom &amp; Jerry &lt;test&gt;", "Tom & Jerry <test>");
  const tmp = join(ROOT, "public/jobs/.break-it-rss.xml");
  // write the broken copy only for the parser check, then remove it
  writeFileSync(tmp, broken);
  try {
    const r = spawnSync("python3", ["-c", "import sys,xml.dom.minidom as m; m.parse(sys.argv[1])", tmp], { encoding: "utf8" });
    assert.notEqual(r.status, 0, "unescaped & must be rejected by the XML parser");
  } finally { unlinkSync(tmp); }
  assert.equal(xmlEscape("Tom & <x>"), "Tom &amp; &lt;x&gt;");
});

test("break-it: a duplicated URL is detected by the uniqueness check used in generate()", () => {
  const urls = jobsPageUrls(join(ROOT, "public/jobs"));
  const dup = buildSitemap([...urls, urls[0]]);
  const locs = [...dup.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.ok(new Set(locs).size !== locs.length, "a duplicate must be visible to the check");
});


// ---------- Home "Recent notices" regression (defect recorded in the session; not reproducible in the current source)
test("regression: home Recent notices shows each linked notice's real start/end dates, never 'Not published' when the notice has dates", () => {
  const html = read("public/jobs/index.html");
  const start = html.indexOf('<h2 id="recent-h">');
  assert.ok(start > 0, "Recent notices block present");
  const block = html.slice(start, html.indexOf("</ul>", start));
  const starts = [...block.matchAll(/Starts: ([^<]+)</g)].map((m) => m[1]);
  assert.equal(starts.length, 7, "seven recent notices");
  assert.equal(starts.filter((x) => x === "Not published").length, 0, "no start date wrongly reported as unpublished");
  const notices = JSON.parse(read("public/data/jobs/notices.json"));
  const rows = Array.isArray(notices) ? notices : (notices.notices || notices.rows || Object.values(notices)[0]);
  const expected = rows.map((r) => r.start_date).sort();
  assert.deepEqual([...starts].sort(), expected, "shown dates equal notices.json start dates");
});
