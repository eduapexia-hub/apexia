// M3 Life Engine — node:test. Runs on the REAL committed rule files, not fixtures,
// plus break-it cases for every rule kind. Run: node --test app/jobs/life/_tests/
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
const CTX = { rules: RULES, windows: WINDOWS, coverage: COVERAGE, today: TODAY };
const exam = (slug) => EXAMS.find((e) => e.slug === slug);
const profile = (over = {}) => ({ ...E.emptyProfile(new Date("2026-11-19T00:00:00Z")), ...over });
const ev = (slug, p) => E.evaluateExam(exam(slug), p, CTX);

// ---------------------------------------------------------------- dates
test("ageOn: birthday boundary and leap day", () => {
  assert.equal(E.ageOn("1980-01-01", "2024-01-01"), 44);
  assert.equal(E.ageOn("1980-01-02", "2024-01-01"), 43);
  assert.equal(E.ageOn("2000-02-29", "2026-02-28"), 25);
  assert.equal(E.ageOn("2000-02-29", "2026-03-01"), 26);
  assert.equal(E.ageOn(null, "2024-01-01"), null);
  assert.equal(E.ageOn("2000-13-01", "2024-01-01"), null);
});

test("istDate returns an India-time calendar day", () => {
  // 2026-11-18T20:00Z is already 2026-11-19 in Asia/Kolkata
  assert.equal(E.istDate(new Date("2026-11-18T20:00:00Z")), "2026-11-19");
});

// ---------------------------------------------------------------- profile validation (offline import)
test("validateProfile accepts a clean export and round-trips", () => {
  const p = profile({ dob: "1990-05-05", highest_qualification: "graduate", domicile: "wb", category: "general" });
  const r = E.validateProfile(JSON.parse(JSON.stringify(p)));
  assert.equal(r.ok, true);
  assert.deepEqual(r.value.dob, "1990-05-05");
});

test("validateProfile rejects wrong schema, future dob, bad enums and bad percentages", () => {
  assert.equal(E.validateProfile({ schema: "x", schema_version: 1 }).ok, false);
  // Unknown future version must still be rejected (version 2 is now a valid, supported schema).
  assert.equal(E.validateProfile({ schema: E.PROFILE_SCHEMA, schema_version: E.PROFILE_VERSION + 1 }).ok, false);
  assert.equal(E.validateProfile(profile({ dob: "2999-01-01" })).ok, false);
  assert.equal(E.validateProfile(profile({ highest_qualification: "PhD-ish" })).ok, false);
  assert.equal(E.validateProfile(profile({ graduation_percent: 140 })).ok, false);
  assert.equal(E.validateProfile(profile({ category: "martian" })).ok, false);
  assert.equal(E.validateProfile("not an object").ok, false);
});

test("validateProfile warns on unknown fields and keeps only known keys", () => {
  const r = E.validateProfile({ ...profile(), email: "a@b.c" });
  assert.equal(r.ok, true);
  assert.ok(r.warnings.some((w) => w.includes("email")));
  assert.equal("email" in r.value, false, "personal fields outside the schema must not be kept");
});

test("validateProfile reports unknown preference slugs as warnings, not errors", () => {
  const r = E.validateProfile(profile({ preferences: ["misc-services", "no-such-exam"] }), EXAMS.map((e) => e.slug));
  assert.equal(r.ok, true);
  assert.ok(r.warnings.some((w) => w.includes("no-such-exam")));
});

// ---------------------------------------------------------------- misc-services (age + relaxation + qualification)
const misc = (dob, extra = {}) => profile({ dob, highest_qualification: "graduate", bengali_ability: true, ...extra });
test("misc-services age: 44 on 01.01.2024 is CONFLICTING only for born 02.01.1979-01.01.1980; 45 fails for general", () => {
  const age = (dob, extra = {}) => ev("misc-services", misc(dob, { category: "general", domicile: "wb", ...extra })).criteria.find((c) => c.criterion === "age");
  assert.equal(age("1980-01-02").result, "pass", "43 on 01.01.2024: both readings allow it");
  assert.equal(age("1980-01-01").result, "unknown", "44 on 01.01.2024: reading A allows, birth-date reading B excludes");
  assert.equal(age("1979-01-02").result, "unknown", "44: the other end of the conflicting band");
  assert.equal(age("1979-01-01").result, "fail", "45 on 01.01.2024: neither reading allows it");
  assert.equal(age("2004-01-01").result, "pass", "20 on 01.01.2024: both readings allow it");
  assert.equal(age("2004-01-02").result, "fail", "19 on 01.01.2024: neither reading allows it");
});

