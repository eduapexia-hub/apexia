// M4 P1 — vacancy card and detail, and the home "Recent notices" date fix.
// Runs against the generated output in public/jobs (run `node app/jobs/_gen/build.mjs` first).
// Run: node --test app/jobs/_tests/m4/
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { vacancyNoticeSourceLinks, recordedNoticeState } from "../../_gen/vacancy-notice-detail.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "..");
const read = (p) => readFileSync(join(ROOT, p), "utf8");
const rel = JSON.parse(read("public/data/jobs/relations.json"));
const slugs = rel.vacancy.map((v) => v.slug);

// The checker used by the tests. Returns the list of problems (empty = pass).
export function checkVacancyPage(html, v, notice) {
  const problems = [];
  if (!html.includes(`<link rel="canonical" href="/jobs/vacancy/${v.slug}/">`)) problems.push("canonical missing");
  if (!html.includes('content="noindex, nofollow, noarchive"')) problems.push("noindex missing");
  if (html.includes("<script")) problems.push("script present (page must read without JavaScript)");
  const title = notice ? notice.title : v.title;
  if (!html.includes(`<h1>${esc(title)}</h1>`)) problems.push("h1 is not the notice title");
  if (!html.includes('id="src-h"')) problems.push("official source section missing");
  return problems;
}

// The notices page must link every vacancy card to its detail page.
export function checkNoticeLinks(html, slugList) {
  return slugList.filter((s) => !html.includes(`href="/jobs/vacancy/${s}/"`));
}

// The home "Recent notices" block must show the linked notice's start date, not "Not published".
export function checkHomeDates(html, vacancies, noticeFor) {
  const bad = [];
  for (const v of vacancies) {
    const n = noticeFor(v.slug);
    if (n?.start_date && !html.includes(`Starts: ${n.start_date}`)) bad.push(v.slug);
  }
  return bad;
}

// Same join rule as app/jobs/_gen/build.mjs: memo equals the vacancy's notice_ref; otherwise an
// exact title match when the notice has no memo. Exactly one notice must match, or the join is undefined.
const norm = (s) => String(s ?? "").replace(/\s+/g, " ").trim().toLowerCase();
const noticeFor = (slug) => {
  const v = rel.vacancy.find((x) => x.slug === slug);
  let hits = rel.notices.filter((n) => norm(n.memo) && norm(n.memo) === norm(v.notice_ref));
  if (hits.length === 0) hits = rel.notices.filter((n) => !n.memo && norm(n.title) === norm(v.title));
  return hits.length === 1 ? hits[0] : null;
};
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

test("one detail page per vacancy record, with no problems", () => {
  assert.equal(slugs.length, 7, "expected 7 vacancy records");
  for (const v of rel.vacancy) {
    const file = `public/jobs/vacancy/${v.slug}/index.html`;
    assert.ok(existsSync(join(ROOT, file)), `missing ${file}`);
    const problems = checkVacancyPage(read(file), v, noticeFor(v.slug));
    assert.deepEqual(problems, [], `${v.slug}: ${problems.join("; ")}`);
  }
});

test("B2G-4.2 generated details render safe source links and recorded notice state separately", () => {
  for (const v of rel.vacancy) {
    const n = noticeFor(v.slug);
    const html = read("public/jobs/vacancy/" + v.slug + "/index.html");
    const links = vacancyNoticeSourceLinks(v, n);
    for (const source of links) {
      assert.ok(html.includes('href="' + esc(source.href) + '"'), v.slug + ": missing rendered source href");
      assert.ok(html.includes(esc(source.label)), v.slug + ": missing rendered source label");
      assert.ok(html.includes('rel="noopener noreferrer" target="_blank"'), v.slug + ": source link lacks safe new-tab attributes");
    }
    if (!links.length) assert.ok(html.includes("No valid HTTPS source document is recorded for this notice."));
    const state = recordedNoticeState(n);
    const renderedState = state ?? "Not published in the linked notice record";
    assert.ok(html.includes("Recorded notice state (from the committed notice record)"), v.slug + ": recorded-state label missing");
    assert.ok(html.includes(esc(renderedState)), v.slug + ": recorded state value missing");
    assert.ok(html.includes("does not check recruitment sites live"), v.slug + ": non-live disclosure missing");
    assert.ok(html.includes("is not a live status check"), v.slug + ": recorded state is not distinguished from live status");
  }
});

test("every notice card on /jobs/notices/ links to its detail page", () => {
  const missing = checkNoticeLinks(read("public/jobs/notices/index.html"), slugs);
  assert.deepEqual(missing, [], `cards without a detail link: ${missing.join(", ")}`);
});

test("home Recent notices shows the linked notice dates (regression: was 'Not published' for all)", () => {
  const bad = checkHomeDates(read("public/jobs/index.html"), rel.vacancy, noticeFor);
  assert.deepEqual(bad, [], `home shows wrong start date for: ${bad.join(", ")}`);
  if (rel.vacancy.every((v) => noticeFor(v.slug)?.start_date)) assert.ok(!read("public/jobs/index.html").includes("Starts: Not published"), "a notice start date is shown as Not published");
});

test("a panel or cancellation has no window status pill", () => {
  for (const v of rel.vacancy.filter((x) => x.kind !== "application-window")) {
    const html = read(`public/jobs/vacancy/${v.slug}/index.html`);
    assert.ok(!/class="pill pill--(open|closing|closed)/.test(html), `${v.slug} (${v.kind}) shows a window status`);
  }
});

test("break-it: a notice card with its detail link removed fails the link check", () => {
  const html = read("public/jobs/notices/index.html");
  const broken = html.split(`href="/jobs/vacancy/${slugs[0]}/"`).join('href="#"');
  assert.deepEqual(checkNoticeLinks(html, slugs), [], "real page must pass");
  assert.deepEqual(checkNoticeLinks(broken, slugs), [slugs[0]], "broken page must fail on the removed link");
});

test("break-it: a script added to a detail page fails the no-JavaScript check", () => {
  const v = rel.vacancy[0];
  const html = read(`public/jobs/vacancy/${v.slug}/index.html`);
  const broken = html.replace("</body>", "<script>1</script></body>");
  assert.ok(checkVacancyPage(broken, v, noticeFor(v.slug)).some((p) => p.includes("script")), "script must be flagged");
});

test("break-it: a stale home date fails the date check", () => {
  const html = read("public/jobs/index.html");
  const stale = html.split("Starts: 2026-02-08").join("Starts: Not published");
  assert.ok(stale !== html, "fixture must change the page");
  assert.ok(checkHomeDates(stale, rel.vacancy, noticeFor).length > 0, "stale date must be flagged");
});
