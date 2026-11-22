// M3 profile v4, language and attempt-limit conditions, cycle-aware states, Food SI (historical cycle),
// Misc-services 44 amendment, Judicial law-only qualification, WBCS language. Real committed records.
// Run: node --test app/jobs/life/_tests/v4_cycles.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import * as E from "../_engine/engine.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../../../..");
const rd = (p) => JSON.parse(readFileSync(join(ROOT, p), "utf8"));
const RULES = rd("docs/m3/rules/rules.json").rules;
const WINDOWS = rd("docs/m3/rules/windows.json").windows;
const COVERAGE = rd("docs/m3/rules/coverage.json").exams;
const EXAMS = rd("public/data/jobs/exams.json");
const TODAY = "2026-11-22";
const NOW = new Date("2026-11-22T00:00:00Z");
const CTX = { rules: RULES, windows: WINDOWS, coverage: COVERAGE, today: TODAY };
const exam = (slug) => EXAMS.find((e) => e.slug === slug);
const P = (over) => ({ ...E.emptyProfile(NOW), ...over });
const crit = (slug, p, id) => E.evaluateExam(exam(slug), p, CTX).criteria.find((c) => c.id === id);
const ruleRes = (id, p) => E.evaluateRule(RULES.find((r) => r.id === id), p);

// ---------------------------------------------------------------- profile v4
test("profile v3 migrates to v4: Bengali, Nepali and attempts default to null/empty, stored values kept", () => {
  const v3 = { schema: E.PROFILE_SCHEMA, schema_version: 3, dob: "1990-01-01", category: "general", law_degree: true, bar_enrolment_date: "2024-06-01", govt_service_years: 2 };
  const r = E.validateProfile(v3, null, NOW);
  assert.equal(r.ok, true, r.errors.join("; "));
  assert.equal(r.value.schema_version, 4);
  assert.equal(r.value.bengali_ability, null);
  assert.equal(r.value.nepali_mother_tongue, null);
  assert.deepEqual(r.value.exam_attempts, {});
  assert.equal(r.value.law_degree, true);
  assert.equal(r.value.govt_service_years, 2);
});

test("profile v4 validation: attempts must be whole numbers 0–20 keyed by exam id; flags must be true/false", () => {
  const base = E.emptyProfile(NOW);
  assert.equal(E.validateProfile({ ...base, exam_attempts: { "judicial-service": 2 } }, null, NOW).ok, true);
  assert.equal(E.validateProfile({ ...base, exam_attempts: { "judicial-service": -1 } }, null, NOW).ok, false);
  assert.equal(E.validateProfile({ ...base, exam_attempts: { "judicial-service": 1.5 } }, null, NOW).ok, false);
  assert.equal(E.validateProfile({ ...base, exam_attempts: { "Bad Id!": 1 } }, null, NOW).ok, false);
  assert.equal(E.validateProfile({ ...base, exam_attempts: [] }, null, NOW).ok, false);
  assert.equal(E.validateProfile({ ...base, bengali_ability: "yes" }, null, NOW).ok, false);
});

// ---------------------------------------------------------------- language (Bengali, Nepali exemption)
test("language: Nepali mother-tongue candidates are exempt; Bengali yes passes; Bengali no without exemption fails; unknown is missing", () => {
  const r = (p) => ruleRes("elig.wbcs.language", p);
  assert.equal(r(P({ nepali_mother_tongue: true, bengali_ability: false })).result, "pass");
  assert.equal(r(P({ bengali_ability: true })).result, "pass");
  assert.equal(r(P({ bengali_ability: false, nepali_mother_tongue: false })).result, "fail");
  const m = r(P({ bengali_ability: false, nepali_mother_tongue: null }));
  assert.equal(m.result, "missing");
  assert.equal(m.needs, "nepali_mother_tongue");
  assert.equal(r(P({})).needs, "bengali_ability");
});

test("language is applied to WBCS, Judicial, Misc-services and Food SI with the same exemption", () => {
  for (const id of ["elig.wbcs.language", "elig.judicial.language", "elig.misc-services.language", "elig.food-si.language"]) {
    assert.equal(ruleRes(id, P({ nepali_mother_tongue: true })).result, "pass", id);
  }
});

