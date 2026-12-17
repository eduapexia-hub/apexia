import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { webcrypto } from "node:crypto";
import vm from "node:vm";

const ORIGIN = "https://apexia.example";
const runtimeUrl = new URL("../../public/b2g83-cache-runtime.js", import.meta.url);
const textEncoder = new TextEncoder();

class MemoryCache {
  constructor(name, state) {
    this.name = name;
    this.state = state;
    this.entries = new Map();
  }

  async match(key) {
    const response = this.entries.get(String(key));
    return response ? response.clone() : undefined;
  }

  async put(key, response) {
    if (this.state.quotaFailures > 0) {
      this.state.quotaFailures -= 1;
      const error = new Error("synthetic quota pressure");
      error.name = "QuotaExceededError";
      throw error;
    }
    this.entries.set(String(key), response.clone());
  }

  async delete(key) {
    return this.entries.delete(String(key));
  }
}

class MemoryCacheStorage {
  constructor(state) {
    this.state = state;
    this.caches = new Map();
  }

  async open(name) {
    if (!this.caches.has(name)) this.caches.set(name, new MemoryCache(name, this.state));
    return this.caches.get(name);
  }

  async keys() {
    return [...this.caches.keys()];
  }

  async delete(name) {
    return this.caches.delete(name);
  }
}

function sha256(bytes) {
  return webcrypto.subtle.digest("SHA-256", bytes).then((digest) =>
    [...new Uint8Array(digest)].map((part) => part.toString(16).padStart(2, "0")).join("")
  );
}

async function harness({ enabled = true, now = Date.parse("2026-12-17T00:00:00.000Z"), quotaFailures = 0, fetchOverride = null } = {}) {
  const source = await readFile(runtimeUrl, "utf8");
  const self = {};
  vm.runInNewContext(source, {
    self,
    TextEncoder,
    TextDecoder,
    Uint8Array,
    ArrayBuffer,
    URL,
    Headers,
    Response,
    Date,
    Set,
    Map,
    Promise,
    Object,
    Array,
    JSON,
    RegExp,
    Number,
    String,
    Error,
    TypeError,
    Math,
    atob,
  });
  const api = self.ApexiaB2G83OfflineCache;
  assert.ok(api, "the worker runtime should expose its testable factory");

  const keyPair = await webcrypto.subtle.generateKey(
    { name: "ECDSA", namedCurve: "P-256" },
    true,
    ["sign", "verify"]
  );
  const publicKeyJwk = await webcrypto.subtle.exportKey("jwk", keyPair.publicKey);
  const config = {
    enabled,
    keyId: "test-release-key-v1",
    publicKeyJwk,
    manifestUrl: ORIGIN + "/offline/manifest.json",
  };
  const state = { quotaFailures, now, fetchCalls: [], networkFailure: false };
  const cacheStorage = new MemoryCacheStorage(state);
  const fetchResource = fetchOverride || (async (input, init) => {
    state.fetchCalls.push({ input, init });
    if (state.networkFailure) throw new TypeError("offline");
    const path = new URL(String(input), ORIGIN).pathname;
    const body = state.networkBodies?.get(path) ?? "<html>public legal page</html>";
    return new Response(body, {
      status: 200,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "public, max-age=60",
      },
    });
  });
  const runtime = api.createRuntime({
    caches: cacheStorage,
    fetch: fetchResource,
    crypto: webcrypto,
    Response,
    Headers,
    origin: ORIGIN,
    now: () => state.now,
    config,
  });

  async function envelope({ snapshotId, body = "<html>public legal page</html>", path = "/about", budget = null, extraResources = [] }) {
    const bytes = textEncoder.encode(body);
    const resource = {
      resourceId: "resource-" + snapshotId,
      path,
      resourceClass: "LEGAL_PAGE",
      contentType: "text/html",
      sha256: await sha256(bytes),
      byteLength: bytes.byteLength,
      contentVersion: "legal-v1",
      schemaVersion: "html-v1",
      publishedAt: null,
      maxAgeSeconds: 604800,
      staleAllowanceSeconds: 2592000,
    };
    const payload = {
      schema: api.manifestSchema,
      snapshotId,
      releaseCommit: "a".repeat(40),
      createdAt: new Date(state.now).toISOString(),
      budget: budget || {
        maxEntries: 10,
        maxResourceBytes: 4096,
        maxSnapshotBytes: 8192,
      },
      resources: [resource, ...extraResources],
    };
    const signature = await webcrypto.subtle.sign(
      { name: "ECDSA", hash: "SHA-256" },
      keyPair.privateKey,
      textEncoder.encode(api.canonicalJson(payload))
    );
    return {
      algorithm: "ECDSA_P256_SHA256",
      keyId: config.keyId,
      payload,
      signature: Buffer.from(signature).toString("base64url"),
    };
  }

  return { api, config, state, cacheStorage, runtime, envelope };
}

