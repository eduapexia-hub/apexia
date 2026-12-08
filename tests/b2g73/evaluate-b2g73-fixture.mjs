/**
 * B2G-7.3 test-only pure reference adapter.
 * NOT a production schema, canonical normalizer, or consumer integration.
 * No IO, clock, random IDs, network, database, or mutation.
 */
const RESULT_VERSION = "b2g73-test-result/0";
const POLICY_VERSION = "b2g73-test-policy/0";

const arrays = [
  "events", "cycles", "sourceEvidenceLinks", "authorityRoleLinks",
  "schemeVersions", "stages", "papers", "subjects", "officialItems",
  "namespaceRecords", "legacyFamilyRows", "legacyRelations"
];

const clone = value => JSON.parse(JSON.stringify(value));
const stable = value => JSON.stringify(value);

function diagnostic(code, severity, entityType, entityId, claimScope, explanation) {
  return { code, severity, entityType, entityId: entityId ?? null, claimScope: claimScope ?? null, explanation };
}

function detectLineageCycle(edges) {
  const graph = new Map();
  for (const edge of edges ?? []) {
    if (!edge || !edge.fromId || !edge.toId) continue;
    const list = graph.get(edge.fromId) ?? [];
    list.push(edge.toId);
    graph.set(edge.fromId, list);
  }
  const visiting = new Set(), visited = new Set();
  function visit(id) {
    if (visiting.has(id)) return true;
    if (visited.has(id)) return false;
    visiting.add(id);
    for (const next of graph.get(id) ?? []) if (visit(next)) return true;
    visiting.delete(id); visited.add(id); return false;
  }
  for (const id of graph.keys()) if (visit(id)) return true;
  return false;
}

export function evaluateB2G73Fixture(input, options = {}) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return { contractVersion: RESULT_VERSION, outcome: "REJECTED", diagnostics: [diagnostic("INPUT_INVALID","ERROR","Fixture",null,null,"Expected a fixture input object.") ] };
  }
  const policyVersion = options.policyVersion ?? POLICY_VERSION;
  if (policyVersion !== POLICY_VERSION) {
    return { contractVersion: RESULT_VERSION, outcome: "REJECTED", diagnostics: [diagnostic("POLICY_VERSION_UNSUPPORTED","ERROR","Fixture",null,null,"Unsupported test policy version.") ] };
  }
  const explicitCrosswalks = Array.isArray(options.explicitNamespaceCrosswalks) ? clone(options.explicitNamespaceCrosswalks) : [];
  const diagnostics = [];
  const cycles = clone(input.cycles ?? []);
  const events = clone(input.events ?? []);
  const eventIds = new Set(events.map(x => x.id).filter(Boolean));
  const routeIds = new Set((input.routes ?? []).map(x => x.id).filter(Boolean));
  const verifiedCycleIds = [];
  const excludedCandidateIds = [];

  for (const cycle of cycles) {
    if (!cycle.id || !cycle.routeId || !routeIds.has(cycle.routeId)) {
      diagnostics.push(diagnostic("CYCLE_ROUTE_UNRESOLVED","REVIEW_REQUIRED","Cycle",cycle.id,null,"Cycle has no resolvable route; retain but exclude from verified denominator."));
      excludedCandidateIds.push(cycle.id ?? null);
      continue;
    }
    if (cycle.eventId && !eventIds.has(cycle.eventId)) {
      diagnostics.push(diagnostic("EVENT_IDENTITY_UNPROVEN","REVIEW_REQUIRED","Cycle",cycle.id,"event-link","Event reference is unresolved; no inferred event identity."));
    }
    if (cycle.identityStatus === "VERIFIED" && (!cycle.eventId || eventIds.has(cycle.eventId))) verifiedCycleIds.push(cycle.id);
    else excludedCandidateIds.push(cycle.id);
  }

  for (const link of input.sourceEvidenceLinks ?? []) {
    if (!link.sourceVersionId && !link.sourceLocatorId) {
      diagnostics.push(diagnostic("SOURCE_VERSION_CONFLICT","REVIEW_REQUIRED","SourceEvidenceLink",link.id,link.claimScope ?? null,"Evidence link lacks a source version or explicitly limited locator."));
    }
    if (!Array.isArray(link.evidenceSpanIds) || link.evidenceSpanIds.length === 0) {
      diagnostics.push(diagnostic("SOURCE_SPAN_MISSING","REVIEW_REQUIRED","SourceEvidenceLink",link.id,link.claimScope ?? null,"Claim has no linked evidence span; do not extend its claim scope."));
    }
  }

  if (detectLineageCycle(input.lineageEdges ?? [])) {
    diagnostics.push(diagnostic("LINEAGE_CYCLE","ERROR","Lineage",null,"supersession","Cyclic lineage is rejected; no partial lineage is accepted."));
  }

  const result = {
    contractVersion: RESULT_VERSION,
    outcome: diagnostics.some(d => d.severity === "ERROR") ? "REJECTED" :
      diagnostics.length ? "REVIEW_REQUIRED" : "ACCEPTED",
    events,
    cycles,
    sourceEvidenceLinks: clone(input.sourceEvidenceLinks ?? []),
    authorityRoleLinks: clone(input.authorityRoleLinks ?? []),
    officialHierarchy: {
      schemeVersions: clone(input.schemeVersions ?? []),
      stages: clone(input.stages ?? []),
      papers: clone(input.papers ?? []),
      subjects: clone(input.subjects ?? []),
      officialItems: clone(input.officialItems ?? [])
    },
    namespaceCrosswalks: explicitCrosswalks,
    denominator: { verifiedCycleIds, excludedCandidateIds },
    legacyProjection: {
      familyRows: clone(input.legacyFamilyRows ?? []),
      legacyRelations: clone(input.legacyRelations ?? [])
    },
    diagnostics
  };
  return result;
}

export const B2G73_TEST_POLICY_VERSION = POLICY_VERSION;
