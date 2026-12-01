// B2G-1 snapshot integrity guard.
// Verifies exact committed artifact bytes using Git's canonical blob SHA-1 framing.
// Integrity is NOT proof that separately generated exports share an atomic snapshot.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(fileURLToPath(new URL("..", import.meta.url)));
const MANIFEST_PATH = "docs/b2g/B2G-1_SNAPSHOT_MANIFEST_2026-12-02.json";
const manifest = JSON.parse(readFileSync(resolve(ROOT, MANIFEST_PATH), "utf8"));

function gitBlobSha1(bytes) {
  const body = Buffer.isBuffer(bytes) ? bytes : Buffer.from(bytes);
  const header = Buffer.from(`blob ${body.length}\0`, "utf8");
  return createHash("sha1").update(header).update(body).digest("hex");
}
assert.equal(gitBlobSha1(Buffer.from("hello", "utf8")), "b6fc4c620b67d95f953a5c1c1230aaab5db5a1b0",
  "Git object framing self-test failed");
assert.equal(manifest.schema_version, 1, "unsupported snapshot manifest schema");
assert.equal(manifest.integrity_algorithm, "git-blob-sha1", "unexpected integrity algorithm");
assert.equal(manifest.snapshot_consistency, "NOT_PROVEN_NON_ATOMIC",
  "do not silently upgrade historical snapshot consistency to atomic");
assert.ok(Array.isArray(manifest.files), "manifest inventory is missing");
const REQUIRED_PATHS = [
  "public/data/jobs/authorities.json",
  "public/data/jobs/authorities.csv",
  "public/data/jobs/exams.json",
  "public/data/jobs/exams.csv",
  "public/data/jobs/posts.json",
  "public/data/jobs/posts.csv",
  "public/data/jobs/notices.json",
  "public/data/jobs/registers.json",
  "public/data/jobs/relations.json",
  "docs/NUMBERS.json",
];
assert.deepEqual(
  [...manifest.files.map((item) => item?.path)].sort(),
  [...REQUIRED_PATHS].sort(),
  "manifest inventory must contain exactly the required B2G-1 snapshot artifacts",
);

const seen = new Set();
const failures = [];
for (const item of manifest.files) {
  const path = item?.path;
  if (typeof path !== "string" || !path || path.startsWith("/") || path.split("/").includes("..")) {
    failures.push(`invalid manifest path: ${String(path)}`);
    continue;
  }
  if (seen.has(path)) { failures.push(`duplicate manifest path: ${path}`); continue; }
  seen.add(path);
  const absolute = resolve(ROOT, path);
  if (!absolute.startsWith(ROOT + sep)) { failures.push(`path escapes repository root: ${path}`); continue; }
  let bytes;
  try { bytes = readFileSync(absolute); }
  catch { failures.push(`missing snapshot artifact: ${path}`); continue; }
  if (!/^[a-f0-9]{40}$/.test(item.git_blob_sha1 ?? "")) { failures.push(`${path}: invalid Git blob SHA-1 in manifest`); continue; }
  const actual = gitBlobSha1(bytes);
  if (actual !== item.git_blob_sha1) {
    failures.push(`${path}: Git blob SHA-1 mismatch; expected ${item.git_blob_sha1}, got ${actual}`);
  }
}
if (failures.length) {
  console.error("B2G-1 snapshot manifest FAIL");
  for (const failure of failures) console.error(`FAIL ${failure}`);
  process.exit(1);
}
console.log(`PASS B2G-1 snapshot manifest: ${seen.size} committed artifacts match exact Git blob hashes`);
console.log(`LIMITATION: snapshot consistency is ${manifest.snapshot_consistency}; integrity is not atomic-generation proof`);
