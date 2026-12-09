// B2G-1 — focused exam source and cycle-authority contract regression tests.
import assert from "node:assert/strict";
import {
  EXAM_AUTHORITY_ROLES,
  EXAM_AUTHORITY_ROLE_LABELS,
  isHttpsSource,
  isVerifiedExamCycle,
  isVerifiedCycleAuthority,
  renderFamilyExamSource,
  renderDataCoverageDisclosure,
} from "../_gen/exam-contract.mjs";

assert.equal(EXAM_AUTHORITY_ROLES.length, 11);
assert.equal(new Set(EXAM_AUTHORITY_ROLES).size, 11);
for (const role of EXAM_AUTHORITY_ROLES) assert.ok(EXAM_AUTHORITY_ROLE_LABELS[role], `label for ${role}`);

assert.equal(isHttpsSource("https://example.gov.in/notice.pdf"), true);
assert.equal(isHttpsSource("http://example.gov.in/notice.pdf"), false);
assert.equal(isHttpsSource("javascript:alert(1)"), false);

const verifiedCycle = {
  cycle_id: "example-2026",
  exam_slug: "example-exam",
  cycle_label: "Example 2026",
  cycle_type: "recruitment",
  source_url: "https://example.gov.in/notice.pdf",
  evidence_grade: "primary_exact",
  scope_note: "Exact first-party notice for this cycle",
  verification_status: "verified",
};
assert.equal(isVerifiedExamCycle(verifiedCycle), true);
assert.equal(isVerifiedExamCycle({ ...verifiedCycle, evidence_grade: "primary_framework" }), false);
assert.equal(isVerifiedExamCycle({ ...verifiedCycle, source_url: null }), false);

const verifiedEdge = {
  cycle_id: "example-2026",
  authority_slug: "example-authority",
  role: "exam_conducting_body",
  source_url: "https://example.gov.in/notice.pdf",
  evidence_grade: "primary_exact",
  scope_note: "Notice expressly assigns examination conduct",
  verification_status: "verified",
};
assert.equal(isVerifiedCycleAuthority(verifiedEdge, verifiedCycle), true);
assert.equal(isVerifiedCycleAuthority({ ...verifiedEdge, role: "conducting" }, verifiedCycle), false);
assert.equal(isVerifiedCycleAuthority({ ...verifiedEdge, evidence_grade: "primary_framework" }, verifiedCycle), false);
assert.equal(isVerifiedCycleAuthority(verifiedEdge, { ...verifiedCycle, verification_status: "review_required" }), false);
assert.equal(isVerifiedCycleAuthority(verifiedEdge, null), false);

const nullSource = renderFamilyExamSource(null, () => "unexpected-link");
assert.match(nullSource, /No family-level official examination source is recorded/);
assert.doesNotMatch(nullSource, /unexpected-link/);
const linkedSource = renderFamilyExamSource("https://example.gov.in/exam-index", (url, label) => `LINK:${label}:${url}`);
assert.match(linkedSource, /Official examination source/);
assert.match(linkedSource, /https:\/\/example\.gov\.in\/exam-index/);

const coverageDisclosure = renderDataCoverageDisclosure({
  examCount: 35,
  familySourceCount: 0,
  postCount: 348,
  postSourceCount: 12,
  legacyAssociationCount: 59,
  verifiedCycleRoleCount: 20,
});
assert.match(coverageDisclosure, /0 of 35 exam families/);
assert.match(coverageDisclosure, /12 of 348 posts have an HTTPS source link recorded; 336 do not/);
assert.match(coverageDisclosure, /20 verified cycle-scoped authority roles are recorded/);
assert.match(coverageDisclosure, /59 legacy exam-authority associations remain for compatibility/);
assert.match(coverageDisclosure, /do not establish conducting or recruiting roles/);
assert.throws(() => renderDataCoverageDisclosure({
  examCount: 1, familySourceCount: 2, postCount: 1, postSourceCount: 0,
  legacyAssociationCount: 0, verifiedCycleRoleCount: 0,
}), RangeError);

console.log("B2G-1 exam source and cycle-authority contract: PASS");
