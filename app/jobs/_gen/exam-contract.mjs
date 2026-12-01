// B2G-1 additive, cycle-scoped authority contract helpers.
// Legacy relations.exam_authority remains compatibility-only until exact rows are migrated.
export const EXAM_AUTHORITY_ROLES = Object.freeze([
  "exam_conducting_body",
  "recruiting_authority",
  "appointing_authority",
  "employer",
  "issuing_department",
  "selection_committee",
  "application_portal",
  "oversight_regulator",
  "successor_finalising_authority",
  "notice_publisher",
  "historical_authority",
]);

export const EXAM_AUTHORITY_ROLE_LABELS = Object.freeze({
  exam_conducting_body: "Exam-conducting body",
  recruiting_authority: "Recruiting authority",
  appointing_authority: "Appointing authority",
  employer: "Employer",
  issuing_department: "Issuing department",
  selection_committee: "Selection committee",
  application_portal: "Application portal",
  oversight_regulator: "Oversight regulator",
  successor_finalising_authority: "Successor / finalising authority",
  notice_publisher: "Notice publisher",
  historical_authority: "Historical authority",
});

export const EXAM_EVIDENCE_GRADES = Object.freeze([
  "primary_exact",
  "primary_framework",
  "secondary_lead",
  "unverified",
]);

export const EXAM_VERIFICATION_STATUSES = Object.freeze([
  "verified",
  "review_required",
  "unverified",
  "contradicted",
]);

export function isHttpsSource(value) {
  return typeof value === "string" && /^https:\/\//i.test(value);
}

export function isVerifiedExamCycle(cycle) {
  return Boolean(cycle &&
    cycle.verification_status === "verified" &&
    cycle.evidence_grade === "primary_exact" &&
    isHttpsSource(cycle.source_url) &&
    typeof cycle.scope_note === "string" && cycle.scope_note.trim());
}

export function isVerifiedCycleAuthority(edge, cycle) {
  return Boolean(edge &&
    EXAM_AUTHORITY_ROLES.includes(edge.role) &&
    edge.verification_status === "verified" &&
    edge.evidence_grade === "primary_exact" &&
    isHttpsSource(edge.source_url) &&
    typeof edge.scope_note === "string" && edge.scope_note.trim() &&
    isVerifiedExamCycle(cycle));
}

export function renderFamilyExamSource(sourceUrl, officialLink) {
  if (isHttpsSource(sourceUrl)) {
    return `<p>${officialLink(sourceUrl, "Official examination source")}</p>`;
  }
  return '<p class="jb-sub">No family-level official examination source is recorded. Cycle-specific notices are listed separately below.</p>';
}


// Accurate, snapshot-derived public disclosures; source links do not verify unrelated fields.
export function renderDataCoverageDisclosure({
  examCount,
  familySourceCount,
  postCount,
  postSourceCount,
  legacyAssociationCount,
  verifiedCycleRoleCount,
}) {
  const counts = [examCount, familySourceCount, postCount, postSourceCount, legacyAssociationCount, verifiedCycleRoleCount];
  if (!counts.every((value) => Number.isSafeInteger(value) && value >= 0) ||
      familySourceCount > examCount || postSourceCount > postCount) {
    throw new RangeError("Invalid data-coverage disclosure counts");
  }
  return [
    `<li>${familySourceCount} of ${examCount} exam families have a family-level HTTPS source link recorded. Cycle-specific sources are tracked separately.</li>`,
    `<li>${postSourceCount} of ${postCount} posts have an HTTPS source link recorded; ${postCount - postSourceCount} do not.</li>`,
    `<li>${verifiedCycleRoleCount} verified cycle-scoped authority roles are recorded. ${legacyAssociationCount} legacy exam-authority associations remain for compatibility and do not establish conducting or recruiting roles.</li>`,
  ].join("\\n");
}
