// M3 Life Engine — dashboard sections. Pure function, injected date, no clock.
// Run: node --test app/jobs/life/_tests/dashboard.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import * as E from "../_engine/engine.mjs";

const TODAY = "2026-11-19";
const row = (name, verdict, window, criteria = []) => ({ slug: name.toLowerCase(), name, verdict, window, criteria });
const OPEN = (close, open = null) => ({ state: "OPEN", close, open, openPublished: !!open, sources: [] });
const UP = (open, close) => ({ state: "UPCOMING", open, close, sources: [] });
const CLOSED = (close) => ({ state: "CLOSED", close, open: null, sources: [] });
const NONE = { state: "NOT PUBLISHED", close: null, open: null, sources: [] };

const results = [
  row("Alpha", "eligible", OPEN("2026-11-25")),            // open + eligible, closes in 6 days
  row("Bravo", "eligible", OPEN("2027-01-10")),            // open + eligible, closes later
  row("Charlie", "eligible", UP("2026-12-01", "2026-12-20")), // eligible, window upcoming
  row("Delta", "eligible", CLOSED("2026-06-09")),          // eligible, window closed
  row("Echo", "eligible", NONE),                           // eligible, nothing published
  row("Foxtrot", "not_eligible", OPEN("2026-11-30"), [{ result: "fail", reason: "age 45 is above the limit of 40" }]),
  row("Golf", "undetermined", OPEN("2026-11-22")),         // cannot, window open, closes in 3 days
  row("Hotel", "potentially_eligible", UP("2027-03-01", "2027-03-31")),
];
const S = E.dashboardSections(results, TODAY);
const names = (list) => list.map((r) => r.name);

test("open: ELIGIBLE with an OPEN window only, sorted by closing date", () => {
  assert.deepEqual(names(S.open), ["Alpha", "Bravo"]);
});

test("eligibleNoWindow: ELIGIBLE with any window other than OPEN", () => {
  assert.deepEqual(names(S.eligibleNoWindow), ["Charlie", "Delta", "Echo"]);
});

test("ineligible: NOT ELIGIBLE, regardless of window", () => {
  assert.deepEqual(names(S.ineligible), ["Foxtrot"]);
  assert.equal(S.ineligible[0].criteria.find((c) => c.result === "fail").reason, "age 45 is above the limit of 40");
});

test("cannot: CANNOT BE DETERMINED (undetermined and potentially_eligible), regardless of window", () => {
  assert.deepEqual(names(S.cannot), ["Golf", "Hotel"]);
});

test("outcome sections partition the exams: each exam in exactly one", () => {
  const all = [...S.open, ...S.eligibleNoWindow, ...S.ineligible, ...S.cannot].map((r) => r.name).sort();
  assert.deepEqual(all, results.map((r) => r.name).sort());
  assert.equal(new Set(all).size, all.length, "no exam in two outcome sections");
});

test("upcoming: UPCOMING windows only, in opening order, whatever the outcome", () => {
  assert.deepEqual(names(S.upcoming), ["Charlie", "Hotel"]);
});

test("closingSoon: OPEN windows that close within 14 days, any outcome (boundary inclusive)", () => {
  // Foxtrot is NOT ELIGIBLE but its window closes in 11 days; the date view still lists it, with its outcome.
  assert.deepEqual(names(S.closingSoon), ["Golf", "Alpha", "Foxtrot"]);
  const edge = E.dashboardSections([row("Edge", "eligible", OPEN("2026-12-03"))], TODAY);
  assert.equal(edge.closingSoon.length, 1, "2026-12-03 is exactly 14 days after 2026-11-19");
  const past = E.dashboardSections([row("Late", "eligible", OPEN("2026-12-04"))], TODAY);
  assert.equal(past.closingSoon.length, 0, "15 days is outside the closing-soon window");
});

test("missing data never lands in ineligible", () => {
  const blank = E.evaluateExam(
    { slug: "x", name: "X", criteria: [] }, E.emptyProfile(), { rules: [], windows: [], coverage: [], today: TODAY });
  const sec = E.dashboardSections([blank], TODAY);
  assert.equal(sec.ineligible.length, 0);
});

test("date sections use the same rows as outcome sections (no outcome is changed)", () => {
  for (const r of S.closingSoon) assert.ok(["ELIGIBLE", "NOT ELIGIBLE", "CANNOT BE DETERMINED"].includes(E.outcomeOf(r.verdict)));
});
