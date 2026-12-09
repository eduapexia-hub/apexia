#!/usr/bin/env node
// B2G-9.1 deterministic, read-only reconciliation evidence integrity gate.
// This validates exact source snapshots, legacy compatibility parity and the approved additive cycle manifest.
// It does NOT prove source truth beyond the cited evidence, PDF-body authenticity,
// runtime behaviour, or independent semantic acceptance.
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";

const root = process.cwd();
const read = (p) => fs.readFileSync(path.join(root, p));
const json = (p) => JSON.parse(read(p).toString("utf8"));
const sha1Blob = (buffer) => createHash("sha1")
  .update(Buffer.concat([Buffer.from(`blob ${buffer.length}\0`), buffer]))
  .digest("hex");
const fail = (message) => { throw new Error(`B2G-9.1 reconciliation FAIL: ${message}`); };
const assert = (condition, message) => { if (!condition) fail(message); };

function parseCsv(input, name) {
  const text = input.toString("utf8");
  const rows = [];
  let row = [], value = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') { value += '"'; i++; }
      else if (ch === '"') quoted = false;
      else value += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ",") { row.push(value); value = ""; }
    else if (ch === "\n") { row.push(value); rows.push(row); row = []; value = ""; }
    else if (ch !== "\r") value += ch;
  }
  if (quoted) fail(`${name}: unterminated quoted CSV field`);
  if (row.length || value) { row.push(value); rows.push(row); }
  assert(rows.length >= 2, `${name}: header/data rows missing`);
  const width = rows[0].length;
  assert(width > 0, `${name}: empty header`);
  rows.forEach((r, i) => assert(r.length === width, `${name}: row ${i + 1} has ${r.length} columns, expected ${width}`));
  const headers = rows[0];
  assert(new Set(headers).size === headers.length, `${name}: duplicate header`);
  return { headers, records: rows.slice(1).map((r) => Object.fromEntries(headers.map((h, i) => [h, r[i]]))) };
}
const csv = (p) => parseCsv(read(p), p);
const unique = (items) => new Set(items).size === items.length;
const pair = (a, b) => `${a}| ${b}`.replace("| ", "|");

const sourceFiles = {
  authorities: ["public/data/jobs/authorities.json", "49b08381ec2af26409c3714860d9a094c4295b2d"],
  posts: ["public/data/jobs/posts.json", "bd99acaf4fae5c03b448df3c0c6951c5c90119df"],
  exams: ["public/data/jobs/exams.json", "5bf9c33877578fe0a68d1574d2ffad488296071b"],
  relations: ["public/data/jobs/relations.json", "f02d0763f091fd7c3d6302ebb10b89a0ef5d0b17"],
  notices: ["public/data/jobs/notices.json", "406ce92b9b746565e20d445059361c0389318651"],
};
const observed = {};
for (const [key, [file, expected]] of Object.entries(sourceFiles)) {
  const actual = sha1Blob(read(file));
  assert(actual === expected, `${file}: Git blob SHA mismatch (${actual})`);
  observed[key] = actual;
}
const authorities = json(sourceFiles.authorities[0]);
const posts = json(sourceFiles.posts[0]);
const exams = json(sourceFiles.exams[0]);
const relations = json(sourceFiles.relations[0]);
const notices = json(sourceFiles.notices[0]);
assert(authorities.length === 268 && unique(authorities.map((x) => x.slug)), "authority population must be 268 unique slugs");
assert(posts.length === 348 && unique(posts.map((x) => x.slug)), "post population must be 348 unique slugs");
assert(exams.length === 35 && unique(exams.map((x) => x.slug)), "exam-family population must be 35 unique slugs");
assert(notices.length === 7, "notice population must be 7");
assert(relations.authority_post.length === 380, "authority_post denominator must be 380");
assert(relations.exam_post.length === 145, "exam_post denominator must be 145");
assert(relations.exam_authority.length === 59, "exam_authority denominator must be 59");
const legacyBaseline = json("docs/b2g/B2G-9.1_LEGACY_EXAM_AUTHORITY_PARITY_BASELINE_SESSION425_2026-12-09.json");
assert(legacyBaseline.baseline_id === "B2G9-1-SESSION425-LEGACY-EXAM-AUTHORITY-PARITY", "legacy parity baseline ID mismatch");
assert(JSON.stringify(relations.exam_authority) === JSON.stringify(legacyBaseline.exam_authority), "legacy exam_authority rows must remain byte-order/value identical to the approved baseline");
const currentMembership = exams.map((x) => ({ slug: x.slug, authority_slugs: x.authority_slugs }));
assert(JSON.stringify(currentMembership) === JSON.stringify(legacyBaseline.exams), "all 35 legacy exams.authority_slugs values must remain unchanged");
assert(relations.exam_cycles.length === 27, "approved additive exam_cycles denominator must be 27");
assert(relations.exam_cycle_authority.length === 27, "approved additive exam_cycle_authority denominator must be 27");
assert(Array.isArray(relations.authority_aliases) && relations.authority_aliases.length === 2, "approved authority alias crosswalk must contain two rows");
assert(relations.vacancy_post.length === 0, "vacancy_post must remain empty; no inferred joins");
assert(relations.notice_vacancy.length === 7, "notice_vacancy denominator must be 7");

