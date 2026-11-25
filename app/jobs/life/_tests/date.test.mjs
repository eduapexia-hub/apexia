// M3 Life Engine — Asia/Kolkata date handling. Deterministic: every clock is injected, nothing reads the real clock.
// Run: node --test app/jobs/life/_tests/date.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import * as E from "../_engine/engine.mjs";

// India is UTC+05:30 with no DST. 00:00 IST on day D is 18:30 UTC on day D-1.
const atIST = (isoLocal) => new Date(`${isoLocal}+05:30`);

test("istDate: midnight boundary uses the India date, not the UTC date", () => {
  assert.equal(E.istDate(atIST("2026-11-19T00:00:00")), "2026-11-19");
  assert.equal(E.istDate(atIST("2026-11-18T23:59:59")), "2026-11-18");
  // 18:29:59 UTC on 19 Nov is still 23:59:59 IST on 19 Nov
  assert.equal(E.istDate(new Date("2026-11-19T18:29:59Z")), "2026-11-19");
  // 18:30:00 UTC on 19 Nov is 00:00:00 IST on 20 Nov
  assert.equal(E.istDate(new Date("2026-11-19T18:30:00Z")), "2026-11-20");
});

test("istDate: month end and year end roll over in India time", () => {
  assert.equal(E.istDate(new Date("2026-12-31T18:30:00Z")), "2027-01-01"); // 31 Dec -> 1 Jan
  assert.equal(E.istDate(new Date("2026-12-31T18:29:59Z")), "2026-12-31");
  assert.equal(E.istDate(new Date("2026-02-28T18:30:00Z")), "2026-03-01"); // non-leap February
  assert.equal(E.istDate(new Date("2028-02-28T18:30:00Z")), "2028-02-29"); // leap February
});

test("isValidISODate: accepts real calendar dates, rejects impossible or malformed ones", () => {
  for (const ok of ["2026-11-19", "2028-02-29", "2026-12-31", "2026-01-01"]) assert.equal(E.isValidISODate(ok), true, ok);
  for (const bad of ["2026-02-30", "2026-02-29", "2026-13-01", "2026-00-10", "2026-04-31", "2026-11-19T00:00", "19-11-2026", "", null, undefined, 20261119])
    assert.equal(E.isValidISODate(bad), false, String(bad));
});

test("addDays: crosses month, year and leap-day boundaries", () => {
  assert.equal(E.addDays("2026-12-31", 1), "2027-01-01");
  assert.equal(E.addDays("2026-03-01", -1), "2026-02-28");
  assert.equal(E.addDays("2028-02-28", 1), "2028-02-29");
  assert.equal(E.addDays("2027-01-01", -1), "2026-12-31");
  assert.equal(E.addDays("2026-11-19", 0), "2026-11-19");
});

test("addMonths: clamps the day to the target month (no overflow into the next month)", () => {
  assert.equal(E.addMonths("2026-01-31", 1), "2026-02-28");
  assert.equal(E.addMonths("2024-01-31", 1), "2024-02-29");
  assert.equal(E.addMonths("2026-08-31", 1), "2026-09-30");
  assert.equal(E.addMonths("2026-12-31", 2), "2027-02-28");
  assert.equal(E.addMonths("2026-11-19", 12), "2027-11-19"); // 12-month calendar end
  assert.equal(E.addMonths("2026-11-19", 0), "2026-11-19");
});

test("validateProfile: date of birth boundary uses the injected India clock", () => {
  // now = 00:00 IST on 19 Nov. A DOB of 19 Nov is today (valid); 20 Nov is future (invalid).
  const now = atIST("2026-11-19T00:00:00");
  const ok = E.validateProfile({ schema: E.PROFILE_SCHEMA, schema_version: E.PROFILE_VERSION, dob: "2026-11-19" }, null, now);
  assert.equal(ok.ok, true, JSON.stringify(ok.errors));
  const fut = E.validateProfile({ schema: E.PROFILE_SCHEMA, schema_version: E.PROFILE_VERSION, dob: "2026-11-20" }, null, now);
  assert.equal(fut.ok, false);
  assert.ok(fut.errors.some((e) => /future/.test(e)));
});

test("validateProfile: a UTC-date-only check would wrongly reject today's DOB just after IST midnight", () => {
  // 00:30 IST on 20 Nov = 19:00 UTC on 19 Nov. The India date is 20 Nov, so DOB 20 Nov must be accepted.
  const now = new Date("2026-11-19T19:00:00Z");
  const r = E.validateProfile({ schema: E.PROFILE_SCHEMA, schema_version: E.PROFILE_VERSION, dob: "2026-11-20" }, null, now);
  assert.equal(r.ok, true, JSON.stringify(r.errors));
});

test("validateProfile: impossible dates of birth are rejected", () => {
  const r = E.validateProfile({ schema: E.PROFILE_SCHEMA, schema_version: E.PROFILE_VERSION, dob: "2026-02-30" }, null, atIST("2026-11-19T12:00:00"));
  assert.equal(r.ok, false);
  assert.ok(r.errors.some((e) => /YYYY-MM-DD/.test(e)));
});