// ---------------------------------------------------------------- attempt limits (Judicial)
test("attempt limit: fewer than 3 passes for any category; general at 3 fails; reserved at 3+ is unknown (categories not named)", () => {
  const a = (p) => ruleRes("elig.judicial.attempts", p);
  assert.equal(a(P({ exam_attempts: { "judicial-service": 2 }, category: "general" })).result, "pass");
  assert.equal(a(P({ exam_attempts: { "judicial-service": 0 } })).result, "pass", "no category needed below the minimum");
  assert.equal(a(P({ exam_attempts: { "judicial-service": 3 }, category: "general" })).result, "fail");
  const res = a(P({ exam_attempts: { "judicial-service": 3 }, category: "sc" }));
  assert.equal(res.result, "unknown");
  assert.match(res.reason, /not named/);
  const miss = a(P({ exam_attempts: { "judicial-service": 3 } }));
  assert.equal(miss.result, "missing");
  assert.equal(miss.needs, "category");
  assert.equal(a(P({})).needs, "exam_attempts.judicial-service");
});

// ---------------------------------------------------------------- Judicial: law degree, not a generic graduate
test("Judicial: a graduate without a law degree is NOT ELIGIBLE (Judicial is not a generic graduate examination)", () => {
  const p = P({ dob: "1995-01-01", category: "general", domicile: "wb", highest_qualification: "graduate", law_degree: false, bar_enrolment_date: "2024-06-01", govt_service_years: 0, bengali_ability: true, exam_attempts: { "judicial-service": 0 } });
  assert.equal(E.evaluateExam(exam("judicial-service"), p, CTX).outcome, "NOT ELIGIBLE");
  assert.equal(crit("judicial-service", p, "elig.judicial.qualification.law").result, "fail");
});

test("Judicial: advocate enrolment after 07.12.2024 fails; law degree unknown is missing", () => {
  assert.equal(ruleRes("elig.judicial.enrolment", P({ bar_enrolment_date: "2024-12-08" })).result, "fail");
  assert.equal(ruleRes("elig.judicial.qualification.law", P({ law_degree: null })).result, "missing");
});

// ---------------------------------------------------------------- Food SI 04/2023 (historical cycle, cutoff 01.01.2023)
test("Food SI age: 18–40 as on 01.01.2023 (boundaries) and SC/ST West Bengal +5 to 45", () => {
  const age = (dob, cat = "general") => ruleRes("elig.food-si.age", P({ dob, category: cat, domicile: "wb" })).result;
  assert.equal(age("2004-12-31"), "pass", "18 on 01.01.2023");
  assert.equal(age("2005-01-02"), "fail", "17 on 01.01.2023");
  assert.equal(age("1982-01-02"), "pass", "40 on 01.01.2023");
  assert.equal(age("1982-01-01"), "fail", "41 on 01.01.2023");
  assert.equal(age("1977-12-31", "sc"), "pass", "45 on 01.01.2023 with SC/ST WB +5");
  assert.equal(age("1977-12-31", "general"), "fail");
});

test("Food SI: qualification Madhyamik is required (below Madhyamik fails); physical is judged by the Commission", () => {
  assert.equal(ruleRes("elig.food-si.qualification", P({ highest_qualification: "below_madhyamik" })).result, "fail");
  assert.equal(ruleRes("elig.food-si.qualification", P({ highest_qualification: "madhyamik" })).result, "pass");
  assert.equal(ruleRes("elig.food-si.physical", P({})).result, "unknown");
});

test("Food SI result is a historical cycle: never an application today, whatever the candidate's answers", () => {
  const p = P({ dob: "1995-01-01", category: "general", domicile: "wb", highest_qualification: "madhyamik", bengali_ability: true });
  const r = E.evaluateExam(exam("food-si"), p, CTX);
  assert.equal(r.window.state, "CLOSED");
  assert.equal(r.cycle.state, "CLOSED");
  assert.equal(r.cycle.cycle.id, "food-si-2023-04");
  assert.equal(E.applyToday([r]).some((x) => x.slug === "food-si"), false);
  const s = E.dashboardSections([r], TODAY);
  assert.equal(s.open.some((x) => x.slug === "food-si"), false);
});

