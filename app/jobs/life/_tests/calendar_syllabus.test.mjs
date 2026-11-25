// M3 completion — calendar grid (scope 7), Asia/Kolkata boundaries, and syllabus hook coverage (scope 8).
// Run: node --test app/jobs/life/_tests/calendar_syllabus.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import * as E from "../_engine/engine.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../../../..");
const EXAMS = JSON.parse(readFileSync(join(ROOT, "public/data/jobs/exams.json"), "utf8"));
const NO_MS = {};
const win = (over) => ({ id: "w", exam_slug: "wbcs", label: "WBCS window", open: null, close: null, source: { url: "https://psc.wb.gov.in/x", publisher: "WBPSC", document: "notice" }, ...over });

test("monthCells: November 2026 starts on Sunday and has five weeks", () => {
  const w = E.monthCells(2026, 11);
  assert.equal(w[0][0], "2026-11-01");
  assert.equal(w.length, 5);
  assert.ok(w.every((row) => row.length === 7));
  assert.equal(w.flat().filter(Boolean).length, 30);
});

test("monthCells: February 2027 starts on Monday; February 2028 has 29 days (leap year)", () => {
  const f27 = E.monthCells(2027, 2);
  assert.equal(f27[0][0], null);
  assert.equal(f27[0][1], "2027-02-01");
  assert.equal(f27.flat().filter(Boolean).length, 28);
  assert.equal(E.monthCells(2028, 2).flat().filter(Boolean).length, 29);
});

test("monthStart: the first day of the month containing the date", () => {
  assert.equal(E.monthStart("2026-12-31"), "2026-12-01");
  assert.equal(E.monthStart("2026-11-19"), "2026-11-01");
});

test("gridEvents: closing within seven days is inclusive of today+7 and excludes today+8", () => {
  const today = "2026-11-19";
  const ev = E.gridEvents([{ slug: "wbcs", name: "WBCS" }], [win({ close: "2026-11-26" }), win({ id: "w2", close: "2026-11-27" })], [], NO_MS, today);
  const byDate = Object.fromEntries(ev.map((e) => [e.date, e]));
  assert.equal(byDate["2026-11-26"].closingSoon, true);
  assert.equal(byDate["2026-11-27"].closingSoon, false);
});

test("gridEvents: an opening date is never flagged as closing soon", () => {
  const ev = E.gridEvents([{ slug: "wbcs", name: "WBCS" }], [win({ open: "2026-11-20", close: "2026-12-30" })], [], NO_MS, "2026-11-19");
  assert.equal(ev.find((e) => e.kind === "window opens").closingSoon, false);
});

test("gridEvents: completed, today and upcoming are classified against the injected today", () => {
  const ev = E.gridEvents([{ slug: "wbcs", name: "WBCS" }],
    [win({ close: "2026-11-18" }), win({ id: "w2", close: "2026-11-19" }), win({ id: "w3", close: "2026-11-25" })], [], NO_MS, "2026-11-19");
  assert.deepEqual(ev.map((e) => e.state), ["completed", "today", "upcoming"]);
});

test("gridEvents: the twelve-month range is [start of current month, +12 months); the next November is excluded", () => {
  const ev = E.gridEvents([{ slug: "wbcs", name: "WBCS" }],
    [win({ close: "2027-10-31" }), win({ id: "w2", close: "2027-11-01" }), win({ id: "w3", close: "2026-10-31" })], [], NO_MS, "2026-11-19");
  assert.deepEqual(ev.map((e) => e.date), ["2027-10-31"]);
});

test("gridEvents: the candidate's own milestones are personal, carry no official source, and never count as closing soon", () => {
  const ms = { wbcs: { applied_on: "2026-11-20", result_on: null } };
  const ev = E.gridEvents([{ slug: "wbcs", name: "WBCS" }], [], [], ms, "2026-11-19");
  assert.equal(ev.length, 1);
  assert.equal(ev[0].personal, true);
  assert.equal(ev[0].source, null);
  assert.equal(ev[0].kind, "you applied");
  assert.equal(ev[0].closingSoon, false);
});

test("gridEvents: no invented events when nothing is published and no milestones are recorded", () => {
  assert.deepEqual(E.gridEvents(EXAMS, [], [], NO_MS, "2026-11-19"), []);
});

test("gridEvents: rule test dates appear only when the rule records one", () => {
  const rules = [{ exam_slug: "wbcs", source: { url: "https://psc.wb.gov.in/x", publisher: "WBPSC", document: "d" }, cycle: { label: "Exam", test_date: "2026-12-05" } }, { exam_slug: "wbcs", cycle: { label: "No date" } }];
  const ev = E.gridEvents([{ slug: "wbcs", name: "WBCS" }], [], rules, NO_MS, "2026-11-19");
  assert.deepEqual(ev.map((e) => [e.kind, e.date]), [["examination date", "2026-12-05"]]);
});

test("Asia/Kolkata boundary: 18:30 UTC is the next IST day; 18:29 UTC is still the same day", () => {
  assert.equal(E.istDate(new Date("2026-11-19T18:29:59Z")), "2026-11-19");
  assert.equal(E.istDate(new Date("2026-11-19T18:30:00Z")), "2026-11-20");
});

test("syllabus hook: every canonical examination has a unique slug and a build page with the syllabus section", () => {
  const slugs = EXAMS.map((e) => e.slug);
  assert.equal(new Set(slugs).size, 35);
  const pub = join(ROOT, "public/jobs/life/exam");
  for (const s of slugs) {
    const f = join(pub, s, "index.html");
    assert.ok(existsSync(f), `missing page for ${s}`);
    const html = readFileSync(f, "utf8");
    assert.ok(html.includes("Canonical examination identity"), `no syllabus hook on ${s}`);
    assert.ok(html.includes("<h3>Topics</h3>"), `no topics block on ${s}`);
  }
  assert.equal(readdirSync(pub).length, 35);
});

test("syllabus hook: no exam page invents topics; zero published topics produce the honest empty state", () => {
  const pub = join(ROOT, "public/jobs/life/exam");
  const pages = readdirSync(pub).map((s) => readFileSync(join(pub, s, "index.html"), "utf8"));
  for (const html of pages) {
    if (!html.includes("Canonical examination identity")) continue;
    assert.ok(/No topic-level syllabus is published|topics published in the record\./.test(html));
  }
});
