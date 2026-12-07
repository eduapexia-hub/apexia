// B2G-2.3 — dependency-free contract tests for reusable Jobs primitives and composites.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import * as C from "../../_gen/composites.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const primitives = readFileSync(resolve(here, "../../_shared/primitives.css"), "utf8");
const pages = readFileSync(resolve(here, "../../pages/jobs.css"), "utf8");

test("text helpers escape markup and null-safe tags", () => {
  assert.equal(C.esc('<img src=x onerror="x">'), "&lt;img src=x onerror=&quot;x&quot;&gt;");
  assert.equal(C.tag("<b>notice</b>"), '<span class="tag">&lt;b&gt;notice&lt;/b&gt;</span>');
});

test("known, unknown and unpublished status labels are semantically distinct", () => {
  assert.match(C.statusPill("Open"), /pill--open/);
  assert.match(C.statusPill("Open"), />Open<\/span>/);
  assert.match(C.statusPill("Unverified"), /pill--unknown/);
  assert.doesNotMatch(C.statusPill("Unverified"), /pill--closed/);
  assert.match(C.statusPill(C.NOT_PUBLISHED), /pill--unknown/);
  assert.doesNotMatch(C.statusPill(C.NOT_PUBLISHED), /pill--closed/);
});

test("judge strip and exam row preserve zero and render null as Not published", () => {
  const html = C.judgeStrip([{ value: 0, label: "zero" }, { value: null, label: "unknown" }]);
  assert.match(html, /<b>0<\/b>/);
  assert.match(html, /<b>Not published<\/b>/);
  assert.match(C.examRow({ slug: "e", name: "Exam", bodies: 0 }), /Verified conducting bodies: 0/);
  assert.match(C.examRow({ slug: "e", name: "Exam", bodies: null }), /Verified conducting bodies: Not published/);
});

test("shelf cards escape attributes and text; null count stays explicit", () => {
  const html = C.shelfCard({ href: '/jobs/?q="x"', title: "<b>Jobs</b>", count: null, desc: "Browse" });
  assert.match(html, /&quot;x&quot;/);
  assert.match(html, /&lt;b&gt;Jobs&lt;\/b&gt;/);
  assert.match(html, /Not published/);
});

test("native folder and shelf switcher expose accessible state", () => {
  assert.match(C.folder({ id: "f", title: "Folder", count: 0, body: "<p>Body</p>", open: true }), /<details/);
  assert.match(C.folder({ id: "f", title: "Folder", count: 0, body: "", open: true }), /aria-expanded="true"/);
  assert.match(C.switcher({ items: [{ href: "/jobs/sites/", label: "Sites" }], current: "/jobs/sites/" }), /aria-current="true"/);
});

test("authority/exam/post rows preserve unknown and omitted values", () => {
  const authority = C.authorityRow({ slug: "a", name: "Body", category: "Dept", host: null, roles: [], sourceUrl: null, roleLabels: {}, officialLinkHtml: () => "" });
  assert.match(authority, /no website in the corpus/);
  assert.match(C.examRow({ slug: "e", name: "Exam", bodies: null }), /Not published/);
  assert.doesNotMatch(C.postRow({ slug: "p", name: "Post", group: undefined }), /jb-meta/);
  assert.match(C.postRow({ slug: "p", name: "Post", group: null }), /Not published/);
});

test("vacancy and notice deadlines appear only for application windows", () => {
  const common = { slug: "v", title: "Notice", state: { label: "Panel published" }, deadline: "2026-12-31", authorityName: "Body", authorityHref: "/jobs/authority/body/" };
  assert.doesNotMatch(C.vacancyRow({ ...common, kind: "panel" }), /Deadline/);
  assert.match(C.vacancyRow({ ...common, kind: "application-window" }), /Deadline: 2026-12-31/);
  assert.doesNotMatch(C.noticeCard({ ...common, memo: null, kind: "panel" }), /<dt>Deadline<\/dt>/);
  assert.match(C.noticeCard({ ...common, memo: null, kind: "application-window" }), /<dt>Deadline<\/dt>/);
});

test("contact block implements all four accepted X7 states", () => {
  assert.equal(C.contactBlock({ state: "NOT-YET-READ" }), "");
  assert.match(C.contactBlock({ state: "PAGE-READ-NONE-FOUND" }), /Not published on the page/);
  const named = C.contactBlock({ state: "NAMED-NO-URL", name: "Body" });
  assert.match(named, /Body/);
  assert.doesNotMatch(named, /href|@|\d{3}/);
  assert.match(C.contactBlock({ state: "PUBLISHED", phone: "123", source: "Official page" }), /<dd>123<\/dd>/);
  assert.throws(() => C.contactBlock({ state: "UNRECOGNIZED" }), /unknown state/);
});

test("bottom sheet uses native dialog; load-more has a truthful boundary", () => {
  assert.match(C.bottomSheet({ id: "sheet", title: "Filters", body: "<p>Filter</p>", openerLabel: "Open" }), /<dialog/);
  assert.match(C.bottomSheet({ id: "sheet", title: "Filters", body: "", openerLabel: "Open" }), /method="dialog"/);
  assert.equal(C.loadMore({ shown: 10, total: 10, step: 5 }), "");
  assert.match(C.loadMore({ shown: 5, total: 10, step: 5 }), /Show more \(5 of 10\)/);
});

test("toast, empty, skeleton, error, offline and snapshot states have semantic announcements", () => {
  assert.match(C.toast("t"), /role="status".*aria-live="polite"/);
  assert.match(C.emptyState("<b>Empty</b>"), /&lt;b&gt;Empty&lt;\/b&gt;/);
  assert.match(C.skeletonState("Loading"), /aria-busy="true"/);
  assert.match(C.errorState("Problem"), /role="alert"/);
  assert.match(C.offlineState(), /role="status"/);
  assert.match(C.snapshotState({ relationsExportedOn: "2026-12-01", numbersGeneratedAt: "2026-12-01", buildDate: "2026-12-02" }), /Static site built: 2026-12-02/);
  assert.match(C.countLine({ corpus: 1, added: null, label: "bodies" }), /Not published/);
});

test("core primitive variants and states exist in the shared stylesheet", () => {
  for (const selector of [".btn--secondary", ".btn--ghost", ".btn--icon", ".btn--loading", ".btn:focus-visible", ".btn[disabled]", ".chip--on", ".chip--muted", ".input[aria-invalid=\"true\"]", ".card--flush", ".card--interactive", ".link-quiet", ".link-external", ".badge--role", ".badge--retired", ".badge--health", ".stack", ".row", ".vh", ".list-link", ".pill--unknown"]) {
    assert.ok(primitives.includes(selector), `missing primitive selector ${selector}`);
  }
});

test("status pills have named shapes and Jobs layout retains responsive/focus rules", () => {
  for (const name of ["open","closing","awaited","closed","cancelled","panel","reported","extended","corrigendum","postponed","unknown"]) {
    assert.ok(primitives.includes(`.pill--${name}`), `missing status shape ${name}`);
  }
  assert.ok(primitives.includes(":focus-visible"));
  assert.ok(pages.includes(":focus-visible"));
  assert.ok(pages.includes("@media (min-width: 560px)"));
  assert.ok(pages.includes("@media (min-width: 768px)"));
});
