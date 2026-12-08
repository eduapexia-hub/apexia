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

test("A09 — LIFE_ENGINE records remain namespaced; no JOBS/PHASE15 cycles or crosswalks (E01-E04)", () => {
  const {f,out}=output("A09");
  assert.deepEqual(out.lifeRules,f.input.lifeRules); mark("A09-E01");
  assert.equal(out.jobsCycles.length,0); mark("A09-E02");
  assert.equal(out.phase15Cycles.length,0); mark("A09-E03");
  assert.equal(out.namespaceCrosswalks.length,0); mark("A09-E04");
});

test("A10 — retain a life application window without inferring exam or recruitment cycle (E01-E04)", () => {
  const {f,out}=output("A10");
  assert.equal(out.applicationWindows.length,1); mark("A10-E01");
  assert.equal(out.applicationWindows[0].examSlug,null); mark("A10-E02");
  assert.equal(out.exams.length,0); mark("A10-E03");
  assert.equal(out.cycles.length,0); mark("A10-E04");
});

test("A11 — preserve legacy family row byte-for-byte in structure; create no official hierarchy nodes (E01-E02)", () => {
  const {f,out}=output("A11");
  assert.deepEqual(out.legacyProjection.familyRows,f.input.legacyFamilyRows); mark("A11-E01");
  const nodeCount=Object.values(out.officialHierarchy).reduce((n,rows)=>n+rows.length,0);
  assert.equal(nodeCount,0); mark("A11-E02");
});

test("A12 — unresolved official-item source is retained but unverified and non-publishable (E01-E04)", () => {
  const {out}=output("A12");
  assert.equal(out.officialHierarchy.officialItems.length,1); mark("A12-E01");
  assert.notEqual(out.officialHierarchy.officialItems[0].verificationStatus,"VERIFIED"); mark("A12-E02");
  assert.equal(out.officialHierarchy.officialItems[0].publishable,false); mark("A12-E03");
  assert.ok(out.diagnostics.some(x=>x.code==="OFFICIAL_ITEM_SOURCE_UNRESOLVED" && x.entityId==="syn-a12-item")); mark("A12-E04");
});

test("A13 — explicit selection fact is not expanded into topics, subjects or papers (E01-E04)", () => {
  const {out}=output("A13");
  assert.equal(out.selectionFacts.length,1); mark("A13-E01");
  assert.equal(out.topics.length,0); mark("A13-E02");
  assert.equal(out.officialHierarchy.subjects.length,0); mark("A13-E03");
  assert.equal(out.officialHierarchy.papers.length,0); mark("A13-E04");
});

test("A14 — same-title topic nodes retain distinct parents and identities (E01-E03)", () => {
  const {out}=output("A14");
  assert.equal(out.topics.length,2); mark("A14-E01");
  assert.equal(new Set(out.topics.map(x=>x.parentId)).size,2); mark("A14-E02");
  assert.equal(new Set(out.topics.map(x=>x.label)).size,1);\n  assert.equal(new Set(out.topics.map(x=>x.id)).size,2); mark("A14-E03");
});

test("A15 — topic keeps direct PAPER parent; no subject is synthesized (E01-E03)", () => {
  const {f,out}=output("A15");
  assert.equal(out.topics.length,1);
  assert.equal(out.topics[0].parentType,"PAPER"); mark("A15-E01");
  assert.equal(out.officialHierarchy.subjects.length,0); mark("A15-E02");
  assert.deepEqual(out.officialHierarchy.subjects,f.input.subjects); mark("A15-E03");
});

test("A16 — subject keeps direct STAGE parent; no paper is synthesized (E01-E03)", () => {
  const {f,out}=output("A16");
  assert.equal(out.officialHierarchy.subjects.length,1);
  assert.equal(out.officialHierarchy.subjects[0].parentType,"STAGE"); mark("A16-E01");
  assert.equal(out.officialHierarchy.papers.length,0); mark("A16-E02");
  assert.deepEqual(out.officialHierarchy.papers,f.input.papers); mark("A16-E03");
});

test("A17 — preserve conflicting source versions without supersession or latest-date-wins (E01-E04)", () => {
  const {out}=output("A17");
  assert.equal(out.sourceVersions.length,2); mark("A17-E01");
  assert.equal(out.supersessionEdges.length,0); mark("A17-E02");
  assert.ok(out.diagnostics.some(x=>x.code==="SCHEME_VERSION_CONFLICT")); mark("A17-E03");
  assert.equal(out.conflictResolution.latestDateWins,false); mark("A17-E04");
});

test("A09-A17 semantic oracle predicate mapping is complete for 31 requirements", () => {
  const ids=Array.from(executed).sort();
  const expectedIds=oracle.cases.filter(x=>/^A(09|1[0-7])$/.test(x.id)).flatMap(x=>x.expected.expectedCountsOrRelations.map(a=>a.assertionId)).sort();
  assert.equal(expectedIds.length,31);
  assert.deepEqual(ids,expectedIds);
});
