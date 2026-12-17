import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { buildResourcePolicyReview,deriveResourcePolicy,summarizeResourcePolicyReview,RESOURCE_POLICY_PURPOSE } from "../../scripts/b2g83/resource-policy.mjs";

const RELEASE="a".repeat(40);
function inventory(paths) {
  const entries=paths.map((sourcePath,index)=>({
    sourcePath,urlPath:"/"+sourcePath.slice("public/".length).split("/").map(encodeURIComponent).join("/"),
    sha256:String(index+1).padStart(64,"0"),byteLength:100+index,
    resourceClass:sourcePath.endsWith(".html")?"GENERATED_JOBS_PAGE_REVIEW":
      sourcePath.endsWith("sw.js")||sourcePath.endsWith("manifest.json")?"CONTROL_OR_NAVIGATION":
      sourcePath.includes("/assets/")||sourcePath.includes("/brand/")?"STATIC_ASSET_CANDIDATE_REVIEW":
      sourcePath.endsWith(".json")||sourcePath.endsWith(".csv")?"PUBLIC_DATASET_REVIEW":"OTHER_PUBLIC_FILE_REVIEW",
    cacheDisposition:sourcePath.includes("syllabus-intelligence-blueprint")?"EXCLUDED":"NOT_ADMITTED",
    cacheEligible:false,freshnessPolicy:"NOT_ASSIGNED",
  }));
  const body={
    schema:"apexia.b2g83.public-resource-inventory/1",purpose:"REVIEW_ONLY_NOT_A_CACHE_ALLOWLIST",
    releaseCommit:RELEASE,trust:{authenticated:false,cacheUseAuthorized:false},
    measurement:{httpTransferMeasured:false,supportedDeviceStorageMeasured:false},
    admission:{admittedResourceCount:0,serviceWorkerMayConsume:false},entries,
  };
  return {...body,inventoryDigest:createHash("sha256").update(JSON.stringify(body)).digest("hex")};
}
const datasetPaths=[
  "public/data/jobs/authorities.json","public/data/jobs/authorities.csv",
  "public/data/jobs/exams.json","public/data/jobs/exams.csv",
  "public/data/jobs/posts.json","public/data/jobs/posts.csv",
  "public/data/jobs/registers.json","public/data/jobs/registers.csv",
  "public/data/jobs/relations.json",
];