test("runtime is inert when the explicit enable flag is false", async () => {
  const h = await harness({ enabled: false });
  const manifest = await h.envelope({ snapshotId: "snapshot-disabled" });
  await assert.rejects(h.runtime.stageSnapshot(manifest), /OFFLINE_CACHE_DISABLED/);
  assert.equal(h.state.fetchCalls.length, 0);
  assert.deepEqual(await h.cacheStorage.keys(), []);
});

test("snapshot requires a valid signed manifest before any resource request", async () => {
  const h = await harness();
  const manifest = await h.envelope({ snapshotId: "snapshot-bad-signature" });
  manifest.payload.resources[0].contentVersion = "tampered-after-signing";
  await assert.rejects(h.runtime.stageSnapshot(manifest), /MANIFEST_SIGNATURE_INVALID/);
  assert.equal(h.state.fetchCalls.length, 0);
  assert.equal((await h.runtime.readPointer()).activeSnapshotId, null);
});

test("signed manifest rejects duplicate resource paths and over-budget snapshots", async () => {
  const h = await harness();
  const first = await h.envelope({ snapshotId: "snapshot-duplicate" });
  first.payload.resources.push({ ...first.payload.resources[0], resourceId: "resource-duplicate-2" });
  const duplicateSignature = await webcrypto.subtle.sign(
    { name: "ECDSA", hash: "SHA-256" },
    h.keyPair?.privateKey,
    textEncoder.encode(h.api.canonicalJson(first.payload))
  ).catch(() => null);
  // Re-sign through the helper's private key by constructing the malformed case below.
  const duplicate = await h.envelope({
    snapshotId: "snapshot-duplicate-signed",
    extraResources: [{ ...first.payload.resources[0], resourceId: "resource-duplicate-2", path: "/about" }],
  });
  await assert.rejects(h.runtime.stageSnapshot(duplicate), /RESOURCE_PATH_INVALID_OR_DUPLICATE/);
  assert.equal(h.state.fetchCalls.length, 0);

  const tooSmall = await h.envelope({
    snapshotId: "snapshot-budget",
    budget: { maxEntries: 10, maxResourceBytes: 2, maxSnapshotBytes: 2 },
  });
  await assert.rejects(h.runtime.stageSnapshot(tooSmall), /RESOURCE_BYTE_LENGTH_INVALID/);
  assert.equal(h.state.fetchCalls.length, 0);
  assert.equal(duplicateSignature, null);
});

test("staging verifies, reads back and commits the complete signed snapshot", async () => {
  const h = await harness();
  const manifest = await h.envelope({ snapshotId: "snapshot-committed" });
  const result = await h.runtime.stageSnapshot(manifest);

  assert.equal(result.status, "committed");
  assert.equal(result.snapshotId, "snapshot-committed");
  assert.equal(result.resourceCount, 1);
  assert.equal((await h.runtime.readPointer()).activeSnapshotId, "snapshot-committed");
  assert.equal(h.state.fetchCalls.length, 1);
  assert.equal(h.state.fetchCalls[0].init.credentials, "omit");
  assert.equal(h.state.fetchCalls[0].init.redirect, "error");

  const cached = await h.runtime.getCachedResource("/about");
  assert.ok(cached);
  assert.equal(await cached.text(), "<html>public legal page</html>");
  assert.equal(cached.headers.get("X-Apexia-Snapshot-Id"), "snapshot-committed");
  assert.equal(cached.headers.get("X-Apexia-Offline-State"), "fresh");
});

test("failed resource validation discards only the incomplete target and preserves the active snapshot", async () => {
  const h = await harness();
  const first = await h.envelope({ snapshotId: "snapshot-good" });
  await h.runtime.stageSnapshot(first);
  const before = await h.runtime.readPointer();

  const second = await h.envelope({ snapshotId: "snapshot-rejected", body: "<html>expected</html>" });
  h.state.networkFailure = false;
  h.state.networkBodies = new Map([["/about", "<html>unexpected</html>"]]);
  await assert.rejects(h.runtime.stageSnapshot(second), /RESPONSE_BYTE_LENGTH_MISMATCH|RESPONSE_SHA256_MISMATCH/);

  const after = await h.runtime.readPointer();
  assert.equal(after.activeSnapshotId, before.activeSnapshotId);
  assert.equal(after.previousSnapshotId, before.previousSnapshotId);
  assert.equal((await h.cacheStorage.keys()).some((name) => name.endsWith("snapshot-rejected")), false);
  assert.ok(await h.runtime.getCachedResource("/about"));
});

test("quota pressure retries once after bounded orphan cleanup", async () => {
  const h = await harness({ quotaFailures: 1 });
  const manifest = await h.envelope({ snapshotId: "snapshot-quota-retry" });
  const result = await h.runtime.stageSnapshot(manifest);
  assert.equal(result.status, "committed");
  assert.equal(h.state.quotaFailures, 0);
  assert.equal((await h.runtime.readPointer()).activeSnapshotId, "snapshot-quota-retry");
});

