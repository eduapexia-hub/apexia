import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import { buildOfflineManifest, signOfflineManifest } from "../../scripts/build-offline-release.mjs";

function write(root, relative, value) {
  const target = path.join(root, relative);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, value);
}
function question(id, subject = "Mathematics") {
  return { id, q: "Question " + id, options: ["A", "B", "C", "D"], answer: 1, why: "Reason " + id, subject, topic: "Arithmetic" };
}
function fixture() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "apexia-b2g83-"));
  for (const route of ["about", "contact", "disclaimer", "privacy", "refund", "terms"]) {
    write(root, route + ".html", "<!doctype html><html><body>" + route + "</body></html>");
  }
  write(root, "learn/mathematics.html", "<!doctype html><html><body>subject</body></html>");
  write(root, "learn/mathematics/arithmetic.html", "<!doctype html><html><body>topic</body></html>");
  write(root, "learn/mathematics/arithmetic/number-system.html", "<!doctype html><html><body>lesson</body></html>");
  write(root, "learn/index.html", "<!doctype html><html><body>learn root - deliberately excluded</body></html>");
  write(root, "tests/wb-police-free-mock-1.html", "<!doctype html><html><body>seed test</body></html>");
  write(root, "tests/auto.html", "<!doctype html><html><body>dynamic route - excluded</body></html>");
  write(root, "learn-journey-index.json", JSON.stringify([{ key: "math-arithmetic-number-system", href: "/learn/mathematics/arithmetic/number-system" }]));
  write(root, "_next/static/chunks/app-abcdef123456.js", "/* hashed */ console.log('ok');");
  write(root, "_next/static/css/app-abcdef123456.css", "body{color:#222}");
  write(root, "_next/static/chunks/unhashed.js", "/* must not be admitted */");
  const rows = [question("q000001"), question("q000002")];
  const sampler = [rows[0]];
  write(root, "bank/s0.json", JSON.stringify(rows));
  write(root, "bank/sampler.json", JSON.stringify(sampler));
  write(root, "bank/manifest.json", JSON.stringify({
    v: 1, total: 2, totalRaw: 2, hash: "ab12cd34ef56ab78",
    subjects: [{ name: "Mathematics", file: "s0.json", count: 2 }],
    sampler: { file: "sampler.json", count: 1 },
  }));
  return root;
}

test("offline manifest admits only exact legal, lesson, seed-test, hashed asset and bank resources", () => {
  const root = fixture();
  try {
    const manifest = buildOfflineManifest({ outDir: root, buildId: "a".repeat(40), now: new Date("2026-12-09T00:00:00Z") });
    const byPath = new Map(manifest.resources.map((entry) => [entry.path, entry]));
    for (const route of ["/about", "/contact", "/disclaimer", "/privacy", "/refund", "/terms"]) assert.equal(byPath.get(route)?.kind, "legal-page");
    assert.equal(byPath.get("/learn/mathematics")?.kind, "subject-page");
    assert.equal(byPath.get("/learn/mathematics/arithmetic")?.kind, "topic-page");
    assert.equal(byPath.get("/learn/mathematics/arithmetic/number-system")?.kind, "lesson-page");
    assert.equal(byPath.get("/tests/wb-police-free-mock-1")?.kind, "seed-test-page");
    assert.equal(byPath.has("/learn"), false);
    assert.equal(byPath.has("/tests/auto"), false);
    assert.equal(byPath.has("/_next/static/chunks/unhashed.js"), false);
    assert.equal(byPath.get("/_next/static/chunks/app-abcdef123456.js")?.kind, "immutable-asset");
    assert.equal(byPath.get("/bank/s0.json")?.kind, "bank-shard");
    assert.equal(byPath.get("/bank/s0.json")?.count, 2);
    assert.equal(byPath.get("/bank/manifest.json")?.kind, "bank-manifest");
    assert.equal(byPath.get("/bank/sampler.json")?.kind, "seed-test-data");
    assert.equal(manifest.bank.total, 2);
    assert.equal(manifest.measured.totalBytes, manifest.resources.reduce((sum, item) => sum + item.bytes, 0));
    assert.ok(manifest.resources.every((entry) => !entry.path.includes("?") && !entry.path.includes("api")));
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("offline manifest fails closed on a malformed or incomplete question-bank shard", () => {
  const root = fixture();
  try {
    write(root, "bank/s0.json", JSON.stringify([question("q000001")]));
    assert.throws(() => buildOfflineManifest({ outDir: root }), /count mismatch/);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("Ed25519 signature covers the canonical release manifest and rejects a mismatched public key", () => {
  const root = fixture();
  try {
    const manifest = buildOfflineManifest({ outDir: root, buildId: "signed-test" });
    const pair = crypto.generateKeyPairSync("ed25519");
    const publicRaw = pair.publicKey.export({ format: "der", type: "spki" }).subarray(-32).toString("base64");
    const privatePem = pair.privateKey.export({ format: "pem", type: "pkcs8" }).toString();
    const signed = signOfflineManifest(manifest, privatePem, publicRaw);
    const payload = { ...signed, signature: null };
    assert.equal(signed.signature.algorithm, "Ed25519");
    assert.equal(crypto.verify(null, Buffer.from(JSON.stringify(payload)), pair.publicKey, Buffer.from(signed.signature.value, "base64")), true);
    const tampered = { ...payload, buildId: "tampered" };
    assert.equal(crypto.verify(null, Buffer.from(JSON.stringify(tampered)), pair.publicKey, Buffer.from(signed.signature.value, "base64")), false);
    const other = crypto.generateKeyPairSync("ed25519");
    const otherPublic = other.publicKey.export({ format: "der", type: "spki" }).subarray(-32).toString("base64");
    assert.throws(() => signOfflineManifest(manifest, privatePem, otherPublic), /does not match/);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});
