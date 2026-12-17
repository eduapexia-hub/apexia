#!/usr/bin/env node
/**
 * Deterministic, non-executable B2G-8.3 resource-policy review.
 * This module is deliberately not consumed by the service worker and cannot admit cache entries.
 */
import { createHash } from "node:crypto";
import { pathToFileURL } from "node:url";
import { buildResourceInventory, INVENTORY_PURPOSE, INVENTORY_SCHEMA } from "./resource-inventory.mjs";

export const RESOURCE_POLICY_SCHEMA = "apexia.b2g83.resource-policy-review/1";
export const RESOURCE_POLICY_PURPOSE = "REVIEW_ONLY_NOT_A_CACHE_ALLOWLIST";
const CONTROL_PATHS = new Set(["public/_headers","public/manifest.json","public/sw.js","public/jobs-skeleton.html","public/jobs/life/sw.js","public/jobs/build-report.json"]);
const NEVER_CACHE_PATHS = new Set(["public/data/jobs/notices.json","public/data/jobs/notices.csv","public/data/jobs/vacancies.csv","public/jobs/rss.xml"]);
const COMPOSITE_INDEX_PATHS = new Set(["public/data/jobs/search-index.json","public/jobs/search.json","public/jobs/search-terms.json"]);
const PUBLIC_CORPUS_PATHS = new Set([
  "public/data/jobs/authorities.json","public/data/jobs/authorities.csv",
  "public/data/jobs/exams.json","public/data/jobs/exams.csv",
  "public/data/jobs/posts.json","public/data/jobs/posts.csv",
  "public/data/jobs/registers.json","public/data/jobs/registers.csv",
  "public/data/jobs/relations.json",
]);
const COMMON_EVIDENCE = [
  "trusted_release_manifest_with_a_separately_anchored_authenticity_decision",
  "deterministic_producer_and_exact_source_input_ids",
  "immutable_generation_or_snapshot_id_bound_across_related_outputs",
  "exact_response_origin_status_mime_headers_and_redirect_policy",
  "measured_http_transfer_and_supported_device_storage_budget",
  "supported_browser_and_android_cache_lifecycle_update_and_rollback_evidence",
];
function sha256(value) { return createHash("sha256").update(value).digest("hex"); }
function isContentAddressedUrl(urlPath) {
  return typeof urlPath === "string" && /(?:^|[./-])[a-f0-9]{12,}(?=[./?]|$)/i.test(urlPath);
}
function noStale(reason) {
  return {contractClass:"NETWORK_REQUIRED_NO_STALE_FALLBACK",maxAgeHours:0,staleAllowanceHours:0,reason};
}
function makePolicy(entry, fields) {
  const policy={sourcePath:entry.sourcePath,urlPath:entry.urlPath,sourceSha256:entry.sha256,byteLength:entry.byteLength,resourceClass:entry.resourceClass,cacheEligible:false,admissionDecision:"NOT_ADMITTED",...fields};
  if(policy.cacheDisposition==="EXCLUDED") policy.admissionDecision="EXCLUDED";
  return policy;
}

