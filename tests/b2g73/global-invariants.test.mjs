import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { evaluateB2G73Fixture, B2G73_TEST_POLICY_VERSION } from "./evaluate-b2g73-fixture.mjs";

const fixturePath = new URL("../../docs/b2g/B2G-7.3_STRUCTURED_SYNTHETIC_FIXTURES_DRAFT_SESSION319_2026-12-07.json", import.meta.url);
const oraclePath = new URL("../../docs/b2g/B2G-7.3_MACHINE_READABLE_EXPECTED_OUTPUT_ORACLE_SESSION325_2026-12-08.json", import.meta.url);
const fixtures = JSON.parse(await readFile(fixturePath, "utf8"));
const oracle = JSON.parse(await readFile(oraclePath, "utf8"));
const invariantNames = oracle.globalAssertions;
const byId = id => fixtures.fixtures.find(x => x.id === id);
const diagnostic = (out, code) => out.diagnostics.some(x => x.code === code);
function expectRef(out, value, target, code) {
  if (value && !target.has(value)) assert.ok(diagnostic(out,code), "unresolved reference "+value+" lacks "+code);
}

test("GLOBAL-01 — input is deeply unchanged by evaluation", () => {
  for (const fixture of fixtures.fixtures) {
    const before=JSON.stringify(fixture.input);
    evaluateB2G73Fixture(fixture.input);
    assert.equal(JSON.stringify(fixture.input),before,fixture.id+" input mutation");
  }
  assert.equal(invariantNames[0],"input deep-equal before and after evaluation");
});

test("GLOBAL-02 — every typed reference resolves or has its explicit negative diagnostic", () => {
  for (const fixture of fixtures.fixtures) {
    const i=fixture.input, out=evaluateB2G73Fixture(i);
    const ids=key=>new Set((i[key]??[]).map(x=>x.id));
    const authorities=ids("authorities"), posts=ids("posts"), routes=ids("routes"), events=ids("events");
    const artifacts=ids("sourceArtifacts"), versions=ids("sourceVersions"), locators=ids("sourceLocators");
    const spans=ids("evidenceSpans"), links=ids("sourceEvidenceLinks"), cycles=ids("cycles");
    const schemes=ids("schemeVersions"), stages=ids("stages"), papers=ids("papers"), officialItems=ids("officialItems"), topics=ids("editorialTopics");
    for(const x of i.routes??[]){expectRef(out,x.authorityId,authorities,"ROUTE_AUTHORITY_UNRESOLVED");expectRef(out,x.postId,posts,"ROUTE_POST_UNRESOLVED");expectRef(out,x.employerId,authorities,"ROUTE_EMPLOYER_UNRESOLVED");}
    for(const x of i.events??[]){expectRef(out,x.issuerAuthorityId,authorities,"EVENT_ISSUER_UNRESOLVED");for(const id of x.evidenceLinkIds??[])expectRef(out,id,links,"EVENT_EVIDENCE_LINK_UNRESOLVED");}
    for(const x of i.cycles??[]){expectRef(out,x.routeId,routes,"CYCLE_ROUTE_UNRESOLVED");expectRef(out,x.sourceId,artifacts,"CYCLE_SOURCE_UNRESOLVED");expectRef(out,x.eventId,events,"EVENT_IDENTITY_UNPROVEN");}
    for(const x of i.sourceVersions??[])expectRef(out,x.artifactId,artifacts,"ARTIFACT_VERSION_UNRESOLVED");
    for(const x of i.sourceLocators??[]){expectRef(out,x.sourceVersionId,versions,"LOCATOR_VERSION_UNRESOLVED");expectRef(out,x.sourceArtifactId,artifacts,"LOCATOR_ARTIFACT_UNRESOLVED");}
    for(const x of i.evidenceSpans??[])expectRef(out,x.sourceVersionId,versions,"SPAN_VERSION_UNRESOLVED");
    for(const x of i.sourceEvidenceLinks??[]){
      expectRef(out,x.targetType==="CYCLE"?x.targetId:null,cycles,"LINK_TARGET_UNRESOLVED");
      expectRef(out,x.targetType==="RECRUITMENT_EVENT"?x.targetId:null,events,"LINK_TARGET_UNRESOLVED");
      expectRef(out,x.sourceVersionId,versions,"LINK_VERSION_UNRESOLVED");
      expectRef(out,x.sourceLocatorId,locators,"LINK_LOCATOR_UNRESOLVED");
      for(const id of x.evidenceSpanIds??[])expectRef(out,id,spans,"LINK_SPAN_UNRESOLVED");
    }
    for(const x of i.authorityRoleLinks??[]){expectRef(out,x.eventId,events,"ROLE_EVENT_UNRESOLVED");expectRef(out,x.authorityId,authorities,"ROLE_AUTHORITY_UNRESOLVED");expectRef(out,x.sourceEvidenceLinkId,links,"ROLE_EVIDENCE_UNRESOLVED");}
    for(const x of i.schemeVersions??[]){expectRef(out,x.cycleId,cycles,"SCHEME_CYCLE_UNRESOLVED");expectRef(out,x.routeId,routes,"SCHEME_ROUTE_UNRESOLVED");expectRef(out,x.sourceVersionId,versions,"SCHEME_SOURCE_VERSION_UNRESOLVED");expectRef(out,x.supersedesId,schemes,"SCHEME_SUPERSEDES_UNRESOLVED");}
    for(const x of i.stages??[])expectRef(out,x.cycleId,cycles,"STAGE_CYCLE_UNRESOLVED");
    for(const x of i.papers??[])expectRef(out,x.stageId,stages,"PAPER_STAGE_UNRESOLVED");
    for(const x of i.subjects??[])if(x.parentType==="STAGE")expectRef(out,x.parentId,stages,"SUBJECT_PARENT_UNRESOLVED");else if(x.parentType==="PAPER")expectRef(out,x.parentId,papers,"SUBJECT_PARENT_UNRESOLVED");
    for(const x of i.officialItems??[]){expectRef(out,x.sourceVersionId,versions,"OFFICIAL_ITEM_SOURCE_UNRESOLVED");expectRef(out,x.schemeVersionId,schemes,"OFFICIAL_ITEM_SCHEME_UNRESOLVED");expectRef(out,x.stageId,stages,"OFFICIAL_ITEM_STAGE_UNRESOLVED");if(x.parentType==="STAGE")expectRef(out,x.parentId,stages,"OFFICIAL_ITEM_PARENT_UNRESOLVED");else if(x.parentType==="PAPER")expectRef(out,x.parentId,papers,"OFFICIAL_ITEM_PARENT_UNRESOLVED");}
    for(const x of i.studyRequirementMappings??[])for(const id of x.officialEvidenceLinkIds??[])expectRef(out,id,links,"STUDY_MAP_EVIDENCE_UNRESOLVED");
    for(const x of i.lessonMappings??[]){expectRef(out,x.topicId,topics,"LESSON_TOPIC_UNRESOLVED");expectRef(out,x.officialItemId,officialItems,"LESSON_OFFICIAL_ITEM_UNRESOLVED");}
    for(const x of i.lineageEdges??[]){expectRef(out,x.fromId??x.from,versions,"LINEAGE_FROM_UNRESOLVED");expectRef(out,x.toId??x.to,versions,"LINEAGE_TO_UNRESOLVED");}
  }
  assert.equal(invariantNames[1],"all references resolve except explicit expected negative diagnostics");
});