test("a second snapshot retains the previous known-good snapshot and rollback restores it", async () => {
  const h = await harness();
  h.state.networkBodies = new Map([["/about", "<html>snapshot A</html>"]]);
  const first = await h.envelope({ snapshotId: "snapshot-version-a", body: "<html>snapshot A</html>" });
  await h.runtime.stageSnapshot(first);

  h.state.networkBodies = new Map([["/about", "<html>snapshot B</html>"]]);
  const second = await h.envelope({ snapshotId: "snapshot-version-b", body: "<html>snapshot B</html>" });
  await h.runtime.stageSnapshot(second);

  const beforeRollback = await h.runtime.readPointer();
  assert.equal(beforeRollback.activeSnapshotId, "snapshot-version-b");
  assert.equal(beforeRollback.previousSnapshotId, "snapshot-version-a");

  const rolledBack = await h.runtime.rollbackSnapshot();
  assert.equal(rolledBack.status, "rolled-back");
  assert.equal(rolledBack.activeSnapshotId, "snapshot-version-a");
  assert.equal((await h.runtime.readPointer()).activeSnapshotId, "snapshot-version-a");
  assert.equal(await (await h.runtime.getCachedResource("/about")).text(), "<html>snapshot A</html>");
});

test("legal-page fallback is visibly stale within the approved 30-day ceiling", async () => {
  const h = await harness();
  const manifest = await h.envelope({ snapshotId: "snapshot-stale-allowed" });
  await h.runtime.stageSnapshot(manifest);

  h.state.now += 8 * 24 * 60 * 60 * 1000;
  h.state.networkFailure = true;
  const result = await h.runtime.handleFetch(new Request(ORIGIN + "/about"));
  assert.equal(result.headers.get("X-Apexia-Offline-State"), "stale");
  assert.equal(await result.text(), "<html>public legal page</html>");
});

test("expired legal-page fallback is not served beyond the 37-day maximum", async () => {
  const h = await harness();
  const manifest = await h.envelope({ snapshotId: "snapshot-stale-expired" });
  await h.runtime.stageSnapshot(manifest);

  h.state.now += 38 * 24 * 60 * 60 * 1000;
  h.state.networkFailure = true;
  await assert.rejects(h.runtime.handleFetch(new Request(ORIGIN + "/about")), /offline/);
});

test("unknown paths, query variants, cross-origin and non-GET requests bypass the cache", async () => {
  const h = await harness();
  const manifest = await h.envelope({ snapshotId: "snapshot-request-boundary" });
  await h.runtime.stageSnapshot(manifest);
  h.state.fetchCalls.length = 0;

  const cases = [
    new Request(ORIGIN + "/api/account"),
    new Request(ORIGIN + "/about?draft=1"),
    new Request("https://outside.example/about"),
    new Request(ORIGIN + "/about", { method: "POST", body: "x", duplex: "half" }),
  ];
  for (const request of cases) {
    await h.runtime.handleFetch(request);
  }
  assert.equal(h.state.fetchCalls.length, 4);
  assert.equal((await h.runtime.readPointer()).activeSnapshotId, "snapshot-request-boundary");
});

test("authorization-bearing requests are never served from a cached public snapshot", async () => {
  const h = await harness();
  const manifest = await h.envelope({ snapshotId: "snapshot-auth-boundary" });
  await h.runtime.stageSnapshot(manifest);
  h.state.fetchCalls.length = 0;

  const request = new Request(ORIGIN + "/about", {
    headers: { Authorization: "Bearer example-token" },
  });
  await h.runtime.handleFetch(request);
  assert.equal(h.state.fetchCalls.length, 1);
  assert.strictEqual(h.state.fetchCalls[0].input, request);
});

test("a malformed stored entry is not served and the previous validated snapshot may be used", async () => {
  const h = await harness();
  h.state.networkBodies = new Map([["/about", "<html>snapshot A</html>"]]);
  const first = await h.envelope({ snapshotId: "snapshot-fallback-a", body: "<html>snapshot A</html>" });
  await h.runtime.stageSnapshot(first);

  h.state.networkBodies = new Map([["/about", "<html>snapshot B</html>"]]);
  const second = await h.envelope({ snapshotId: "snapshot-fallback-b", body: "<html>snapshot B</html>" });
  await h.runtime.stageSnapshot(second);

  const activeCache = await h.cacheStorage.open("apexia-offline-snapshot-v1-snapshot-fallback-b");
  await activeCache.put(ORIGIN + "/about", new Response("corrupted bytes", {
    status: 200,
    headers: {
      "X-Apexia-Snapshot-Id": "snapshot-fallback-b",
      "X-Apexia-Resource-SHA256": "0".repeat(64),
      "X-Apexia-Checked-At": new Date(h.state.now).toISOString(),
    },
  }));
  h.state.networkFailure = true;

  const response = await h.runtime.handleFetch(new Request(ORIGIN + "/about"));
  assert.equal(await response.text(), "<html>snapshot A</html>");
  assert.equal(response.headers.get("X-Apexia-Snapshot-Id"), "snapshot-fallback-a");
});