const authoritySet = new Set(authorities.map((x) => x.slug));
const examSet = new Set(exams.map((x) => x.slug));
const postSet = new Set(posts.map((x) => x.slug));
for (const [name, rows, sources] of [
  ["authority_post", relations.authority_post, authoritySet],
  ["exam_post", relations.exam_post, examSet],
]) {
  const sourceKey = name === "authority_post" ? "authority_slug" : "exam_slug";
  const pairs = rows.map((x) => pair(x[sourceKey], x.post_slug));
  assert(unique(pairs), `${name}: duplicate source/post pair`);
  rows.forEach((x, i) => {
    assert(sources.has(x[sourceKey]), `${name}[${i}]: unresolved source ${x[sourceKey]}`);
    assert(postSet.has(x.post_slug), `${name}[${i}]: unresolved post ${x.post_slug}`);
  });
}

const structural = csv("docs/b2g/B2G-9.1_LEGACY_RELATION_EDGE_STRUCTURAL_RECONCILIATION_SESSION419_2026-12-09.csv");
assert(structural.records.length === 525 && structural.headers.length === 13, "structural audit must be 525 rows / 13 columns");
for (const r of structural.records) {
  const rows = r.relation_type === "authority_post" ? relations.authority_post : relations.exam_post;
  const i = Number(r.row_index_zero_based);
  const sourceKey = r.relation_type === "authority_post" ? "authority_slug" : "exam_slug";
  assert(Number.isInteger(i) && rows[i], `structural audit row index invalid: ${r.relation_type}/${r.row_index_zero_based}`);
  assert(rows[i][sourceKey] === r.source_slug && rows[i].post_slug === r.post_slug, `structural audit source mismatch at ${r.relation_type}/${i}`);
  assert(r.source_endpoint_status === "BOTH_ENDPOINTS_RESOLVE" && r.duplicate_pair_status === "UNIQUE_PAIR", `structural audit non-pass disposition at ${r.relation_type}/${i}`);
}
assert(structural.records.filter((x) => x.relation_type === "authority_post").length === 380, "structural authority_post denominator mismatch");
assert(structural.records.filter((x) => x.relation_type === "exam_post").length === 145, "structural exam_post denominator mismatch");

const semantic = csv("docs/b2g/B2G-9.1_LEGACY_RELATION_EDGE_SEMANTIC_RECONCILIATION_SESSION421_2026-12-09.csv");
assert(semantic.records.length === 525 && semantic.headers.length === 28, "semantic audit must be 525 rows / 28 columns");
for (const field of ["session424_source_status", "session424_first_party_locators", "session424_verified_scope", "session424_remaining_gap"]) assert(semantic.headers.includes(field), `semantic audit missing ${field}`);
const semanticKeys = semantic.records.map((x) => `${x.relation_type}|${x.row_index_zero_based}`);
assert(unique(semanticKeys), "semantic audit has duplicate relation/index keys");
for (const r of semantic.records) {
  const rows = r.relation_type === "authority_post" ? relations.authority_post : relations.exam_post;
  const i = Number(r.row_index_zero_based);
  const sourceKey = r.relation_type === "authority_post" ? "authority_slug" : "exam_slug";
  assert(rows[i] && rows[i][sourceKey] === r.source_slug && rows[i].post_slug === r.target_slug, `semantic audit source mismatch at ${r.relation_type}/${i}`);
}