test("misc-services conflict is recorded as CONFLICTING with both readings and both quotations", () => {
  const r = RULES.find((x) => x.id === "elig.misc-services.age");
  assert.equal(r.verification, "CONFLICTING");
  assert.equal(r.structured.readings.A_summary.max, 44);
  assert.equal(r.structured.readings.B_explicit_dates.max, 43);
  assert.equal(r.structured.readings.B_explicit_dates.born_from, "1980-01-02");
  assert.match(r.text, /not more than 44 years as on 01\.01\.2024/);
  assert.match(r.text, /born not earlier than 02\.01\.1980/);
});

test("misc-services relaxation: SC/ST and OBC-NCL only for West Bengal domicile (checked under both readings)", () => {
  const age = (dob, cat, dom) => ev("misc-services", misc(dob, { category: cat, domicile: dom })).criteria.find((c) => c.criterion === "age").result;
  // 49 on 01.01.2024 for SC of WB: reading A allows 44+5=49, reading B allows 43+5=48 -> conflict
  assert.equal(age("1975-01-01", "sc", "wb"), "unknown");
  // 48 on 01.01.2024 for SC of WB: both readings allow 48
  assert.equal(age("1976-01-01", "sc", "wb"), "pass");
  assert.equal(age("1975-01-01", "sc", "other"), "fail", "other-state SC is general");
  // 46 on 01.01.2024 for OBC-NCL of WB: both readings allow 46 (A 47, B 46)
  assert.equal(age("1977-12-31", "obc_ncl", "wb"), "pass");
  assert.equal(age("1977-12-31", "obc_ncl", "other"), "fail");
});

test("misc-services PwBD upper limit is 45 regardless of domicile", () => {
  assert.equal(ev("misc-services", misc("1978-12-31", { category: "pwbd", domicile: "other" })).criteria.find((c) => c.criterion === "age").result, "pass");
  assert.equal(ev("misc-services", misc("1977-12-31", { category: "pwbd", domicile: "other" })).criteria.find((c) => c.criterion === "age").result, "fail", "46 on 01.01.2024 exceeds 45");
});

test("misc-services: over the limit with no category asks for category, not 'not eligible'", () => {
  const r = ev("misc-services", misc("1975-01-01"));
  const age = r.criteria.find((c) => c.criterion === "age");
  assert.equal(age.result, "missing");
  assert.equal(r.verdict, "potentially_eligible");
  assert.ok(r.missing.includes("category"));
});

test("misc-services qualification: madhyamik is NOT eligible on a verified rule", () => {
  const r = ev("misc-services", profile({ dob: "1990-01-01", highest_qualification: "madhyamik", category: "general", domicile: "wb" }));
  assert.equal(r.verdict, "not_eligible");
  assert.ok(r.criteria.some((c) => c.criterion === "qualification" && c.result === "fail"));
});

test("misc-services: full profile is eligible on the rule, but the window is closed so it is not in apply-today", () => {
  const r = ev("misc-services", misc("1990-01-01", { category: "general", domicile: "wb" }));
  assert.equal(r.verdict, "eligible");
  assert.equal(r.window.state, "CLOSED");
  assert.equal(E.applyToday([r]).length, 0);
});

