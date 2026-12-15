#!/usr/bin/env node
/**
 * Deterministic build-resource inventory for B2G-8.3.
 *
 * This is deliberately NOT a service-worker allowlist or trusted offline manifest.
 * It inventories the complete public/ tree for review, measures raw bytes and a
 * synthetic gzip estimate, and marks every resource NOT_ADMITTED (or EXCLUDED).
 * It performs no network access, file writes, cache access or deployment action.
 */
import { createHash } from "node:crypto";
import { lstat, readdir, readFile, realpath } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { gzipSync } from "node:zlib";

export const INVENTORY_SCHEMA = "apexia.b2g83.public-resource-inventory/1";
export const INVENTORY_PURPOSE = "REVIEW_ONLY_NOT_A_CACHE_ALLOWLIST";
const BLUEPRINT_PATH = "data/syllabus-intelligence-blueprint-v1.json";
const CONTROL_PATHS = new Set([
  "_headers",
  "manifest.json",
  "sw.js",
  "jobs-skeleton.html",
  "jobs/life/sw.js",
]);

function compareStable(left, right) {
  return left < right ? -1 : left > right ? 1 : 0;
}

const MIME_TYPES = new Map([
  [".css", "text/css"],
  [".csv", "text/csv"],
  [".gif", "image/gif"],
  [".html", "text/html"],
  [".ico", "image/x-icon"],
  [".jpeg", "image/jpeg"],
  [".jpg", "image/jpeg"],
  [".js", "text/javascript"],
  [".json", "application/json"],
  [".mjs", "text/javascript"],
  [".pdf", "application/pdf"],
  [".png", "image/png"],
  [".svg", "image/svg+xml"],
  [".txt", "text/plain"],
  [".ttf", "font/ttf"],
  [".webp", "image/webp"],
  [".woff", "font/woff"],
  [".woff2", "font/woff2"],
  [".xml", "application/xml"],
]);

function sha256(buffer) {
  return createHash("sha256").update(buffer).digest("hex");
}

function encodedUrlPath(relativePath) {
  return "/" + relativePath.split("/").map(encodeURIComponent).join("/");
}

export function classifyPublicResource(relativePath) {
  const normalized = relativePath.split(path.sep).join("/");
  if (normalized === BLUEPRINT_PATH) {
    return {
      resourceClass: "OVERSIZED_BLUEPRINT",
      cacheDisposition: "EXCLUDED",
      reason: "Previously identified oversized blueprint; separate measured approval required.",
    };
  }
  if (CONTROL_PATHS.has(normalized)) {
    return {
      resourceClass: "CONTROL_OR_NAVIGATION",
      cacheDisposition: "NOT_ADMITTED",
      reason: "Worker, manifest, header or navigation control; not offline content.",
    };
  }
  if (
    normalized.startsWith("data/jobs/") ||
    normalized.startsWith("jobs/life/data/") ||
    normalized === "jobs/search.json" ||
    normalized === "jobs/search-terms.json"
  ) {
    return {
      resourceClass: "PUBLIC_DATASET_REVIEW",
      cacheDisposition: "NOT_ADMITTED",
      reason: "Public data payload requires separate provenance, freshness, schema and privacy review.",
    };
  }
  if (normalized.startsWith("brand/") || normalized.startsWith("jobs/assets/")) {
    return {
      resourceClass: "STATIC_ASSET_CANDIDATE_REVIEW",
      cacheDisposition: "NOT_ADMITTED",
      reason: "Static asset candidate; versioning, release binding and device/transfer budgets remain unverified.",
    };
  }
  if (normalized.startsWith("jobs/") && normalized.toLowerCase().endsWith(".html")) {
    return {
      resourceClass: "GENERATED_JOBS_PAGE_REVIEW",
      cacheDisposition: "NOT_ADMITTED",
      reason: "Generated page; route, data freshness and user-state isolation require separate review.",
    };
  }
  return {
    resourceClass: "OTHER_PUBLIC_FILE_REVIEW",
    cacheDisposition: "NOT_ADMITTED",
    reason: "No explicit cache admission decision exists for this public resource.",
  };
}

async function collectFiles(root, current = root, output = []) {
  const children = await readdir(current, { withFileTypes: true });
  children.sort((a, b) => compareStable(a.name, b.name));
  for (const child of children) {
    const absolutePath = path.join(current, child.name);
    const details = await lstat(absolutePath);
    if (details.isSymbolicLink()) {
      throw new Error("SYMLINK_NOT_ALLOWED:" + path.relative(root, absolutePath).split(path.sep).join("/"));
    }
    if (details.isDirectory()) {
      await collectFiles(root, absolutePath, output);
      continue;
    }
    if (!details.isFile()) {
      throw new Error("NON_REGULAR_PUBLIC_FILE:" + path.relative(root, absolutePath).split(path.sep).join("/"));
    }
    output.push(absolutePath);
  }
  return output;
}

function assertReleaseCommit(value) {
  if (typeof value !== "string" || !/^[a-f0-9]{40}$/i.test(value)) {
    throw new TypeError("releaseCommit must be a full 40-character Git commit SHA.");
  }
  return value.toLowerCase();
}

