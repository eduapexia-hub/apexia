// M3 senior-source rule sets: WBCS 08/2024 (group-specific), WBJS 09/2024 (law, enrolment, age),
// Misc-services 13/2024 (chronology and post-specific restriction). Real committed rule files.
// Run: node --test app/jobs/life/_tests/senior_rules.test.mjs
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
const CTX = { rules: RULES, windows: WINDOWS, coverage: COVERAGE, today: TODAY };
const exam = (slug) => EXAMS.find((e) => e.slug === slug);
const P = (over) => ({ ...E.emptyProfile(new Date("2026-11-22T00:00:00Z")), ...over });
const set = (slug, p) => E.evaluateExam(exam(slug), p, CTX).criteria.find((c) => c.id?.startsWith("choice:"));
const crit = (slug, p, name) => E.evaluateExam(exam(slug), p, CTX).criteria.find((c) => c.criterion === name);
const opt = (s, letter) => s.options.find((o) => o.option === `Group ${letter}`).result;

// ---------------------------------------------------------------- WBCS group-specific age
test("WBCS: each group has its own age range (A/C 21–36, B 20–36, D 21–39) and the group is not applied to the whole exam", () => {
  const wb = (dob, cat = "general", dom = "wb") => P({ dob, category: cat, domicile: dom, highest_qualification: "graduate" });
  // born 1988-01-01: age 36 on 01.01.2024 -> A, B, C, D all pass
  let s = set("wbcs", wb("1988-01-01"));
  assert.equal(opt(s, "A"), "pass"); assert.equal(opt(s, "B"), "unknown", "B age passes; B height is not checked");
  // born 1987-01-01: age 37 -> A, C fail (max 36); D passes (max 39)
  s = set("wbcs", wb("1987-01-01"));
  assert.equal(opt(s, "A"), "fail"); assert.equal(opt(s, "C"), "fail"); assert.equal(opt(s, "D"), "pass");
  assert.equal(s.result, "pass", "eligible for Group D even though not for A/C");
  // born 1984-01-01: age 40 -> every group fails for a general candidate
  s = set("wbcs", wb("1984-01-01"));
  assert.equal(s.result, "fail");
});

test("WBCS boundary: age 21 minimum for A/C/D, 20 for B", () => {
  // born 2003-01-01: age 21 -> A passes; born 2004-01-01: age 20 -> A fails, B passes (B min 20)
  const at = (dob) => set("wbcs", P({ dob, category: "general", domicile: "wb", highest_qualification: "graduate" }));
  assert.equal(opt(at("2003-01-01"), "A"), "pass");
  assert.equal(opt(at("2004-01-01"), "A"), "fail");
  assert.equal(opt(at("2004-01-01"), "B"), "unknown", "B age passes but the height requirement is not checked");
});

test("WBCS Group B height: an age-only Group B fit is CANNOT BE DETERMINED, not ELIGIBLE", () => {
  const p = P({ dob: "2004-01-01", category: "general", domicile: "wb", highest_qualification: "graduate" });
  const s = set("wbcs", p);
  assert.equal(opt(s, "B"), "unknown");
  assert.equal(s.result, "unknown", "no other option passes, so the set is unknown");
  assert.equal(E.evaluateExam(exam("wbcs"), p, CTX).outcome, "CANNOT BE DETERMINED");
});

test("WBCS Group B height does not apply to Groups A, C or D", () => {
  const p = P({ dob: "1990-01-01", category: "general", domicile: "wb", highest_qualification: "graduate" });
  const s = set("wbcs", p);
  assert.equal(s.options.find((o) => o.option === "Group A").criteria.some((c) => c.id === "elig.wbcs.height.B"), false);
  assert.equal(s.options.find((o) => o.option === "Group B").criteria.some((c) => c.id === "elig.wbcs.height.B"), true);
});