// POSITIVE PATH (previously untested). FIXTURE window below is a test fixture, NOT an official date:
// it exists only to prove that an eligible exam with an open window reaches apply-today with its link and sentence.
test("apply-today positive path: eligible + open window -> listed, with official link and justifying sentence (fixture window)", () => {
  const base = WINDOWS.find((w) => w.exam_slug === "misc-services");
  const fixture = { ...base, id: "fixture-open", open: "2026-11-01", close: "2026-12-31", label: "FIXTURE (test only)" };
  const ctx = { ...CTX, windows: [...WINDOWS.filter((w) => w.exam_slug !== "misc-services"), fixture] };
  const r = E.evaluateExam(exam("misc-services"), misc("1990-01-01", { category: "general", domicile: "wb" }), ctx);
  assert.equal(r.verdict, "eligible");
  assert.equal(r.window.state, "OPEN");
  const list = E.applyToday([r]);
  assert.equal(list.length, 1);
  const sentence = E.justification(list[0]);
  assert.match(sentence, /^Eligible on the rules you entered: .+ closes on 2026-12-31\.$/);
  assert.ok(list[0].window.sources[0].url.startsWith("https://"), "official link must be https");
});

test("empty profile: misc-services is potentially eligible with explicit missing fields, never not-eligible", () => {
  const r = ev("misc-services", E.emptyProfile());
  assert.equal(r.verdict, "potentially_eligible");
  assert.ok(r.missing.length > 0);
});

// ---------------------------------------------------------------- SET (percentage + PG + unverified subject)
test("SET: 55% threshold for general; 50% for OBC-NCL; subject always flagged", () => {
  const g = ev("set", profile({ highest_qualification: "post_graduate", masters_percent: 52, category: "general" }));
  assert.equal(g.criteria.find((c) => c.id === "elig.set.qualification").result, "fail");
  assert.equal(g.verdict, "not_eligible");
  const o = ev("set", profile({ highest_qualification: "post_graduate", masters_percent: 52, category: "obc_ncl" }));
  const q = o.criteria.find((c) => c.id === "elig.set.qualification");
  assert.equal(q.result, "pass");
  assert.ok(q.unverified.length >= 1, "subject match is an unverified condition");
  assert.notEqual(o.verdict, "eligible", "an unverified subject condition blocks a plain 'eligible'");
});

test("SET: a graduate without a Master's is not eligible; a Master's percentage counts as a Master's", () => {
  assert.equal(ev("set", profile({ highest_qualification: "graduate", has_masters: false, category: "general" })).verdict, "not_eligible");
  assert.equal(ev("set", profile({ highest_qualification: "graduate", masters_percent: 80, category: "general" })).criteria.find((c) => c.id === "elig.set.qualification").result, "pass");
  const pursuing = ev("set", profile({ highest_qualification: "graduate", pursuing_post_graduate: true, category: "general" }));
  assert.notEqual(pursuing.verdict, "not_eligible");
  assert.equal(pursuing.criteria.find((c) => c.id === "elig.set.qualification").result, "unknown");
});

test("SET age: no limit stated for recruitment is unknown, never a pass", () => {
  const r = ev("set", profile({ dob: "1950-01-01", highest_qualification: "post_graduate", masters_percent: 70, category: "general" }));
  assert.equal(r.criteria.find((c) => c.id === "elig.set.age").result, "unknown");
  assert.notEqual(r.verdict, "eligible");
});

// ---------------------------------------------------------------- SLST (reference date not established; IX-X qualification)
test("SLST age is UNKNOWN because the advertisement year is not established (not assumed)", () => {
  const r = ev("slst", profile({ dob: "1995-01-01", highest_qualification: "graduate", graduation_percent: 60, has_bed: true }));
  const age = r.criteria.find((c) => c.id === "elig.slst.age");
  assert.equal(age.result, "unknown");
  assert.match(age.reason, /not established/);
  assert.notEqual(r.verdict, "eligible");
});

test("SLST IX–X: graduate 50% with B.Ed passes; without B.Ed and no B.A.Ed fails", () => {
  const ok = ev("slst", profile({ highest_qualification: "graduate", graduation_percent: 55, has_bed: true, has_baed_or_bsced: false }));
  assert.equal(ok.criteria.find((c) => c.id === "elig.slst.qualification.ix_x").result, "pass");
  const no = ev("slst", profile({ highest_qualification: "graduate", graduation_percent: 55, has_bed: false, has_baed_or_bsced: false }));
  assert.equal(no.criteria.find((c) => c.id === "elig.slst.qualification.ix_x").result, "fail");
  assert.equal(no.verdict, "not_eligible");
});