const f07 = csv("docs/b2g/B2G-9.1_EXAM_AUTHORITY_EDGE_RECONCILIATION_BASELINE_SESSION394_2026-12-09.csv");
assert(f07.records.length === 59 && f07.headers.length === 132, "F07 crosswalk must be 59 rows / 132 columns");
for (const field of ["session424_source_status", "session424_first_party_locators", "session424_verified_scope", "session424_remaining_gap"]) assert(f07.headers.includes(field), `F07 crosswalk missing ${field}`);
assert(unique(f07.records.map((x) => x.ledger_edge_no)), "F07 edge numbers must be unique");
const canonicalEdges = new Map(relations.exam_authority.map((x) => [`${x.exam_slug}|${x.authority_slug}`, x.role]));
assert(f07.records.length === canonicalEdges.size, "F07/canonical exam_authority cardinality mismatch");
for (const r of f07.records) {
  const key = `${r.exam_slug}|${r.authority_slug}`;
  assert(canonicalEdges.has(key), `F07 edge missing from canonical export: ${key}`);
  assert(canonicalEdges.get(key) === r.current_public_role, `F07 role mismatch: ${key}`);
}
const unbound = f07.records.filter((x) => x.cycle_binding_status === "UNBOUND_TO_EXACT_CYCLE_OR_NOTICE").length;
assert(unbound === 37, `F07 exact-cycle/notice-unbound denominator changed unexpectedly: ${unbound}`);
const semanticSession424 = semantic.records.filter((x) => x.session424_source_status !== "NOT_REVIEWED_SESSION424").length;
assert(semanticSession424 === 86, `Session 424 semantic source-review count must be 86: ${semanticSession424}`);
const semanticSession425 = semantic.records.filter((x) => x.session425_source_status !== "NOT_REVIEWED_SESSION425").length;
assert(semanticSession425 === 61, `Session 425 semantic source-review count must be 61: ${semanticSession425}`);
const lowConfidence = semantic.records.filter((x) => x.confidence === "LOW");
assert(lowConfidence.length === 147, `LOW-confidence semantic denominator must remain 147: ${lowConfidence.length}`);
assert(lowConfidence.every((x) => x.session424_source_status !== "NOT_REVIEWED_SESSION424" || x.session425_source_status !== "NOT_REVIEWED_SESSION425"), "every LOW-confidence row must have Session 424 or 425 source review");
const lexicalOnly = semantic.records.filter((x) => x.semantic_status === "DECLARED_POST_TEXT_ALIGNMENT_ONLY");
assert(lexicalOnly.length === 95, `lexical-only semantic denominator must remain 95: ${lexicalOnly.length}`);
assert(lexicalOnly.every((x) => x.session424_source_status !== "NOT_REVIEWED_SESSION424" || x.session425_source_status !== "NOT_REVIEWED_SESSION425"), "all 95 lexical-only rows must have source review/disposition");
const f07Session424 = f07.records.filter((x) => x.session424_source_status !== "NOT_REVIEWED_SESSION424").length;
assert(f07Session424 === 32, `Session 424 F07 source-review count must be 32: ${f07Session424}`);
const f07Session425 = f07.records.filter((x) => x.session425_source_status !== "NOT_REVIEWED_SESSION425").length;
assert(f07Session425 === 10, `Session 425 F07 source-review count must be 10: ${f07Session425}`);
assert(f07.records.find((x) => x.ledger_edge_no === "30").session425_source_status === "KPS_WBSSC_ORIGINAL_ISSUER_AND_PSC_SUCCESSOR_TAKEOVER_VERIFIED", "KPS historic WBSSC-to-PSC handoff evidence missing");
assert(f07.records.find((x) => x.ledger_edge_no === "58").session425_source_status === "WBSSC_3RD_RLST_NT_2016_EXACT_POST_FAMILY_AND_LEGACY_HOST_VERIFIED", "3rd RLST NT 2016 exact post-family evidence missing");
assert(f07.records.find((x) => x.ledger_edge_no === "16").session424_source_status === "FORMFLIX_CONFIRMED_AS_ADMIT_CARD_PORTAL_NOT_CONDUCTING_AUTHORITY", "Formflix must be evidenced as an application/admit-card portal, not a conducting authority, for the bounded 2024 LDA cycle");
assert(f07.records.find((x) => x.ledger_edge_no === "7").session424_source_status === "EXACT_PSC_FIRE_OPERATOR_2018_CYCLE_REVERIFIED", "PSC Fire Operator 2018 source evidence missing");
assert(f07.records.find((x) => x.ledger_edge_no === "11").session424_source_status === "EXACT_PSC_FOREST_SERVICE_2018_CYCLE_REVERIFIED", "PSC Forest Service 2018 source evidence missing");
const cycleManifest = csv("docs/b2g/B2G-9.1_APPROVED_CYCLE_ROLE_MANIFEST_SESSION427_2026-12-09.csv");
assert(cycleManifest.records.length === 27 && cycleManifest.headers.length === 8, "approved cycle-role manifest must be 27 rows / 8 columns");
const cycleById = new Map(relations.exam_cycles.map((x) => [x.cycle_id, x]));
const roleByKey = new Map(relations.exam_cycle_authority.map((x) => [`${x.cycle_id}|${x.authority_slug}|${x.role}`, x]));
assert(unique(relations.exam_cycles.map((x) => x.cycle_id)), "approved cycle IDs must be unique");
for (const row of cycleManifest.records) {
  const cycle = cycleById.get(row.cycle_id);
  assert(cycle && cycle.exam_slug === row.exam_slug, `cycle manifest mismatch: ${row.cycle_id}`);
  assert(cycle.evidence_grade === row.evidence_grade && cycle.verification_status === row.verification_status, `cycle evidence disposition mismatch: ${row.cycle_id}`);
  assert((cycle.source_url ?? "") === row.source_url, `cycle source URL mismatch: ${row.cycle_id}`);
  const edge = roleByKey.get(`${row.cycle_id}|${row.authority_slug}|${row.role}`);
  assert(edge, `approved cycle role missing: ${row.cycle_id}/${row.authority_slug}/${row.role}`);
  assert(edge.evidence_grade === row.evidence_grade && edge.verification_status === row.verification_status, `cycle-role evidence disposition mismatch: ${row.cycle_id}`);
  assert((edge.source_url ?? "") === row.source_url, `cycle-role source URL mismatch: ${row.cycle_id}`);
}
assert(roleByKey.size === cycleManifest.records.length, "no unmanifested cycle-role edges may appear");
const approvedDisposition = csv("docs/b2g/B2G-9.1_APPROVED_35_ROW_IMPLEMENTATION_DISPOSITION_SESSION427_2026-12-09.csv");
assert(approvedDisposition.records.length === 35 && approvedDisposition.headers.length === 13, "approved F07 disposition must be 35 rows / 13 columns");
assert(unique(approvedDisposition.records.map((x) => x.ledger_edge_no)), "approved F07 disposition edge numbers must be unique");
assert(approvedDisposition.records.every((x) => x.owner_decision === "APPROVED_D-B2G-032" && x.legacy_v1_action === "PRESERVE_EXACTLY"), "approved disposition must be owner-approved and preserve v1 compatibility");
const aliasBySlug = new Map(relations.authority_aliases.map((x) => [x.alias_slug, x]));
assert(aliasBySlug.get("wbpsc-gov-in")?.canonical_authority_slug === "psc-wb-gov-in" && aliasBySlug.get("wbpsc-gov-in")?.verification_status === "verified", "PSC legacy domain alias crosswalk missing");
assert(aliasBySlug.get("old-westbengalssc-com")?.canonical_authority_slug === "westbengalssc-com" && aliasBySlug.get("old-westbengalssc-com")?.verification_status === "review_required", "WBSSC legacy host must remain review_required");
assert(relations.exam_cycle_authority.every((x) => !aliasBySlug.has(x.authority_slug)), "legacy aliases must not become active cycle-role endpoints");
const cycleGapCandidates = csv("docs/b2g/B2G-9.1_F07_37_EXACT_CYCLE_GAP_CANDIDATE_DISPOSITION_SESSION425_2026-12-09.csv");
const currentCycleGapDisposition = csv("docs/b2g/B2G-9.1_CURRENT_CYCLE_GAP_DISPOSITION_SESSION438_2026-12-10.csv");
assert(currentCycleGapDisposition.records.length === 37 && currentCycleGapDisposition.headers.length === 12, "current cycle-gap disposition must be 37 rows / 12 columns");
assert(unique(currentCycleGapDisposition.records.map((x) => x.ledger_edge_no)), "current cycle-gap disposition edge numbers must be unique");
const historicalGapByEdge = new Map(cycleGapCandidates.records.map((x) => [x.ledger_edge_no, x]));
for (const row of currentCycleGapDisposition.records) {
  const historical = historicalGapByEdge.get(row.ledger_edge_no);
  assert(historical && row.historical_binding_status === historical.historical_binding_status, `current cycle-gap row is not grounded in historical edge ${row.ledger_edge_no}`);
  const expectedRoles = cycleManifest.records.filter((x) => x.f07_edge_no === row.ledger_edge_no);
  const ids = row.cycle_ids ? row.cycle_ids.split(" ; ") : [];
  assert(ids.length === expectedRoles.length && ids.every((id) => expectedRoles.some((x) => x.cycle_id === id)), `current cycle-gap cycle IDs mismatch at edge ${row.ledger_edge_no}`);
  assert(Number(row.cycle_role_edge_count) === expectedRoles.length, `current cycle-gap role count mismatch at edge ${row.ledger_edge_no}`);
  assert(Number(row.verified_cycle_role_count) === expectedRoles.filter((x) => x.verification_status === "verified").length, `verified role count mismatch at edge ${row.ledger_edge_no}`);
  assert(Number(row.review_required_role_count) === expectedRoles.filter((x) => x.verification_status === "review_required").length, `review-required role count mismatch at edge ${row.ledger_edge_no}`);
  const contradictedEdges = new Set(["5", "40", "42"]);
  const sourceReadyEdges = new Set(["1", "15", "17", "19", "21", "37", "48", "50", "57"]);
  const expectedStatus = expectedRoles.length ? (expectedRoles.some((x) => x.verification_status === "review_required") ? "CYCLE_RECORDS_ADDED_REVIEW_REQUIRED_RETAINED" : "CYCLE_ROLE_ADDED_VERIFIED") : (contradictedEdges.has(row.ledger_edge_no) ? "CONTRADICTED_NO_POSITIVE_ROLE" : (sourceReadyEdges.has(row.ledger_edge_no) ? "SOURCE_READY_OWNER_DECISION_REQUIRED" : "UNBOUND_REMAINS_OPEN"));
  assert(row.session438_current_status === expectedStatus, `current cycle-gap status mismatch at edge ${row.ledger_edge_no}`);
}
assert(currentCycleGapDisposition.records.filter((x) => ["CYCLE_ROLE_ADDED_VERIFIED", "CYCLE_RECORDS_ADDED_REVIEW_REQUIRED_RETAINED"].includes(x.session438_current_status)).length === 16, "16 of the 37 historical cycle gaps should now have cycle records");
assert(currentCycleGapDisposition.records.filter((x) => x.session438_current_status === "UNBOUND_REMAINS_OPEN").length === 9, "9 historical cycle gaps should remain evidence-open after Session 438 source review");
assert(currentCycleGapDisposition.records.filter((x) => x.session438_current_status === "SOURCE_READY_OWNER_DECISION_REQUIRED").length === 9, "nine held source-ready edges are inside the historical 37-gap denominator after Session 438 source review");
const heldSourceRecovery = csv("docs/b2g/B2G-9.1_HELD_ROW_SOURCE_RECOVERY_CANDIDATES_SESSION429_2026-12-09.csv");
assert(heldSourceRecovery.records.length === 16 && heldSourceRecovery.headers.length === 11, "held-row source recovery must contain 16 candidate rows / 11 columns");
const heldReadyEdges = new Set(heldSourceRecovery.records.filter((x) => x.source_recovery_status !== "NO_DISTINCT_2023_CYCLE_FOUND").map((x) => x.f07_edge_no));
assert(JSON.stringify([...heldReadyEdges].sort()) === JSON.stringify(["1", "15", "17", "19", "21", "41", "50"].sort()), "source-ready held-row edge denominator mismatch");
for (const row of heldSourceRecovery.records) {
  if (row.first_party_source_url) assert(/^https:\/\//.test(row.first_party_source_url), `held source candidate must use HTTPS: ${row.candidate_cycle_id}`);
}
assert(!cycleManifest.records.some((x) => heldReadyEdges.has(x.f07_edge_no)), "held source-ready candidates must not be applied without owner approval");

const wbmscSourceCapture = csv("docs/b2g/B2G-9.1_WBMSC_SOURCE_CAPTURE_SESSION437_2026-12-09.csv");
assert(wbmscSourceCapture.records.length === 16 && wbmscSourceCapture.headers.length === 27, "Session 437 WBMSC source capture must contain 16 rows / 27 columns");
const wbmsc12 = wbmscSourceCapture.records.filter((x) => x.advertisement_no === "12 of 2025");
const wbmsc02 = wbmscSourceCapture.records.filter((x) => x.advertisement_no === "02 of 2026");
assert(wbmsc12.length === 3 && wbmsc12.every((x) => x.legacy_f07_edge_no === "37"), "WBMSC 12/2025 source capture must map three posts to F07 #37");
assert(wbmsc02.length === 13 && wbmsc02.every((x) => x.legacy_f07_edge_no === "57"), "WBMSC 02/2026 source capture must map 13 requiring bodies to F07 #57");
assert(new Set(wbmsc02.map((x) => x.canonical_authority_slug_candidate)).size === 13, "WBMSC 02/2026 requiring bodies must map one-to-one to 13 canonical authority entities");
assert(wbmsc02.filter((x) => x.authority_name_match_status === "EXACT_CANONICAL_NAME").length === 10 && wbmsc02.filter((x) => x.authority_name_match_status.includes("VARIANT")).length === 3, "WBMSC 02/2026 must retain 10 exact and 3 first-party spelling-variant matches");
assert(wbmsc12.every((x) => x.canonical_authority_slug_candidate === "changra-bandha-development-authority" && x.authority_name_match_status.includes("VARIANT")), "Changrabandha source name must remain a candidate match to Changra Bandha, not a new authority");
assert(wbmscSourceCapture.records.every((x) => x.raw_bytes_retained === "false" && !x.sha256 && !x.git_blob_sha), "Session 437 must not claim unretained PDF byte hashes");
assert(wbmscSourceCapture.records.every((x) => x.canonical_change_status === "NOT_APPLIED; OWNER_DECISION_REQUIRED"), "Session 437 source capture must remain audit-only");
assert(wbmscSourceCapture.records.every((x) => x.appointing_authority_status.startsWith("NOT_STATED")), "WBMSC ads must not infer appointing-authority edges");
assert(!cycleManifest.records.some((x) => ["37", "57"].includes(x.f07_edge_no)), "Session 437 source-ready rows must not create unapproved cycle or role records");
assert(currentCycleGapDisposition.records.find((x) => x.ledger_edge_no === "37")?.session438_current_status === "SOURCE_READY_OWNER_DECISION_REQUIRED", "F07 #37 must be held for owner decision after exact 12/2025 source capture");
assert(currentCycleGapDisposition.records.find((x) => x.ledger_edge_no === "57")?.session438_current_status === "SOURCE_READY_OWNER_DECISION_REQUIRED", "F07 #57 must be held for owner decision after exact 02/2026 source capture");

const saePscIdentity = csv("docs/b2g/B2G-9.1_SAE_PSC_IDENTITY_RECONCILIATION_SESSION438_2026-12-10.csv");
assert(saePscIdentity.records.length === 1 && saePscIdentity.headers.length === 18, "Session 438 PSC JE identity reconciliation must contain one row / 18 columns");
const saePsc = saePscIdentity.records[0];
assert(saePsc.f07_edge_no === "48" && saePsc.exam_slug_current === "sae-psc" && saePsc.authority_slug === "psc-wb-gov-in", "Session 438 identity proposal must map only F07 #48");
assert(saePsc.proposed_exam_slug === "junior-engineers-psc-2022" && saePsc.proposed_cycle_id === "psc-junior-engineers-advt-09-2022", "Session 438 proposed PSC JE identity/cycle keys mismatch");
assert(saePsc.canonical_action === "NOT_APPLIED; OWNER_DECISION_REQUIRED" && saePsc.owner_approval_status === "PENDING_EXPLICIT_APPROVAL_FOR_RENAME_AND_CYCLE_BINDING", "PSC JE identity proposal must remain unapplied pending owner approval");
assert([saePsc.official_psc_index_url, saePsc.official_psc_electrical_result_url, saePsc.official_psc_civil_result_url].every((x) => /^https:\/\//.test(x)), "PSC identity evidence must use official HTTPS sources");
assert(currentCycleGapDisposition.records.find((x) => x.ledger_edge_no === "48")?.session438_current_status === "SOURCE_READY_OWNER_DECISION_REQUIRED", "F07 #48 must be source-ready but held for owner decision");
assert(!cycleManifest.records.some((x) => x.f07_edge_no === "48"), "PSC JE identity proposal must not create an unapproved cycle/role");
assert(f07.records.find((x) => x.ledger_edge_no === "49")?.cycle_binding_status === "PSC_DOMAIN_ALIAS_CONFIRMED_NOT_A_SEPARATE_AUTHORITY", "F07 #49 must remain a PSC domain alias, not a second authority");

assert(currentCycleGapDisposition.records.filter((x) => x.session438_current_status === "CONTRADICTED_NO_POSITIVE_ROLE").length === 3, "three contradicted cycle-role candidates should remain without positive role edges");
assert(!cycleManifest.records.some((x) => ["5", "40", "42"].includes(x.f07_edge_no)), "contradicted WBCSC/WBERC legacy edges must not produce positive cycle-role edges");

const candidates = csv("docs/b2g/B2G-9.1_LEGACY_RELATION_REMEDIATION_CANDIDATES_SESSION423_2026-12-09.csv");
assert(candidates.records.length === 525 && candidates.headers.length === 12, "remediation candidate register must be 525 rows / 12 columns");
const candidateKeys = candidates.records.map((x) => `${x.relation_type}|${x.row_index_zero_based}`);
assert(unique(candidateKeys), "remediation candidate register has duplicate relation/index keys");
const semanticByKey = new Map(semantic.records.map((x) => [`${x.relation_type}|${x.row_index_zero_based}`, x]));
for (const r of candidates.records) {
  const original = semanticByKey.get(`${r.relation_type}|${r.row_index_zero_based}`);
  assert(original && original.source_slug === r.source_slug && original.target_slug === r.target_slug && original.semantic_status === r.semantic_status, "remediation candidate does not map to its semantic audit row");
  assert(r.decision_state === "PROPOSED_NOT_APPLIED", "remediation candidate register must remain proposal-only");
}
assert(candidates.records.filter((x) => x.proposed_action_class === "ALIAS_CROSSWALK_AND_DUPLICATE_EDGE_REVIEW").length === 53, "alias duplicate proposal denominator must be 53");
assert(candidates.records.filter((x) => x.proposed_action_class === "CONTRADICTION_REMOVE_OR_REASSIGN_CANDIDATE").length === 36, "contradiction proposal denominator must be 36");
assert(candidates.records.filter((x) => x.proposed_action_class === "RELATION_TYPE_REDESIGN_CANDIDATE").length === 10, "eligibility relation redesign denominator must be 10");
assert(candidates.records.filter((x) => x.proposed_action_class === "LEXICAL_MATCH_ONLY_SOURCE_REVIEW").length === 95, "lexical-only source review denominator must be 95");

assert(cycleGapCandidates.records.length === 37 && cycleGapCandidates.headers.length === 12, "F07 exact-cycle gap candidate ledger must be 37 rows / 12 columns");
const cycleGapKeys = cycleGapCandidates.records.map((x) => x.ledger_edge_no);
assert(unique(cycleGapKeys), "F07 exact-cycle candidate ledger contains duplicate edge numbers");
const f07UnboundKeys = f07.records.filter((x) => x.cycle_binding_status === "UNBOUND_TO_EXACT_CYCLE_OR_NOTICE").map((x) => x.ledger_edge_no);
assert(unique(f07UnboundKeys) && cycleGapKeys.length === f07UnboundKeys.length && cycleGapKeys.every((x) => f07UnboundKeys.includes(x)), "F07 candidate ledger must map one-to-one to all 37 unbound F07 edges");
for (const r of cycleGapCandidates.records) {
  assert(r.historical_binding_status === "UNBOUND_TO_EXACT_CYCLE_OR_NOTICE", "F07 cycle candidate must preserve historical unbound status");
  assert(r.candidate_disposition && r.remaining_gap && r.next_action_and_approval_gate, "F07 cycle candidate must have a disposition, gap and next action");
}
assert(lowConfidence.every((x) => x.session424_source_status !== "NOT_REVIEWED_SESSION424" || x.session425_source_status !== "NOT_REVIEWED_SESSION425"), "all low-confidence rows must be source-reviewed or explicitly dispositioned");
const roleEdgeProposals = csv("docs/b2g/B2G-9.1_F07_59_CANONICAL_ROLE_EDGE_PROPOSAL_SESSION425_2026-12-09.csv");
assert(roleEdgeProposals.records.length === 59 && roleEdgeProposals.headers.length === 18, "F07 canonical role proposal must be 59 rows / 18 columns");
const roleProposalKeys = roleEdgeProposals.records.map((x) => x.ledger_edge_no);
const allF07Keys = f07.records.map((x) => x.ledger_edge_no);
assert(unique(roleProposalKeys) && roleProposalKeys.length === allF07Keys.length && roleProposalKeys.every((x) => allF07Keys.includes(x)), "F07 role proposal must map one-to-one to all 59 F07 edges");
const allowedProposedRoles = new Set(["NONE", "exam_conducting_body", "recruiting_authority", "application_portal", "successor_finalising_authority"]);
for (const r of roleEdgeProposals.records) {
  assert(allowedProposedRoles.has(r.proposed_role), "F07 proposal uses an unapproved role vocabulary value");
  assert(r.decision_state === "PROPOSED_NOT_APPLIED", "F07 role proposals must remain unapplied");
  assert(r.owner_approval_gate.includes("SEPARATE_OWNER_APPROVAL_REQUIRED"), "F07 role proposal missing owner approval gate");
}
assert(roleEdgeProposals.records.find((x) => x.ledger_edge_no === "16").proposed_role === "application_portal", "Formflix role proposal must be application_portal");
assert(roleEdgeProposals.records.find((x) => x.ledger_edge_no === "5").proposed_authority_reference.includes("webcsc-org"), "Co-operative bank authority proposal must distinguish WEBCSC from Municipal Service Commission");
assert(roleEdgeProposals.records.find((x) => x.ledger_edge_no === "30").proposed_role === "successor_finalising_authority", "KPS PSC successor role proposal missing");
for (const r of roleEdgeProposals.records) {
  assert(r.canonical_json_pointer === `/exam_authority/${Number(r.ledger_edge_no) - 1}`, "F07 proposal JSON pointer must match the zero-based exam_authority array index");
  assert(r.proposed_authority_reference && r.implementation_readiness && r.readiness_reason, "F07 proposal must include authority reference and readiness rationale");
}
assert(roleEdgeProposals.records.filter((x) => x.implementation_readiness === "OWNER_DECISION_READY").length === 35, "F07 owner-decision-ready count must be 35");
assert(roleEdgeProposals.records.filter((x) => x.implementation_readiness === "HOLD_SOURCE_OR_IDENTITY_GAP").length === 24, "F07 held proposal count must be 24");
assert(roleEdgeProposals.records.every((x) => x.decision_state === "PROPOSED_NOT_APPLIED"), "no F07 proposal may be applied before owner approval");

for (const r of roleEdgeProposals.records) {
  assert(r.canonical_json_pointer === `/exam_authority/${Number(r.ledger_edge_no) - 1}`, "F07 proposal JSON pointer does not match zero-based relation array index");
  assert(r.proposed_authority_reference && r.implementation_readiness && r.readiness_reason, "F07 proposal must include proposed authority and implementation readiness");
}
assert(roleEdgeProposals.records.filter((x) => x.implementation_readiness === "OWNER_DECISION_READY").length === 35, "F07 owner-decision-ready proposal count must be 35");
assert(roleEdgeProposals.records.filter((x) => x.implementation_readiness === "HOLD_SOURCE_OR_IDENTITY_GAP").length === 24, "F07 held proposal count must be 24");

const lineage = csv("docs/b2g/B2G-9.1_NOTICE_VACANCY_LINEAGE_RECONCILIATION_SESSION420_2026-12-09.csv");
assert(lineage.records.length === 7 && lineage.headers.length === 42, "notice-vacancy lineage audit must be 7 rows / 42 columns after Session 432 PDF-body annotations");
const pdfBodyFields = [
  "session432_pdf_uploaded_filename", "session432_pdf_body_identity",
  "session432_pdf_body_memo_number", "session432_pdf_memo_number_source",
  "session432_pdf_body_memo_date", "session432_pdf_application_start",
  "session432_pdf_application_end", "session432_source_page_posted_on",
  "session432_pdf_validity_start", "session432_pdf_validity_end",
  "session432_pdf_filename_matches_body", "session432_pdf_body_status",
  "session432_pdf_sha256", "session432_upload_branch_git_blob_sha",
  "session432_notes", "session432_source_listing_notice_memo",
  "session432_notice_memo_review_status", "session432_pdf_title_scope_status",
];
for (const field of pdfBodyFields) assert(lineage.headers.includes(field), `notice-vacancy lineage missing Session 432 PDF field: ${field}`);
assert(unique(lineage.records.map((x) => x.session432_pdf_uploaded_filename)), "Session 432 uploaded PDF filenames must be unique");
assert(lineage.records.every((x) => /^[a-f0-9]{64}$/i.test(x.session432_pdf_sha256)), "all seven notice PDFs must have SHA-256 custody hashes");
assert(lineage.records.every((x) => /^[a-f0-9]{40}$/i.test(x.session432_upload_branch_git_blob_sha)), "all seven notice PDFs must have upload-branch Git blob hashes");
assert(lineage.records.filter((x) => x.session432_pdf_filename_matches_body === "false").length === 3, "exactly three uploaded filenames must remain explicitly marked as body mismatches");
assert(unique(lineage.records.map((x) => x.notice_key)), "notice-vacancy lineage notice_key values must be unique");
for (const r of lineage.records) {
  for (const field of ["key_slug_vacancy_exists", "title_exact", "source_url_exact", "start_date_exact"]) {
    assert(r[field] === "PASS", `notice-vacancy lineage ${r.notice_key}: ${field} is not PASS`);
  }
  if (r.memo_exact === "PASS") {
    assert(
      r.session432_notice_memo_review_status.includes("PDF_BODY_DATE_MATCHES") ||
      r.session432_notice_memo_review_status.includes("PDF_BODY_AND_LISTING_METADATA_ALIGN"),
      `notice-vacancy lineage ${r.notice_key}: memo PASS lacks matching PDF-body review`,
    );
  } else if (r.memo_exact === "CONTRADICTED_BY_PDF_BODY; BODY_DATE_16_11_2026") {
    assert(
      r.session432_pdf_body_memo_date === "2026-11-16" &&
      r.session432_notice_memo_review_status === "PDF_BODY_OVERRIDES_LISTING_MEMO_DATE",
      `notice-vacancy lineage ${r.notice_key}: Purulia memo-date contradiction is not fully documented`,
    );
  } else if (r.memo_exact === "CAPTURED_FROM_PDF_BODY; SOURCE_LISTING_FIELD_EMPTY") {
    assert(
      ["1342/DCPS/BNK", "1343/DCPS/BNK"].includes(r.session432_pdf_body_memo_number) &&
      r.session432_notice_memo_review_status === "PDF_BODY_MEMO_CAPTURED_LISTING_EMPTY",
      `notice-vacancy lineage ${r.notice_key}: panel memo capture is not fully documented`,
    );
  } else {
    fail(`notice-vacancy lineage ${r.notice_key}: unsupported memo disposition ${r.memo_exact}`);
  }
}
assert(lineage.records.filter((x) => x.memo_exact === "CONTRADICTED_BY_PDF_BODY; BODY_DATE_16_11_2026").length === 1, "exactly one Purulia Memo 3158 body/listing date contradiction must remain explicit");
assert(lineage.records.filter((x) => x.memo_exact === "CAPTURED_FROM_PDF_BODY; SOURCE_LISTING_FIELD_EMPTY").length === 2, "both Bankura panel memo numbers must be captured from their PDF bodies");

// Session 434: official DCPU memo prefixes are DCPS (not the earlier DPCS transcription).
// House Father UR/ST are separate source-page attachments; only the two owner-uploaded
// panel PDFs have local SHA/Git custody. Source-only PDFs must retain blank hashes.
const bankuraPanelSources = csv("docs/b2g/B2G-9.1_BANKURA_DCPU_NOTICE_AND_PANEL_SOURCE_CAPTURE_SESSION434_2026-12-09.csv");
assert(bankuraPanelSources.headers.length === 17 && bankuraPanelSources.records.length === 6, "Bankura DCPU source capture must contain six rows / 17 columns");
assert(unique(bankuraPanelSources.records.map((x) => x.attachment_url)), "Bankura DCPU source attachment URLs must be unique");
assert(bankuraPanelSources.records.every((x) => x.memo_date === "2025-12-11" && ["1342/DCPS/BNK", "1343/DCPS/BNK"].includes(x.memo_number)), "Bankura DCPU source capture must preserve exact DCPS memo identities and date");
const originalDcpuNotices = bankuraPanelSources.records.filter((x) => x.record_type === "original_notice");
const bankuraPanelRows = bankuraPanelSources.records.filter((x) => ["panel", "panel_attachment"].includes(x.record_type));
assert(originalDcpuNotices.length === 2 && originalDcpuNotices.every((x) => x.pdf_pages === "4" && x.bytes_retrieved === "NO" && !x.sha256 && !x.upload_branch_git_blob_sha), "both four-page original notices must be source-verified without claiming binary custody");
assert(bankuraPanelRows.length === 4 && bankuraPanelRows.every((x) => x.pdf_pages === "1" && x.body_validity_end === "2028-02-08"), "four one-page panel attachments must retain their two-year validity end");
const hashedBankuraPanels = bankuraPanelRows.filter((x) => x.bytes_retrieved === "YES");
const uncollectedBankuraPanels = bankuraPanelRows.filter((x) => x.bytes_retrieved === "NO");
assert(hashedBankuraPanels.length === 2 && hashedBankuraPanels.every((x) => /^[a-f0-9]{64}$/i.test(x.sha256) && /^[a-f0-9]{40}$/i.test(x.upload_branch_git_blob_sha) && x.uploaded_filename), "two owner-uploaded panel PDFs must retain valid byte hashes and original uploaded filenames");
assert(uncollectedBankuraPanels.length === 2 && uncollectedBankuraPanels.every((x) => !x.sha256 && !x.upload_branch_git_blob_sha), "House Father UR/ST attachments must remain explicitly un-hashed until bytes are retrieved");
assert(uncollectedBankuraPanels.some((x) => x.attachment_label === "House Father (UR) (138 KB)") && uncollectedBankuraPanels.some((x) => x.attachment_label === "House Father (ST) (142 KB)"), "both House Father UR/ST attachments must be represented separately");
console.log(JSON.stringify({
  result: "PASS",
  scope: "read-only repository snapshot and audit-artifact integrity; not semantic source acceptance",
  sourceBlobShas: observed,
  populations: { authorities: 268, exams: 35, posts: 348 },
  legacyRelations: { authority_post: 380, exam_post: 145, exam_authority: 59 },
  cycleRelations: { exam_cycles: 27, exam_cycle_authority: 27, authority_aliases: 2, vacancy_post: 0 },
  audits: { structural: "525/525 exact rows; endpoints resolve; unique pairs", semantic: "525/525 exact row mapping; Session 424 source review 86/525; Session 425 source review 61/525; LOW 147/147 reviewed; lexical-only 95/95 reviewed", remediationCandidates: "525/525 proposal-only rows; 53 alias, 36 contradiction, 10 eligibility-type, 95 lexical-only", f07: "59/59 exact keys and roles; Session 424 source review 32/59; Session 425 source review 10/59; 41/59 uniquely annotated; 37 exact-cycle/notice-unbound with 37-row candidate ledger", cycleGapDisposition: "16/37 historical exact-cycle gaps have cycle records; 9 remain evidence-open; 9 source-ready within the 37-gap denominator (including Session 437 WBMSC ads #37/#57 and Session 438 PSC JE #48); 3 contradicted without positive role. One additional source-ready held edge (#41) is outside that denominator.", noticeVacancy: "7/7 exact metadata fields PASS" },
}, null, 2));
