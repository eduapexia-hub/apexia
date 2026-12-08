import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { evaluateB2G73Fixture } from "./evaluate-b2g73-fixture.mjs";

const fixturePath = new URL("../../docs/b2g/B2G-7.3_STRUCTURED_SYNTHETIC_FIXTURES_DRAFT_SESSION319_2026-12-07.json", import.meta.url);
const oraclePath = new URL("../../docs/b2g/B2G-7.3_MACHINE_READABLE_EXPECTED_OUTPUT_ORACLE_SESSION325_2026-12-08.json", import.meta.url);
const fixtures = JSON.parse(await readFile(fixturePath, "utf8"));
const oracle = JSON.parse(await readFile(oraclePath, "utf8"));

test("pinned test inputs are synthetic-only, 30 unique A01-A30 cases and oracle assertions", () => {
  assert.equal(fixtures.syntheticOnly, true);
  assert.equal(fixtures.fixtures.length, 30);
  assert.deepEqual(fixtures.fixtures.map(x => x.id), Array.from({length:30}, (_,i)=>"A"+String(i+1).padStart(2,"0")));
  assert.equal(oracle.syntheticOnly, true);
  assert.equal(oracle.cases.length, 30);
  assert.equal(new Set(oracle.cases.flatMap(x=>x.expected.expectedCountsOrRelations.map(a=>a.assertionId))).size,
    oracle.cases.reduce((n,x)=>n+x.expected.expectedCountsOrRelations.length,0));
});

test("all cases evaluate without throwing, retain route-specific cycles, and are deterministic", () => {
  for (const fixture of fixtures.fixtures) {
    const before = JSON.stringify(fixture.input);
    const first = evaluateB2G73Fixture(fixture.input);
    const second = evaluateB2G73Fixture(fixture.input);
    assert.equal(JSON.stringify(fixture.input), before, fixture.id+" input mutated");
    assert.deepEqual(first, second, fixture.id+" nondeterministic");
    assert.equal(first.contractVersion, "b2g73-test-result/0");
    assert.deepEqual(first.cycles.map(x=>x.id), fixture.input.cycles.map(x=>x.id), fixture.id+" cycle identity/order changed");
    assert.deepEqual(first.events.map(x=>x.id), fixture.input.events.map(x=>x.id), fixture.id+" event identity/order changed");
    assert.deepEqual(first.namespaceCrosswalks, [], fixture.id+" inferred crosswalk");
    assert.deepEqual(first.legacyProjection.familyRows, fixture.input.legacyFamilyRows, fixture.id+" legacy rows changed");
    assert.deepEqual(first.legacyProjection.legacyRelations, fixture.input.legacyRelations ?? [], fixture.id+" legacy relations changed");
    assert.deepEqual(first.sourceArtifacts, fixture.input.sourceArtifacts, fixture.id+" source artifact identities changed");
    assert.deepEqual(first.sourceVersions, fixture.input.sourceVersions, fixture.id+" source version identities changed");
    assert.deepEqual(first.sourceLocators, fixture.input.sourceLocators, fixture.id+" source locator identities changed");
    assert.deepEqual(first.evidenceSpans, fixture.input.evidenceSpans, fixture.id+" evidence span identities changed");
    assert.deepEqual(first.sourceEvidenceLinks, fixture.input.sourceEvidenceLinks, fixture.id+" source evidence links changed");
    assert.deepEqual(first.authorityRoleLinks, fixture.input.authorityRoleLinks, fixture.id+" authority-role links changed");
    for (const key of ["schemeVersions","stages","papers","subjects","officialItems"]) {
      assert.deepEqual(first.officialHierarchy[key], fixture.input[key], fixture.id+" "+key+" changed");
    }
  }
});

test("unresolved route/cycle candidates are excluded from verified denominator", () => {
  const input = { routes: [], cycles: [{id:"cy-1",routeId:"missing-route",identityStatus:"VERIFIED"}], events:[] };
  const output = evaluateB2G73Fixture(input);
  assert.deepEqual(output.denominator.verifiedCycleIds, []);
  assert.deepEqual(output.denominator.excludedCandidateIds, ["cy-1"]);
  assert.ok(output.diagnostics.some(x=>x.code==="CYCLE_ROUTE_UNRESOLVED"));
});

test("namespace crosswalks are opt-in and explicitly supplied mappings are preserved", () => {
  const input = { namespaceRecords:[{namespace:"jobs",id:"same"},{namespace:"life",id:"same"}] };
  assert.deepEqual(evaluateB2G73Fixture(input).namespaceCrosswalks, []);
  const mapping = [{sourceNamespace:"jobs",sourceId:"same",targetNamespace:"life",targetId:"same",mappingStatus:"REVIEW_REQUIRED"}];
  assert.deepEqual(evaluateB2G73Fixture(input,{explicitNamespaceCrosswalks:mapping}).namespaceCrosswalks,mapping);
});

test("cyclic lineage fails closed", () => {
  const output = evaluateB2G73Fixture({lineageEdges:[{fromId:"a",toId:"b"},{fromId:"b",toId:"a"}]});
  assert.equal(output.outcome,"REJECTED");
  assert.ok(output.diagnostics.some(x=>x.code==="LINEAGE_CYCLE" && x.severity==="ERROR"));
});

test("invalid input and unsupported policy reject deterministically", () => {
  assert.equal(evaluateB2G73Fixture(null).outcome,"REJECTED");
  assert.equal(evaluateB2G73Fixture({}, {policyVersion:"future/unsupported"}).outcome,"REJECTED");
});

