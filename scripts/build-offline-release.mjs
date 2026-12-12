import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { createPrivateKey, createPublicKey, sign, verify } from "node:crypto";
import { fileURLToPath, pathToFileURL } from "node:url";

const DAY = 24 * 60 * 60 * 1000;
const LEGAL_ROUTES = ["about", "contact", "disclaimer", "privacy", "refund", "terms"];
const RESERVED_TEST_ROUTES = new Set(["index", "auto", "exam", "series", "live"]);

function walk(dir, root = dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const absolute = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(absolute, root) : [{ absolute, relative: path.relative(root, absolute).split(path.sep).join("/") }];
  });
}
const sha256 = (bytes) => crypto.createHash("sha256").update(bytes).digest("hex");
const safeBuildId = (value) => String(value || "").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 64);

function addFile(outDir, relative, kind, extra = {}) {
  const absolute = path.join(outDir, relative);
  if (!fs.existsSync(absolute) || !fs.statSync(absolute).isFile()) throw new Error("Required offline resource missing: " + relative);
  const bytes = fs.readFileSync(absolute);
  return { path: "/" + relative.split(path.sep).join("/"), kind, bytes: bytes.length, sha256: sha256(bytes), ...extra };
}

function assertShard(rows, subject, count, file) {
  if (!Array.isArray(rows) || rows.length !== count) throw new Error("Question-bank shard count mismatch: " + file);
  const ids = new Set();
  for (const row of rows) {
    if (!row || typeof row.id !== "string" || !row.id || ids.has(row.id)) throw new Error("Missing/duplicate question id in " + file);
    ids.add(row.id);
    if (row.subject !== subject || typeof row.q !== "string" || !row.q.trim() ||
        !Array.isArray(row.options) || row.options.length < 2 ||
        !Number.isInteger(row.answer) || row.answer < 0 || row.answer >= row.options.length ||
        typeof row.why !== "string" || !row.why.trim()) {
      throw new Error("Question-bank schema/identity mismatch in " + file);
    }
  }
}

