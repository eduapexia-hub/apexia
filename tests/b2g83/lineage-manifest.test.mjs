import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtemp, mkdir, rm, writeFile, symlink } from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import { buildLineageManifest, summarizeLineageManifest, LINEAGE_PURPOSE } from "../../scripts/b2g83/lineage-manifest.mjs";
function git(root,args){return execFileSync("git",args,{cwd:root,encoding:"utf8",stdio:["ignore","pipe","pipe"]}).trim();}
async function fixture(t){
  const root=await mkdtemp(path.join(os.tmpdir(),"apexia-lineage-"));
  t.after(()=>rm(root,{recursive:true,force:true}));
  const files={"source.json":JSON.stringify([{id:"must-not-be-parsed"}]),"output.csv":"id\r\nx\r\n","producer.mjs":"export const build = true;\n","consumer.js":"fetch('/output.csv');\n","legacy.json":"{}","pages/index.html":"<main>fixture</main>","pages/nested/detail.html":"<main>detail</main>"};
  for(const [name,content] of Object.entries(files)){const target=path.join(root,name);await mkdir(path.dirname(target),{recursive:true});await writeFile(target,content);}
  git(root,["init","--quiet"]);git(root,["config","user.name","Apexia Test"]);git(root,["config","user.email","test@example.invalid"]);git(root,["add","-A"]);git(root,["commit","--quiet","-m","fixture"]);
  return {root,commit:git(root,["rev-parse","HEAD"])};
}
const workstreams=[{id:"fixture",producerStatus:"MAPPED",inputs:["source.json"],outputs:["output.csv"],directoryInputs:["pages"],expectedAbsentOutputs:["pages/old-sitemap.xml"],generatorFiles:["producer.mjs"],consumerFiles:["consumer.js"],note:"fixture"}];
const unmapped=[{path:"legacy.json",status:"UNMAPPED",discoveredConsumers:[],note:"legacy"}];