// ---------------------------------------------------------------- Misc-services 13/2024 (44 as on 01.01.2024)
test("Misc-services: the 39 limit is superseded; a candidate aged 45 on 01.01.2024 fails; aged 43 passes", () => {
  const age = (dob) => ruleRes("elig.misc-services.age", P({ dob, category: "general", domicile: "wb" }));
  assert.equal(age("1978-12-31").result, "fail", "45 on 01.01.2024");
  assert.equal(age("1980-02-01").result, "pass", "43 on 01.01.2024");
  assert.equal(age("1979-06-15").result, "unknown", "inside the DOB-clause conflict band 02.01.1979–01.01.1980");
});

test("Misc-services: Lady EO restriction is post-specific (scope post, post_scope named), never an exam criterion", () => {
  const lady = RULES.find((r) => r.id === "elig.misc-services.lady-eo-restriction");
  assert.equal(lady.scope, "post");
  assert.match(lady.post_scope, /Lady Extension Officer/);
  const r = E.evaluateExam(exam("misc-services"), P({ gender: "male" }), CTX);
  assert.equal(r.criteria.some((c) => c.id === "elig.misc-services.lady-eo-restriction"), false);
  assert.ok(r.context.some((c) => c.id === "elig.misc-services.lady-eo-restriction"));
});

test("Misc-services windows: application closed 09.06.2026 and edit window closed 24.06.2026", () => {
  const w = WINDOWS.find((x) => x.id === "win.misc-services.2024");
  assert.equal(w.close, "2026-06-09");
  assert.equal(w.edit_close, "2026-06-24");
  assert.equal(E.windowState("misc-services", WINDOWS, TODAY).state, "CLOSED");
});

// ---------------------------------------------------------------- cycle states
test("cycle states: WBCS, Misc-services and Clerkship CLOSED; Judicial WINDOW_NOT_VERIFIED; Fire Operator NO_VERIFIED_CYCLE", () => {
  const st = (slug) => E.cycleState(slug, RULES, WINDOWS, TODAY).state;
  assert.equal(st("wbcs"), "CLOSED");
  assert.equal(st("misc-services"), "CLOSED");
  assert.equal(st("clerkship"), "CLOSED");
  assert.equal(st("food-si"), "CLOSED");
  assert.equal(st("judicial-service"), "WINDOW_NOT_VERIFIED");
  assert.equal(st("fire-operator"), "NO_VERIFIED_CYCLE");
  assert.equal(st("mvi"), "NO_VERIFIED_CYCLE");
  assert.equal(st("icds-supervisor"), "NO_VERIFIED_CYCLE");
});

test("no historical cycle (Fire Operator, MVI, ICDS, Audit & Accounts) is an open or upcoming application", () => {
  for (const slug of ["fire-operator", "mvi", "icds-supervisor", "audit-accounts"]) {
    const r = E.evaluateExam(exam(slug), P({ dob: "1995-01-01", category: "general", domicile: "wb", highest_qualification: "graduate" }), CTX);
    assert.equal(r.window.state === "OPEN" || r.window.state === "UPCOMING", false, slug);
    assert.equal(E.applyToday([r]).some((x) => x.slug === slug), false, slug);
  }
});

test("Judicial with a fully met profile is not an application today (window not verified)", () => {
  const p = P({ dob: "1995-01-01", category: "general", domicile: "wb", highest_qualification: "graduate", law_degree: true, bar_enrolment_date: "2024-06-01", govt_service_years: 0, bengali_ability: true, exam_attempts: { "judicial-service": 0 } });
  const r = E.evaluateExam(exam("judicial-service"), p, CTX);
  assert.equal(r.cycle.state, "WINDOW_NOT_VERIFIED");
  assert.equal(E.applyToday([r]).length, 0);
});

// ---------------------------------------------------------------- Clerkship: unconfirmed, nothing borrowed
test("Clerkship: a candidate who meets every reading is still CANNOT BE DETERMINED (criteria not confirmed)", () => {
  const r = E.evaluateExam(exam("clerkship"), P({ dob: "1995-01-01", category: "general", domicile: "wb", highest_qualification: "graduate" }), CTX);
  assert.equal(r.outcome, "CANNOT BE DETERMINED");
  assert.equal(r.verdict === "eligible", false);
});