/** Return the strictest known policy for one inventory entry. Unknown paths fail closed. */
export function deriveResourcePolicy(entry) {
  if(!entry||typeof entry.sourcePath!=="string"||!entry.sourcePath.startsWith("public/")) throw new TypeError("A public inventory entry with sourcePath is required.");
  if(!/^[a-f0-9]{64}$/i.test(entry.sha256||"")||!Number.isSafeInteger(entry.byteLength)||entry.byteLength<0) throw new TypeError("Inventory entry requires a SHA-256 and non-negative integer byteLength.");
  const sourcePath=entry.sourcePath;
  const expectedUrlPath="/"+sourcePath.slice("public/".length).split("/").map(encodeURIComponent).join("/");
  if(entry.urlPath!==expectedUrlPath) throw new Error("INVENTORY_PATH_IDENTITY_MISMATCH:"+sourcePath);
  const urlIsContentAddressed=isContentAddressedUrl(entry.urlPath);

  if(sourcePath==="public/data/syllabus-intelligence-blueprint-v1.json") return makePolicy(entry,{
    policyId:"B2G83-POLICY-OVERSIZED-BLUEPRINT",policyClass:"EXPLICITLY_EXCLUDED_OVERSIZED_DATASET",cacheDisposition:"EXCLUDED",
    freshness:noStale("Explicit Session348/349 exclusion; no bounded payload strategy or approved budget."),
    producerProvenance:"NOT_RECONCILED",schemaIdentity:"NOT_VALIDATED",
    requiredEvidence:["new_owner_disposition_and_measured_bounded_payload_strategy",...COMMON_EVIDENCE],
    reason:"The oversized syllabus blueprint remains excluded; this policy does not reopen that exclusion.",
  });

  if(CONTROL_PATHS.has(sourcePath)||entry.resourceClass==="CONTROL_OR_NAVIGATION") return makePolicy(entry,{
    policyId:"B2G83-POLICY-CONTROL-NAVIGATION",policyClass:"WORKER_MANIFEST_HEADER_OR_CONTROL_ARTIFACT",cacheDisposition:"CONTROL_ONLY",
    freshness:noStale("Control and navigation resources follow worker/release lifecycle rules, not content-cache admission."),
    producerProvenance:"RELEASE_CONTROL_NOT_CONTENT_PROVENANCE",schemaIdentity:"NOT_APPLICABLE",
    requiredEvidence:["separate_worker_manifest_and_release_lifecycle_review"],
    reason:"Control artefacts are not offline content and must not enter content snapshot namespaces.",
  });

  if(NEVER_CACHE_PATHS.has(sourcePath)) return makePolicy(entry,{
    policyId:"B2G83-POLICY-LIVE-NOTICE-FEED",policyClass:"OFFICIAL_NOTICE_VACANCY_OR_LIVE_FEED",cacheDisposition:"NETWORK_ONLY",
    freshness:noStale("B2G-8.1 excludes official notices, deadlines, live boards and time-sensitive listings from Cache Storage and stale fallback."),
    producerProvenance:"ONLINE_SOURCE_CHECK_REQUIRED",schemaIdentity:"ONLINE_CONTRACT_ONLY",
    requiredEvidence:["preserve_online_source_publication_and_check_dates","no_offline_stale_fallback"],
    reason:"A saved copy could misrepresent current notice, deadline, vacancy or feed state.",
  });

  if(COMPOSITE_INDEX_PATHS.has(sourcePath)) return makePolicy(entry,{
    policyId:"B2G83-POLICY-COMPOSITE-SEARCH-INDEX",policyClass:"CROSS_DATASET_SEARCH_INDEX",cacheDisposition:"REVIEW_REQUIRED",
    freshness:noStale("The search index mixes multiple entity classes, including time-sensitive notices; no independent freshness class is approved."),
    producerProvenance:"CROSS_DATASET_GENERATION_BINDING_MISSING",schemaIdentity:"SEARCH_SCHEMA_AND_INPUT_IDENTITY_NOT_VALIDATED",
    requiredEvidence:[
      "exact_search_producer_and_all_input_dataset_ids","single_generation_id_bound_to_every_input_and_output",
      "notice_and_live_state_excluded_or_network_only_semantics_proven","schema_version_identity_duplicate_and_unknown_key_validation",
      ...COMMON_EVIDENCE,
    ],
    reason:"A composite index cannot be fresher or more complete than its strictest constituent dataset.",
  });

  if(PUBLIC_CORPUS_PATHS.has(sourcePath)) {
    const isCsv=sourcePath.endsWith(".csv");
    return makePolicy(entry,{
      policyId:isCsv?"B2G83-POLICY-PUBLIC-CORPUS-CSV":"B2G83-POLICY-PUBLIC-CORPUS-JSON",
      policyClass:"PUBLIC_JOBS_CORPUS_CANDIDATE",cacheDisposition:"REVIEW_REQUIRED",
      freshness:{contractClass:"NOT_ASSIGNED_NO_STALE_FALLBACK",maxAgeHours:null,staleAllowanceHours:0,
        reason:"B2G-8.1 has no approved freshness mapping for this exact corpus export; publicness does not establish offline eligibility."},
      producerProvenance:"PRODUCER_AND_SOURCE_INPUT_LINEAGE_NOT_BOUND_TO_RELEASE",
      schemaIdentity:isCsv?"CSV_PROJECTION_PARITY_AND_SCHEMA_NOT_VALIDATED":"SCHEMA_VERSION_PRIMARY_IDENTITY_AND_RELATIONS_NOT_VALIDATED",
      requiredEvidence:[
        "exact_producer_and_source_input_ids","explicit_schema_version_and_primary_identity_contract",
        "row_count_duplicate_unknown_key_and_relation_integrity_validation",
        ...(isCsv?["byte_pinned_csv_projection_parity_with_same_generation_json"]:["generation_id_shared_with_csv_relations_and_search_outputs"]),
        "publishedAt_from_authoritative_source_or_explicitly_absent","checkedAt_only_after_full_response_validation",...COMMON_EVIDENCE,
      ],
      reason:"Session350 identifies this as a public corpus candidate only; all schema, lineage, freshness and release-binding gates remain open.",
    });
  }

  if(sourcePath==="public/jobs/life/data/catalogue.json") return makePolicy(entry,{
    policyId:"B2G83-POLICY-LIFE-CATALOGUE",policyClass:"PUBLIC_EXAM_CATALOGUE_CANDIDATE",cacheDisposition:"REVIEW_REQUIRED",
    freshness:{contractClass:"NOT_ASSIGNED_NO_STALE_FALLBACK",maxAgeHours:null,staleAllowanceHours:0,
      reason:"Its application/authority semantics are not yet mapped to an approved B2G-8.1 seed-content class."},
    producerProvenance:"LIFE_CATALOGUE_PRODUCER_AND_RULE_SOURCE_BINDING_NOT_VALIDATED",
    schemaIdentity:"apexia.life.catalogue/1_REQUIRES_RUNTIME_SCHEMA_AND_RULE_VERSION_VALIDATION",
    requiredEvidence:[
      "catalogue_producer_rule_source_and_exam_cycle_input_ids",
      "built_for_and_built_at_semantics_verified_against_source_publication_dates",
      "catalogue_schema_identity_and_referential_integrity_tests",...COMMON_EVIDENCE,
    ],
    reason:"The catalogue is public but has no approved cache freshness/schema/provenance contract; Life profile and progress remain outside Cache Storage.",
  });

  if(sourcePath.startsWith("public/brand/")) return makePolicy(entry,{
    policyId:"B2G83-POLICY-VERSIONED-BRAND-ASSET",policyClass:"VERSIONED_BRAND_ASSET_CANDIDATE",cacheDisposition:"REVIEW_REQUIRED",
    freshness:{contractClass:"B2G81_VERSIONED_BRAND_ASSET",maxAgeDays:30,staleAllowanceDays:30,retention:"CURRENT_AND_ONE_PREVIOUS_RELEASE_NAMESPACE"},
    urlBinding:{contentAddressed:urlIsContentAddressed,required:true},
    producerProvenance:"TRUSTED_BUILD_MANIFEST_NOT_AVAILABLE",schemaIdentity:"IMAGE_DECODE_AND_DIMENSION_CONTRACT_NOT_VALIDATED",
    requiredEvidence:["versioned_url_and_exact_trusted_build_manifest_sha256_byte_length",...COMMON_EVIDENCE],
    reason:"B2G-8.1 permits only versioned app/brand assets; current paths are not content-addressed and no trusted manifest is present.",
  });

  if(sourcePath.startsWith("public/jobs/assets/")) return makePolicy(entry,{
    policyId:"B2G83-POLICY-HASHED-CODE-ASSET",policyClass:"IMMUTABLE_HASHED_CODE_ASSET_CANDIDATE",cacheDisposition:"REVIEW_REQUIRED",
    freshness:{contractClass:"B2G81_CONTENT_HASHED_JS_CSS",maxAgeDays:null,staleAllowanceDays:0,retention:"CURRENT_BUILD_AND_ONE_PREVIOUS_KNOWN_GOOD_BUILD"},
    urlBinding:{contentAddressed:urlIsContentAddressed,required:true},
    producerProvenance:"TRUSTED_BUILD_MANIFEST_AND_SOURCE_MAP_NOT_AVAILABLE",
    schemaIdentity:"BUNDLED_ASSET_BUILD_ID_AND_DEPENDENCY_COMPATIBILITY_NOT_VALIDATED",
    requiredEvidence:["immutable_content_addressed_url_and_exact_trusted_build_manifest_sha256_byte_length",...COMMON_EVIDENCE],
    reason:"B2G-8.1's immutable code-asset rule requires the URL itself to be content-addressed; a local SHA on an unversioned URL is insufficient.",
  });

  if(sourcePath.startsWith("public/jobs/")&&sourcePath.endsWith(".html")) return makePolicy(entry,{
    policyId:"B2G83-POLICY-GENERATED-ROUTE-HTML",policyClass:"GENERATED_ROUTE_RESPONSE_NOT_CACHEABLE",cacheDisposition:"NETWORK_ONLY_ROUTE_RESPONSE",
    freshness:noStale("B2G-8.2 prohibits whole-route caching; mixed route children need their own independently approved payload identity."),
    producerProvenance:"PAGE_PRODUCER_CHAIN_MAPPED_BUT_ROUTE_DATA_MIXED",
    schemaIdentity:"HTML_ROUTE_RESPONSE_NOT_AN_ADMITTED_DATA_SCHEMA",
    requiredEvidence:["separate_exact_public_child_payload_allowlist_if_any","prove_no_user_or_live_database_data_in_response"],
    reason:"A generated page or route name is not a cache admission rule; only independently identified public child payloads could be reviewed.",
  });

  return makePolicy(entry,{
    policyId:"B2G83-POLICY-UNMAPPED-PUBLIC-RESOURCE",policyClass:"UNMAPPED_PUBLIC_RESOURCE",cacheDisposition:"REVIEW_REQUIRED",
    freshness:{contractClass:"NOT_ASSIGNED_NO_STALE_FALLBACK",maxAgeHours:null,staleAllowanceHours:0,reason:"No approved B2G-8.1 freshness class is assigned to this exact resource."},
    producerProvenance:"NOT_MAPPED",schemaIdentity:"NOT_MAPPED",
    requiredEvidence:["exact_user_facing_purpose_and_resource_owner","approved_8_1_class_and_exclusion_review",...COMMON_EVIDENCE],
    reason:"Unknown resources are not inferred eligible from their presence under public/.",
  });
}