test("WBCS relaxations: SC/ST West Bengal +5 (D reaches 44); other-state SC is general; PwBD up to 45", () => {
  const s = (dob, cat, dom) => set("wbcs", P({ dob, category: cat, domicile: dom, highest_qualification: "graduate" }));
  // born 1980-01-01: age 44 -> SC wb: D max 39+5=44 passes
  assert.equal(s("1980-01-01", "sc", "wb").result, "pass");
  assert.equal(s("1980-01-01", "sc", "other").result, "fail", "other-state SC treated as general");
  // born 1978-12-31: age 45 -> PwBD hard 45 passes for group D
  assert.equal(s("1978-12-31", "pwbd", "other").result, "pass");
  assert.equal(s("1978-12-31", "general", "wb").result, "fail");
});

test("WBCS missing data: no category and an age that only relaxation could fix asks for category", () => {
  const p = P({ dob: "1980-01-01", domicile: "wb", highest_qualification: "graduate" });
  const d = opt(set("wbcs", p), "D");
  assert.equal(d, "missing");
});

test("WBCS: Bengali and Personality-Test tests stay unmodelled, so the exam is never ELIGIBLE on this record alone", () => {
  const r = E.evaluateExam(exam("wbcs"), P({ dob: "1990-01-01", category: "general", domicile: "wb", highest_qualification: "graduate" }), CTX);
  assert.notEqual(r.verdict, "eligible");
  assert.ok(r.unverified.some((u) => /Bengali/.test(u)));
});

test("WBCS window is closed (not in apply-today, not open)", () => {
  assert.equal(E.windowState("wbcs", WINDOWS, TODAY).state, "CLOSED");
});

// ---------------------------------------------------------------- Judicial Service 09/2024
const J = (over) => P({ category: "general", domicile: "wb", law_degree: true, bar_enrolment_date: "2024-06-01", govt_service_years: 0, ...over });
const jage = (p) => crit("judicial-service", p, "age");

test("WBJS age: 23–35 on 07.12.2024 (boundary dates, general, no government service)", () => {
  assert.equal(jage(J({ dob: "2001-12-07" })).result, "pass", "23 on 07.12.2024");
  assert.equal(jage(J({ dob: "2001-12-08" })).result, "fail", "22 on 07.12.2024 (birthday after the cutoff)");
  assert.equal(jage(J({ dob: "1989-12-07" })).result, "pass", "35 on 07.12.2024");
  assert.equal(jage(J({ dob: "1988-12-06" })).result, "fail", "36 on 07.12.2024");
});

test("WBJS relaxations: SC/ST WB +5 (max 40), OBC NCL WB +3 (max 38), PwBD up to 45", () => {
  // born 1983-12-06: 41 on 07.12.2024
  assert.equal(jage(J({ dob: "1983-12-06", category: "sc" })).result, "fail", "41 > 40");
  assert.equal(jage(J({ dob: "1984-12-06", category: "sc" })).result, "pass", "40 = SC limit 40");
  assert.equal(jage(J({ dob: "1985-12-06", category: "obc_ncl" })).result, "fail", "39 > OBC limit 38");
  assert.equal(jage(J({ dob: "1986-12-06", category: "obc_ncl" })).result, "pass", "38 = OBC limit 38");
  assert.equal(jage(J({ dob: "1979-12-07", category: "pwbd", domicile: "other" })).result, "pass", "45 = PwBD limit 45");
  assert.equal(jage(J({ dob: "1978-12-06", category: "pwbd", domicile: "other" })).result, "fail", "46 > 45");
});

test("WBJS government-service +2 is asked, not failed, when years are not stated", () => {
  // born 1988-12-06: 36 on 07.12.2024; general; government-service years unknown
  const m = jage(J({ dob: "1988-12-06", govt_service_years: null }));
  assert.equal(m.result, "missing");
  assert.equal(m.needs, "govt_service_years");
  assert.equal(jage(J({ dob: "1988-12-06", govt_service_years: 2 })).result, "pass", "36 <= 35+2");
  assert.equal(jage(J({ dob: "1988-12-06", govt_service_years: 1 })).result, "fail", "one year is below the two-year condition");
});

