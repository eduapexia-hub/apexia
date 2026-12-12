// B2G-2.5 — domain component tests against the frozen committed Jobs fixtures.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import * as C from "../../_gen/composites.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "../../../..");
const read = (p) => readFileSync(resolve(root, p), "utf8");
const data = (name) => JSON.parse(read(`public/data/jobs/${name}.json`));
const authorities = data("authorities");
const exams = data("exams");
const posts = data("posts");
const relations = data("relations");
const searchJs = read("app/jobs/pages/search.js");
const build = read("app/jobs/_gen/build.mjs");
const about = read("public/jobs/about/index.html");
const sitesPage = read("public/jobs/sites/index.html");
const postsPage = read("public/jobs/posts/index.html");
const examsPage = read("public/jobs/exams/index.html");
const noticesPage = read("public/jobs/notices/index.html");
const searchPage = read("public/jobs/search/index.html");
const TODAY = "2026-12-02"; // fixed test clock; production build derives Asia/Kolkata date at build time

const normalize = (s) => String(s ?? "").replace(/\s+/g, " ").trim().toLowerCase();
function matchingNotice(v) {
  let hits = relations.notices.filter((n) => normalize(n.memo) && normalize(n.memo) === normalize(v.notice_ref));
  if (hits.length === 0) hits = relations.notices.filter((n) => !n.memo && normalize(n.title) === normalize(v.title));
  assert.equal(hits.length, 1, `vacancy ${v.slug} must resolve to exactly one notice`);
  return hits[0];
}

test("authority cards link only to a supplied source URL", () => {
  const withUrl = authorities.find((a) => a.source_url);
  const withoutUrl = authorities.find((a) => !a.source_url);
  assert.ok(withUrl && withoutUrl, "fixture includes both supplied and missing source URLs");
  const render = (a) => C.authorityRow({
    slug: a.slug, name: a.name, category: a.category, host: a.host,
    roles: String(a.roles ?? "").split(",").map((x) => x.trim()).filter(Boolean),
    sourceUrl: a.source_url, roleLabels: {},
    officialLinkHtml: (url) => url ? `<a class="jb-meta" href="${C.esc(url)}" rel="noopener noreferrer" target="_blank">Official site</a>` : ""
  });
  assert.match(render(withUrl), /target="_blank"/);
  assert.match(render(withUrl), /rel="noopener noreferrer"/);
  assert.doesNotMatch(render(withoutUrl), /target="_blank"/);
});

test("exam family rows keep legacy authority associations separate from cycle-scoped roles", () => {
  assert.equal(relations.exam_cycles.length, 27);
  assert.equal(relations.exam_cycle_authority.length, 27);
  assert.equal(relations.exam_authority.length, 59, "legacy exam-family compatibility edges remain unchanged");
  assert.ok(relations.exam_cycles.every((cycle) => exams.some((exam) => exam.slug === cycle.exam_slug)),
    "every additive cycle remains attached to a known exam family");
  assert.ok(relations.exam_cycle_authority.every((edge) =>
    relations.exam_cycles.some((cycle) => cycle.cycle_id === edge.cycle_id) &&
    authorities.some((authority) => authority.slug === edge.authority_slug)),
    "cycle-role endpoints remain valid and separate from legacy family edges");
  assert.ok(relations.exam_cycle_authority.some((edge) => edge.verification_status === "verified"),
    "the additive cycle layer contains verified cycle-scoped role evidence");
  assert.ok(exams.every((e) => !e.source_url), "no exam-level first-party source URL is present");
  for (const e of exams) {
    const html = C.examRow({ slug: e.slug, name: e.name, bodies: 0 });
    assert.match(html, /Verified conducting bodies: 0/);
  }
  assert.match(build, /Legacy authority associations — role not verified/);
  assert.match(build, /No verified cycle-scoped authority role is recorded for this examination/);
  assert.match(about, /0 of 35 exam families have a family-level HTTPS source link recorded\. Cycle-specific sources are tracked separately\./);
});