function verifyInventory(inventory) {
  if(!inventory||inventory.schema!==INVENTORY_SCHEMA||inventory.purpose!==INVENTORY_PURPOSE||!Array.isArray(inventory.entries))
    throw new TypeError("A supported B2G-8.3 review-only inventory is required.");
  const {inventoryDigest,...body}=inventory;
  if(!/^[a-f0-9]{64}$/i.test(inventoryDigest||"")||sha256(JSON.stringify(body))!==inventoryDigest)
    throw new Error("INVENTORY_DIGEST_MISMATCH");
  if(!/^[a-f0-9]{40}$/i.test(inventory.releaseCommit||"")||inventory.trust?.authenticated!==false||
     inventory.trust?.cacheUseAuthorized!==false||inventory.admission?.admittedResourceCount!==0||
     inventory.admission?.serviceWorkerMayConsume!==false)
    throw new Error("INVENTORY_TRUST_OR_ADMISSION_BOUNDARY_VIOLATION");
  const seen=new Set();
  for(const entry of inventory.entries) {
    if(entry.cacheEligible!==false||!["NOT_ADMITTED","EXCLUDED"].includes(entry.cacheDisposition))
      throw new Error("CACHE_ELIGIBLE_INVENTORY_ENTRY_NOT_ALLOWED:"+entry.sourcePath);
    if(seen.has(entry.sourcePath)) throw new Error("DUPLICATE_RESOURCE_PATH:"+entry.sourcePath);
    seen.add(entry.sourcePath);
  }
}