export function buildOfflineManifest({ outDir, buildId = "local", now = new Date() }) {
  const resources = [];
  const seen = new Set();
  const add = (entry) => {
    if (seen.has(entry.path)) throw new Error("Duplicate offline resource path: " + entry.path);
    seen.add(entry.path);
    resources.push(entry);
  };

  for (const route of LEGAL_ROUTES) {
    add(addFile(outDir, route + ".html", "legal-page", { path: "/" + route, freshMs: 7 * DAY, staleMs: 30 * DAY }));
  }

  const learnDir = path.join(outDir, "learn");
  for (const file of walk(learnDir, outDir)) {
    if (!file.relative.endsWith(".html")) continue;
    const rel = file.relative;
    const segments = rel.slice("learn/".length).split("/");
    if (segments.length < 1 || segments.length > 3 || segments.some((part) => part === "index.html" || part.startsWith("_"))) continue;
    const kind = segments.length === 1 ? "subject-page" : segments.length === 2 ? "topic-page" : "lesson-page";
    add(addFile(outDir, rel, kind, { path: "/" + rel.slice(0, -5), freshMs: 7 * DAY, staleMs: 30 * DAY }));
  }

  const testsDir = path.join(outDir, "tests");
  for (const file of walk(testsDir, outDir)) {
    if (!file.relative.endsWith(".html")) continue;
    const slug = path.basename(file.relative, ".html");
    if (file.relative.split("/").length !== 2 || RESERVED_TEST_ROUTES.has(slug) || slug.startsWith("_")) continue;
    add(addFile(outDir, file.relative, "seed-test-page", { path: "/" + file.relative.slice(0, -5), freshMs: DAY, staleMs: 7 * DAY }));
  }

  const lessonIndexPath = path.join(outDir, "learn-journey-index.json");
  if (fs.existsSync(lessonIndexPath)) {
    add(addFile(outDir, "learn-journey-index.json", "lesson-index", { freshMs: 7 * DAY, staleMs: 30 * DAY }));
  }

  const staticRoot = path.join(outDir, "_next", "static");
  for (const file of walk(staticRoot, outDir)) {
    if (!/\.(?:js|css|woff2?)$/i.test(file.relative)) continue;
    const basename = path.basename(file.relative);
    if (!/(?:^|[-.])[a-f0-9]{8,}(?:[.-]|$)/i.test(basename)) continue;
    add(addFile(outDir, file.relative, "immutable-asset"));
  }

  const bankRoot = path.join(outDir, "bank");
  const bankManifestPath = path.join(bankRoot, "manifest.json");
  if (!fs.existsSync(bankManifestPath)) throw new Error("Generated question-bank manifest is missing from static export");
  const bankManifestBytes = fs.readFileSync(bankManifestPath);
  const bankManifest = JSON.parse(bankManifestBytes.toString("utf8"));
  if (bankManifest.v !== 1 || !Array.isArray(bankManifest.subjects) || !bankManifest.sampler ||
      !Number.isInteger(bankManifest.total) || bankManifest.total < 1) {
    throw new Error("Unsupported generated question-bank manifest");
  }
  const bankManifestEntry = addFile(outDir, "bank/manifest.json", "bank-manifest", {
    freshMs: 12 * 60 * 60 * 1000, staleMs: 72 * 60 * 60 * 1000,
  });
  const bankSubjects = [];
  const bankFiles = new Set(["manifest.json"]);
  for (const subject of bankManifest.subjects) {
    if (!subject || typeof subject.name !== "string" || !subject.name ||
        typeof subject.file !== "string" || !/^s\d+\.json$/.test(subject.file) ||
        !Number.isInteger(subject.count) || subject.count < 1 || bankFiles.has(subject.file)) {
      throw new Error("Invalid/duplicate subject entry in generated bank manifest");
    }
    bankFiles.add(subject.file);
    const entry = addFile(outDir, "bank/" + subject.file, "bank-shard", {
      subject: subject.name, count: subject.count, bankVersion: bankManifest.hash, schemaVersion: 1,
    });
    const rows = JSON.parse(fs.readFileSync(path.join(bankRoot, subject.file), "utf8"));
    assertShard(rows, subject.name, subject.count, subject.file);
    bankSubjects.push({ name: subject.name, file: subject.file, count: subject.count, sha256: entry.sha256, bytes: entry.bytes });
    add(entry);
  }
  const samplerFile = bankManifest.sampler.file;
  if (typeof samplerFile !== "string" || samplerFile !== "sampler.json" || bankFiles.has(samplerFile)) {
    throw new Error("Invalid question-bank sampler path");
  }
  const samplerEntry = addFile(outDir, "bank/" + samplerFile, "seed-test-data", {
    count: bankManifest.sampler.count, bankVersion: bankManifest.hash, schemaVersion: 1,
    freshMs: DAY, staleMs: 7 * DAY,
  });
  const samplerRows = JSON.parse(fs.readFileSync(path.join(bankRoot, samplerFile), "utf8"));
  if (!Array.isArray(samplerRows) || samplerRows.length !== bankManifest.sampler.count) throw new Error("Question-bank sampler count mismatch");
  const samplerIds = new Set();
  for (const row of samplerRows) {
    if (!row || typeof row.id !== "string" || samplerIds.has(row.id) || typeof row.q !== "string" ||
        !Array.isArray(row.options) || row.options.length < 2 || !Number.isInteger(row.answer) ||
        row.answer < 0 || row.answer >= row.options.length || typeof row.why !== "string") {
      throw new Error("Question-bank sampler schema/identity mismatch");
    }
    samplerIds.add(row.id);
  }
  add(samplerEntry);
  add(bankManifestEntry);

  resources.sort((a, b) => a.path.localeCompare(b.path));
  const totalBytes = resources.reduce((sum, item) => sum + item.bytes, 0);
  return {
    schemaVersion: 1,
    buildId: safeBuildId(buildId) || "local",
    generatedAt: now.toISOString(),
    resources,
    bank: {
      version: String(bankManifest.hash || ""),
      total: bankManifest.total,
      totalRaw: bankManifest.totalRaw,
      manifestPath: "/bank/manifest.json",
      manifestSha256: bankManifestEntry.sha256,
      subjects: bankSubjects,
      sampler: { file: samplerFile, count: samplerManifestCount(bankManifest), sha256: samplerEntry.sha256, bytes: samplerEntry.bytes },
    },
    measured: { resourceCount: resources.length, totalBytes, maxOwnedCacheBytes: totalBytes },
    signature: null,
  };
}
function samplerManifestCount(manifest) {
  if (!Number.isInteger(manifest?.sampler?.count) || manifest.sampler.count < 0) throw new Error("Invalid sampler count");
  return manifest.sampler.count;
}