test("all nine stable corpus exports remain review-only with no assigned freshness",()=>{
  for(const sourcePath of datasetPaths){
    const policy=deriveResourcePolicy({sourcePath,urlPath:"/"+sourcePath.slice("public/".length),sha256:"b".repeat(64),byteLength:12,resourceClass:"PUBLIC_DATASET_REVIEW"});
    assert.equal(policy.cacheDisposition,"REVIEW_REQUIRED",sourcePath);
    assert.equal(policy.cacheEligible,false,sourcePath);
    assert.equal(policy.freshness.contractClass,"NOT_ASSIGNED_NO_STALE_FALLBACK",sourcePath);
    assert.ok(policy.requiredEvidence.includes("trusted_release_manifest_with_a_separately_anchored_authenticity_decision"));
  }
});
test("official notices, vacancies and RSS are explicitly network-only with no stale allowance",()=>{
  for(const sourcePath of ["public/data/jobs/notices.json","public/data/jobs/notices.csv","public/data/jobs/vacancies.csv","public/jobs/rss.xml"]){
    const policy=deriveResourcePolicy({sourcePath,urlPath:"/"+sourcePath.slice("public/".length),sha256:"c".repeat(64),byteLength:10,resourceClass:"PUBLIC_DATASET_REVIEW"});
    assert.equal(policy.cacheDisposition,"NETWORK_ONLY",sourcePath);
    assert.equal(policy.freshness.staleAllowanceHours,0,sourcePath);
  }
});
test("composite search indexes cannot inherit a permissive freshness rule",()=>{
  for(const sourcePath of ["public/data/jobs/search-index.json","public/jobs/search.json","public/jobs/search-terms.json"]){
    const policy=deriveResourcePolicy({sourcePath,urlPath:"/"+sourcePath.slice("public/".length),sha256:"d".repeat(64),byteLength:11,resourceClass:"PUBLIC_DATASET_REVIEW"});
    assert.equal(policy.cacheDisposition,"REVIEW_REQUIRED");
    assert.equal(policy.freshness.staleAllowanceHours,0);
    assert.ok(policy.requiredEvidence.includes("single_generation_id_bound_to_every_input_and_output"));
  }
});
test("hashed code and versioned brand rules retain their 8.1 freshness limits but current URLs are not admitted",()=>{
  const code=deriveResourcePolicy({sourcePath:"public/jobs/assets/jobs.css",urlPath:"/jobs/assets/jobs.css",sha256:"e".repeat(64),byteLength:10,resourceClass:"STATIC_ASSET_CANDIDATE_REVIEW"});
  assert.equal(code.freshness.contractClass,"B2G81_CONTENT_HASHED_JS_CSS");
  assert.equal(code.urlBinding.contentAddressed,false);
  assert.equal(code.cacheDisposition,"REVIEW_REQUIRED");
  const brand=deriveResourcePolicy({sourcePath:"public/brand/icon-192.png",urlPath:"/brand/icon-192.png",sha256:"f".repeat(64),byteLength:10,resourceClass:"STATIC_ASSET_CANDIDATE_REVIEW"});
  assert.equal(brand.freshness.maxAgeDays,30);
  assert.equal(brand.freshness.staleAllowanceDays,30);
  assert.equal(brand.urlBinding.contentAddressed,false);
  assert.equal(brand.cacheEligible,false);
});
test("generated HTML route responses and service-worker control artefacts are not cache content",()=>{
  const page=deriveResourcePolicy({sourcePath:"public/jobs/index.html",urlPath:"/jobs/index.html",sha256:"1".repeat(64),byteLength:50,resourceClass:"GENERATED_JOBS_PAGE_REVIEW"});
  assert.equal(page.cacheDisposition,"NETWORK_ONLY_ROUTE_RESPONSE");
  const worker=deriveResourcePolicy({sourcePath:"public/jobs/life/sw.js",urlPath:"/jobs/life/sw.js",sha256:"2".repeat(64),byteLength:50,resourceClass:"CONTROL_OR_NAVIGATION"});
  assert.equal(worker.cacheDisposition,"CONTROL_ONLY");
});
test("unknown public files fail closed and never inherit a neighbour's policy",()=>{
  const policy=deriveResourcePolicy({sourcePath:"public/new/unknown.bin",urlPath:"/new/unknown.bin",sha256:"3".repeat(64),byteLength:0,resourceClass:"OTHER_PUBLIC_FILE_REVIEW"});
  assert.equal(policy.policyId,"B2G83-POLICY-UNMAPPED-PUBLIC-RESOURCE");
  assert.equal(policy.cacheDisposition,"REVIEW_REQUIRED");
  assert.equal(policy.cacheEligible,false);
});
test("inventory review rejects any admitted or mutable entry even if its digest is recomputed",()=>{
  const candidate=inventory(["public/jobs/index.html"]);
  candidate.entries[0].cacheEligible=true;
  const {inventoryDigest,...body}=candidate;
  candidate.inventoryDigest=createHash("sha256").update(JSON.stringify(body)).digest("hex");
  assert.throws(()=>buildResourcePolicyReview(candidate),/CACHE_ELIGIBLE_INVENTORY_ENTRY_NOT_ALLOWED/);
});
test("policy review is deterministic, digest-bound and always non-admitting",()=>{
  const source=inventory([
    ...datasetPaths,
    "public/data/jobs/notices.json","public/data/jobs/notices.csv","public/data/jobs/vacancies.csv",
    "public/data/jobs/search-index.json","public/jobs/search.json","public/jobs/search-terms.json",
    "public/jobs/assets/jobs.css","public/brand/icon-192.png","public/jobs/index.html",
    "public/jobs/life/data/catalogue.json","public/jobs/life/sw.js","public/data/syllabus-intelligence-blueprint-v1.json",
  ]);
  const first=buildResourcePolicyReview(source),second=buildResourcePolicyReview(source);
  assert.deepEqual(first,second);
  assert.equal(first.purpose,RESOURCE_POLICY_PURPOSE);
  assert.equal(first.admission.admittedResourceCount,0);
  assert.equal(first.admission.serviceWorkerMayConsume,false);
  assert.ok(first.resourcePolicies.every(item=>item.cacheEligible===false&&["NOT_ADMITTED","EXCLUDED"].includes(item.admissionDecision)));
  const summary=summarizeResourcePolicyReview(first);
  assert.equal(summary.entryCount,source.entries.length);
  assert.equal(summary.admission.cacheEligible,false);
  const {policyDigest,...body}=first;
  assert.equal(policyDigest,createHash("sha256").update(JSON.stringify(body)).digest("hex"));
});
test("life catalogue remains unassigned pending its source and rules lineage",()=>{
  const policy=deriveResourcePolicy({sourcePath:"public/jobs/life/data/catalogue.json",urlPath:"/jobs/life/data/catalogue.json",sha256:"4".repeat(64),byteLength:99,resourceClass:"PUBLIC_DATASET_REVIEW"});
  assert.equal(policy.cacheDisposition,"REVIEW_REQUIRED");
  assert.equal(policy.freshness.contractClass,"NOT_ASSIGNED_NO_STALE_FALLBACK");
  assert.ok(policy.requiredEvidence.includes("catalogue_producer_rule_source_and_exam_cycle_input_ids"));
});
test("resource policy rejects a path and URL identity mismatch",()=>{
  assert.throws(()=>deriveResourcePolicy({sourcePath:"public/jobs/a.json",urlPath:"/jobs/b.json",sha256:"5".repeat(64),byteLength:3,resourceClass:"PUBLIC_DATASET_REVIEW"}),/INVENTORY_PATH_IDENTITY_MISMATCH/);
});