test("GLOBAL-03 — events are never merged or synthesized without exact originating-ad evidence", () => {
  for(const f of fixtures.fixtures){const out=evaluateB2G73Fixture(f.input);assert.deepEqual(out.events,f.input.events,f.id+" event identity/order changed");assert.equal(new Set(out.events.map(x=>x.id)).size,out.events.length,f.id+" duplicate event IDs");}
  assert.equal(invariantNames[2],"no event merge absent exact common originating-ad evidence");
});

test("GLOBAL-04 — cycles remain route-specific and carry zero or one explicit event reference", () => {
  for(const f of fixtures.fixtures){const out=evaluateB2G73Fixture(f.input);assert.deepEqual(out.cycles,f.input.cycles,f.id+" cycle identity/route changed");for(const c of out.cycles){assert.equal(typeof c.routeId,"string",f.id+" cycle route missing");assert.ok(c.eventId===null||c.eventId===undefined||out.events.some(e=>e.id===c.eventId),f.id+" cycle event is not an explicit single event");}}
  assert.equal(invariantNames[3],"cycle remains route-specific and has zero/one optional event");
});

test("GLOBAL-05 — source role, claim scope and evidence-span bindings do not leak", () => {
  for(const f of fixtures.fixtures){const out=evaluateB2G73Fixture(f.input);assert.deepEqual(out.sourceEvidenceLinks,f.input.sourceEvidenceLinks,f.id+" source evidence role/scope/span changed");assert.deepEqual(out.authorityRoleLinks,f.input.authorityRoleLinks,f.id+" authority role evidence changed");for(const link of out.sourceEvidenceLinks){const source=out.sourceVersions.find(v=>v.id===link.sourceVersionId);for(const spanId of link.evidenceSpanIds??[]){const span=out.evidenceSpans.find(x=>x.id===spanId);if(span&&source&&span.sourceVersionId!==source.id)assert.ok(diagnostic(out,"LINK_SPAN_VERSION_MISMATCH"));}}}
  assert.equal(invariantNames[4],"source role/claim scope/span do not leak");
});

