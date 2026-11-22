// M3 Life Engine — profile schema v2, migration from v1, and the three outcomes.
// Run: node --test app/jobs/life/_tests/profile_v2.test.mjs
// Each test names the defect it would catch. Expected values are written out by hand, not read back from the engine.
import { test } from "node:test";
import assert from "node:assert/strict";
import * as E from "../_engine/engine.mjs";

const NOW = new Date("2026-11-19T00:00:00Z");
const V1_STORED = {
  schema: "apexia.life.profile",
  schema_version: 1,
  updated_at: "2026-11-01T00:00:00.000Z",
  dob: "1995-06-15",
  domicile: "wb",
  category: "sc",
  highest_qualification: "graduate",
  graduation_percent: 62.5,
  masters_percent: null,
  has_masters: false,
  pursuing_post_graduate: null,
  pg_subject: "",
  has_bed: true,
  has_baed_or_bsced: null,
  preferences: ["clerkship"],
  milestones: { clerkship: { applied_on: "2026-08-01" } },
};

test("version 1 profile migrates to version 4 with the new fields as null and every stored value kept", () => {
  const r = E.validateProfile(structuredClone(V1_STORED), null, NOW);
  assert.equal(r.ok, true, JSON.stringify(r.errors));
  assert.equal(r.value.schema_version, 4);
  for (const k of ["gender", "district", "ex_serviceman", "ph_pwd"]) assert.equal(r.value[k], null, k);
  assert.equal(r.value.dob, "1995-06-15");
  assert.equal(r.value.category, "sc");
  assert.equal(r.value.graduation_percent, 62.5);
  assert.deepEqual(r.value.preferences, ["clerkship"]);
  assert.deepEqual(r.value.milestones, { clerkship: { applied_on: "2026-08-01" } });
});

test("migration does not change a version 1 object in place (the stored copy stays as it was)", () => {
  const before = JSON.stringify(V1_STORED);
  E.validateProfile(V1_STORED, null, NOW);
  assert.equal(JSON.stringify(V1_STORED), before);
});

test("an unknown future version (5) is still rejected, with a readable message", () => {
  const r = E.validateProfile({ schema: E.PROFILE_SCHEMA, schema_version: 5 }, null, NOW);
  assert.equal(r.ok, false);
  assert.match(r.errors.join(" "), /unsupported schema_version 5/);
});

test("version 1 with a wrong schema name is not migrated and is rejected", () => {
  assert.equal(E.migrateProfile({ schema: "other", schema_version: 1 }).schema_version, 1);
  assert.equal(E.validateProfile({ schema: "other", schema_version: 1 }, null, NOW).ok, false);
});

test("new v2 inputs: valid values are accepted and stored", () => {
  const r = E.validateProfile({ schema: E.PROFILE_SCHEMA, schema_version: 2, gender: "female", district: "  Bankura  ", ex_serviceman: false, ph_pwd: true }, null, NOW);
  assert.equal(r.ok, true, JSON.stringify(r.errors));
  assert.equal(r.value.gender, "female");
  assert.equal(r.value.district, "Bankura", "district is trimmed");
  assert.equal(r.value.ex_serviceman, false);
  assert.equal(r.value.ph_pwd, true);
});

test("new v2 inputs: bad values are rejected (gender outside the list, non-boolean flags, long district)", () => {
  const base = { schema: E.PROFILE_SCHEMA, schema_version: 2 };
  assert.equal(E.validateProfile({ ...base, gender: "unknown" }, null, NOW).ok, false, "gender");
  assert.equal(E.validateProfile({ ...base, ex_serviceman: "yes" }, null, NOW).ok, false, "ex_serviceman as text");
  assert.equal(E.validateProfile({ ...base, ph_pwd: 1 }, null, NOW).ok, false, "ph_pwd as number");
  assert.equal(E.validateProfile({ ...base, district: "x".repeat(E.DISTRICT_MAX + 1) }, null, NOW).ok, false, "district too long");
  assert.equal(E.validateProfile({ ...base, district: 42 }, null, NOW).ok, false, "district not text");
});

test("the three outcomes: eligible, not_eligible, and everything else is CANNOT BE DETERMINED", () => {
  assert.equal(E.outcomeOf("eligible"), "ELIGIBLE");
  assert.equal(E.outcomeOf("not_eligible"), "NOT ELIGIBLE");
  assert.equal(E.outcomeOf("potentially_eligible"), "CANNOT BE DETERMINED");
  assert.equal(E.outcomeOf("undetermined"), "CANNOT BE DETERMINED");
  assert.deepEqual(E.OUTCOMES, ["ELIGIBLE", "NOT ELIGIBLE", "CANNOT BE DETERMINED"]);
});

// A synthetic exam with one criterion the candidate passes and one mandatory criterion with no data.
// The result must not be ELIGIBLE, however many other criteria pass. (A defect that let one pass win would fail here.)
const AGE_PASS = {
  id: "t.age", exam_slug: "t-exam", criterion: "age", scope: "examination", verification: "VERIFIED",
  cycle: { id: "t-cycle-2026", label: "Test cycle", reference_date: "2026-01-01" },
  structured: { kind: "age", min: 18, max: 40, reference_date: "2026-01-01" },
  source: { publisher: "Test", document: "Test advert", url: "https://example.invalid/none" },
};
const QUAL_MISSING = {
  id: "t.qual", exam_slug: "t-exam", criterion: "qualification", scope: "examination", verification: "VERIFIED",
  cycle: { id: "t-cycle-2026", label: "Test cycle" },
  structured: { kind: "qualification", min_level: "graduate" },
  source: { publisher: "Test", document: "Test advert", url: "https://example.invalid/none" },
};
const EXAM = { slug: "t-exam", name: "Test exam" };
const CTX = { rules: [AGE_PASS, QUAL_MISSING], windows: [], today: "2026-11-19", coverage: [] };

test("a passing criterion plus a missing mandatory criterion is never ELIGIBLE", () => {
  const profile = E.emptyProfile(NOW);
  profile.dob = "1995-01-01"; // age 31 on 2026-01-01: passes
  // highest_qualification left null: the qualification criterion is missing
  const r = E.evaluateExam(EXAM, profile, CTX);
  assert.notEqual(r.outcome, "ELIGIBLE");
  assert.equal(r.outcome, "CANNOT BE DETERMINED");
  assert.deepEqual(r.missing, ["highest_qualification"]);
});

test("the same exam becomes ELIGIBLE only when every mandatory criterion is supplied and passes", () => {
  const profile = E.emptyProfile(NOW);
  profile.dob = "1995-01-01";
  profile.highest_qualification = "graduate";
  const r = E.evaluateExam(EXAM, profile, CTX);
  assert.equal(r.outcome, "ELIGIBLE", JSON.stringify(r.criteria.map((c) => [c.id, c.result])));
});

test("a failing criterion gives NOT ELIGIBLE even if another criterion is missing", () => {
  const profile = E.emptyProfile(NOW);
  profile.dob = "1960-01-01"; // age 65: fails the 18-40 limit
  const r = E.evaluateExam(EXAM, profile, CTX);
  assert.equal(r.outcome, "NOT ELIGIBLE");
});