test("SLST IX–X: B.A.Ed route passes even without B.Ed", () => {
  const r = ev("slst", profile({ highest_qualification: "graduate", graduation_percent: 40, has_bed: false, has_baed_or_bsced: true }));
  assert.equal(r.criteria.find((c) => c.id === "elig.slst.qualification.ix_x").result, "pass");
});

test("SLST XI–XII is CANNOT BE DETERMINED and never fails", () => {
  const r = ev("slst", profile({ highest_qualification: "madhyamik" }));
  const x = r.criteria.find((c) => c.id === "elig.slst.qualification.xi_xii");
  assert.equal(x.result, "unknown", "a rule with no structured form is unknown, shown as unknown");
  assert.ok(r.unknown.some((u) => u.id === "elig.slst.qualification.xi_xii"));
});

// ---------------------------------------------------------------- undetermined and conflicts
test("exam with no official rule is UNDETERMINED for any profile, including a strong one", () => {
  const strong = profile({ dob: "1995-01-01", highest_qualification: "post_graduate", masters_percent: 90, category: "general", domicile: "wb", has_bed: true, graduation_percent: 80 });
  for (const slug of ["coop-bank", "forest-service", "mvi", "kps"]) {
    assert.equal(ev(slug, strong).verdict, "undetermined", slug);
  }
});

test("upper-primary-tet (recruitment-scope rule only) is UNDETERMINED for the TET itself", () => {
  assert.equal(ev("upper-primary-tet", profile({ dob: "1995-01-01", highest_qualification: "graduate" })).verdict, "undetermined");
});

test("a CONFLICTING rule is unknown, never a verdict", () => {
  const fake = [{ id: "x", exam_slug: "t", criterion: "age", verification: "CONFLICTING", structured: { kind: "age", min: 20, max: 27 }, source: {}, cycle: { id: "t-cycle-2026", reference_date: "2026-01-01" } }];
  const r = E.evaluateExam({ slug: "t", name: "T" }, profile({ dob: "2000-01-01" }), { rules: fake, windows: [], coverage: [], today: TODAY });
  assert.equal(r.verdict, "undetermined");
  assert.equal(r.criteria[0].result, "unknown");
});

test("directory patterns are never in the verdict: prb-si conflict stays out of criteria", () => {
  const r = ev("prb-si", profile({ dob: "1990-01-01", highest_qualification: "graduate" }));
  assert.equal(r.verdict, "undetermined");
  assert.equal(r.criteria.length, 0);
});

test("a 'notice' record is not a criterion", () => {
  const r = ev("misc-services", misc("1990-01-01", { category: "general", domicile: "wb" }));
  assert.equal(r.criteria.some((c) => c.id === "elig.misc-services.age.amendment"), false);
});

// ---------------------------------------------------------------- windows, apply-today, ranking, calendar
test("windowState: not published, closed, upcoming and open", () => {
  assert.equal(E.windowState("coop-bank", WINDOWS, TODAY).state, "NOT PUBLISHED");
  assert.equal(E.windowState("misc-services", WINDOWS, TODAY).state, "CLOSED");
  const ws = [{ id: "a", exam_slug: "t", open: "2027-01-01", close: "2027-02-01", source: {} }];
  assert.equal(E.windowState("t", ws, TODAY).state, "UPCOMING");
  const os = [{ id: "b", exam_slug: "t", open: null, close: "2026-12-01", source: {} }];
  const o = E.windowState("t", os, TODAY);
  assert.equal(o.state, "OPEN");
  assert.equal(o.openPublished, false, "an open window without a published opening date is flagged, not invented");
});

test("apply-today contains only eligible exams with an OPEN window", () => {
  const eligibleOpen = { verdict: "eligible", name: "B", window: { state: "OPEN", close: "2026-12-01" } };
  const eligibleClosed = { verdict: "eligible", name: "A", window: { state: "CLOSED", close: "2026-01-01" } };
  const potentialOpen = { verdict: "potentially_eligible", name: "C", window: { state: "OPEN", close: "2026-12-01" } };
  const list = E.applyToday([eligibleOpen, eligibleClosed, potentialOpen]);
  assert.deepEqual(list.map((x) => x.name), ["B"]);
});

