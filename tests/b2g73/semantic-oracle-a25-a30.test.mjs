import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { evaluateB2G73Fixture } from "./evaluate-b2g73-fixture.mjs";

const fixturePath = new URL("../../docs/b2g/B2G-7.3_STRUCTURED_SYNTHETIC_FIXTURES_DRAFT_SESSION319_2026-12-07.json", import.meta.url);
const oraclePath = new URL("../../docs/b2g/B2G-7.3_MACHINE_READABLE_EXPECTED_OUTPUT_ORACLE_SESSION325_2026-12-08.json", import.meta.url);
const fixtures = JSON.parse(await readFile(fixturePath, "utf8"));
const oracle = JSON.parse(await readFile(oraclePath, "utf8"));
const byId = id => fixtures.fixtures.find(x => x.id === id);
const expected = id => oracle.cases.find(x => x.id === id).expected.expectedCountsOrRelations;
const executed = new Set();
function mark(id) { assert.ok(expected(id.slice(0,3)).some(x => x.assertionId === id), "unknown oracle assertion "+id); executed.add(id); }
function output(id) { const f=byId(id); return { f, out:evaluateB2G73Fixture(f.input) }; }

test("A25 — shared post does not merge two employer-specific routes (E01-E04)", () => {
  const {out}=output("A25");
  assert.equal(out.posts.length,1); mark("A25-E01");
  assert.equal(out.routes.length,2); mark("A25-E02");
  assert.equal(new Set(out.routes.map(x=>x.employerId)).size,2); mark("A25-E03");
  assert.equal(new Set(out.routes.map(x=>x.id)).size,2); mark("A25-E04");
});

test("A26 — unresolved scope candidate requires review and is excluded from verified denominator (E01-E03)", () => {
  const {out}=output("A26");
  assert.equal(out.scopeReviewCandidates[0].status,"REVIEW_REQUIRED"); mark("A26-E01");
  assert.equal(out.denominator.verifiedCycleIds.length,0); mark("A26-E02");
  assert.ok(out.denominator.excludedCandidateIds.includes("syn-a26-candidate")); mark("A26-E03");
});

test("A27 — custody-only bytes do not receive another version's locator/span; claim remains unlocated (E01-E05)", () => {
  const {out}=output("A27");
  const custody=out.sourceVersions.find(x=>x.id==="syn-a27-version");
  assert.equal(custody.retainedBytes,true); mark("A27-E01");
  assert.match(custody.sha256,/^[a-f0-9]{64}$/); mark("A27-E02");
  assert.equal(out.sourceLocators.filter(x=>x.sourceVersionId===custody.id).length,0); mark("A27-E03");
  assert.equal(out.evidenceSpans.filter(x=>x.sourceVersionId===custody.id).length,0); mark("A27-E04");
  assert.ok(out.unlocatedClaims.some(x=>x.linkId==="syn-a27-link" && x.status==="UNLOCATED")); mark("A27-E05");
});

test("A28 — original-script wording remains verbatim and editorial translation remains separate (E01-E03)", () => {
  const {out}=output("A28");
  assert.equal(out.originalScriptItems[0].originalScriptVerbatim,"পরীক্ষার বিষয়"); mark("A28-E01");
  assert.equal(out.translations[0].displayTranslation,"Examination subject");
  assert.equal(out.translations[0].officialItemId,"syn-a28-item");
  assert.equal(out.originalScriptItems[0].originalScriptVerbatim,"পরীক্ষার বিষয়"); mark("A28-E02");
  assert.equal(out.translations[0].classification,"EDITORIAL_TRANSLATION"); mark("A28-E03");
});

test("A29 — cyclic lineage is rejected with zero accepted edges and aligned version identities (E01-E03)", () => {
  const {out}=output("A29");
  assert.equal(out.outcome,"REJECTED"); mark("A29-E01");
  assert.ok(out.diagnostics.some(x=>x.code==="LINEAGE_CYCLE")); mark("A29-E02");
  assert.equal(out.acceptedLineageEdges.length,0);
  assert.equal(out.supersessionEdges.length,0); mark("A29-E03");
});

test("A30 — old portal index key does not collapse separate cycles or their unresolved identity (E01-E03)", () => {
  const {out}=output("A30");
  assert.equal(out.cycles.length,2); mark("A30-E01");
  assert.equal(new Set(out.cycles.map(x=>x.id)).size,2);
  assert.equal(new Set(out.cycles.map(x=>JSON.stringify([x.routeId,x.year,x.sourceId]))).size,1);
  assert.equal(out.cycles.length,2); mark("A30-E02");
  assert.ok(out.cycles.every(x=>x.identityStatus==="UNRESOLVED")); mark("A30-E03");
});

test("A25-A30 semantic oracle predicate mapping is complete for 21 requirements", () => {
  const ids=Array.from(executed).sort();
  const expectedIds=oracle.cases.filter(x=>/^A(2[5-9]|30)$/.test(x.id)).flatMap(x=>x.expected.expectedCountsOrRelations.map(a=>a.assertionId)).sort();
  assert.equal(expectedIds.length,21);
  assert.deepEqual(ids,expectedIds);
});