test("A18 equal retained hashes reconcile artifact identity only, retaining version and locator records", () => {
  const fixture=fixtures.fixtures.find(x=>x.id==="A18");
  const out=evaluateB2G73Fixture(fixture.input);
  assert.equal(out.artifactIdentityCandidates.length,1);
  assert.equal(out.artifactIdentityCandidates[0].sourceVersionIds.length,2);
  assert.equal(out.artifactIdentityCandidates[0].disposition,"RECONCILE_ARTIFACT_IDENTITY_ONLY_PRESERVE_VERSIONS_LOCATORS");
  assert.equal(out.sourceVersions.length,fixture.input.sourceVersions.length);
  assert.equal(out.sourceLocators.length,fixture.input.sourceLocators.length);
  const negative=fixture.input.sourceStates.find(x=>x.byteIdentityStatus==="NOT_PROVEN");
  assert.equal(negative.requiredDisposition,"DO_NOT_DEDUPLICATE");
});

test("A27 custody-only version receives no locator or span from another version", () => {
  const fixture=fixtures.fixtures.find(x=>x.id==="A27");
  const out=evaluateB2G73Fixture(fixture.input);
  const custody=out.sourceVersions.find(x=>x.id==="syn-a27-version");
  assert.equal(custody.retainedBytes,true);
  assert.equal(out.sourceLocators.some(x=>x.sourceVersionId===custody.id),false);
  assert.equal(out.evidenceSpans.some(x=>x.sourceVersionId===custody.id),false);
  assert.equal(out.sourceEvidenceLinks.find(x=>x.id==="syn-a27-link").sourceVersionId,"syn-ver-syn-a27-version");
});

test("A29 rejects cyclic lineage and preserves three distinct version/locator/span identities", () => {
  const fixture=fixtures.fixtures.find(x=>x.id==="A29");
  const out=evaluateB2G73Fixture(fixture.input);
  assert.equal(out.outcome,"REJECTED");
  assert.ok(out.diagnostics.some(x=>x.code==="LINEAGE_CYCLE"));
  assert.deepEqual(out.acceptedLineageEdges, []);
  assert.equal(out.sourceVersions.length,3);
  assert.equal(out.sourceLocators.length,3);
  assert.equal(out.evidenceSpans.length,3);
  for(const version of out.sourceVersions){
    assert.ok(out.sourceLocators.some(x=>x.sourceVersionId===version.id));
    assert.ok(out.evidenceSpans.some(x=>x.sourceVersionId===version.id));
  }
});

test("source evidence link span/version references are checked, not transferred", () => {
  const input={
    sourceArtifacts:[{id:"art",synthetic:true}],
    sourceVersions:[{id:"v1",artifactId:"art",synthetic:true},{id:"v2",artifactId:"art",synthetic:true}],
    sourceLocators:[{id:"loc-v1",sourceVersionId:"v1",synthetic:true}],
    evidenceSpans:[{id:"span-v2",sourceVersionId:"v2",synthetic:true}],
    sourceEvidenceLinks:[{id:"link-v1",sourceVersionId:"v1",sourceLocatorId:"loc-v1",evidenceSpanIds:["span-v2"],claimScope:"synthetic-scope",synthetic:true}]
  };
  const out=evaluateB2G73Fixture(input);
  assert.ok(out.diagnostics.some(x=>x.code==="LINK_SPAN_VERSION_MISMATCH" && x.entityId==="link-v1"));
});

test("oracle assertion IDs are unique and fully inventoried without claiming execution", () => {
  const ids=oracle.cases.flatMap(x=>x.expected.expectedCountsOrRelations.map(a=>a.assertionId));
  assert.equal(ids.length,97);
  assert.equal(new Set(ids).size,97);
  assert.equal(oracle.cases.length,30);
});

test("all 30 synthetic fixtures retain their declared case identity and disposition", () => {
  for(const fixture of fixtures.fixtures){
    assert.equal(fixture.synthetic,true,fixture.id+" fixture not marked synthetic");
    const oracleCase=oracle.cases.find(x=>x.id===fixture.id);
    assert.ok(oracleCase,fixture.id+" missing oracle case");
    assert.equal(oracleCase.expected.disposition,fixture.expectedDisposition,fixture.id+" disposition mismatch");
    assert.equal(oracleCase.expected.syntheticOnly,true,fixture.id+" oracle not synthetic-only");
  }
});


test("A05 oracle counts four cycle-scoped evidence links, excluding the event-identity link", () => {
  const fixture=fixtures.fixtures.find(x=>x.id==="A05");
  const cycleLinks=fixture.input.sourceEvidenceLinks.filter(x=>x.targetType==="CYCLE");
  assert.equal(cycleLinks.length,4);
  assert.equal(fixture.input.sourceEvidenceLinks.length,5);
  assert.equal(oracle.cases.find(x=>x.id==="A05").expected.expectedCountsOrRelations.find(x=>x.assertionId==="A05-E01").requirement,"cycle-targeted sourceEvidenceLinks.count=4");
});

test("A24 oracle counts the event issuer plus four separate authority role links", () => {
  const fixture=fixtures.fixtures.find(x=>x.id==="A24");
  const event=fixture.input.events[0];
  const roleLinks=fixture.input.authorityRoleLinks;
  const roleCapacities=new Set(["ISSUER",...roleLinks.map(x=>x.role)]);
  assert.equal(roleLinks.length,4);
  assert.equal(roleCapacities.size,5);
  assert.equal(event.issuerAuthorityId,"syn-a24-issuer");
  assert.equal(oracle.cases.find(x=>x.id==="A24").expected.expectedCountsOrRelations.find(x=>x.assertionId==="A24-E01").requirement,"event issuer plus authorityRoleLinks.count=5 distinct role capacities");
});
