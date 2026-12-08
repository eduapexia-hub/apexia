import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { evaluateB2G73Fixture } from "./evaluate-b2g73-fixture.mjs";

const root = new URL("../../", import.meta.url);
async function bytes(path) { return readFile(new URL(path,root)); }
function gitBlobSha(buffer) {
  const header=Buffer.from(`blob ${buffer.length}\0`);
  return createHash("sha1").update(header).update(buffer).digest("hex");
}
async function json(path) { return JSON.parse((await bytes(path)).toString("utf8")); }

const pinnedInputs = {
  "public/data/jobs/exams.json":"5bf9c33877578fe0a68d1574d2ffad488296071b",
  "public/data/jobs/relations.json":"15126f62c5949d16818bf230d8bd8d9212abd0c1",
  "public/data/jobs/authorities.json":"49b08381ec2af26409c3714860d9a094c4295b2d",
  "public/data/jobs/posts.json":"bd99acaf4fae5c03b448df3c0c6951c5c90119df",
  "public/data/jobs/notices.json":"406ce92b9b746565e20d445059361c0389318651",
  "public/data/jobs/registers.json":"895fffc3e082649ad4153d1741be93e64d83cac3"
};
const pinnedCsv = {
  "public/data/jobs/authorities.csv":"25e2824bb6d97bf622dc29d704bec1409fae96ec",
  "public/data/jobs/exams.csv":"3eb35720641aa5fe87fc5948a6b2a17a6b9b8a5f",
  "public/data/jobs/posts.csv":"a3d76b0701412543891bbb6b098d6dc5c2cfc701",
  "public/data/jobs/notices.csv":"8b116740d246e6255f6521c556397661e6fab5d9",
  "public/data/jobs/registers.csv":"703efe757a9d28040996101d6ce67643fbd7b7af"
};

test("H4-01 — pinned legacy Jobs JSON source snapshots are byte-identical", async () => {
  for(const [path,sha] of Object.entries(pinnedInputs)) assert.equal(gitBlobSha(await bytes(path)),sha,path+" legacy source changed");
});

test("H4-02 — legacy Jobs source cardinalities and empty cycle arrays remain pinned", async () => {
  const [exams,relations,authorities,posts,notices,registers]=await Promise.all([
    json("public/data/jobs/exams.json"),json("public/data/jobs/relations.json"),
    json("public/data/jobs/authorities.json"),json("public/data/jobs/posts.json"),
    json("public/data/jobs/notices.json"),json("public/data/jobs/registers.json")
  ]);
  assert.equal(exams.length,35);
  assert.equal(authorities.length,268);
  assert.equal(posts.length,348);
  assert.equal(notices.length,7);
  assert.equal(registers.length,4);
  assert.equal(relations.exam_cycles.length,0);
  assert.equal(relations.exam_cycle_authority.length,0);
  assert.equal(relations.exam_post.length,145);
  assert.equal(relations.exam_authority.length,59);
  assert.equal(relations.authority_post.length,380);
});

test("H4-03 — adapter preserves actual legacy family and relation projections exactly", async () => {
  const [exams,relations,authorities,posts]=await Promise.all([
    json("public/data/jobs/exams.json"),json("public/data/jobs/relations.json"),
    json("public/data/jobs/authorities.json"),json("public/data/jobs/posts.json")
  ]);
  const input={authorities,posts,legacyFamilyRows:exams,legacyRelations:relations,events:[],cycles:[],routes:[]};
  const before=JSON.stringify(input);
  const out=evaluateB2G73Fixture(input);
  assert.deepEqual(out.legacyProjection.familyRows,exams);
  assert.deepEqual(out.legacyProjection.legacyRelations,relations);
  assert.deepEqual(out.authorities,authorities);
  assert.deepEqual(out.posts,posts);
  assert.equal(JSON.stringify(input),before);
});

test("H4-04 — committed legacy CSV outputs retain their pinned Git blob identities", async () => {
  for(const [path,sha] of Object.entries(pinnedCsv)) assert.equal(gitBlobSha(await bytes(path)),sha,path+" CSV output changed");
});
