#!/usr/bin/env node
/**
 * Read-only B2G-8.3 source/output lineage manifest.
 * Identifies bytes and producer relationships; it is not a trust root or cache allowlist.
 */
import { createHash } from "node:crypto";
import { lstat, readFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

export const LINEAGE_SCHEMA = "apexia.b2g83.resource-lineage-manifest/1";
export const LINEAGE_PURPOSE = "REVIEW_ONLY_UNSIGNED_NOT_A_TRUST_ROOT";

export const SOURCE_SNAPSHOTS = [
  "public/data/jobs/authorities.json",
  "public/data/jobs/exams.json",
  "public/data/jobs/posts.json",
  "public/data/jobs/registers.json",
  "public/data/jobs/notices.json",
  "public/data/jobs/relations.json",
];

export const SOURCE_WORKSTREAMS = [
  {
    id: "jobs-static-csv-projections",
    producerStatus: "MAPPED_DETERMINISTIC_PROJECTION",
    inputs: [
      "public/data/jobs/authorities.json",
      "public/data/jobs/exams.json",
      "public/data/jobs/posts.json",
      "public/data/jobs/notices.json",
      "public/data/jobs/registers.json",
    ],
    outputs: [
      "public/data/jobs/authorities.csv",
      "public/data/jobs/exams.csv",
      "public/data/jobs/posts.csv",
      "public/data/jobs/notices.csv",
      "public/data/jobs/registers.csv",
    ],
    producerPaths: ["app/jobs/_gen/static-csv.mjs"],
    consumerPaths: [],
    note: "Byte-parity can be checked read-only. This relationship does not confer cache eligibility.",
  },
  {
    id: "jobs-vacancy-feeds",
    producerStatus: "MAPPED_DETERMINISTIC_FROM_COMMITTED_RELATIONS",
    inputs: ["public/data/jobs/relations.json", "public/data/jobs/authorities.json"],
    outputs: ["public/data/jobs/vacancies.csv", "public/jobs/rss.xml"],
    producerPaths: ["app/jobs/_gen/feeds.mjs", "app/jobs/_gen/build.mjs"],
    consumerPaths: [],
    note: "Time-sensitive vacancy and notice data remains network-only under the offline contract.",
  },
  {
    id: "jobs-active-search",
    producerStatus: "MAPPED_ACTIVE_BUILD_AND_CLIENT",
    inputs: [
      "public/data/jobs/authorities.json",
      "public/data/jobs/exams.json",
      "public/data/jobs/posts.json",
      "public/data/jobs/registers.json",
      "public/data/jobs/relations.json",
      "app/jobs/_data/x8-search-aliases.json",
    ],
    outputs: ["public/jobs/search.json", "public/jobs/search-terms.json"],
    producerPaths: ["app/jobs/_gen/build.mjs"],
    consumerPaths: ["app/jobs/pages/search.js"],
    note: "Search output contains notice entities; it has no independently approved freshness class.",
  },
  {
    id: "life-public-catalogue",
    producerStatus: "MAPPED_BUILD_INPUTS_AND_OUTPUT",
    inputs: [
      "public/data/jobs/exams.json",
      "public/data/jobs/authorities.json",
      "docs/m3/rules/rules.json",
      "docs/m3/rules/coverage.json",
      "docs/m3/rules/windows.json",
      "docs/m3/rules/directory_patterns.json",
      "docs/f1/syllabus_completeness.csv",
    ],
    outputs: ["public/jobs/life/data/catalogue.json"],
    producerPaths: ["app/jobs/life/_gen/build-life.mjs", "app/jobs/life/_engine/engine.mjs"],
    consumerPaths: ["app/jobs/life/_client/life.js"],
    note: "Build timestamps are recorded in the catalogue; there is no shared generation ID binding its inputs to other Jobs outputs.",
  },
];

export const UNMAPPED_ARTIFACTS = [
  {
    path: "public/data/jobs/search-index.json",
    status: "LEGACY_OUTPUT_PRODUCER_NOT_IDENTIFIED",
    discoveredConsumers: [],
    note: "The inspected active search client consumes /jobs/search.json and /jobs/search-terms.json, not this path.",
  },
];

export const SOURCE_SYSTEM_OBSERVATION = {
  description: "relations.json metadata describes a read-only export from the jobs schema",
  exportedOn: "2026-11-22",
  databaseSnapshotId: null,
  sourceSystemRevision: null,
  limitation: "No database snapshot/export transaction identity is present in the inspected committed metadata.",
};

export const GOVERNANCE_OBSERVATIONS = [
  {
    id: "RL1-R9-UNTRACED-POSTS",
    status: "OWNER_DISPOSITION_REQUIRED",
    affectedPaths: ["public/data/jobs/posts.json", "public/data/jobs/relations.json", "public/data/jobs/search-index.json", "public/jobs/search.json"],
    note: "Historical RL1 marks 27 UNTRACED posts internal-only; R9 later restored all 348 by AGENT DECISION and cites an approval record absent from repository/history. Current relations metadata confirms 348 public. This manifest preserves the observed state and does not decide public exposure.",
  },
];

function compareStable(a, b) {
  return a < b ? -1 : a > b ? 1 : 0;
}

function sha256(buffer) {
  return createHash("sha256").update(buffer).digest("hex");
}

export function gitBlobSha1(buffer) {
  return createHash("sha1")
    .update(Buffer.from("blob " + buffer.length + "\0", "utf8"))
    .update(buffer)
    .digest("hex");
}

function normalizeRepoPath(value) {
  if (typeof value !== "string" || !value || path.isAbsolute(value)) {
    throw new TypeError("Manifest paths must be non-empty repository-relative paths.");
  }
  const normalized = value.split(path.sep).join("/");
  if (normalized.split("/").some((part) => !part || part === "." || part === "..")) {
    throw new Error("UNSAFE_REPOSITORY_PATH:" + value);
  }
  return normalized;
}

function jsonShape(relativePath, buffer) {
  if (!relativePath.toLowerCase().endsWith(".json")) return null;
  let value;
  try {
    value = JSON.parse(buffer.toString("utf8"));
  } catch {
    throw new Error("INVALID_JSON_ARTIFACT:" + relativePath);
  }
  if (Array.isArray(value)) {
    return { kind: "array", rowCount: value.length, firstRowKeys: Object.keys(value[0] || {}).sort(compareStable) };
  }
  if (value && typeof value === "object") {
    const arrayCounts = {};
    for (const [key, item] of Object.entries(value)) {
      if (Array.isArray(item)) arrayCounts[key] = item.length;
    }
    return {
      kind: "object",
      topLevelKeys: Object.keys(value).sort(compareStable),
      arrayCounts: Object.fromEntries(Object.entries(arrayCounts).sort(([a], [b]) => compareStable(a, b))),
      schema: typeof value.schema === "string" ? value.schema : null,
      builtFor: typeof value.built_for === "string" ? value.built_for : null,
      builtAt: typeof value.built_at === "string" ? value.built_at : null,
    };
  }
  return { kind: value === null ? "null" : typeof value };
}

async function inspectArtifact(repoRoot, relativePath) {
  const safePath = normalizeRepoPath(relativePath);
  const absolutePath = path.resolve(repoRoot, safePath);
  if (absolutePath !== repoRoot && !absolutePath.startsWith(repoRoot + path.sep)) {
    throw new Error("PATH_ESCAPES_REPOSITORY:" + safePath);
  }
  const stat = await lstat(absolutePath);
  if (stat.isSymbolicLink() || !stat.isFile()) {
    throw new Error("ARTIFACT_NOT_A_REGULAR_FILE:" + safePath);
  }
  const bytes = await readFile(absolutePath);
  return {
    path: safePath,
    byteLength: bytes.length,
    gitBlobSha1: gitBlobSha1(bytes),
    sha256: sha256(bytes),
    jsonShape: jsonShape(safePath, bytes),
  };
}

/** Build a deterministic manifest over current checkout bytes; no files are written. */
export async function buildLineageManifest({
  repoRoot,
  releaseCommit,
  sourceSnapshots = SOURCE_SNAPSHOTS,
  workstreams = SOURCE_WORKSTREAMS,
  unmappedArtifacts = UNMAPPED_ARTIFACTS,
  sourceSystemObservation = SOURCE_SYSTEM_OBSERVATION,
  governanceObservations = GOVERNANCE_OBSERVATIONS,
}) {
  if (typeof repoRoot !== "string" || !repoRoot.trim()) throw new TypeError("repoRoot is required.");
  if (typeof releaseCommit !== "string" || !/^[a-f0-9]{40}$/i.test(releaseCommit)) {
    throw new TypeError("releaseCommit must be a full 40-character Git SHA.");
  }
  const absoluteRoot = path.resolve(repoRoot);
  const rootStat = await lstat(absoluteRoot);
  if (rootStat.isSymbolicLink() || !rootStat.isDirectory()) {
    throw new TypeError("repoRoot must be a real directory.");
  }

  const allPaths = new Set();
  for (const item of sourceSnapshots) allPaths.add(normalizeRepoPath(item));
  for (const work of workstreams) {
    if (!work || typeof work.id !== "string" || !work.id) throw new TypeError("Each workstream requires an id.");
    for (const field of ["inputs", "outputs", "producerPaths", "consumerPaths"]) {
      if (!Array.isArray(work[field])) throw new TypeError("Workstream " + work.id + " requires " + field + ".");
      for (const item of work[field]) allPaths.add(normalizeRepoPath(item));
    }
  }
  for (const item of unmappedArtifacts) allPaths.add(normalizeRepoPath(item.path));

  const paths = [...allPaths].sort(compareStable);
  const artifacts = [];
  for (const item of paths) artifacts.push(await inspectArtifact(absoluteRoot, item));

  const manifestBody = {
    schema: LINEAGE_SCHEMA,
    purpose: LINEAGE_PURPOSE,
    releaseCommit: releaseCommit.toLowerCase(),
    sourceSnapshots: [...sourceSnapshots].map(normalizeRepoPath).sort(compareStable),
    workstreams: workstreams.map((work) => ({
      id: work.id,
      producerStatus: work.producerStatus,
      inputs: [...work.inputs].map(normalizeRepoPath).sort(compareStable),
      outputs: [...work.outputs].map(normalizeRepoPath).sort(compareStable),
      producerPaths: [...work.producerPaths].map(normalizeRepoPath).sort(compareStable),
      consumerPaths: [...work.consumerPaths].map(normalizeRepoPath).sort(compareStable),
      note: work.note,
    })).sort((a, b) => compareStable(a.id, b.id)),
    unmappedArtifacts: unmappedArtifacts.map((item) => ({
      path: normalizeRepoPath(item.path),
      status: item.status,
      discoveredConsumers: [...item.discoveredConsumers].sort(compareStable),
      note: item.note,
    })).sort((a, b) => compareStable(a.path, b.path)),
    artifacts,
    sourceSystemObservation,
    governanceObservations,
    trust: {
      authenticated: false,
      trustRoot: false,
      separatelyAnchoredVerifierApproved: false,
      cacheUseAuthorized: false,
      note: "Git blob SHA-1 and SHA-256 identify current bytes; neither authenticates source, publisher or release origin.",
    },
    admission: {
      admittedResourceCount: 0,
      cacheEligible: false,
      serviceWorkerMayConsume: false,
    },
    limitations: [
      "No database snapshot identity or source-system revision was supplied by the inspected committed evidence.",
      "File identity does not prove source accuracy, publication freshness or common atomic generation.",
      "The manifest is unsigned, review-only and not consumed by the service worker.",
      "No HTTP transfer, supported-device storage or deployed browser/Android lifecycle measurement is implied.",
    ],
  };
  return { ...manifestBody, manifestDigest: sha256(Buffer.from(JSON.stringify(manifestBody), "utf8")) };
}

export function summarizeLineageManifest(manifest) {
  if (!manifest || manifest.schema !== LINEAGE_SCHEMA || !Array.isArray(manifest.artifacts)) {
    throw new TypeError("A complete lineage manifest is required.");
  }
  return {
    schema: manifest.schema,
    purpose: manifest.purpose,
    releaseCommit: manifest.releaseCommit,
    manifestDigest: manifest.manifestDigest,
    artifactCount: manifest.artifacts.length,
    sourceSnapshotCount: manifest.sourceSnapshots.length,
    workstreamCount: manifest.workstreams.length,
    unmappedArtifactCount: manifest.unmappedArtifacts.length,
    ownerDispositionCount: manifest.governanceObservations.filter((item) => item.status === "OWNER_DISPOSITION_REQUIRED").length,
    trust: manifest.trust,
    admission: manifest.admission,
  };
}

async function main(argv) {
  const [repoRoot, releaseCommit, outputMode] = argv;
  if (!repoRoot || !releaseCommit || (outputMode && outputMode !== "--summary")) {
    throw new Error("Usage: node scripts/b2g83/lineage-manifest.mjs <repo-root> <full-40-char-release-commit> [--summary]");
  }
  const manifest = await buildLineageManifest({ repoRoot, releaseCommit });
  process.stdout.write(JSON.stringify(outputMode === "--summary" ? summarizeLineageManifest(manifest) : manifest, null, 2) + "\n");
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  main(process.argv.slice(2)).catch((error) => {
    process.stderr.write("B2G-8.3 lineage manifest failed: " + error.message + "\n");
    process.exitCode = 1;
  });
}
