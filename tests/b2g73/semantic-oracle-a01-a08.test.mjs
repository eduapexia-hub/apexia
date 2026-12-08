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
function unique(values) { return new Set(values).size; }

test("A01 — preserve seven route-specific cycles without inventing an event (E01-E03)", () => {
  const {out}=output("A01");
  assert.equal(out.cycles.length,7); mark("A01-E01");
  assert.equal(out.events.length,0); mark("A01-E02");
  assert.equal(unique(out.cycles.map(x=>x.routeId)),7); mark("A01-E03");
});

test("A02 — one evidenced event may group three distinct route cycles (E01-E04)", () => {
  const {out}=output("A02");
  assert.equal(out.events.length,1); mark("A02-E01");
  assert.equal(out.cycles.length,3); mark("A02-E02");
  assert.equal(unique(out.cycles.map(x=>x.routeId)),3); mark("A02-E03");
  assert.ok(out.cycles.every(x=>x.eventId===out.events[0].id)); mark("A02-E04");
});

test("A03 — distinct originating advertisements remain distinct cycles (E01-E03)", () => {
  const {f,out}=output("A03");
  assert.equal(out.cycles.length,2); mark("A03-E01");
  const originIds=new Set(out.cycles.map(x=>x.sourceId).filter(id=>f.input.sourceArtifacts.some(a=>a.id===id && a.kind==="ORIGINATING_ADVERTISEMENT")));
  assert.equal(originIds.size,2); mark("A03-E02");
  assert.deepEqual(out.cycles.map(x=>x.id),f.input.cycles.map(x=>x.id));
  assert.equal(unique(out.cycles.map(x=>x.id)),2); mark("A03-E03");
});

test("A04 — year-specific cycles remain separate (E01-E02)", () => {
  const {out}=output("A04");
  assert.equal(out.cycles.length,2); mark("A04-E01");
  assert.equal(unique(out.cycles.map(x=>x.year)),2); mark("A04-E02");
});

test("A05 — role evidence links remain scoped; downstream memo cannot prove scheme/syllabus (E01-E03)", () => {
  const {out}=output("A05");
  const cycleLinks=out.sourceEvidenceLinks.filter(x=>x.targetType==="CYCLE");
  assert.equal(cycleLinks.length,4); mark("A05-E01");
  assert.ok(cycleLinks.every(x=>typeof x.sourceRole==="string" && x.sourceRole.length>0 && typeof x.claimScope==="string" && x.claimScope.length>0)); mark("A05-E02");
  const memo=cycleLinks.find(x=>x.sourceRole==="DOWNSTREAM_PROCESS_NOTICE");
  assert.ok(memo && !/scheme|syllabus/i.test(memo.claimScope)); mark("A05-E03");
});

test("A06 — scheme versions and official items remain attached to their own cycles (E01-E04)", () => {
  const {out}=output("A06");
  assert.equal(out.events.length,1); mark("A06-E01");
  assert.equal(out.cycles.length,2); mark("A06-E02");
  const cycles=new Set(out.cycles.map(x=>x.id));
  assert.ok(out.officialHierarchy.schemeVersions.every(x=>cycles.has(x.cycleId)));
  assert.ok(out.officialHierarchy.officialItems.every(item=>out.officialHierarchy.schemeVersions.some(s=>s.id===item.schemeVersionId && s.cycleId===item.cycleId || s.id===item.schemeVersionId && cycles.has(s.cycleId))));
  mark("A06-E03");
  const itemCycles=out.officialHierarchy.officialItems.map(item=>out.officialHierarchy.schemeVersions.find(s=>s.id===item.schemeVersionId)?.cycleId);
  assert.deepEqual(new Set(itemCycles),new Set(out.cycles.map(x=>x.id))); mark("A06-E04");
});

test("A07 — event identity is retained while unresolved route identity is excluded (E01-E03)", () => {
  const {out}=output("A07");
  assert.equal(out.events.length,1); mark("A07-E01");
  assert.equal(out.denominator.verifiedCycleIds.length,0); mark("A07-E02");
  assert.ok(out.diagnostics.some(x=>x.code==="ROUTE_IDENTITY_UNRESOLVED")); mark("A07-E03");
});

test("A08 — shared portal index does not merge distinct originating events (E01-E02)", () => {
  const {f,out}=output("A08");
  assert.equal(out.events.length,2); mark("A08-E01");
  assert.equal(unique(out.events.map(x=>x.id)),2);
  assert.equal(unique(out.events.map(x=>x.originatingIdentifierVerbatim)),2);
  assert.ok(f.input.sourceArtifacts.some(x=>x.kind==="PORTAL_INDEX"));
  mark("A08-E02");
});

test("A01-A08 semantic oracle predicate mapping is complete for 24 requirements", () => {
  const ids=Array.from(executed).sort();
  const expectedIds=oracle.cases.filter(x=>/^A0[1-8]$/.test(x.id)).flatMap(x=>x.expected.expectedCountsOrRelations.map(a=>a.assertionId)).sort();
  assert.equal(expectedIds.length,24);
  assert.deepEqual(ids,expectedIds);
});