test("GLOBAL-06 — namespace equality never creates an implicit crosswalk", () => {
  for(const f of fixtures.fixtures){const out=evaluateB2G73Fixture(f.input);assert.deepEqual(out.namespaceCrosswalks,[],f.id+" implicit namespace crosswalk");}
  assert.equal(invariantNames[5],"namespace equality never creates crosswalk");
});

test("GLOBAL-07 — official hierarchy is explicit; editorial mappings create no official nodes", () => {
  for(const f of fixtures.fixtures){const out=evaluateB2G73Fixture(f.input);for(const key of ["schemeVersions","stages","papers","subjects","officialItems"])assert.deepEqual(out.officialHierarchy[key],f.input[key]??[],f.id+" invented or changed "+key);assert.deepEqual(out.officialItemsCreatedFromMapping,[],f.id+" editorial mapping created official item");}
  assert.equal(invariantNames[6],"official hierarchy requires explicit source-backed facts; editorial mappings create no official nodes");
});

test("GLOBAL-08 — variable-depth parentage is preserved only when explicitly supplied", () => {
  for(const f of fixtures.fixtures){const out=evaluateB2G73Fixture(f.input);for(const key of ["stages","papers","subjects","officialItems"])assert.deepEqual(out.officialHierarchy[key],f.input[key]??[],f.id+" parentage changed in "+key);}
  assert.equal(invariantNames[7],"variable-depth parentage source-explicit only");
});

test("GLOBAL-09 — contradictory and unavailable source states remain distinct", () => {
  for(const f of fixtures.fixtures){const out=evaluateB2G73Fixture(f.input);assert.deepEqual(out.sourceStates,f.input.sourceStates??[],f.id+" source states collapsed or changed");}
  const a20=evaluateB2G73Fixture(byId("A20").input);
  assert.equal(new Set(a20.sourceStates.map(x=>x.sourceState)).size,3);
  assert.equal(invariantNames[8],"contradictory/unavailable states remain distinct");
});

test("GLOBAL-10 — verified denominator contains only adjudicated, routed, source-backed cycles", () => {
  for(const f of fixtures.fixtures){
    const out=evaluateB2G73Fixture(f.input);
    const routes=new Set((f.input.routes??[]).map(x=>x.id)), artifacts=new Set((f.input.sourceArtifacts??[]).map(x=>x.id)), events=new Set((f.input.events??[]).map(x=>x.id));
    const expected=(f.input.cycles??[]).filter(c=>c.identityStatus==="VERIFIED"&&routes.has(c.routeId)&&c.sourceId&&artifacts.has(c.sourceId)&&(!c.eventId||events.has(c.eventId))).map(c=>c.id);
    assert.deepEqual(out.denominator.verifiedCycleIds,expected,f.id+" verified denominator includes unsupported cycle");
  }
  assert.equal(invariantNames[9],"verified denominator includes only in-scope adjudicated evidence-backed cycles");
});

test("GLOBAL-11 — legacy Jobs projection is byte-structurally unchanged", () => {
  for(const f of fixtures.fixtures){const out=evaluateB2G73Fixture(f.input);assert.deepEqual(out.legacyProjection.familyRows,f.input.legacyFamilyRows??[],f.id+" legacy family projection changed");assert.deepEqual(out.legacyProjection.legacyRelations,f.input.legacyRelations??[],f.id+" legacy relation projection changed");}
  assert.equal(invariantNames[10],"legacy Jobs projection remains unchanged");
});

test("GLOBAL-12 — fixed-option repeated evaluations yield byte-equivalent canonical JSON", () => {
  const options={policyVersion:B2G73_TEST_POLICY_VERSION,explicitNamespaceCrosswalks:[]};
  for(const f of fixtures.fixtures){const first=JSON.stringify(evaluateB2G73Fixture(f.input,options));const second=JSON.stringify(evaluateB2G73Fixture(f.input,options));assert.equal(first,second,f.id+" output is nondeterministic");}
  assert.equal(invariantNames[11],"two fixed-option runs yield byte-equivalent canonical JSON");
});

test("global invariant inventory is exactly the 12 canonical oracle assertions", () => {
  assert.equal(invariantNames.length,12);
  assert.equal(new Set(invariantNames).size,12);
});