test("WBJS law degree: yes passes, no fails, not stated is missing", () => {
  assert.equal(crit("judicial-service", J({ dob: "1995-01-01", law_degree: true }), "qualification").result, "pass");
  assert.equal(crit("judicial-service", J({ dob: "1995-01-01", law_degree: false }), "qualification").result, "fail");
  assert.equal(crit("judicial-service", J({ dob: "1995-01-01", law_degree: null }), "qualification").result, "missing");
});

test("WBJS advocate enrolment: on or before 07.12.2024 passes; after fails; missing asked", () => {
  assert.equal(crit("judicial-service", J({ bar_enrolment_date: "2024-12-07" }), "enrolment").result, "pass");
  assert.equal(crit("judicial-service", J({ bar_enrolment_date: "2024-12-08" }), "enrolment").result, "fail");
  assert.equal(crit("judicial-service", J({ bar_enrolment_date: null }), "enrolment").result, "missing");
});

test("WBJS: a failed law requirement gives NOT ELIGIBLE even when age passes (independent conditions)", () => {
  const r = E.evaluateExam(exam("judicial-service"), J({ dob: "1995-01-01", law_degree: false }), CTX);
  assert.equal(r.outcome, "NOT ELIGIBLE");
});

test("WBJS: Bengali and attempt limit are unmodelled, so a fully met profile is still CANNOT BE DETERMINED", () => {
  const r = E.evaluateExam(exam("judicial-service"), J({ dob: "1995-01-01", highest_qualification: "graduate" }), CTX);
  assert.notEqual(r.verdict, "eligible");
  assert.equal(r.outcome, "CANNOT BE DETERMINED");
});

test("WBJS coverage is RULE-BACKED and the window is not invented", () => {
  const c = COVERAGE.find((x) => x.exam_slug === "judicial-service");
  assert.equal(c.coverage, "RULE-BACKED");
  assert.equal(E.windowState("judicial-service", WINDOWS, TODAY).state, "NOT PUBLISHED");
});

// ---------------------------------------------------------------- Misc-services 13/2024 chronology
test("Misc-services: the 25.04.2026 version (39), the 20.05.2026 amendment (44) and the rule's version are all recorded", () => {
  const r = RULES.find((x) => x.id === "elig.misc-services.age");
  const hist = r.structured.chronology;
  assert.equal(hist.length, 3);
  assert.equal(hist[0].date, "2026-04-25");
  assert.match(hist[0].reading, /20–39 as on 01\.01\.2024/);
  assert.equal(hist[0].status.startsWith("superseded"), true);
  assert.match(hist[1].reading, /up to 44 years/);
  assert.match(hist[2].reading, /02\.01\.1980/);
});

test("Misc-services: the 39 limit of the earlier version is NOT used (45-year-old fails, 44 passes under the amendment)", () => {
  const a = (dob) => crit("misc-services", P({ dob, category: "general", domicile: "wb", highest_qualification: "graduate" }), "age");
  assert.equal(a("1979-01-01").result, "fail", "45 on 01.01.2024");
  assert.equal(a("1980-01-02").result, "pass", "43: both readings allow it; the 39 limit would have excluded it");
});

test("Misc-services: the Lady Extension Officer restriction is post-specific context, not an examination criterion", () => {
  const r = E.evaluateExam(exam("misc-services"), P({ dob: "1990-01-01", gender: "male", category: "general", domicile: "wb", highest_qualification: "graduate" }), CTX);
  assert.equal(r.criteria.some((c) => c.id === "elig.misc-services.lady-eo-restriction"), false, "not an examination criterion");
  assert.ok(r.context.some((c) => c.id === "elig.misc-services.lady-eo-restriction"), "shown as context");
});

// ---------------------------------------------------------------- profile v3
test("profile v2 migrates to v4 with the new fields null and every stored value kept", () => {
  const v2 = { schema: E.PROFILE_SCHEMA, schema_version: 2, dob: "1990-01-01", gender: "female", ex_serviceman: false, ph_pwd: null, district: "Kolkata", domicile: "wb", category: "general" };
  const r = E.validateProfile(v2, null, new Date("2026-11-22T00:00:00Z"));
  assert.equal(r.ok, true, r.errors.join("; "));
  assert.equal(r.value.schema_version, 4);
  assert.equal(r.value.law_degree, null);
  assert.equal(r.value.bar_enrolment_date, null);
  assert.equal(r.value.govt_service_years, null);
  assert.equal(r.value.dob, "1990-01-01");
});

