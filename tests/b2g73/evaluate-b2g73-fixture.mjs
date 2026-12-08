/**
 * B2G-7.3 test-only pure reference adapter.
 * NOT a production schema, canonical normalizer, or consumer integration.
 * No IO, clock, random IDs, network, database, or mutation.
 */
const RESULT_VERSION = "b2g73-test-result/0";
const POLICY_VERSION = "b2g73-test-policy/0";

const clone = value => JSON.parse(JSON.stringify(value));
function diagnostic(code, severity, entityType, entityId, claimScope, explanation) {
  return { code, severity, entityType, entityId: entityId ?? null, claimScope: claimScope ?? null, explanation };
}
function detectLineageCycle(edges) {
  const graph = new Map();
  for (const edge of edges ?? []) {
    const fromId = edge?.fromId ?? edge?.from;
    const toId = edge?.toId ?? edge?.to;
    if (!fromId || !toId) continue;
    const list = graph.get(fromId) ?? [];
    list.push(toId); graph.set(fromId, list);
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
function indexById(rows, type, diagnostics) {
  const index = new Map();
  for (const row of rows ?? []) {
    if (!row || typeof row.id !== "string" || !row.id) {
      diagnostics.push(diagnostic("ENTITY_ID_MISSING","ERROR",type,null,null,"Entity requires a non-empty string id."));
      continue;
    }
    if (index.has(row.id)) diagnostics.push(diagnostic("ENTITY_ID_DUPLICATE","ERROR",type,row.id,null,"Duplicate identity in one entity collection."));
    else index.set(row.id,row);
  }
  return index;
}
function requireReference(index, id, code, type, entityId, diagnostics, explanation) {
  if (id && !index.has(id)) diagnostics.push(diagnostic(code,"REVIEW_REQUIRED",type,entityId,null,explanation));
}
export function evaluateB2G73Fixture(input, options = {}) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return { contractVersion: RESULT_VERSION, outcome: "REJECTED", diagnostics: [diagnostic("INPUT_INVALID","ERROR","Fixture",null,null,"Expected a fixture input object.")] };
  }
  if ((options.policyVersion ?? POLICY_VERSION) !== POLICY_VERSION) {
    return { contractVersion: RESULT_VERSION, outcome: "REJECTED", diagnostics: [diagnostic("POLICY_VERSION_UNSUPPORTED","ERROR","Fixture",null,null,"Unsupported test policy version.")] };
  }
  const diagnostics = [];
  const events = clone(input.events ?? []), cycles = clone(input.cycles ?? []);
  const routes = indexById(input.routes ?? [],"Route",diagnostics);
  const eventIndex = indexById(events,"RecruitmentEvent",diagnostics);
  const cycleIndex = indexById(cycles,"RecruitmentCycle",diagnostics);
  const artifactIndex = indexById(input.sourceArtifacts ?? [],"SourceArtifact",diagnostics);
  const versionIndex = indexById(input.sourceVersions ?? [],"SourceVersion",diagnostics);
  const locatorIndex = indexById(input.sourceLocators ?? [],"SourceLocator",diagnostics);
  const spanIndex = indexById(input.evidenceSpans ?? [],"EvidenceSpan",diagnostics);
  const links = clone(input.sourceEvidenceLinks ?? []);
  const linkIndex = indexById(links,"SourceEvidenceLink",diagnostics);
  const verifiedCycleIds = [], excludedCandidateIds = [];

  const authorityIndex = indexById(input.authorities ?? [],"Authority",diagnostics);
  const postIndex = indexById(input.posts ?? [],"Post",diagnostics);
  const routeIndex = routes;
  const schemeVersionIndex = indexById(input.schemeVersions ?? [],"SchemeVersion",diagnostics);
  const stageIndex = indexById(input.stages ?? [],"Stage",diagnostics);
  const paperIndex = indexById(input.papers ?? [],"Paper",diagnostics);
  const editorialTopicIndex = indexById(input.editorialTopics ?? [],"EditorialTopic",diagnostics);
  const officialItemIndex = indexById(input.officialItems ?? [],"OfficialItem",diagnostics);
  for (const route of routeIndex.values()) {
    requireReference(authorityIndex,route.authorityId,"ROUTE_AUTHORITY_UNRESOLVED","Route",route.id,diagnostics,"Route authority must resolve.");
    requireReference(postIndex,route.postId,"ROUTE_POST_UNRESOLVED","Route",route.id,diagnostics,"Route post must resolve.");
    requireReference(authorityIndex,route.employerId,"ROUTE_EMPLOYER_UNRESOLVED","Route",route.id,diagnostics,"Route employer must resolve.");
  }
  for (const event of eventIndex.values()) requireReference(authorityIndex,event.issuerAuthorityId,"EVENT_ISSUER_UNRESOLVED","RecruitmentEvent",event.id,diagnostics,"Event issuer authority must resolve.");
  for (const version of versionIndex.values()) requireReference(artifactIndex,version.artifactId,"ARTIFACT_VERSION_UNRESOLVED","SourceVersion",version.id,diagnostics,"SourceVersion must point to its own retained SourceArtifact.");
  for (const span of spanIndex.values()) requireReference(versionIndex,span.sourceVersionId,"SPAN_VERSION_UNRESOLVED","EvidenceSpan",span.id,diagnostics,"EvidenceSpan cannot be borrowed from another or missing SourceVersion.");
  for (const locator of locatorIndex.values()) {
    requireReference(versionIndex,locator.sourceVersionId,"LOCATOR_VERSION_UNRESOLVED","SourceLocator",locator.id,diagnostics,"SourceLocator version must resolve.");
    requireReference(artifactIndex,locator.sourceArtifactId,"LOCATOR_ARTIFACT_UNRESOLVED","SourceLocator",locator.id,diagnostics,"SourceLocator artifact must resolve when supplied.");
  }
  for (const scheme of schemeVersionIndex.values()) {
    requireReference(cycleIndex,scheme.cycleId,"SCHEME_CYCLE_UNRESOLVED","SchemeVersion",scheme.id,diagnostics,"Scheme version cycle must resolve.");
    requireReference(routeIndex,scheme.routeId,"SCHEME_ROUTE_UNRESOLVED","SchemeVersion",scheme.id,diagnostics,"Scheme version route must resolve when supplied.");
    requireReference(versionIndex,scheme.sourceVersionId,"SCHEME_SOURCE_VERSION_UNRESOLVED","SchemeVersion",scheme.id,diagnostics,"Scheme version source must resolve when supplied.");
    requireReference(schemeVersionIndex,scheme.supersedesId,"SCHEME_SUPERSEDES_UNRESOLVED","SchemeVersion",scheme.id,diagnostics,"Superseded scheme version must resolve when supplied.");
  }
  for (const stage of input.stages ?? []) requireReference(cycleIndex,stage.cycleId,"STAGE_CYCLE_UNRESOLVED","Stage",stage.id,diagnostics,"Stage cycle must resolve when supplied.");
  for (const paper of input.papers ?? []) requireReference(stageIndex,paper.stageId,"PAPER_STAGE_UNRESOLVED","Paper",paper.id,diagnostics,"Paper parent stage must resolve.");
  for (const subject of input.subjects ?? []) {
    const parentIndex = subject.parentType === "STAGE" ? stageIndex : subject.parentType === "PAPER" ? paperIndex : null;
    if (parentIndex) requireReference(parentIndex,subject.parentId,"SUBJECT_PARENT_UNRESOLVED","Subject",subject.id,diagnostics,"Subject's explicit parent must resolve.");
  }
  for (const item of input.officialItems ?? []) {
    requireReference(schemeVersionIndex,item.schemeVersionId,"OFFICIAL_ITEM_SCHEME_UNRESOLVED","OfficialItem",item.id,diagnostics,"Official item scheme version must resolve when supplied.");
    requireReference(stageIndex,item.stageId,"OFFICIAL_ITEM_STAGE_UNRESOLVED","OfficialItem",item.id,diagnostics,"Official item stage must resolve when supplied.");
    const parentIndex = item.parentType === "STAGE" ? stageIndex : item.parentType === "PAPER" ? paperIndex : null;
    if (parentIndex) requireReference(parentIndex,item.parentId,"OFFICIAL_ITEM_PARENT_UNRESOLVED","OfficialItem",item.id,diagnostics,"Official item explicit parent must resolve.");
  }
  for (const mapping of input.studyRequirementMappings ?? []) for (const linkId of mapping.officialEvidenceLinkIds ?? []) {
    requireReference(linkIndex,linkId,"STUDY_MAP_EVIDENCE_UNRESOLVED","StudyRequirementMap",mapping.id,diagnostics,"Study requirement evidence link must resolve.");
  }
  for (const mapping of input.lessonMappings ?? []) {
    requireReference(editorialTopicIndex,mapping.topicId,"LESSON_TOPIC_UNRESOLVED","LessonMapping",mapping.id,diagnostics,"Editorial topic mapping target must resolve.");
    requireReference(officialItemIndex,mapping.officialItemId,"LESSON_OFFICIAL_ITEM_UNRESOLVED","LessonMapping",mapping.id,diagnostics,"Official item mapping target must resolve when supplied.");
  }
  for (const edge of input.lineageEdges ?? []) {
    requireReference(versionIndex,edge.fromId ?? edge.from,"LINEAGE_FROM_UNRESOLVED","Lineage",edge.id,diagnostics,"Lineage source version must resolve.");
    requireReference(versionIndex,edge.toId ?? edge.to,"LINEAGE_TO_UNRESOLVED","Lineage",edge.id,diagnostics,"Lineage target version must resolve.");
  }

  for (const event of eventIndex.values()) for (const linkId of event.evidenceLinkIds ?? []) {
    requireReference(linkIndex,linkId,"EVENT_EVIDENCE_LINK_UNRESOLVED","RecruitmentEvent",event.id,diagnostics,"Event evidence link must resolve explicitly.");
  }
  for (const cycle of cycles) {
    if (!cycle.id || !cycle.routeId || !routes.has(cycle.routeId)) {
      diagnostics.push(diagnostic("CYCLE_ROUTE_UNRESOLVED","REVIEW_REQUIRED","RecruitmentCycle",cycle.id,null,"Cycle has no resolvable route; retain but exclude from verified denominator."));
      excludedCandidateIds.push(cycle.id ?? null); continue;
    }
    if (cycle.sourceId) requireReference(artifactIndex,cycle.sourceId,"CYCLE_SOURCE_UNRESOLVED","RecruitmentCycle",cycle.id,diagnostics,"Cycle source artifact must resolve.");
    else diagnostics.push(diagnostic("CYCLE_SOURCE_UNRESOLVED","REVIEW_REQUIRED","RecruitmentCycle",cycle.id,null,"Cycle lacks a source artifact; exclude from verified denominator."));
    if (cycle.eventId) requireReference(eventIndex,cycle.eventId,"EVENT_IDENTITY_UNPROVEN","RecruitmentCycle",cycle.id,diagnostics,"Cycle event reference is unresolved; do not infer event identity.");
    const sourceResolved = Boolean(cycle.sourceId && artifactIndex.has(cycle.sourceId));
    if (cycle.identityStatus === "VERIFIED" && sourceResolved && (!cycle.eventId || eventIndex.has(cycle.eventId))) verifiedCycleIds.push(cycle.id);
    else excludedCandidateIds.push(cycle.id);
  }

  for (const link of links) {
    if (link.targetType === "CYCLE") requireReference(cycleIndex,link.targetId,"LINK_TARGET_UNRESOLVED","SourceEvidenceLink",link.id,diagnostics,"Evidence link cycle target must resolve.");
    if (link.targetType === "RECRUITMENT_EVENT") requireReference(eventIndex,link.targetId,"LINK_TARGET_UNRESOLVED","SourceEvidenceLink",link.id,diagnostics,"Evidence link event target must resolve.");
    requireReference(versionIndex,link.sourceVersionId,"LINK_VERSION_UNRESOLVED","SourceEvidenceLink",link.id,diagnostics,"Evidence link source version must resolve.");
    requireReference(locatorIndex,link.sourceLocatorId,"LINK_LOCATOR_UNRESOLVED","SourceEvidenceLink",link.id,diagnostics,"Evidence link locator must resolve.");
    for (const spanId of link.evidenceSpanIds ?? []) {
      requireReference(spanIndex,spanId,"LINK_SPAN_UNRESOLVED","SourceEvidenceLink",link.id,diagnostics,"Evidence span must resolve to its declared version; do not transfer evidence across versions.");
      const span = spanIndex.get(spanId);
      if (span && link.sourceVersionId && span.sourceVersionId !== link.sourceVersionId) {
        diagnostics.push(diagnostic("LINK_SPAN_VERSION_MISMATCH","ERROR","SourceEvidenceLink",link.id,link.claimScope ?? null,"Evidence span belongs to a different SourceVersion; cross-version evidence transfer is prohibited."));
      }
    }
    const locator = locatorIndex.get(link.sourceLocatorId);
    if (locator && link.sourceVersionId && locator.sourceVersionId !== link.sourceVersionId) {
      diagnostics.push(diagnostic("LINK_LOCATOR_VERSION_MISMATCH","ERROR","SourceEvidenceLink",link.id,link.claimScope ?? null,"Locator belongs to a different SourceVersion; cross-version locator transfer is prohibited."));
    }
    if (!link.sourceVersionId && !link.sourceLocatorId) diagnostics.push(diagnostic("SOURCE_VERSION_CONFLICT","REVIEW_REQUIRED","SourceEvidenceLink",link.id,link.claimScope ?? null,"Evidence link lacks a source version or explicitly limited locator."));
    if (!Array.isArray(link.evidenceSpanIds) || link.evidenceSpanIds.length === 0) diagnostics.push(diagnostic("SOURCE_SPAN_MISSING","REVIEW_REQUIRED","SourceEvidenceLink",link.id,link.claimScope ?? null,"Claim has no linked evidence span; do not extend its claim scope."));
  }
  for (const item of input.officialItems ?? []) {
    if (item.sourceVersionId && !versionIndex.has(item.sourceVersionId)) {
      diagnostics.push(diagnostic("OFFICIAL_ITEM_SOURCE_UNRESOLVED","REVIEW_REQUIRED","OfficialItem",item.id,null,"Official item source version is unresolved; retain as unverified and non-publishable."));
    }
  }
  const conflictingSchemeVersions = (input.schemeVersions ?? []).filter(x => x.status === "CONFLICTING_EVIDENCE");
  if (conflictingSchemeVersions.length > 1 || (input.sourceStates ?? []).some(x => x.state === "UNRESOLVED_CONFLICT")) {
    diagnostics.push(diagnostic("SCHEME_VERSION_CONFLICT","REVIEW_REQUIRED","SchemeVersion",null,"scheme","Conflicting scheme evidence is retained; latest-date-wins is prohibited."));
  }
  for (const roleLink of input.authorityRoleLinks ?? []) {
    requireReference(linkIndex,roleLink.sourceEvidenceLinkId,"ROLE_EVIDENCE_UNRESOLVED","AuthorityRoleLink",roleLink.id,diagnostics,"Authority-role claim must reference source evidence explicitly.");
  }
  if (events.length > 0 && (input.routes ?? []).length === 0 && cycles.length === 0) {
    for (const event of events) diagnostics.push(diagnostic("ROUTE_IDENTITY_UNRESOLVED","REVIEW_REQUIRED","RecruitmentEvent",event.id,"route","Event identity is retained, but no route is established by the supplied evidence."));
  }
  if (detectLineageCycle(input.lineageEdges ?? [])) diagnostics.push(diagnostic("LINEAGE_CYCLE","ERROR","Lineage",null,"supersession","Cyclic lineage is rejected; no partial lineage is accepted."));

  const explicitCrosswalks = Array.isArray(options.explicitNamespaceCrosswalks) ? clone(options.explicitNamespaceCrosswalks) : [];
  const sourceArtifacts = clone(input.sourceArtifacts ?? []);
  const sourceVersions = clone(input.sourceVersions ?? []);
  const sourceLocators = clone(input.sourceLocators ?? []);
  const retainedHashGroups = new Map();
  for (const version of sourceVersions) {
    if (version.retainedBytes === true && typeof version.sha256 === "string" && /^[a-fA-F0-9]{64}$/.test(version.sha256)) {
      const key = version.sha256.toLowerCase();
      const group = retainedHashGroups.get(key) ?? [];
      group.push(version.id); retainedHashGroups.set(key,group);
    }
  }
  const artifactIdentityCandidates = [...retainedHashGroups.entries()]
    .filter(([,ids])=>ids.length>1)
    .map(([sha256,sourceVersionIds])=>({sha256,sourceVersionIds,disposition:"RECONCILE_ARTIFACT_IDENTITY_ONLY_PRESERVE_VERSIONS_LOCATORS"}));
  const lineageCycle = detectLineageCycle(input.lineageEdges ?? []);
  const result = {
    contractVersion: RESULT_VERSION,
    outcome: lineageCycle || diagnostics.some(d=>d.severity==="ERROR") ? "REJECTED" : diagnostics.length ? "REVIEW_REQUIRED" : "ACCEPTED",
    events, cycles, routes:clone(input.routes ?? []), posts:clone(input.posts ?? []), authorities:clone(input.authorities ?? []),
    sourceArtifacts, sourceVersions, sourceLocators, evidenceSpans:clone(input.evidenceSpans ?? []), sourceEvidenceLinks: links,
    authorityRoleLinks: clone(input.authorityRoleLinks ?? []),
    officialHierarchy: { schemeVersions:clone(input.schemeVersions ?? []), stages:clone(input.stages ?? []), papers:clone(input.papers ?? []), subjects:clone(input.subjects ?? []), officialItems:clone(input.officialItems ?? []) },
    exams: clone(input.exams ?? []),
    lifeRules: clone(input.lifeRules ?? []),
    applicationWindows: clone(input.applicationWindows ?? []),
    studyRequirementMappings: clone(input.studyRequirementMappings ?? []),
    lessonMappings: clone(input.lessonMappings ?? []),
    scopeCandidates: clone(input.scopeCandidates ?? []),
    namespaceRecords: clone(input.namespaceRecords ?? []),
    sourceStates: clone(input.sourceStates ?? []),
    editorialTopics: clone(input.editorialTopics ?? []),
    sourceCoverage: (() => {
      const state = (input.sourceStates ?? []).find(x => Number.isInteger(x.listedCount) || Number.isInteger(x.inspectedCount));
      const listed = state?.listedCount ?? (input.sourceLocators ?? []).length;
      const inspected = state?.inspectedCount ?? (input.sourceLocators ?? []).filter(x => x.inspectionStatus === "INSPECTED").length;
      const status = state?.coverageStatus ?? (inspected < listed ? "PARTIAL" : "COMPLETE");
      return { inspected, expected: listed, status, completeSourceClaim: status === "COMPLETE" && inspected === listed };
    })(),
    studyRequirementMap: clone(input.studyRequirementMappings ?? []),
    officialCompulsoryClaim: false,
    officialCoverageClaim: false,
    editorialLessonMappings: clone(input.lessonMappings ?? []),
    lessonMappings: clone(input.lessonMappings ?? []),
    translations: clone((input.lessonMappings ?? []).filter(x => x.displayTranslation !== undefined).map(x => ({mappingId:x.id,officialItemId:x.officialItemId ?? null,displayTranslation:x.displayTranslation,translationLanguage:x.translationLanguage,classification:x.classification}))),
    originalScriptItems: clone((input.officialItems ?? []).filter(x => x.sourceLanguage || x.exactWording !== undefined).map(x => ({id:x.id,originalScriptVerbatim:x.exactWording,sourceLanguage:x.sourceLanguage,evidenceKind:x.evidenceKind}))),
    officialItemsCreatedFromMapping: [],
    scopeReviewCandidates: clone((input.scopeCandidates ?? []).map(x => ({...x,status:"REVIEW_REQUIRED"}))),
    unlocatedClaims: clone((input.sourceEvidenceLinks ?? []).filter(x => !x.sourceLocatorId && (!Array.isArray(x.evidenceSpanIds) || x.evidenceSpanIds.length===0)).map(x => ({linkId:x.id,status:"UNLOCATED"}))),
    authorityRoleCapacity: clone([
      ...(events.flatMap(event => event.issuerAuthorityId ? [{eventId:event.id,authorityId:event.issuerAuthorityId,role:"ISSUER",source:"EVENT_ISSUER_FIELD"}] : [])),
      ...(input.authorityRoleLinks ?? []).map(link => ({eventId:link.eventId,authorityId:link.authorityId,role:link.role,source:"EXPLICIT_AUTHORITY_ROLE_LINK"}))
    ]),
    jobsCycles: clone((input.namespaceRecords ?? []).filter(x => x.namespace === "JOBS")),
    phase15Cycles: clone((input.namespaceRecords ?? []).filter(x => x.namespace === "PHASE15")),
    selectionFacts: clone((input.officialItems ?? []).filter(x => x.itemKind === "SELECTION_STAGE")),
    topics: clone((input.officialItems ?? []).filter(x => x.itemKind === "TOPIC" || x.parentType === "PAPER")),
    conflictResolution: { unresolved: conflictingSchemeVersions.length > 1 || (input.sourceStates ?? []).some(x => x.state === "UNRESOLVED_CONFLICT"), latestDateWins: false },
    namespaceCrosswalks: explicitCrosswalks, artifactIdentityCandidates,
    acceptedLineageEdges: lineageCycle ? [] : clone(input.lineageEdges ?? []),
    supersessionEdges: lineageCycle ? [] : clone(input.lineageEdges ?? []),
    denominator: { verifiedCycleIds, excludedCandidateIds: [...excludedCandidateIds, ...(input.scopeCandidates ?? []).filter(x=>x.verifiedDenominatorEligible===false).map(x=>x.id)] },
    legacyProjection: { familyRows:clone(input.legacyFamilyRows ?? []), legacyRelations:clone(input.legacyRelations ?? []) },
    diagnostics
  };
  return result;
}
export const B2G73_TEST_POLICY_VERSION = POLICY_VERSION;
