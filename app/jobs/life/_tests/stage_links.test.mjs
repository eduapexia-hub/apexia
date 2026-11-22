// M3 Life Engine — official stage links (Step 2). Runs on the real generated catalogue for all 35 exams.
// Rule: a link is labelled "stage" only when it is a dedicated official notice for that exam. A general authority
// home page is labelled "authority" and must never be presented as an admit-card, result or application page.
// Run: node --test app/jobs/life/_tests/stage_links.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import * as E from "../_engine/engine.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../../../..");
const CAT = JSON.parse(readFileSync(join(ROOT, "public/jobs/life/data/catalogue.json"), "utf8"));
const RULES = JSON.parse(readFileSync(join(ROOT, "docs/m3/rules/rules.json"), "utf8")).rules;
const WINDOWS = JSON.parse(readFileSync(join(ROOT, "docs/m3/rules/windows.json"), "utf8")).windows;
const COVERAGE = JSON.parse(readFileSync(join(ROOT, "docs/m3/rules/coverage.json"), "utf8")).exams;
const CTX = { rules: RULES, windows: WINDOWS, coverage: COVERAGE, today: "2026-11-19" };
const STAGES = ["Discover", "Qualify", "Prepare", "Apply", "Admit", "Result", "Next step"];

test("catalogue has all 35 exams, each with a stage list of seven stages", () => {
  assert.equal(CAT.exams.length, 35);
  for (const e of CAT.exams) {
    const j = E.journey(e, E.evaluateExam(e, E.emptyProfile(), CTX), null, {}, "2026-11-19");
    assert.deepEqual(j.map((s) => s.stage), STAGES, e.slug);
  }
});

test("Admit, Result and Next step never carry a 'stage' link (no dedicated page is recorded anywhere)", () => {
  for (const e of CAT.exams) {
    const j = E.journey(e, E.evaluateExam(e, E.emptyProfile(), CTX), null, {}, "2026-11-19");
    for (const name of ["Admit", "Result", "Next step"]) {
      const st = j.find((s) => s.stage === name);
      for (const l of st.links) assert.equal(l.kind, "authority", `${e.slug} ${name}`);
    }
  }
});

test("Discover links are general authority pages, labelled as such", () => {
  for (const e of CAT.exams) {
    const j = E.journey(e, E.evaluateExam(e, E.emptyProfile(), CTX), null, {}, "2026-11-19");
    const d = j.find((s) => s.stage === "Discover");
    for (const l of d.links) assert.equal(l.kind, "authority", e.slug);
  }
});

test("Prepare links only where an official preparation document is recorded (PREP_REFERENCES), with that exact URL", () => {
  for (const e of CAT.exams) {
    const j = E.journey(e, E.evaluateExam(e, E.emptyProfile(), CTX), null, {}, "2026-11-19");
    const links = j.find((s) => s.stage === "Prepare").links;
    const rec = E.PREP_REFERENCES[e.slug] || [];
    assert.deepEqual(links.map((l) => l.url), rec.map((p) => p.url), e.slug);
  }
});
test("WBCS Prepare links to the official scheme and syllabus PDF (senior-reviewed)", () => {
  const e = CAT.exams.find((x) => x.slug === "wbcs");
  const j = E.journey(e, E.evaluateExam(e, E.emptyProfile(), CTX), null, {}, "2026-11-19");
  const p = j.find((s) => s.stage === "Prepare");
  assert.equal(p.links.length, 1);
  assert.match(p.links[0].url, /^https:\/\/psc\.wb\.gov\.in\/Download\?param1=20251114121739_SCHEME_SYLLABUS-2024_Final\.pdf/);
  assert.match(p.note, /Topic-level syllabus is not modelled/);
});

test("Admit/Result notes say explicitly that no dedicated page is recorded (no misleading wording)", () => {
  const e = CAT.exams.find((x) => x.slug === "misc-services");
  const j = E.journey(e, E.evaluateExam(e, E.emptyProfile(), CTX), null, {}, "2026-11-19");
  assert.match(j.find((s) => s.stage === "Admit").note, /not an admit-card page/);
  assert.match(j.find((s) => s.stage === "Result").note, /not a result page/);
});

test("Apply link for misc-services is the recorded window notice (kind 'stage', https)", () => {
  const e = CAT.exams.find((x) => x.slug === "misc-services");
  const j = E.journey(e, E.evaluateExam(e, E.emptyProfile(), CTX), null, {}, "2026-11-19");
  const apply = j.find((s) => s.stage === "Apply");
  assert.equal(apply.links.length, 1);
  assert.equal(apply.links[0].kind, "stage");
  assert.ok(apply.links[0].url.startsWith("https://"));
});

test("officialLinks: invalid, non-web and missing URLs are never emitted", () => {
  const out = E.officialLinks({ authorities: [
    { name: "Bad scheme", url: "javascript:alert(1)", status: "active" },
    { name: "Relative", url: "/local/page", status: "active" },
    { name: "Missing", status: "active" },
    { name: "Good", url: "https://example.gov.in/", status: "active" },
  ] });
  assert.deepEqual(out.map((l) => l.url), ["https://example.gov.in/"]);
  assert.equal(out[0].kind, "authority");
});

test("legacy HTTP host is kept but labelled legacy; never silently rewritten to https", () => {
  const out = E.officialLinks({ authorities: [{ name: "Old", url: "http://old.example/", status: "legacy" }] });
  assert.equal(out[0].url, "http://old.example/");
  assert.equal(out[0].label, "Old (legacy host)");
});

test("no authority link is ever a third-party host (no formflix or aggregator URLs in any exam)", () => {
  const bad = /formflix|e-apply|rrbapply|sarkari|byjus|toppers|dajobb|news18|scribd|eduetc/i;
  for (const e of CAT.exams) {
    const j = E.journey(e, E.evaluateExam(e, E.emptyProfile(), CTX), null, {}, "2026-11-19");
    for (const s of j) for (const l of s.links) assert.doesNotMatch(l.url, bad, `${e.slug} ${s.stage}`);
  }
});