test("apply-today is empty for the real data today (no exam has an eligible verdict and an open window)", () => {
  const p = profile({ dob: "1990-01-01", highest_qualification: "post_graduate", masters_percent: 80, category: "general", domicile: "wb", graduation_percent: 70, has_bed: true, has_baed_or_bsced: true });
  const all = EXAMS.map((e) => E.evaluateExam(e, p, CTX));
  assert.equal(E.applyToday(all).length, 0);
});

test("rankAll puts eligible first and undetermined before not-eligible", () => {
  const a = { verdict: "not_eligible", name: "A", window: { close: null } };
  const b = { verdict: "undetermined", name: "B", window: { close: null } };
  const c = { verdict: "eligible", name: "C", window: { close: "2027-01-01" } };
  assert.deepEqual(E.rankAll([a, b, c]).map((x) => x.name), ["C", "B", "A"]);
});

test("calendar: only published dates within the next 12 months, sorted, with sources", () => {
  const cal = E.calendarEvents(WINDOWS, RULES, TODAY, 12);
  assert.ok(cal.length > 0);
  for (const e of cal) {
    assert.ok(e.date >= TODAY && e.date < E.addMonths(TODAY, 12), e.date);
    assert.ok(e.source, "every event cites its source");
  }
  assert.deepEqual(cal.map((e) => e.date), [...cal.map((e) => e.date)].sort());
  assert.ok(!cal.some((e) => e.date < TODAY), "no past event");
});

test("calendar does not invent dates: the 2026-06-09 misc-services close is past and excluded", () => {
  assert.equal(E.calendarEvents(WINDOWS, RULES, TODAY, 12).some((e) => e.date === "2026-06-09"), false);
});

test("addMonths handles year rollover", () => {
  assert.equal(E.addMonths("2026-11-19", 12), "2027-11-19");
  assert.equal(E.addMonths("2026-11-19", 3), "2027-02-19");
});

// ---------------------------------------------------------------- journey
test("journey has the seven stages in order and never invents an apply, admit or result date", () => {
  const r = ev("coop-bank", E.emptyProfile());
  const j = E.journey(exam("coop-bank"), r, null, {}, TODAY);
  assert.deepEqual(j.map((s) => s.stage), E.STAGES);
  assert.equal(j.find((s) => s.stage === "Admit").state, "unknown");
  assert.equal(j.find((s) => s.stage === "Result").state, "unknown");
});

test("journey shows user-entered milestones as the user's entry, not as published", () => {
  const r = ev("misc-services", E.emptyProfile());
  const j = E.journey(exam("misc-services"), r, null, { "misc-services": { applied_on: "2026-05-01", result_on: "2026-12-01" } }, TODAY);
  assert.match(j.find((s) => s.stage === "Result").text, /recorded by you/);
  assert.equal(j.find((s) => s.stage === "Next step").text, "Result recorded. Check the official notice for the next stage.");
});

// ---------------------------------------------------------------- data integrity of the committed files
test("every rule has a valid verification state, a cycle label and a source URL on an official host", () => {
  const states = rd("docs/m3/rules/rules.json").verification_states;
  const hosts = ["psc.wb.gov.in", "wbcsc.org.in", "westbengalssc.com", "mscwb.org", "prb.wb.gov.in", "wbbeprimary.org", "wbsedcl.in"];
  for (const r of RULES) {
    assert.ok(states.includes(r.verification), r.id);
    assert.ok(r.cycle?.label, r.id);
    assert.ok(r.source?.url, r.id);
    assert.ok(hosts.some((h) => new URL(r.source.url).host.endsWith(h)), `${r.id} host ${new URL(r.source.url).host}`);
  }
});

test("every retained file's SHA-256 matches the value recorded in the rule", async () => {
  const { createHash } = await import("node:crypto");
  for (const r of RULES.filter((x) => x.source?.file)) {
    const got = createHash("sha256").update(readFileSync(join(ROOT, r.source.file))).digest("hex");
    assert.equal(got, r.source.sha256, r.id);
  }
});

