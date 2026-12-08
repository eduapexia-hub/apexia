import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { B2G73_TEST_POLICY_VERSION } from "./evaluate-b2g73-fixture.mjs";

const root=new URL("../../",import.meta.url);
function gitBlobSha(buffer){return createHash("sha1").update(Buffer.from(`blob ${buffer.length}\0`)).update(buffer).digest("hex");}

test("H0 — pinned preflight uses the required Node 22 runtime and fixed adapter policy", () => {
  assert.equal(process.versions.node.split(".")[0],"22");
  assert.equal(B2G73_TEST_POLICY_VERSION,"b2g73-test-policy/0");
});

test("H1 — synthetic fixture and machine oracle blobs match their pinned identities", async () => {
  const fixtures=await readFile(new URL("docs/b2g/B2G-7.3_STRUCTURED_SYNTHETIC_FIXTURES_DRAFT_SESSION319_2026-12-07.json",root));
  const oracle=await readFile(new URL("docs/b2g/B2G-7.3_MACHINE_READABLE_EXPECTED_OUTPUT_ORACLE_SESSION325_2026-12-08.json",root));
  assert.equal(gitBlobSha(fixtures),"d5afecb383b074b66f786a30dc05a1618e3f7a28");
  assert.equal(gitBlobSha(oracle),"f7e5139ba3dfb4151c78b0f9d1b60a62eb6eaeb3");
});
