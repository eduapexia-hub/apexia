// M3 Life Engine — composite break-it tests (engine level). Each test pins one failure mode that must
// fail safely. Run: node --test app/jobs/life/_tests/break_it.test.mjs
// Mutation evidence for the wider suite: docs/m3/perf/… (see docs/m3/BREAK_IT.md).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import * as E from "../_engine/engine.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../../../..");
const rd = (p) => JSON.parse(readFileSync(join(ROOT, p), "utf8"));
const RULES = rd("docs/m3/rules/rules.json").rules;
const WINDOWS = rd("docs/m3/rules/windows.json").windows;
const COVERAGE = rd("docs/m3/rules/coverage.json").exams;
const EXAMS = rd("public/data/jobs/exams.json");
const CTX = { rules: RULES, windows: WINDOWS, coverage: COVERAGE, today: "2026-11-19" };
const prof = (over = {}) => ({ ...E.emptyProfile(new Date("2026-11-19T00:00:00Z")), ...over });

// --- calendar: 12-month window, inclusive start, exclusive end (completes M13 coverage)
test("calendar: today is included, the date exactly 12 months ahead is excluded", () => {
  const w = [
    { id: "a", exam_slug: "x", label: "open today", open: "2026-11-19", close: null, source: {} },
    { id: "b", exam_slug: "x", label: "close 18 Nov 2027", open: null, close: "2027-11-18", source: {} },
    { id: "c", exam_slug: "x", label: "close 19 Nov 2027", open: null, close: "2027-11-19", source: {} },
  ];
  const got = E.calendarEvents(w, [], "2026-11-19", 12).map((e) => e.date);
  assert.deepEqual(got, ["2026-11-19", "2027-11-18"]);
});

test("calendar: the production horizon (CALENDAR_MONTHS, used by browser and build) is 12 months", () => {
  assert.equal(E.CALENDAR_MONTHS, 12);
  const w = [{ id: "c", exam_slug: "x", label: "close 19 Nov 2027", open: null, close: "2027-11-19", source: {} }];
  assert.equal(E.calendarEvents(w, [], "2026-11-19").length, 0); // default horizon, no explicit months argument
});

test("calendar: a rule test date on the 12-month boundary is excluded", () => {
  const r = [{ exam_slug: "x", cycle: { test_date: "2027-11-19", label: "T" }, source: {} }];
  assert.equal(E.calendarEvents([], r, "2026-11-19", 12).length, 0);
});

// --- build: an impossible APEXIA_TODAY must stop the build before anything is written (completes M16)
test("build refuses an impossible APEXIA_TODAY before writing any output", () => {
  for (const bad of ["2026-02-30", "2026-13-01", "19-11-2026"]) {
    const r = spawnSync(process.execPath, [join(ROOT, "app/jobs/life/_gen/build-life.mjs")], {
      env: { ...process.env, APEXIA_TODAY: bad }, encoding: "utf8", timeout: 60000,
    });
    assert.equal(r.status, 1, bad);
    assert.match(r.stderr, /real YYYY-MM-DD/, bad);
  }
});

// --- conflicting rule source: prb-si has a conflict in its corpus row and no verified rule. Must not be a verdict.
test("conflicting source (prb-si 20-27 vs up to 30): no verdict of not-eligible from the directory row", () => {
  const exam = EXAMS.find((e) => e.slug === "prb-si");
  const r = E.evaluateExam(exam, prof({ dob: "1950-01-01", highest_qualification: null }), CTX);
  assert.notEqual(r.verdict, "not_eligible");
});

// --- missing eligibility criteria: a candidate is never marked ineligible because Apexia lacks information
test("sweep over all 35 exams: an extreme profile is 'not_eligible' only where a verified rule exists", () => {
  const extreme = prof({ dob: "1900-01-01", domicile: "other", category: "general", highest_qualification: "none" });
  const violations = [];
  for (const exam of EXAMS) {
    const r = E.evaluateExam(exam, extreme, CTX);
    if (r.verdict === "not_eligible") {
      const hasRule = RULES.some((x) => x.exam_slug === exam.slug);
      if (!hasRule) violations.push(exam.slug);
    }
  }
  assert.deepEqual(violations, [], "not_eligible without a rule: " + violations.join(", "));
});

test("no profile is ever 'eligible' for an exam with no verified rule", () => {
  const strong = prof({ dob: "1995-01-01", domicile: "wb", category: "general", highest_qualification: "masters", masters_percent: 90, graduation_percent: 90 });
  for (const exam of EXAMS) {
    const hasRule = RULES.some((x) => x.exam_slug === exam.slug);
    if (hasRule) continue;
    assert.notEqual(E.evaluateExam(exam, strong, CTX).verdict, "eligible", exam.slug);
  }
});

// --- invalid candidate profiles and corrupted or unsupported imports
test("invalid profile inputs fail with an explanation, never a silent accept", () => {
  for (const bad of [null, [], "text", 42]) {
    const r = E.validateProfile(bad, null, new Date("2026-11-19T00:00:00Z"));
    assert.equal(r.ok, false, JSON.stringify(bad));
    assert.ok(r.errors.length > 0);
  }
});

test("unsupported schema_version and wrong schema name are rejected with a readable message", () => {
  const r = E.validateProfile({ schema: E.PROFILE_SCHEMA, schema_version: 99 }, null, new Date("2026-11-19T00:00:00Z"));
  assert.equal(r.ok, false);
  assert.match(r.errors.join(" "), /unsupported schema_version/);
});

test("corrupted percentage and enum values are rejected, not coerced", () => {
  const r = E.validateProfile({ schema: E.PROFILE_SCHEMA, schema_version: E.PROFILE_VERSION, category: "unknown-cat", graduation_percent: "abc" }, null, new Date("2026-11-19T00:00:00Z"));
  assert.equal(r.ok, false);
  assert.ok(r.errors.length >= 1);
});

// --- missing result date: awaited only when the candidate recorded an application and no result
test("missing result date is shown as awaited only from the candidate's own application record", () => {
  const exams = [{ slug: "a", name: "A" }, { slug: "b", name: "B" }];
  const t = E.personalTimeline(exams, [], { a: { applied_on: "2026-11-01" }, b: { applied_on: "2026-11-01", result_on: "2026-11-10" } }, "2026-11-19", 7);
  assert.deepEqual(t.awaited.map((x) => x.slug), ["a"]);
});

// --- expired application windows never reach the apply-today list
test("expired and not-yet-published windows never reach apply-today", () => {
  const results = [
    { verdict: "eligible", name: "E1", window: { state: "CLOSED", close: "2026-01-01" } },
    { verdict: "eligible", name: "E2", window: { state: "NOT PUBLISHED", close: null } },
  ];
  assert.equal(E.applyToday(results).length, 0);
});

// --- incorrect ranking: eligible always before not-eligible, and an undetermined exam never ranked above eligible
test("ranking never puts a not-eligible exam above an eligible one", () => {
  const ranked = E.rankAll([
    { verdict: "not_eligible", name: "N", window: { close: "2026-12-01" } },
    { verdict: "eligible", name: "Z", window: { close: "2027-06-01" } },
  ]);
  assert.equal(ranked[0].verdict, "eligible");
});

// --- incomplete official source record: a rule without an https URL must fail the validation test in engine.test.mjs.
// Here: officialLinks drops it rather than emitting a broken or non-web link.
test("incomplete source record produces no link (never an invented URL)", () => {
  assert.deepEqual(E.officialLinks({ authorities: [{ name: "No URL", status: "active" }] }), []);
});