test("every exam in exams.json has exactly one coverage row", () => {
  assert.equal(COVERAGE.length, EXAMS.length);
  for (const e of EXAMS) assert.equal(COVERAGE.filter((c) => c.exam_slug === e.slug).length, 1, e.slug);
});

test("every window and rule references an existing exam or is explicitly unlinked", () => {
  const slugs = new Set(EXAMS.map((e) => e.slug));
  for (const w of WINDOWS) if (w.exam_slug) assert.ok(slugs.has(w.exam_slug), w.id);
  for (const r of RULES) assert.ok(slugs.has(r.exam_slug), r.id);
});

// ---------------------------------------------------------------- personal timeline (row 8)
// FIXTURE windows below are test fixtures, NOT official dates. They exist only to test the boundaries.
const TL_T = "2026-11-19";
const fxWin = (slug, open, close, label = "FIXTURE (test only)") => ({ id: `fx-${slug}-${open}-${close}`, exam_slug: slug, label, open, close, source: { publisher: "TEST", document: "fixture", url: "https://psc.wb.gov.in/" } });
const tl = (windows, milestones = {}, today = TL_T) => E.personalTimeline(EXAMS, windows, milestones, today, 7);

test("timeline: close on today is included (inclusive lower bound)", () => {
  assert.deepEqual(tl([fxWin("clerkship", null, TL_T)]).closes.map((c) => c.date), [TL_T]);
});
test("timeline: close on today+7 is included (inclusive upper bound)", () => {
  assert.deepEqual(tl([fxWin("clerkship", null, "2026-11-26")]).closes.map((c) => c.date), ["2026-11-26"]);
});
test("timeline: close on today+8 is excluded", () => {
  assert.equal(tl([fxWin("clerkship", null, "2026-11-27")]).closes.length, 0);
});
test("timeline: close yesterday is past and excluded", () => {
  assert.equal(tl([fxWin("clerkship", null, "2026-11-18")]).closes.length, 0);
});
test("timeline: 7-day window crosses the year boundary correctly", () => {
  const t = "2026-12-28";
  assert.equal(tl([fxWin("clerkship", null, "2027-01-04")], {}, t).closes.length, 1, "2027-01-04 is today+7");
  assert.equal(tl([fxWin("clerkship", null, "2027-01-05")], {}, t).closes.length, 0, "2027-01-05 is today+8");
});
test("timeline: window with no published close date never appears in closes", () => {
  assert.equal(tl([fxWin("clerkship", "2026-11-18", null)]).closes.length, 0);
});
test("timeline: opened on today is included; opened today-7 included; today-8 excluded", () => {
  assert.equal(tl([fxWin("clerkship", TL_T, "2027-06-01")]).opened.length, 1, "open = today");
  assert.equal(tl([fxWin("clerkship", "2026-11-12", "2027-06-01")]).opened.length, 1, "open = today-7");
  assert.equal(tl([fxWin("clerkship", "2026-11-11", "2027-06-01")]).opened.length, 0, "open = today-8");
});
test("timeline: a future opening date is not 'opened' yet", () => {
  assert.equal(tl([fxWin("clerkship", "2026-11-20", "2027-06-01")]).opened.length, 0);
});
test("timeline: awaited only from the candidate's entries; applied or exam date with no result", () => {
  const m = { set: { applied_on: "2026-10-01" }, slst: { exam_on: "2026-12-01" }, kps: { result_on: "2026-11-01", applied_on: "2026-09-01" }, clerkship: {} };
  const slugs = tl([], m).awaited.map((a) => a.slug).sort();
  assert.deepEqual(slugs, ["set", "slst"], "kps has a result; clerkship has no entry");
});
test("timeline: an awaited item never carries an invented result date", () => {
  const a = tl([], { set: { applied_on: "2026-10-01" } }).awaited[0];
  assert.equal(a.result_on, undefined);
  assert.ok(!("result" in a) && !("result_date" in a));
});
test("timeline: empty milestones give no awaited results", () => {
  assert.equal(tl([], {}).awaited.length, 0);
});
test("timeline: items are sorted by date then name; unknown exam slugs are ignored", () => {
  const out = tl([fxWin("set", null, "2026-11-22"), fxWin("clerkship", null, "2026-11-20"), fxWin("no-such-exam", null, "2026-11-21")]);
  assert.deepEqual(out.closes.map((c) => c.slug), ["clerkship", "set"]);
});
test("timeline on REAL published windows: every item obeys the rules and carries its published source", () => {
  const out = E.personalTimeline(EXAMS, WINDOWS, {}, TL_T, 7);
  const end = E.addDays(TL_T, 7);
  for (const c of out.closes) {
    assert.ok(c.date >= TL_T && c.date <= end, `close ${c.date} outside window`);
    assert.ok(c.source && c.source.url, "source present");
  }
  for (const o of out.opened) {
    assert.ok(o.date <= TL_T && o.date >= E.addDays(TL_T, -7), `open ${o.date} outside window`);
  }
});

