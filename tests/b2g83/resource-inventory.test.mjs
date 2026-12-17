import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { gzipSync } from "node:zlib";
import { mkdtemp, mkdir, readFile, rm, symlink, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import {
  INVENTORY_PURPOSE,
  INVENTORY_SCHEMA,
  buildResourceInventory,
  classifyPublicResource,
  summarizeResourceInventory,
} from "../../scripts/b2g83/resource-inventory.mjs";

const RELEASE = "a".repeat(40);

async function fixtureRoot() {
  const root = await mkdtemp(path.join(os.tmpdir(), "apexia-b2g83-inventory-"));
  const publicRoot = path.join(root, "public");
  await mkdir(path.join(publicRoot, "brand"), { recursive: true });
  await mkdir(path.join(publicRoot, "jobs", "assets"), { recursive: true });
  await mkdir(path.join(publicRoot, "jobs", "life", "data"), { recursive: true });
  await mkdir(path.join(publicRoot, "data"), { recursive: true });
  await writeFile(path.join(publicRoot, "brand", "icon-192.png"), Buffer.from([137, 80, 78, 71]));
  await writeFile(path.join(publicRoot, "jobs", "index.html"), "<html>saved shell</html>\n");
  await writeFile(path.join(publicRoot, "jobs", "assets", "jobs.css"), "body { color: navy; }\n");
  await writeFile(path.join(publicRoot, "jobs", "search.json"), '{"items":[]}\n');
  await writeFile(path.join(publicRoot, "jobs", "life", "data", "catalogue.json"), '{"schema":"test"}\n');
  await writeFile(path.join(publicRoot, "data", "syllabus-intelligence-blueprint-v1.json"), "large-blueprint-fixture\n");
  await writeFile(path.join(publicRoot, "_headers"), "/*\n  X-Frame-Options: DENY\n");
  return { root, publicRoot };
}

test("inventory is deterministic for the same release and public files", async (t) => {
  const { root, publicRoot } = await fixtureRoot();
  t.after(() => rm(root, { recursive: true, force: true }));
  const first = await buildResourceInventory({ publicRoot, releaseCommit: RELEASE });
  const second = await buildResourceInventory({ publicRoot, releaseCommit: RELEASE });
  assert.deepEqual(first, second);
  assert.equal(first.schema, INVENTORY_SCHEMA);
  assert.equal(first.purpose, INVENTORY_PURPOSE);
  assert.equal(first.releaseCommit, RELEASE);
  assert.equal(first.entries.length, 7);
  assert.equal(first.entries.map((item) => item.sourcePath).join("\n"),
    [...first.entries].map((item) => item.sourcePath).sort().join("\n"));
  assert.equal("generatedAt" in first, false);
  assert.equal("timestamp" in first, false);
});

test("each record carries content hash, raw length, media type and synthetic gzip estimate", async (t) => {
  const { root, publicRoot } = await fixtureRoot();
  t.after(() => rm(root, { recursive: true, force: true }));
  const inventory = await buildResourceInventory({ publicRoot, releaseCommit: RELEASE });
  const entry = inventory.entries.find((item) => item.sourcePath === "public/jobs/assets/jobs.css");
  const bytes = await readFile(path.join(publicRoot, "jobs", "assets", "jobs.css"));
  assert.equal(entry.sha256, createHash("sha256").update(bytes).digest("hex"));
  assert.equal(entry.byteLength, bytes.length);
  assert.equal(entry.mediaType, "text/css");
  assert.equal(entry.gzipEstimateBytes, gzipSync(bytes, { level: 9, mtime: 0 }).length);
  assert.ok(entry.gzipEstimateBytes > 0);
  assert.ok(inventory.measurement.decodedBytes >= entry.byteLength);
  assert.equal(inventory.measurement.httpTransferMeasured, false);
  assert.equal(inventory.measurement.supportedDeviceStorageMeasured, false);
});

test("all public entries remain ineligible and policy classes never imply admission", async (t) => {
  const { root, publicRoot } = await fixtureRoot();
  t.after(() => rm(root, { recursive: true, force: true }));
  const inventory = await buildResourceInventory({ publicRoot, releaseCommit: RELEASE });
  assert.equal(inventory.admission.admittedResourceCount, 0);
  assert.equal(inventory.admission.serviceWorkerMayConsume, false);
  assert.ok(inventory.entries.every((entry) => entry.cacheEligible === false));
  assert.ok(inventory.entries.every((entry) => ["NOT_ADMITTED", "EXCLUDED"].includes(entry.cacheDisposition)));
  const blueprint = inventory.entries.find((entry) => entry.urlPath === "/data/syllabus-intelligence-blueprint-v1.json");
  assert.equal(blueprint.resourceClass, "OVERSIZED_BLUEPRINT");
  assert.equal(blueprint.cacheDisposition, "EXCLUDED");
  const control = inventory.entries.find((entry) => entry.urlPath === "/_headers");
  assert.equal(control.resourceClass, "CONTROL_OR_NAVIGATION");
  assert.equal(control.cacheDisposition, "NOT_ADMITTED");
  const catalogue = inventory.entries.find((entry) => entry.urlPath === "/jobs/life/data/catalogue.json");
  assert.equal(catalogue.resourceClass, "PUBLIC_DATASET_REVIEW");
  assert.equal(catalogue.cacheEligible, false);
});

test("classifications preserve explicit review groups without admitting any group", () => {
  assert.equal(classifyPublicResource("jobs/index.html").cacheDisposition, "NOT_ADMITTED");
  assert.equal(classifyPublicResource("jobs/assets/life.js").resourceClass, "STATIC_ASSET_CANDIDATE_REVIEW");
  assert.equal(classifyPublicResource("data/jobs/notices.json").resourceClass, "PUBLIC_DATASET_REVIEW");
  assert.equal(classifyPublicResource("unknown/file.bin").resourceClass, "OTHER_PUBLIC_FILE_REVIEW");
  assert.equal(classifyPublicResource("jobs/life/sw.js").resourceClass, "CONTROL_OR_NAVIGATION");
  assert.equal(classifyPublicResource("jobs/life/sw.js").cacheDisposition, "NOT_ADMITTED");
});

test("inventory digest binds the complete deterministic inventory body", async (t) => {
  const { root, publicRoot } = await fixtureRoot();
  t.after(() => rm(root, { recursive: true, force: true }));
  const inventory = await buildResourceInventory({ publicRoot, releaseCommit: RELEASE });
  const { inventoryDigest, ...body } = inventory;
  assert.equal(inventoryDigest, createHash("sha256").update(JSON.stringify(body)).digest("hex"));
  assert.match(inventoryDigest, /^[a-f0-9]{64}$/);
});

test("invalid release identity is rejected", async (t) => {
  const { root, publicRoot } = await fixtureRoot();
  t.after(() => rm(root, { recursive: true, force: true }));
  await assert.rejects(
    buildResourceInventory({ publicRoot, releaseCommit: "latest" }),
    /full 40-character Git commit SHA/
  );
});

test("symlinks are rejected rather than followed outside the public root", async (t) => {
  const { root, publicRoot } = await fixtureRoot();
  t.after(() => rm(root, { recursive: true, force: true }));
  const outside = path.join(root, "outside-secret.txt");
  await writeFile(outside, "must not be inventoried");
  await symlink(outside, path.join(publicRoot, "linked-file.txt"));
  await assert.rejects(
    buildResourceInventory({ publicRoot, releaseCommit: RELEASE }),
    /SYMLINK_NOT_ALLOWED:linked-file\.txt/
  );
});


test("summary is deterministic and omits resource entries while retaining class counts", async (t) => {
  const { root, publicRoot } = await fixtureRoot();
  t.after(() => rm(root, { recursive: true, force: true }));
  const inventory = await buildResourceInventory({ publicRoot, releaseCommit: RELEASE });
  const summary = summarizeResourceInventory(inventory);
  assert.equal(summary.entryCount, 7);
  assert.equal(summary.resourceClassCounts.OVERSIZED_BLUEPRINT, 1);
  assert.equal(summary.resourceClassCounts.PUBLIC_DATASET_REVIEW, 2);
  assert.equal(summary.cacheDispositionCounts.NOT_ADMITTED, 6);
  assert.equal(summary.cacheDispositionCounts.EXCLUDED, 1);
  assert.equal("entries" in summary, false);
  assert.equal(summary.admission.admittedResourceCount, 0);
});
