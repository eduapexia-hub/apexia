#!/usr/bin/env node
/**
 * Read-only B2G-8.3 lineage manifest.
 * Reads Git tree/blob metadata only; never opens or parses dataset contents.
 * Unsigned evidence only: not a trust root, cache allowlist or service-worker input.
 */
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { lstat } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

export const LINEAGE_SCHEMA = "apexia.b2g83.resource-lineage-manifest/3";
export const LINEAGE_PURPOSE = "REVIEW_ONLY_UNSIGNED_NOT_A_TRUST_ROOT";
export const SOURCE_SNAPSHOTS = [
  "public/data/jobs/authorities.json", "public/data/jobs/exams.json",
  "public/data/jobs/posts.json", "public/data/jobs/registers.json",
  "public/data/jobs/notices.json", "public/data/jobs/relations.json",
];
export const SOURCE_WORKSTREAMS = [
  { id:"jobs-static-csv-projections", producerStatus:"MAPPED_DETERMINISTIC_PROJECTION",
    inputs:["public/data/jobs/authorities.json","public/data/jobs/exams.json","public/data/jobs/posts.json","public/data/jobs/notices.json","public/data/jobs/registers.json"],
    outputs:["public/data/jobs/authorities.csv","public/data/jobs/exams.csv","public/data/jobs/posts.csv","public/data/jobs/notices.csv","public/data/jobs/registers.csv"],
    generatorFiles:["app/jobs/_gen/static-csv.mjs","app/jobs/_gen/feeds.mjs"], consumerFiles:[],
    note:"Read-only byte-parity is separately checked in CI. Projection parity does not confer cache eligibility." },
  { id:"jobs-vacancy-rss-sitemap", producerStatus:"MAPPED_DETERMINISTIC_FROM_RELATIONS_AND_ROUTE_TREE",
    inputs:["public/data/jobs/relations.json","public/data/jobs/authorities.json","app/jobs/_gen/app_sitemap_allowlist.json","public/robots.txt"],
    outputs:["public/data/jobs/vacancies.csv","public/jobs/rss.xml","public/sitemap.xml"],
    directoryInputs:["public/jobs"], expectedAbsentOutputs:["public/jobs/sitemap.xml"],
    generatorFiles:["app/jobs/_gen/feeds.mjs"], consumerFiles:[],
    note:"The sitemap consumes the committed public/jobs route tree plus the allowlist and robots.txt. The tree is bound by Git tree SHA; the retired Jobs-only sitemap is asserted absent. No route/blob contents are read." },
  { id:"jobs-active-search", producerStatus:"MAPPED_ACTIVE_BUILD_AND_CLIENT",
    inputs:["public/data/jobs/authorities.json","public/data/jobs/exams.json","public/data/jobs/posts.json","public/data/jobs/registers.json","public/data/jobs/relations.json","docs/NUMBERS.json","app/jobs/_data/x8-search-aliases.json"],
    outputs:["public/jobs/search.json","public/jobs/search-terms.json"],
    generatorFiles:["app/jobs/_gen/build.mjs","app/jobs/_gen/composites.mjs","app/jobs/_gen/feeds.mjs","app/jobs/_gen/freshness.mjs","app/jobs/_gen/exam-contract.mjs","app/jobs/_gen/vacancy-notice-detail.mjs","app/jobs/_gen/authority-profile.mjs","app/jobs/_gen/detail-state.mjs"],
    consumerFiles:["app/jobs/pages/search.js"], semanticReviewAllowed:false, ownerDecisionGate:"RL1-R9-UNTRACED-POSTS",
    note:"Only Git object metadata is recorded; no search/post content is read or semantically reviewed pending owner disposition." },
  { id:"life-public-catalogue", producerStatus:"MAPPED_BUILD_INPUTS_AND_OUTPUT",
    inputs:["public/data/jobs/exams.json","public/data/jobs/authorities.json","docs/m3/rules/rules.json","docs/m3/rules/coverage.json","docs/m3/rules/windows.json","docs/m3/rules/directory_patterns.json","docs/m3/notices/set-27-advt-2025.pdf","docs/m3/notices/wbssc-rules-2025-appointment.pdf","docs/f1/syllabus_completeness.csv"],
    outputs:["public/jobs/life/data/catalogue.json"],
    generatorFiles:["app/jobs/life/_gen/build-life.mjs","app/jobs/life/_engine/engine.mjs"],
    consumerFiles:["app/jobs/life/_client/life.js"],
    note:"The catalogue records build_for/build_at values; no common generation ID binds it to other Jobs outputs." },
];
export const UNMAPPED_ARTIFACTS = [{path:"public/data/jobs/search-index.json",status:"LEGACY_OUTPUT_PRODUCER_NOT_IDENTIFIED",discoveredConsumers:[],note:"The active search client consumes /jobs/search.json and /jobs/search-terms.json, not this path. Retain pending owner/maintainer classification."}];
export const VALIDATION_HARNESS = ["package.json",".github/workflows/b2g93-mail-lifecycle.yml","scripts/b2g83/lineage-manifest.mjs","tests/b2g83/lineage-manifest.test.mjs"];
export const SOURCE_SYSTEM_OBSERVATION = {description:"relations.json metadata describes a read-only export from the jobs schema",exportedOn:"2026-11-22",databaseSnapshotId:null,sourceSystemRevision:null,limitation:"No database snapshot/export transaction identity is present in the inspected committed metadata."};
export const GOVERNANCE_OBSERVATIONS = [{id:"RL1-R9-UNTRACED-POSTS",status:"OWNER_DISPOSITION_REQUIRED",affectedPaths:["public/data/jobs/posts.json","public/data/jobs/relations.json","public/data/jobs/search-index.json","public/jobs/search.json"],note:"Historical RL1 marks 27 UNTRACED posts internal-only; R9 later restored all 348 by AGENT DECISION and cites an approval record absent from repository/history. Current relations metadata confirms 348 public. This manifest records Git object metadata only and does not decide public exposure.",contentReviewed:false}];