export function summarizeResourceInventory(inventory) {
  if (!inventory || !Array.isArray(inventory.entries) || !inventory.measurement) {
    throw new TypeError("A complete resource inventory is required.");
  }
  const counts = (field) => {
    const totals = {};
    for (const entry of inventory.entries) {
      const key = entry[field] || "UNSPECIFIED";
      totals[key] = (totals[key] || 0) + 1;
    }
    return Object.fromEntries(Object.entries(totals).sort(([a], [b]) => compareStable(a, b)));
  };
  return {
    schema: inventory.schema,
    purpose: inventory.purpose,
    releaseCommit: inventory.releaseCommit,
    inventoryDigest: inventory.inventoryDigest,
    entryCount: inventory.entries.length,
    resourceClassCounts: counts("resourceClass"),
    cacheDispositionCounts: counts("cacheDisposition"),
    measurement: inventory.measurement,
    admission: inventory.admission,
  };
}

/**
 * Build an inventory from a read-only public directory.
 * No entry is ever cache-eligible; a later approved design must make admission
 * decisions separately and must not consume this inventory as an allowlist.
 */
export async function buildResourceInventory({ publicRoot, releaseCommit }) {
  if (typeof publicRoot !== "string" || !publicRoot.trim()) {
    throw new TypeError("publicRoot is required.");
  }
  const commit = assertReleaseCommit(releaseCommit);
  const absoluteRoot = path.resolve(publicRoot);
  const rootInfo = await lstat(absoluteRoot);
  if (rootInfo.isSymbolicLink() || !rootInfo.isDirectory()) {
    throw new TypeError("publicRoot must be a real directory, not a symlink.");
  }
  const resolvedRoot = await realpath(absoluteRoot);
  const files = await collectFiles(resolvedRoot);
  files.sort((a, b) => {
    const left = path.relative(resolvedRoot, a).split(path.sep).join("/");
    const right = path.relative(resolvedRoot, b).split(path.sep).join("/");
    return compareStable(left, right);
  });

  const entries = [];
  let decodedBytes = 0;
  let gzipEstimateBytes = 0;

  for (const absolutePath of files) {
    const relativePath = path.relative(resolvedRoot, absolutePath).split(path.sep).join("/");
    if (!relativePath || relativePath.startsWith("../") || path.isAbsolute(relativePath)) {
      throw new Error("PUBLIC_PATH_ESCAPES_ROOT:" + relativePath);
    }
    const bytes = await readFile(absolutePath);
    const gzipBytes = gzipSync(bytes, { level: 9, mtime: 0 }).length;
    const classification = classifyPublicResource(relativePath);
    const extension = path.extname(relativePath).toLowerCase();

    entries.push({
      sourcePath: "public/" + relativePath,
      urlPath: encodedUrlPath(relativePath),
      mediaType: MIME_TYPES.get(extension) || "application/octet-stream",
      sha256: sha256(bytes),
      byteLength: bytes.length,
      gzipEstimateBytes: gzipBytes,
      resourceClass: classification.resourceClass,
      cacheDisposition: classification.cacheDisposition,
      cacheEligible: false,
      freshnessPolicy: "NOT_ASSIGNED",
      reason: classification.reason,
    });
    decodedBytes += bytes.length;
    gzipEstimateBytes += gzipBytes;
  }

  const inventoryBody = {
    schema: INVENTORY_SCHEMA,
    purpose: INVENTORY_PURPOSE,
    releaseCommit: commit,
    trust: {
      authenticated: false,
      cacheUseAuthorized: false,
      note: "Unsigned inventory only; SHA-256 detects byte identity but does not authenticate the origin or release.",
    },
    measurement: {
      decodedBytes,
      syntheticGzipEstimateBytes: gzipEstimateBytes,
      httpTransferMeasured: false,
      supportedDeviceStorageMeasured: false,
    },
    admission: {
      defaultDisposition: "NOT_ADMITTED",
      admittedResourceCount: 0,
      serviceWorkerMayConsume: false,
    },
    entries,
  };
  return {
    ...inventoryBody,
    inventoryDigest: sha256(Buffer.from(JSON.stringify(inventoryBody), "utf8")),
  };
}

async function main(argv) {
  const [publicRoot, releaseCommit, outputMode] = argv;
  if (!publicRoot || !releaseCommit || (outputMode && outputMode !== "--summary")) {
    throw new Error(
      "Usage: node scripts/b2g83/resource-inventory.mjs <public-directory> <full-40-char-release-commit> [--summary]"
    );
  }
  const inventory = await buildResourceInventory({ publicRoot, releaseCommit });
  const output = outputMode === "--summary" ? summarizeResourceInventory(inventory) : inventory;
  process.stdout.write(JSON.stringify(output, null, 2) + "\n");
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  main(process.argv.slice(2)).catch((error) => {
    process.stderr.write("B2G-8.3 inventory failed: " + error.message + "\n");
    process.exitCode = 1;
  });
}