// ---------------------------------------------------------------- official links per stage (row 6)
const CATALOGUE = JSON.parse(readFileSync(join(ROOT, "public/jobs/life/data/catalogue.json"), "utf8"));
test("officialLinks: active https host first; a legacy host is kept but labelled; none when no URL", () => {
  const out = E.officialLinks({ authorities: [
    { name: "Old", url: "http://old.example/", status: "legacy" },
    { name: "New", url: "https://new.example/", status: "active" },
    { name: "NoUrl", url: null, status: "active" } ] });
  assert.equal(out[0].url, "https://new.example/");
  assert.equal(out[1].label, "Old (legacy host)");
  assert.equal(E.officialLinks({ authorities: [{ name: "x", url: null }] }).length, 0);
});
test("every real exam: Discover links to a recorded official authority home page (https, or labelled legacy)", () => {
  for (const x of CATALOGUE.exams) {
    const d = E.journey(x, E.evaluateExam(x, E.emptyProfile(new Date("2026-11-19T00:00:00Z")), CTX), null, {}, TL_T).find((s) => s.stage === "Discover");
    assert.ok(d.links.length >= 1, `${x.slug} has no official link`);
    for (const l of d.links) {
      assert.ok(l.url.startsWith("https://") || /legacy host/.test(l.label), `${x.slug}: non-https link not labelled legacy`);
    }
  }
});
test("Prepare links to the Misc-services 13/2024 scheme and syllabus (senior-supplied URL), not to anything else", () => {
  const x = CATALOGUE.exams.find((e) => e.slug === "misc-services");
  const p = E.journey(x, E.evaluateExam(x, E.emptyProfile(new Date("2026-11-19T00:00:00Z")), CTX), null, {}, TL_T).find((s) => s.stage === "Prepare");
  assert.equal(p.links.length, 1);
  assert.match(p.links[0].url, /20260425210212_SCHEME_SYLLABUS_13_2024\.pdf/);
});
test("Qualify links to the official notification the rule came from (misc-services)", () => {
  const x = CATALOGUE.exams.find((e) => e.slug === "misc-services");
  const q = E.journey(x, E.evaluateExam(x, misc("1990-01-01", { category: "general", domicile: "wb" }), CTX), null, {}, TL_T).find((s) => s.stage === "Qualify");
  assert.ok(q.links.length >= 1 && q.links[0].url.startsWith("https://"), "rule source link present");
});
test("every stage carries an honest note, and no stage link is an http URL unless labelled legacy", () => {
  for (const x of CATALOGUE.exams) {
    const st = E.journey(x, E.evaluateExam(x, E.emptyProfile(new Date("2026-11-19T00:00:00Z")), CTX), null, {}, TL_T);
    assert.equal(st.length, 7);
    for (const s of st) {
      assert.ok(typeof s.note === "string" && s.note.length > 0, `${x.slug}/${s.stage} has no note`);
      for (const l of s.links) assert.ok(l.url.startsWith("https://") || /legacy host/.test(l.label), `${x.slug}/${s.stage}: ${l.url}`);
    }
  }
});