test("profile v3 validation: enrolment date must be a real date; govt service must be 0–60", () => {
  const base = { ...E.emptyProfile(new Date("2026-11-22T00:00:00Z")) };
  assert.equal(E.validateProfile({ ...base, bar_enrolment_date: "2024-02-30" }, null, new Date("2026-11-22T00:00:00Z")).ok, false);
  assert.equal(E.validateProfile({ ...base, bar_enrolment_date: "2024-06-01" }, null, new Date("2026-11-22T00:00:00Z")).ok, true);
  assert.equal(E.validateProfile({ ...base, govt_service_years: 61 }, null, new Date("2026-11-22T00:00:00Z")).ok, false);
  assert.equal(E.validateProfile({ ...base, law_degree: "yes" }, null, new Date("2026-11-22T00:00:00Z")).ok, false);
});

// ---------------------------------------------------------------- senior-review corrections (22 Nov 2026)
test("WBCS 08/2024: the application closing date is 17.12.2025 (not 23.12.2025); the later 19–23 Dec text is an edit/upload period", () => {
  const w = WINDOWS.find((x) => x.id === "win.wbcs.2024");
  assert.equal(w.close, "2025-12-17");
  assert.match(w.source.locator, /17\.12\.2025 is the final reported application deadline/);
  assert.match(w.source.locator, /NOT used as the application closing date/);
  assert.equal(E.windowState("wbcs", WINDOWS, TODAY).state, "CLOSED");
});

test("Misc-services 13/2024: the superseded 39-year limit is never the upper bound; the 20.05.2026 extension (44) is recorded", () => {
  const amend = RULES.find((x) => x.id === "elig.misc-services.age.amendment");
  assert.match(amend.text, /44 years as on 01\.01\.2024/);
  assert.match(amend.text, /09\.06\.2026/);
  const age = RULES.find((x) => x.id === "elig.misc-services.age");
  assert.ok(age.structured.chronology.some((c) => c.reading.includes("up to 44 years")));
  assert.equal(age.structured.chronology.find((c) => c.date === "2026-04-25").status.startsWith("superseded"), true);
});

test("Clerkship 12/2024: Madhyamik qualification is not confirmed, so it is never inferred", () => {
  const q = RULES.find((x) => x.id === "elig.clerkship.qualification");
  assert.equal(q.verification, "CANNOT BE DETERMINED");
  assert.match(q.reason, /indicative advertisement dated 23\.12\.2024/);
  assert.match(q.reason, /Not confirmed/);
});

test("Food SI 04/2023: the window is CLOSED (historical); the court stay is recorded on the window, NOT ESTABLISHED, and no rule carries it", () => {
  const w = WINDOWS.find((x) => x.exam_slug === "food-si");
  assert.equal(w.close, "2023-09-20");
  assert.equal(E.windowState("food-si", WINDOWS, TODAY).state, "CLOSED");
  const order = w.legal.find((l) => l.case === "WPA 9071/2024");
  assert.equal(order.date, "2024-04-23");
  assert.match(order.current_status, /NOT ESTABLISHED/);
  assert.equal(w.legal.find((l) => l.kind === "reported_later_proceedings").current_status.startsWith("UNVERIFIED"), true);
  assert.equal(RULES.some((r) => r.exam_slug === "food-si" && /stay|WPA/i.test(JSON.stringify(r))), false, "no eligibility rule carries court status");
});

test("Historical cycles (Fire Operator 15/2018, MVI 21/2018, ICDS 08/2019) never create an open or current window", () => {
  for (const slug of ["fire-operator", "mvi", "icds"]) {
    assert.equal(WINDOWS.some((w) => (w.exam_slug || "") === slug && w.open_state === "OPEN"), false, slug);
  }
  assert.equal(WINDOWS.some((w) => /15\/2018|21\/2018|08\/2019/.test(w.label || "") && w.open_state === "OPEN"), false);
});