test("manifest binds exact Git tree metadata and never authorizes cache use",async t=>{
  const {root,commit}=await fixture(t),args={repoRoot:root,releaseCommit:commit,sourceSnapshots:["source.json"],workstreams,unmappedArtifacts:unmapped,validationHarness:[]};
  const first=await buildLineageManifest(args),second=await buildLineageManifest(args);
  assert.deepEqual(first,second);assert.equal(first.purpose,LINEAGE_PURPOSE);
  assert.equal(first.admission.admittedResourceCount,0);assert.equal(first.admission.cacheEligible,false);assert.equal(first.admission.serviceWorkerMayConsume,false);
  assert.equal(first.trust.authenticated,false);assert.equal(first.inspection.blobContentsRead,false);assert.equal(first.inspection.datasetContentParsed,false);assert.equal(first.inspection.workingTreeRead,false);
  const source=first.artifacts.find(x=>x.path==="source.json");
  assert.equal(source.gitBlobSha,git(root,["rev-parse","HEAD:source.json"]));assert.equal(source.byteLength,Number(git(root,["cat-file","-s",source.gitBlobSha])));assert.equal("jsonShape" in source,false);
  const directory=first.directoryArtifacts.find(x=>x.path==="pages");
  assert.equal(directory.gitTreeSha,git(root,["rev-parse","HEAD:pages"]));assert.equal(directory.objectByteLength,Number(git(root,["cat-file","-s",directory.gitTreeSha])));
  assert.deepEqual(first.absentArtifacts,[{path:"pages/old-sitemap.xml",status:"ABSENT_FROM_RELEASE_TREE"}]);
  assert.equal(first.inspection.treeContentsRead,false);
  const summary=summarizeLineageManifest(first);assert.equal(summary.artifactCount,5);assert.equal(summary.directoryArtifactCount,1);assert.equal(summary.absentArtifactCount,1);assert.equal(summary.unmappedArtifactCount,1);assert.equal(summary.admission.cacheEligible,false);
});
test("manifest is pinned to release commit and ignores dirty working-tree contents",async t=>{
  const {root,commit}=await fixture(t),args={repoRoot:root,releaseCommit:commit,sourceSnapshots:["source.json"],workstreams,unmappedArtifacts:unmapped,validationHarness:[]};
  const before=await buildLineageManifest(args);await writeFile(path.join(root,"source.json"),"not valid JSON and must not be opened");assert.deepEqual(await buildLineageManifest(args),before);
});
test("manifest rejects missing paths",async t=>{
  const {root,commit}=await fixture(t);await assert.rejects(buildLineageManifest({repoRoot:root,releaseCommit:commit,sourceSnapshots:["missing.json"],workstreams:[],unmappedArtifacts:[],validationHarness:[]}),/LINEAGE_PATH_MISSING_FROM_RELEASE/);
});
test("manifest rejects malformed release identity and unsafe paths",async t=>{
  const {root,commit}=await fixture(t);
  await assert.rejects(buildLineageManifest({repoRoot:root,releaseCommit:"short",sourceSnapshots:[],workstreams:[],unmappedArtifacts:[],validationHarness:[]}),/full 40-character Git commit SHA/);
  await assert.rejects(buildLineageManifest({repoRoot:root,releaseCommit:"a".repeat(40)+"x",sourceSnapshots:[],workstreams:[],unmappedArtifacts:[],validationHarness:[]}),/full 40-character Git commit SHA/);
  await assert.rejects(buildLineageManifest({repoRoot:root,releaseCommit:commit,sourceSnapshots:["../escape"],workstreams:[],unmappedArtifacts:[],validationHarness:[]}),/UNSAFE_REPOSITORY_PATH/);
  await assert.rejects(buildLineageManifest({repoRoot:root,releaseCommit:"d".repeat(40),sourceSnapshots:[],workstreams:[],unmappedArtifacts:[],validationHarness:[]}),/fatal|RELEASE_COMMIT_NOT_RESOLVED_EXACTLY/i);
});
test("manifest rejects a path incorrectly declared absent when it exists",async t=>{
  const {root,commit}=await fixture(t);
  const bad=[{id:"bad-absence",producerStatus:"MAPPED",inputs:[],outputs:[],directoryInputs:[],expectedAbsentOutputs:["source.json"],generatorFiles:[],consumerFiles:[]}];
  await assert.rejects(buildLineageManifest({repoRoot:root,releaseCommit:commit,sourceSnapshots:[],workstreams:bad,unmappedArtifacts:[],validationHarness:[]}),/EXPECTED_ABSENT_PATH_PRESENT/);
});
test("manifest rejects file paths incorrectly declared as directory inputs",async t=>{
  const {root,commit}=await fixture(t);
  const bad=[{id:"bad-directory",producerStatus:"MAPPED",inputs:[],outputs:[],directoryInputs:["source.json"],expectedAbsentOutputs:[],generatorFiles:[],consumerFiles:[]}];
  await assert.rejects(buildLineageManifest({repoRoot:root,releaseCommit:commit,sourceSnapshots:[],workstreams:bad,unmappedArtifacts:[],validationHarness:[]}),/LINEAGE_PATH_NOT_A_DIRECTORY/);
});
test("manifest rejects symlinks in the release tree",async t=>{
  const {root}=await fixture(t);await rm(path.join(root,"source.json"));await writeFile(path.join(root,"target.json"),"{}");await symlink("target.json",path.join(root,"source.json"));
  git(root,["add","-A"]);git(root,["commit","--quiet","-m","symlink"]);const commit=git(root,["rev-parse","HEAD"]);
  await assert.rejects(buildLineageManifest({repoRoot:root,releaseCommit:commit,sourceSnapshots:["source.json"],workstreams:[],unmappedArtifacts:[],validationHarness:[]}),/LINEAGE_PATH_NOT_A_REGULAR_FILE/);
});
