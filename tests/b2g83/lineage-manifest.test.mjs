import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdtemp, mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import {
  buildLineageManifest,
  gitBlobSha1,
  summarizeLineageManifest,
  LINEAGE_PURPOSE,
} from "../../scripts/b2g83/lineage-manifest.mjs";

async function fixture(t) {
  const root = await mkdtemp(path.join(os.tmpdir(), "apexia-lineage-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  const files = {
    "source.json": JSON.stringify([{ id: "x" }]),
    "output.csv": "id\r\nx\r\n",
    "producer.mjs": "export const build = true;\n",
    "consumer.js": "fetch('/output.csv');\n",
    "legacy.json": JSON.stringify({ rows: [] }),
  };
  for (const [name, content] of Object.entries(files)) {
    const target = path.join(root, name);
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, content);
  }
  return root;
}

const workstreams = [{
  id: "fixture-projection",
  producerStatus: "MAPPED",
  inputs: ["source.json"],
  outputs: ["output.csv"],
  producerPaths: ["producer.mjs"],
  consumerPaths: ["consumer.js"],
  note: "fixture only",
}];
const unmapped = [{
  path: "legacy.json",
  status: "UNMAPPED",
  discoveredConsumers: [],
  note: "No active consumer discovered in fixture.",
}];

test("manifest is deterministic, binds blob/content hashes and never authorizes cache use", async (t) => {
  const repoRoot = await fixture(t);
  const args = { repoRoot, releaseCommit: "a".repeat(40), sourceSnapshots: ["source.json"], workstreams, unmappedArtifacts: unmapped };
  const first = await buildLineageManifest(args);
  const second = await buildLineageManifest(args);
  assert.deepEqual(first, second);
  assert.equal(first.purpose, LINEAGE_PURPOSE);
  assert.equal(first.admission.admittedResourceCount, 0);
  assert.equal(first.admission.cacheEligible, false);
  assert.equal(first.admission.serviceWorkerMayConsume, false);
  assert.equal(first.trust.authenticated, false);
  const source = first.artifacts.find((item) => item.path === "source.json");
  const bytes = Buffer.from(JSON.stringify([{ id: "x" }]));
  assert.equal(source.sha256, createHash("sha256").update(bytes).digest("hex"));
  assert.equal(source.gitBlobSha1, gitBlobSha1(bytes));
  assert.equal(source.jsonShape.rowCount, 1);
  const summary = summarizeLineageManifest(first);
  assert.equal(summary.artifactCount, 5);
  assert.equal(summary.unmappedArtifactCount, 1);
  assert.equal(summary.admission.cacheEligible, false);
});

test("manifest rejects a missing file rather than silently omitting provenance", async (t) => {
  const repoRoot = await fixture(t);
  await assert.rejects(
    buildLineageManifest({ repoRoot, releaseCommit: "b".repeat(40), sourceSnapshots: ["missing.json"], workstreams: [], unmappedArtifacts: [] }),
    /ENOENT/
  );
});

test("manifest rejects malformed release identity and unsafe paths", async (t) => {
  const repoRoot = await fixture(t);
  await assert.rejects(buildLineageManifest({ repoRoot, releaseCommit: "short", sourceSnapshots: [], workstreams: [], unmappedArtifacts: [] }), /full 40-character Git SHA/);
  await assert.rejects(buildLineageManifest({ repoRoot, releaseCommit: "c".repeat(40), sourceSnapshots: ["../escape"], workstreams: [], unmappedArtifacts: [] }), /UNSAFE_REPOSITORY_PATH/);
});

test("JSON artifact corruption fails the manifest rather than weakening evidence", async (t) => {
  const repoRoot = await fixture(t);
  await writeFile(path.join(repoRoot, "source.json"), "{bad json");
  await assert.rejects(
    buildLineageManifest({ repoRoot, releaseCommit: "d".repeat(40), sourceSnapshots: ["source.json"], workstreams: [], unmappedArtifacts: [] }),
    /INVALID_JSON_ARTIFACT/
  );
});