export function buildResourcePolicyReview(inventory) {
  verifyInventory(inventory);
  const resourcePolicies=inventory.entries.map(deriveResourcePolicy);
  const policyBody={
    schema:RESOURCE_POLICY_SCHEMA,purpose:RESOURCE_POLICY_PURPOSE,releaseCommit:inventory.releaseCommit,
    inventoryDigest:inventory.inventoryDigest,
    trust:{releaseAuthenticityProven:false,separatelyAnchoredVerifierApproved:false,cacheUseAuthorized:false,
      note:"Policy review and SHA-256 digests are not a trust root; the review is not consumed by the service worker."},
    admission:{admittedResourceCount:0,cacheEligible:false,serviceWorkerMayConsume:false},
    resourcePolicies,
  };
  return {...policyBody,policyDigest:sha256(JSON.stringify(policyBody))};
}

export function summarizeResourcePolicyReview(review) {
  if(!review||review.schema!==RESOURCE_POLICY_SCHEMA||!Array.isArray(review.resourcePolicies))
    throw new TypeError("A complete resource policy review is required.");
  const counts=(field)=>{
    const totals={};
    for(const resource of review.resourcePolicies){const key=resource[field]||"UNSPECIFIED";totals[key]=(totals[key]||0)+1;}
    return Object.fromEntries(Object.entries(totals).sort(([a],[b])=>a.localeCompare(b)));
  };
  return {
    schema:review.schema,purpose:review.purpose,releaseCommit:review.releaseCommit,
    inventoryDigest:review.inventoryDigest,policyDigest:review.policyDigest,
    entryCount:review.resourcePolicies.length,policyClassCounts:counts("policyClass"),
    cacheDispositionCounts:counts("cacheDisposition"),admission:review.admission,trust:review.trust,
  };
}

async function main(argv) {
  const [publicRoot,releaseCommit,outputMode]=argv;
  if(!publicRoot||!releaseCommit||(outputMode&&outputMode!=="--summary"))
    throw new Error("Usage: node scripts/b2g83/resource-policy.mjs <public-directory> <full-40-char-release-commit> [--summary]");
  const inventory=await buildResourceInventory({publicRoot,releaseCommit});
  const review=buildResourcePolicyReview(inventory);
  process.stdout.write(JSON.stringify(outputMode==="--summary"?summarizeResourcePolicyReview(review):review,null,2)+"\n");
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href) {
  main(process.argv.slice(2)).catch((error)=>{
    process.stderr.write("B2G-8.3 resource policy review failed: "+error.message+"\n");
    process.exitCode=1;
  });
}