export function signOfflineManifest(manifest, privatePem, publicBase64) {
  const privateKey = createPrivateKey(privatePem);
  const derived = createPublicKey(privateKey).export({ format: "der", type: "spki" }).subarray(-32);
  const supplied = Buffer.from(publicBase64, "base64");
  if (supplied.length !== 32 || !crypto.timingSafeEqual(derived, supplied)) {
    throw new Error("Offline signing public/private key pair does not match");
  }
  const payload = { ...manifest, signature: null };
  const bytes = Buffer.from(JSON.stringify(payload), "utf8");
  const signature = sign(null, bytes, privateKey);
  if (!verify(null, bytes, createPublicKey(privateKey), signature)) throw new Error("Offline manifest self-verification failed");
  return {
    ...payload,
    signature: {
      algorithm: "Ed25519",
      keyId: sha256(derived).slice(0, 16),
      value: signature.toString("base64"),
    },
  };
}

async function main() {
  const root = process.cwd();
  const outDir = path.join(root, "out");
  if (!fs.existsSync(outDir)) throw new Error("Next static export directory out/ is missing");
  const buildId = process.env.CF_PAGES_COMMIT_SHA || process.env.GITHUB_SHA || process.env.SOURCE_VERSION || "local";
  let manifest = buildOfflineManifest({ outDir, buildId });
  const privatePem = process.env.APEXIA_OFFLINE_SIGNING_PRIVATE_KEY || "";
  const publicBase64 = process.env.APEXIA_OFFLINE_SIGNING_PUBLIC_KEY || "";
  if (Boolean(privatePem) !== Boolean(publicBase64)) throw new Error("Both APEXIA_OFFLINE_SIGNING_PRIVATE_KEY and APEXIA_OFFLINE_SIGNING_PUBLIC_KEY must be configured together");
  if (privatePem && publicBase64) {
    manifest = signOfflineManifest(manifest, privatePem, publicBase64);
    const workerPath = path.join(outDir, "sw.js");
    const worker = fs.readFileSync(workerPath, "utf8");
    if (!worker.includes("__APEXIA_OFFLINE_PUBLIC_KEY__")) throw new Error("Service-worker trust-root placeholder missing");
    fs.writeFileSync(workerPath, worker.replaceAll("__APEXIA_OFFLINE_PUBLIC_KEY__", publicBase64));
  }
  const directory = path.join(outDir, "offline-release");
  fs.mkdirSync(directory, { recursive: true });
  fs.writeFileSync(path.join(directory, "manifest.json"), JSON.stringify(manifest, null, 2) + "\n");
  console.log(`B2G-8.3 offline release manifest: ${manifest.resources.length} exact resources, ${manifest.measured.totalBytes} bytes, trust=${manifest.signature ? "ED25519_SIGNED" : "UNSIGNED_NETWORK_ONLY"}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  main().catch((error) => { console.error("B2G-8.3 offline release build failed:", error.message); process.exitCode = 1; });
}