// ---------------------------------------------------------------- WBCS group-specific language and dates
test("WBCS: closing 17.12.2025 is recorded; the 19–23 Dec text is recorded as an editing period, not a deadline", () => {
  const w = WINDOWS.find((x) => x.id === "win.wbcs.2024");
  assert.equal(w.close, "2025-12-17");
  assert.match(w.source.locator, /17\.12\.2025 is the final reported application deadline/);
});

// ---------------------------------------------------------------- cycle binding: future advertisements never reuse old rules
const FULL_WBCS = P({ dob: "1995-01-01", category: "general", domicile: "wb", highest_qualification: "graduate", bengali_ability: true });
const withWindow = (w) => ({ ...CTX, windows: [...WINDOWS.filter((x) => x.exam_slug !== "wbcs"), w] });
const futureOpen = { id: "fixture-wbcs-future", exam_slug: "wbcs", label: "FIXTURE future WBCS advertisement (test only)", open: "2026-11-01", close: "2026-12-31", cycle_id: "wbcs-2026-test", source: { publisher: "test", url: "https://psc.wb.gov.in/", locator: "fixture" } };

test("a new open WBCS advertisement with no rules recorded is CANNOT BE DETERMINED; the 2024 conditions are NOT applied", () => {
  const r = E.evaluateExam(exam("wbcs"), FULL_WBCS, withWindow(futureOpen));
  assert.equal(r.criteria.length, 0, "no criterion may come from the 2024 advertisement");
  assert.equal(r.outcome, "CANNOT BE DETERMINED");
  assert.equal(r.cycle.state, "RULES_NOT_RECORDED");
  assert.equal(E.applyToday([r]).length, 0, "no rules, so never an application today");
});

test("an open window with no cycle_id applies nothing (conservative: it cannot be tied to any advertisement)", () => {
  const unbound = { ...futureOpen, id: "fixture-unbound", cycle_id: undefined };
  const r = E.evaluateExam(exam("wbcs"), FULL_WBCS, withWindow(unbound));
  assert.equal(r.criteria.length, 0);
  assert.equal(r.outcome, "CANNOT BE DETERMINED");
});

test("an open window bound to a recorded cycle applies that cycle's rules (and only those)", () => {
  const bound = { ...futureOpen, id: "fixture-wbcs-bound", cycle_id: "wbcs-2024-08" };
  const r = E.evaluateExam(exam("wbcs"), FULL_WBCS, withWindow(bound));
  assert.ok(r.criteria.length > 0);
  assert.ok(r.criteria.every((c) => c.id.startsWith("choice:") || c.id.startsWith("elig.wbcs.")), "every criterion comes from the bound WBCS cycle");
  assert.equal(r.cycle.state, "OPEN");
});

test("the closed 2024 WBCS cycle is evaluated only as a closed cycle, never as an application today", () => {
  const r = E.evaluateExam(exam("wbcs"), FULL_WBCS, CTX);
  assert.equal(r.cycle.state, "CLOSED");
  assert.equal(E.applyToday([r]).some((x) => x.slug === "wbcs"), false);
});

test("data integrity: every rule has a cycle id; every exam window with a cycle points to a cycle that has rules", () => {
  for (const r of RULES) assert.ok(r.cycle?.id, `rule ${r.id} has no cycle id`);
  for (const w of WINDOWS.filter((x) => x.exam_slug)) {
    if (!w.cycle_id) continue;
    assert.ok(RULES.some((r) => r.cycle?.id === w.cycle_id), `window ${w.id} cycle ${w.cycle_id} has no rules`);
  }
});

test("no open window ever yields a RULES_NOT_RECORDED or other historical state in apply-today", () => {
  const rs = EXAMS.map((e) => E.evaluateExam(e, FULL_WBCS, withWindow(futureOpen)));
  assert.equal(E.applyToday(rs).length, 0);
});

// ---------------------------------------------------------------- post coverage (project record, all 35 exams)
test("all 35 canonical examinations have a non-empty post list in the project record, shown with the post-count note where it differs", () => {
  assert.equal(EXAMS.length, 35);
  for (const e of EXAMS) {
    const names = String(e.posts_covered || "").split("|")[0].split(";").map((x) => x.trim()).filter(Boolean);
    assert.ok(names.length >= 1, `${e.slug} has no post names`);
  }
  const misc = COVERAGE.find((c) => c.exam_slug === "misc-services");
  assert.match(misc.post_note, /19 post categories/);
});
