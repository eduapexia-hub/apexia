// M3 — Clerkship Examination 2024 (Advt 12/2024) rules, read from the official PSC notice.
// Rules come from docs/m3/rules/*.json, the same files the build reads. No clock: today is injected.
// Run: node --test app/jobs/life/_tests/clerkship.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import * as E from "../_engine/engine.mjs";

const load = (p) => JSON.parse(readFileSync(new URL(`../../../../${p}`, import.meta.url), "utf8"));
const rulesAll = load("docs/m3/rules/rules.json");
const rules = (rulesAll.rules || rulesAll).filter((r) => r.exam_slug === "clerkship");
const windowsAll = load("docs/m3/rules/windows.json");
const windows = (Array.isArray(windowsAll) ? windowsAll : windowsAll.windows).filter((w) => w.exam_slug === "clerkship");
const exam = { slug: "clerkship", name: "Clerkship Examination", criteria: [] };
const TODAY = "2026-11-19";
const ctx = { rules: rulesAll.rules || rulesAll, windows, coverage: [], today: TODAY };
const profile = (over) => ({ ...E.emptyProfile(), ...over });
const ageRes = (p) => E.evaluateExam(exam, p, ctx).criteria.find((c) => c.id === "elig.clerkship.age");
const qualRes = (p) => E.evaluateExam(exam, p, ctx).criteria.find((c) => c.id === "elig.clerkship.qualification");

test("the clerkship rules are the two official ones and cite the 2024 advertisement", () => {
  assert.equal(rules.length, 2);
  for (const r of rules) {
    assert.equal(r.cycle.advert_no, "12/2024");
    assert.match(r.source.url, /CLERKSHIP2024\.pdf/);
  }
});

test("age: CONFLICTING record; the result is CANNOT BE DETERMINED only inside the conflicting band (born 02.01.1978-01.01.1979)", () => {
  const r = rules.find((x) => x.id === "elig.clerkship.age");
  assert.equal(r.verification, "CONFLICTING");
  // Conflicting band: age 45 on 01.01.2024 under reading A, excluded by the birth-date range under reading B.
  for (const dob of ["1978-01-02", "1978-06-15", "1979-01-01"]) {
    assert.equal(ageRes(profile({ dob, category: "general", domicile: "wb" })).result, "unknown", dob);
  }
  // Outside the band both readings agree, so the result is determinate (condition-specific, not whole-exam).
  assert.equal(ageRes(profile({ dob: "2006-01-01", category: "general", domicile: "wb" })).result, "pass");
  assert.equal(ageRes(profile({ dob: "1979-01-02", category: "general", domicile: "wb" })).result, "pass");
  assert.equal(ageRes(profile({ dob: "1990-06-15", category: "general", domicile: "wb" })).result, "pass");
  assert.equal(ageRes(profile({ dob: "2006-01-02", category: "general", domicile: "wb" })).result, "fail");
  assert.equal(ageRes(profile({ dob: "1978-01-01", category: "general", domicile: "wb" })).result, "fail");
});

test("age and qualification unconfirmed: below-Madhyamik does not decide NOT ELIGIBLE (qualification text not confirmed)", () => {
  const res = E.evaluateExam(exam, profile({ dob: "1978-06-15", category: "general", domicile: "wb", highest_qualification: "below_madhyamik" }), ctx);
  assert.notEqual(res.outcome, "NOT ELIGIBLE", "the qualification text is not confirmed, so it must not exclude the candidate");
  assert.equal(res.outcome, "CANNOT BE DETERMINED");
});

test("age: both readings of the notice are recorded, not one silently chosen", () => {
  const r = rules.find((x) => x.id === "elig.clerkship.age");
  assert.equal(r.structured.readings.A_summary.max, 45);
  assert.equal(r.structured.readings.B_explicit_dates.born_from, "1979-01-02");
  assert.match(r.text, /CONFLICTING within the notice/);
});

test("age: ex-servicemen service deduction is listed as unmodelled", () => {
  const r = rules.find((x) => x.id === "elig.clerkship.age");
  assert.ok(r.structured.unmodelled.some((u) => /Ex-servicemen/.test(u)));
});

test("qualification: Madhyamik text is recorded but NOT confirmed, so every value is unknown (never inferred)", () => {
  for (const q of ["below_madhyamik", "madhyamik", "graduate", null]) {
    const r = qualRes(profile({ highest_qualification: q }));
    assert.equal(r.result, "unknown", `qualification ${q}`);
  }
  assert.match(qualRes(profile({ highest_qualification: "madhyamik" })).reason, /not confirmed/);
});

test("typing and Bengali tests are never checked by Apexia (listed as unmodelled)", () => {
  const r = rules.find((x) => x.id === "elig.clerkship.qualification");
  assert.ok(r.structured.unmodelled.some((u) => /typing/i.test(u)));
});

test("closed window: clerkship (closed 1 Nov 2026) is never in 'apply today' or 'closing soon'", () => {
  const res = E.evaluateExam(exam, profile({ dob: "1995-01-01", category: "general", highest_qualification: "graduate" }), ctx);
  assert.equal(res.window.state, "CLOSED");
  assert.equal(E.applyToday([{ ...res, verdict: "eligible" }]).length, 0);
  const sec = E.dashboardSections([{ ...res, verdict: "eligible" }], TODAY);
  assert.equal(sec.closingSoon.length, 0);
  assert.equal(sec.open.length, 0);
  assert.equal(sec.eligibleNoWindow.length, 1, "eligible, but no open window");
});

test("rules do not leak to other exams (cycle is named per record)", () => {
  const misc = E.evaluateExam({ slug: "misc-services", name: "Misc", criteria: [] }, profile({ dob: "1995-01-01" }), { ...ctx, windows: [] });
  assert.ok(!misc.criteria.some((c) => c.id?.startsWith("elig.clerkship")));
});