test("post listings remain listings, not vacancy claims or source-verification claims", () => {
  const sample = posts[0];
  const html = C.postRow({ slug: sample.slug, name: sample.name, group: undefined });
  assert.match(html, /\/jobs\/post\//);
  assert.doesNotMatch(html, /deadline|application window|open vacancy|verified/i);
  assert.match(postsPage, /A post on this list is a listing, not an open vacancy/);
  assert.match(about, /A <strong>post<\/strong> is a listing in the corpus\. It is not an open vacancy/);
  assert.match(about, /12 of 348 posts have an HTTPS source link recorded; 336 do not\./);
});

test("each vacancy joins to exactly one notice by memo/title, not truncated slug", () => {
  assert.equal(relations.vacancy.length, 7);
  assert.equal(relations.notices.length, 7);
  const used = new Set();
  for (const v of relations.vacancy) {
    const n = matchingNotice(v);
    assert.equal(n.href, v.source_url, `${v.slug} notice URL must match its relation source`);
    assert.ok(!used.has(n.notice_key), `notice ${n.notice_key} must not be assigned twice`);
    used.add(n.notice_key);
  }
  assert.equal(used.size, relations.notices.length);
});

test("window status is recalculated from build date; panels and cancellations never get deadlines", () => {
  const labels = {};
  let staleStoredOpen = false;
  for (const v of relations.vacancy) {
    const n = matchingNotice(v);
    const state = C.windowStatus(v, TODAY);
    labels[state.label] = (labels[state.label] || 0) + 1;
    const card = C.noticeCard({
      slug: v.slug, title: n.title, memo: n.memo, state, deadline: v.deadline,
      kind: v.kind, authorityName: v.authority_slug, authorityHref: `/jobs/authority/${v.authority_slug}/`
    });
    if (v.kind === "application-window") {
      assert.match(card, /<dt>Deadline<\/dt>/);
      assert.ok(v.deadline);
    } else {
      assert.doesNotMatch(card, /<dt>Deadline<\/dt>/);
      assert.equal(v.deadline, null);
    }
    if (v.kind === "panel") assert.equal(state.label, "Panel published");
    if (v.kind === "cancellation") assert.equal(state.label, "Cancelled");
    if (v.kind === "application-window" && n.public_state === "open" && state.label === "Closed") staleStoredOpen = true;
  }
  assert.deepEqual(labels, { "Panel published": 2, "Closing soon": 2, "Cancelled": 1, "Closed": 2 });
  assert.equal(staleStoredOpen, true, "expired windows override stale stored public_state");
  assert.match(noticesPage, /Application windows \(4\)/);
  assert.match(noticesPage, /Panels \(2\)/);
  assert.match(noticesPage, /Cancellations \(1\)/);
});

test("contact states in the committed relation data match the accepted X7 vocabulary", () => {
  const states = new Set(relations.authority_contact.map((x) => x.contact_state));
  for (const state of ["NOT-YET-READ","PAGE-READ-NONE-FOUND","NAMED-NO-URL","PUBLISHED"]) assert.ok(states.has(state), `missing state ${state}`);
  assert.equal(C.contactBlock({ state: "NOT-YET-READ" }), "");
  assert.match(C.contactBlock({ state: "PAGE-READ-NONE-FOUND" }), /Not published on the page/);
  assert.match(C.contactBlock({ state: "NAMED-NO-URL", name: "Body" }), /named in the corpus without a web address/);
  assert.match(C.contactBlock({ state: "PUBLISHED", phone: "123", source: "official page" }), /<dd>123<\/dd>/);
});

test("source and verification language remains qualified", () => {
  const official = build.match(/const officialLink = \(url, label = "Official site"\) =>[\s\S]*?;/)?.[0] || "";
  assert.match(official, /rel="noopener noreferrer"/);
  assert.match(official, /target="_blank"/);
  assert.match(official, /opens in a new tab/);
  assert.match(about, /Apexia has not checked each site for accuracy/);
  assert.match(about, /does not query the live Jobs database or check recruitment sites live/);
  assert.match(sitesPage, /Check each notice on the official site/);
});

test("filters, alphabetical rails, counts, ranking and progressive loading reuse current contracts", () => {
  assert.match(sitesPage, /aria-label="Shelves"/);
  assert.match(sitesPage, /aria-label="Jump to letter"/);
  assert.match(examsPage, /aria-label="Jump to letter"/);
  assert.match(build, /C\.judgeStrip\(/);
  assert.match(build, /C\.azRail\(/);
  assert.match(build, /C\.switcher\(/);
  assert.match(build, /const PAGE = 60/);
  assert.match(build, /C\.loadMore\(/);
  assert.match(searchJs, /var LIMIT = 80/);
  assert.match(searchJs, /hits\.sort\(/);
  assert.match(searchJs, /var ORDER = \["authority", "exam", "post", "department", "register", "notice"\]/);
  assert.match(searchJs, /fetch\("\/jobs\/search\.json"/);
  assert.match(searchJs, /fetch\("\/jobs\/search-terms\.json"/);
  assert.match(searchPage, /role="search"/);
  assert.match(searchPage, /aria-live="polite"/);
  assert.match(searchPage, /<noscript>/);
});
