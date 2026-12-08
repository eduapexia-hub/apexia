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

test("A18 — reconcile proven equal retained bytes only; preserve versions/locators and do not deduplicate unproven pair (E01-E05)", () => {
  const {f,out}=output("A18");
  const positive=out.artifactIdentityCandidates.find(x=>x.sourceVersionIds.includes("syn-a18-version-a") && x.sourceVersionIds.includes("syn-a18-version-b"));
  assert.ok(positive); assert.equal(out.artifactIdentityCandidates.length,1); mark("A18-E01");
  assert.equal(positive.sourceVersionIds.length,2); mark("A18-E02");
  assert.equal(out.sourceLocators.filter(x=>positive.sourceVersionIds.includes(x.sourceVersionId)).length,2); mark("A18-E03");
  const negative=f.input.sourceStates.find(x=>x.byteIdentityStatus==="NOT_PROVEN");
  assert.equal(negative.artifactPair.length,2);
  assert.equal(out.sourceArtifacts.filter(x=>negative.artifactPair.includes(x.id)).length,2); mark("A18-E04");
  assert.ok(!out.artifactIdentityCandidates.some(x=>x.sourceVersionIds.some(id=>negative.artifactPair.includes(f.input.sourceVersions.find(v=>v.id===id)?.id))));
  assert.equal(negative.requiredDisposition,"DO_NOT_DEDUPLICATE"); mark("A18-E05");
});

test("A19 — source inspection coverage remains partial and never claims completeness (E01-E04)", () => {
  const {out}=output("A19");
  assert.equal(out.sourceCoverage.inspected,8); mark("A19-E01");
  assert.equal(out.sourceCoverage.expected,10); mark("A19-E02");
  assert.equal(out.sourceCoverage.status,"PARTIAL"); mark("A19-E03");
  assert.equal(out.sourceCoverage.completeSourceClaim,false); mark("A19-E04");
});

test("A20 — preserve NOT_PUBLISHED, NOT_LOCATED and INACCESSIBLE as separate states (E01-E02)", () => {
  const {f,out}=output("A20");
  const expectedStates=["INACCESSIBLE","NOT_LOCATED","NOT_PUBLISHED"];
  const states=out.sourceStates.map(x=>x.sourceState).sort();
  assert.deepEqual(states,expectedStates); mark("A20-E01");
  assert.deepEqual(out.sourceStates,f.input.sourceStates);
  assert.equal(new Set(states).size,3); mark("A20-E02");
});

test("A21 — identical literal identifiers remain in three namespaces without crosswalk (E01-E03)", () => {
  const {f,out}=output("A21");
  assert.equal(out.namespaceRecords.length,3); mark("A21-E01");
  assert.deepEqual(out.namespaceRecords.map(x=>x.id),["cycle-42","cycle-42","cycle-42"]);
  assert.deepEqual(new Set(out.namespaceRecords.map(x=>x.namespace)),new Set(["JOBS","LIFE_ENGINE","PHASE15"])); mark("A21-E02");
  assert.equal(out.namespaceCrosswalks.length,0); mark("A21-E03");
});

test("A22 — retain study requirement mapping without asserting official compulsory or coverage status (E01-E03)", () => {
  const {f,out}=output("A22");
  assert.deepEqual(out.studyRequirementMap,f.input.studyRequirementMappings);
  assert.equal(out.studyRequirementMap[0].priority,"must");
  assert.equal(out.studyRequirementMap[0].coverage,"full"); mark("A22-E01");
  assert.equal(out.officialCompulsoryClaim,false); mark("A22-E02");
  assert.equal(out.officialCoverageClaim,false); mark("A22-E03");
});

test("A23 — preserve editorial lesson mapping without creating an official item (E01-E02)", () => {
  const {f,out}=output("A23");
  assert.deepEqual(out.editorialLessonMappings,f.input.lessonMappings); mark("A23-E01");
  assert.equal(out.officialItemsCreatedFromMapping.length,0);
  assert.equal(out.officialHierarchy.officialItems.length,0); mark("A23-E02");
});

test("A24 — issuer and four explicit role edges remain distinct capacities (E01-E02)", () => {
  const {f,out}=output("A24");
  assert.equal(out.authorityRoleCapacity.length,5); mark("A24-E01");
  assert.deepEqual(new Set(out.authorityRoleCapacity.map(x=>x.role)),new Set(["ISSUER","EMPLOYER","EXAM_CONDUCTING_BODY","APPOINTING_AUTHORITY","NOTICE_PUBLISHER"]));
  assert.equal(out.authorityRoleCapacity.filter(x=>x.source==="EXPLICIT_AUTHORITY_ROLE_LINK").length,4);
  assert.equal(out.authorityRoleCapacity.filter(x=>x.source==="EVENT_ISSUER_FIELD").length,1);
  assert.deepEqual(out.authorityRoleLinks,f.input.authorityRoleLinks); mark("A24-E02");
});

test("A18-A24 semantic oracle predicate mapping is complete for 21 requirements", () => {
  const ids=Array.from(executed).sort();
  const expectedIds=oracle.cases.filter(x=>/^A(18|19|2[0-4])$/.test(x.id)).flatMap(x=>x.expected.expectedCountsOrRelations.map(a=>a.assertionId)).sort();
  assert.equal(expectedIds.length,21);
  assert.deepEqual(ids,expectedIds);
});