const stable=(a,b)=>a<b?-1:a>b?1:0;
const digest=value=>createHash("sha256").update(value).digest("hex");
function git(root,args){return execFileSync("git",args,{cwd:root,encoding:"utf8",stdio:["ignore","pipe","pipe"]});}
function normalizeRepoPath(value){
  if(typeof value!=="string"||!value||path.isAbsolute(value))throw new TypeError("Manifest paths must be non-empty repository-relative paths.");
  const normalized=value.split(path.sep).join("/");
  if(normalized.split("/").some(part=>!part||part==="."||part===".."))throw new Error("UNSAFE_REPOSITORY_PATH:"+value);
  return normalized;
}
function sortedUnique(values){
  const items=values.map(normalizeRepoPath);
  if(new Set(items).size!==items.length)throw new Error("DUPLICATE_LINEAGE_PATH");
  return items.sort(stable);
}
async function assertRepository(root,commit){
  const stat=await lstat(root);
  if(stat.isSymbolicLink()||!stat.isDirectory())throw new TypeError("repoRoot must be a real directory.");
  const top=path.resolve(git(root,["rev-parse","--show-toplevel"]).trim());
  if(top!==root)throw new Error("REPO_ROOT_MUST_BE_GIT_TOP_LEVEL:"+top);
  const resolved=git(root,["rev-parse","--verify",commit+"^{commit}"]).trim().toLowerCase();
  if(resolved!==commit.toLowerCase())throw new Error("RELEASE_COMMIT_NOT_RESOLVED_EXACTLY");
}
function parseTreeEntryRows(root,commit,relativePath){
  return git(root,["ls-tree","-z",commit,"--",relativePath]).split("\0").filter(Boolean).map(row=>{
    const tab=row.indexOf("\t");
    if(tab<0)throw new Error("INVALID_GIT_TREE_ENTRY:"+relativePath);
    const [mode,type,sha]=row.slice(0,tab).split(" ");
    return {mode,type,sha,path:row.slice(tab+1)};
  }).filter(entry=>entry.path===relativePath);
}
function gitObjectSize(root,sha,filePath){
  const size=git(root,["cat-file","-s",sha]).trim();
  if(!/^\d+$/.test(size)||!Number.isSafeInteger(Number(size)))throw new Error("INVALID_GIT_OBJECT_SIZE:"+filePath);
  return Number(size);
}
function treeArtifact(root,commit,filePath){
  const found=parseTreeEntryRows(root,commit,filePath);
  if(found.length!==1)throw new Error((found.length?"AMBIGUOUS_GIT_TREE_PATH:":"LINEAGE_PATH_MISSING_FROM_RELEASE:")+filePath);
  const entry=found[0];
  if(entry.type!=="blob"||!["100644","100755"].includes(entry.mode)||!/^[a-f0-9]{40}$/i.test(entry.sha))throw new Error("LINEAGE_PATH_NOT_A_REGULAR_FILE:"+filePath);
  return {path:filePath,mode:entry.mode,type:entry.type,gitBlobSha:entry.sha.toLowerCase(),byteLength:gitObjectSize(root,entry.sha,filePath)};
}
function directoryArtifact(root,commit,directoryPath){
  const found=parseTreeEntryRows(root,commit,directoryPath);
  if(found.length!==1)throw new Error((found.length?"AMBIGUOUS_GIT_DIRECTORY:":"LINEAGE_DIRECTORY_MISSING_FROM_RELEASE:")+directoryPath);
  const entry=found[0];
  if(entry.type!=="tree"||entry.mode!=="040000"||!/^[a-f0-9]{40}$/i.test(entry.sha))throw new Error("LINEAGE_PATH_NOT_A_DIRECTORY:"+directoryPath);
  return {path:directoryPath,mode:entry.mode,type:entry.type,gitTreeSha:entry.sha.toLowerCase(),objectByteLength:gitObjectSize(root,entry.sha,directoryPath)};
}
function absentArtifact(root,commit,filePath){
  const found=parseTreeEntryRows(root,commit,filePath);
  if(found.length)throw new Error("EXPECTED_ABSENT_PATH_PRESENT:"+filePath);
  return {path:filePath,status:"ABSENT_FROM_RELEASE_TREE"};
}
export async function buildLineageManifest({repoRoot,releaseCommit,sourceSnapshots=SOURCE_SNAPSHOTS,workstreams=SOURCE_WORKSTREAMS,unmappedArtifacts=UNMAPPED_ARTIFACTS,validationHarness=VALIDATION_HARNESS,sourceSystemObservation=SOURCE_SYSTEM_OBSERVATION,governanceObservations=GOVERNANCE_OBSERVATIONS}){
  if(typeof repoRoot!=="string"||!repoRoot.trim())throw new TypeError("repoRoot is required.");
  if(typeof releaseCommit!=="string"||!/^[a-f0-9]{40}$/i.test(releaseCommit))throw new TypeError("releaseCommit must be a full 40-character Git commit SHA.");
  const root=path.resolve(repoRoot); await assertRepository(root,releaseCommit);
  const works=workstreams.map(work=>{
    if(!work||typeof work.id!=="string"||!work.id)throw new TypeError("Each workstream requires an id.");
    for(const field of ["inputs","outputs","generatorFiles","consumerFiles"])if(!Array.isArray(work[field]))throw new TypeError("Workstream "+work.id+" requires "+field+".");
    return {id:work.id,producerStatus:work.producerStatus,inputs:sortedUnique(work.inputs),outputs:sortedUnique(work.outputs),directoryInputs:sortedUnique(work.directoryInputs||[]),expectedAbsentOutputs:sortedUnique(work.expectedAbsentOutputs||[]),generatorFiles:sortedUnique(work.generatorFiles),consumerFiles:sortedUnique(work.consumerFiles),semanticReviewAllowed:work.semanticReviewAllowed!==false,ownerDecisionGate:work.ownerDecisionGate||null,note:work.note||""};
  }).sort((a,b)=>stable(a.id,b.id));
  const snapshots=sortedUnique(sourceSnapshots);
  const unmapped=unmappedArtifacts.map(item=>({path:normalizeRepoPath(item.path),status:item.status,discoveredConsumers:[...(item.discoveredConsumers||[])].sort(stable),note:item.note||""})).sort((a,b)=>stable(a.path,b.path));
  const harness=sortedUnique(validationHarness), all=new Set(snapshots);
  for(const work of works)for(const field of ["inputs","outputs","generatorFiles","consumerFiles"])for(const item of work[field])all.add(item);
  for(const item of unmapped)all.add(item.path);
  for(const item of harness)all.add(item);
  const directories=new Set(), expectedAbsent=new Set();
  for(const work of works){for(const item of work.directoryInputs)directories.add(item);for(const item of work.expectedAbsentOutputs)expectedAbsent.add(item);}
  const artifacts=[...all].sort(stable).map(item=>treeArtifact(root,releaseCommit,item));
  const directoryArtifacts=[...directories].sort(stable).map(item=>directoryArtifact(root,releaseCommit,item));
  const absentArtifacts=[...expectedAbsent].sort(stable).map(item=>absentArtifact(root,releaseCommit,item));
  const body={
    schema:LINEAGE_SCHEMA,purpose:LINEAGE_PURPOSE,releaseCommit:releaseCommit.toLowerCase(),
    inspection:{method:"GIT_TREE_AND_BLOB_METADATA_ONLY",blobContentsRead:false,treeContentsRead:false,datasetContentParsed:false,workingTreeRead:false,note:"All file identities and byte lengths come from the exact release commit's Git tree/blob metadata. No source, output or consumer file content is opened."},
    sourceSnapshots:snapshots,workstreams:works,unmappedArtifacts:unmapped,validationHarness:harness,artifacts,directoryArtifacts,absentArtifacts,sourceSystemObservation,governanceObservations,
    trust:{authenticated:false,trustRoot:false,separatelyAnchoredVerifierApproved:false,cacheUseAuthorized:false,note:"Git blob SHA identifies committed bytes; neither it nor the manifest digest authenticates source, publisher or release origin."},
    admission:{admittedResourceCount:0,cacheEligible:false,serviceWorkerMayConsume:false},
    limitations:["No database snapshot identity or source-system revision was supplied by the inspected committed evidence.","File identity does not prove source accuracy, publication freshness or common atomic generation.","The manifest is unsigned, review-only and not consumed by the service worker.","No HTTP transfer, supported-device storage or deployed browser/Android lifecycle measurement is implied.","RL1/R9 owner disposition remains required before semantic review of the 27 untraced posts or composites containing them."]
  };
  return {...body,manifestDigest:digest(JSON.stringify(body))};
}
export function summarizeLineageManifest(manifest){
  if(!manifest||manifest.schema!==LINEAGE_SCHEMA||!Array.isArray(manifest.artifacts))throw new TypeError("A complete lineage manifest is required.");
  return {schema:manifest.schema,purpose:manifest.purpose,releaseCommit:manifest.releaseCommit,manifestDigest:manifest.manifestDigest,artifactCount:manifest.artifacts.length,directoryArtifactCount:manifest.directoryArtifacts.length,absentArtifactCount:manifest.absentArtifacts.length,sourceSnapshotCount:manifest.sourceSnapshots.length,workstreamCount:manifest.workstreams.length,unmappedArtifactCount:manifest.unmappedArtifacts.length,ownerDispositionCount:manifest.governanceObservations.filter(x=>x.status==="OWNER_DISPOSITION_REQUIRED").length,blobContentsRead:manifest.inspection.blobContentsRead,treeContentsRead:manifest.inspection.treeContentsRead,datasetContentParsed:manifest.inspection.datasetContentParsed,trust:manifest.trust,admission:manifest.admission};
}
async function main(argv){
  const [repoRoot,releaseCommit,mode]=argv;
  if(!repoRoot||!releaseCommit||(mode&&mode!=="--summary"))throw new Error("Usage: node scripts/b2g83/lineage-manifest.mjs <repo-root> <full-40-char-release-commit> [--summary]");
  const manifest=await buildLineageManifest({repoRoot,releaseCommit});
  process.stdout.write(JSON.stringify(mode==="--summary"?summarizeLineageManifest(manifest):manifest,null,2)+"\n");
}
if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href)main(process.argv.slice(2)).catch(error=>{process.stderr.write("B2G-8.3 lineage manifest failed: "+error.message+"\n");process.exitCode=1;});
