// M3 integration — a profile change flows through eligibility, the dashboard sections and the window rules.
// Run: node --test app/jobs/life/_tests/integration_profile.test.mjs
// The hypothetical open window used below exists only inside this test file. It is never written to the data.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import * as E from "../_engine/engine.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../../../..");
const rd = (p) => JSON.parse(readFileSync(join(ROOT, p), "utf8"));
const RULES = rd("docs/m3/rules/rules.json").rules;
const WINDOWS = rd("docs/m3/rules/windows.json").windows;
const COVERAGE = rd("docs/m3/rules/coverage.json").exams;
const EXAMS = rd("public/data/jobs/exams.json");
const TODAY = "2026-11-19";
const SLUGS = EXAMS.map((e) => e.slug);

const profile = (dob, over = {}) => {
  const base = { ...E.emptyProfile(new Date("2026-11-19T00:00:00Z")), dob, domicile: "wb", category: "general",
    highest_qualification: "graduate", gender: "female", district: "Kolkata", bengali_ability: true, law_degree: false };
  const v = E.validateProfile({ ...base, ...over }, SLUGS);
  assert.ok(v.ok, v.errors.join("; "));
  return v.value;
};
const run = (p, windows = WINDOWS) => EXAMS.map((e) => E.evaluateExam(e, p, { rules: RULES, windows, coverage: COVERAGE, today: TODAY }));
const inSection = (sec, slug) => sec.some((r) => r.slug === slug);

test("a date-of-birth change moves Misc-services between eligible-without-window and not eligible", () => {
  const young = E.dashboardSections(run(profile("1995-03-02")), TODAY);
  const old = E.dashboardSections(run(profile("1950-01-01")), TODAY);
  assert.equal(E.evaluateExam(EXAMS.find((e) => e.slug === "misc-services"), profile("1995-03-02"), { rules: RULES, windows: WINDOWS, coverage: COVERAGE, today: TODAY }).verdict, "eligible");
  assert.ok(inSection(young.eligibleNoWindow, "misc-services"));
  assert.ok(!inSection(young.ineligible, "misc-services"));
  assert.ok(inSection(old.ineligible, "misc-services"));
  assert.ok(!inSection(old.eligibleNoWindow, "misc-services"));
});

test("every canonical exam sits in exactly one outcome section for any profile", () => {
  for (const p of [profile("1995-03-02"), profile("1950-01-01"), E.emptyProfile(new Date("2026-11-19T00:00:00Z"))]) {
    const s = E.dashboardSections(run(p), TODAY);
    const outcome = [...s.open, ...s.eligibleNoWindow, ...s.ineligible, ...s.cannot].map((r) => r.slug);
    assert.equal(outcome.length, 35);
    assert.equal(new Set(outcome).size, 35);
  }
});

test("no expired or closed window is ever in the Apply Today section", () => {
  const s = E.dashboardSections(run(profile("1995-03-02")), TODAY);
  assert.ok(s.open.every((r) => r.window.state === "OPEN"));
  assert.equal(s.open.length, 0, "no application is open on 2026-11-19 in the published data");
});

test("an unknown mandatory criterion never reaches Apply Today, even inside an open window", () => {
  // WBCS needs a height/physical condition that is not known for this profile -> potentially eligible.
  const hypothetical = WINDOWS.map((w) => (w.exam_slug === "wbcs" ? { ...w, open: "2026-11-01", close: "2026-12-10" } : w));
  const wbcs = run(profile("1995-03-02"), hypothetical).find((r) => r.slug === "wbcs");
  assert.notEqual(wbcs.verdict, "eligible");
  const s = E.dashboardSections(run(profile("1995-03-02"), hypothetical), TODAY);
  assert.ok(!inSection(s.open, "wbcs"), "an exam with an unresolved criterion must not appear as Apply Today");
});

test("an eligible candidate inside a genuinely open window is in Apply Today, with the window's own close date", () => {
  const hypothetical = WINDOWS.map((w) => (w.exam_slug === "misc-services" ? { ...w, open: "2026-11-01", close: "2026-11-26" } : w));
  const s = E.dashboardSections(run(profile("1995-03-02"), hypothetical), TODAY);
  const row = s.open.find((r) => r.slug === "misc-services");
  assert.ok(row, "eligible + open should appear");
  assert.equal(row.window.close, "2026-11-26");
  assert.ok(inSection(s.closingSoon, "misc-services"), "closes within seven days");
});

test("ordering: Apply Today by actual closing date, then name; the seven-day list excludes a close after today+7", () => {
  const mk = (name, close) => ({ slug: name, name, verdict: "eligible", window: { state: "OPEN", close, open: "2026-11-01" }, criteria: [] });
  const s = E.dashboardSections([mk("Beta", "2026-11-30"), mk("Alpha", "2026-11-20"), mk("Gamma", "2026-11-30"), mk("Delta", "2026-12-20")], TODAY);
  assert.deepEqual(s.open.map((r) => r.name), ["Alpha", "Beta", "Gamma", "Delta"]);
  assert.deepEqual(s.closingSoon.map((r) => r.name), ["Alpha"]);
});

test("the profile does not alter the published windows or rules it is evaluated against", () => {
  const before = JSON.stringify([RULES, WINDOWS]);
  run(profile("1950-01-01"));
  run(profile("1995-03-02"));
  assert.equal(JSON.stringify([RULES, WINDOWS]), before);
});
