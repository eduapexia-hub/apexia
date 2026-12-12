import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import crypto from "node:crypto";
import { webcrypto } from "node:crypto";
import { signOfflineManifest } from "../../scripts/build-offline-release.mjs";

const DAY = 24 * 60 * 60 * 1000;
const ORIGIN = "https://apexia.example";
const workerSource = fs.readFileSync(new URL("../../public/sw.js", import.meta.url), "utf8");

function response(body, url, type) {
  const value = new Response(body, { status: 200, headers: { "Content-Type": type, "Cache-Control": "public, max-age=3600" } });
  Object.defineProperty(value, "url", { value: url });
  return value;
}
function row(id) {
  return { id, q: "Question " + id, options: ["A", "B", "C", "D"], answer: 1, why: "Explanation " + id, subject: "Mathematics", topic: "Arithmetic" };
}
function makeFixture({ mismatchBankSampler = false, mismatchSamplerResource = false } = {}) {
  const shard = JSON.stringify([row("q000001"), row("q000002")]);
  const sampler = JSON.stringify([row("q000001")]);
  const bankManifest = JSON.stringify({
    v: 1, total: 2, totalRaw: 2, hash: "bank-v1",
    subjects: [{ name: "Mathematics", file: "s0.json", count: 2 }],
    sampler: { file: "sampler.json", count: mismatchBankSampler ? 99 : 1 },
  });
  const about = "<!doctype html><html><head></head><body>About Apexia</body></html>";
  const js = "globalThis.apexiaOfflineTest = true;";
  const js2 = "globalThis.apexiaOfflineSecondAsset = true;";
  const digest = (value) => crypto.createHash("sha256").update(value).digest("hex");
  const resources = [
    { path: "/about", kind: "legal-page", bytes: Buffer.byteLength(about), sha256: digest(about), freshMs: 7 * DAY, staleMs: 30 * DAY },
    { path: "/_next/static/chunks/app-abcdef123456.js", kind: "immutable-asset", bytes: Buffer.byteLength(js), sha256: digest(js) },
    { path: "/_next/static/chunks/other-fedcba987654.js", kind: "immutable-asset", bytes: Buffer.byteLength(js2), sha256: digest(js2) },
    { path: "/bank/manifest.json", kind: "bank-manifest", bytes: Buffer.byteLength(bankManifest), sha256: digest(bankManifest), freshMs: 12 * 60 * 60 * 1000, staleMs: 72 * 60 * 60 * 1000 },
    { path: "/bank/s0.json", kind: "bank-shard", subject: "Mathematics", count: 2, bankVersion: "bank-v1", schemaVersion: 1, bytes: Buffer.byteLength(shard), sha256: digest(shard) },
    { path: "/bank/sampler.json", kind: "seed-test-data", count: 1, bankVersion: "bank-v1", schemaVersion: 1, freshMs: DAY, staleMs: 7 * DAY, bytes: Buffer.byteLength(sampler), sha256: digest(sampler) },
  ];
  const bankManifestEntry = resources.find((entry) => entry.kind === "bank-manifest");
  const shardEntry = resources.find((entry) => entry.kind === "bank-shard");
  const samplerEntry = resources.find((entry) => entry.kind === "seed-test-data");
  if (mismatchSamplerResource) samplerEntry.count = 99;
  const unsigned = {
    schemaVersion: 1, buildId: "b2g83-test-build", generatedAt: "2026-12-09T00:00:00.000Z",
    resources, measured: {
      totalBytes: resources.reduce((sum, entry) => sum + entry.bytes, 0),
      maxOwnedCacheBytes: resources.reduce((sum, entry) => sum + entry.bytes, 0),
    },
    bank: {
      version: "bank-v1", total: 2, totalRaw: 2, manifestPath: "/bank/manifest.json",
      manifestSha256: bankManifestEntry.sha256,
      subjects: [{ name: "Mathematics", file: "s0.json", count: 2, sha256: shardEntry.sha256, bytes: shardEntry.bytes }],
      sampler: { file: "sampler.json", count: 1, sha256: samplerEntry.sha256, bytes: samplerEntry.bytes },
    },
    signature: null,
  };
  const pair = crypto.generateKeyPairSync("ed25519");
  const publicKey = pair.publicKey.export({ format: "der", type: "spki" }).subarray(-32).toString("base64");
  const privateKey = pair.privateKey.export({ format: "pem", type: "pkcs8" }).toString();
  const signed = signOfflineManifest(unsigned, privateKey, publicKey);
  return { signed, publicKey, about, js, js2, shard, sampler, bankManifest, pair };
}

function harness({ fixture = makeFixture(), withKey = true } = {}) {
  let now = Date.parse("2026-12-09T00:00:00Z");
  let quota = 50 * 1024 * 1024;
  let baseUsage = 0;
  let corruptCacheReadbackPath = null;
  let failReleaseStateWrite = false;
  const store = new Map();
  const opened = [];
  const messages = [];
  const listeners = {};
  const network = { offline: false, corruptAsset: false, corruptBankManifest: false, calls: [] };
  async function estimateUsage() {
    let total = baseUsage;
    for (const entries of store.values()) {
      for (const value of entries.values()) {
        total += (await value.clone().arrayBuffer()).byteLength;
      }
    }
    return total;
  }
  const caches = {
    async open(name) {
      opened.push(name);
      if (!store.has(name)) store.set(name, new Map());
      const entries = store.get(name);
      return {
        async match(request) { const value = entries.get(typeof request === "string" ? request : request.url); return value ? value.clone() : undefined; },
        async put(request, value) {
          const key = typeof request === "string" ? request : request.url;
          const pathname = new URL(key).pathname;
          if (name === "apexia-offline-v1-meta" && pathname === "/__apexia_offline_meta__/release-state-v1" && failReleaseStateWrite) {
            throw new Error("injected release state write failure");
          }
          if (name !== "apexia-offline-v1-meta" && pathname === corruptCacheReadbackPath) {
            entries.set(key, new Response("corrupt cache read-back", {
              headers: { "Content-Type": value.headers.get("Content-Type") || "application/octet-stream" },
            }));
          } else {
            entries.set(key, value.clone());
          }
        },
        async delete(request) { return entries.delete(typeof request === "string" ? request : request.url); },
        async keys() { return [...entries.keys()].map((url) => new Request(url)); },
      };
    },
    async delete(name) { return store.delete(name); },
    async keys() { return [...store.keys()]; },
  };
  const fetchStub = async (input) => {
    const url = typeof input === "string" ? new URL(input, ORIGIN).href : input.url;
    const parsed = new URL(url);
    const pathname = parsed.pathname;
    network.calls.push({ pathname, credentials: typeof input === "string" ? "default" : input.credentials });
    if (pathname === "/offline-release/manifest.json") {
      if (network.offline) throw new TypeError("network offline");
      return response(JSON.stringify(fixture.signed), url, "application/json");
    }
    if (network.offline) throw new TypeError("network offline");
    if (pathname === "/about" && !parsed.search) return response(fixture.about, url, "text/html; charset=utf-8");
    if (pathname === "/_next/static/chunks/app-abcdef123456.js") {
      return response(network.corruptAsset ? fixture.js + "tampered" : fixture.js, url, "text/javascript");
    }
    if (pathname === "/_next/static/chunks/other-fedcba987654.js") {
      return response(fixture.js2, url, "text/javascript");
    }
    if (pathname === "/bank/manifest.json") return response(network.corruptBankManifest ? fixture.bankManifest + "tampered" : fixture.bankManifest, url, "application/json");
    if (pathname === "/bank/s0.json") return response(fixture.shard, url, "application/json");
    if (pathname === "/bank/sampler.json") return response(fixture.sampler, url, "application/json");
    return response("network-only:" + pathname, url, "text/plain");
  };
  const self = {
    location: { origin: ORIGIN },
    navigator: { storage: { estimate: async () => ({ quota, usage: await estimateUsage() }) } },
    addEventListener(type, callback) { listeners[type] = callback; },
    clients: {
      async get() { return { postMessage(value) { messages.push(value); } }; },
      async matchAll() { return []; },
      async openWindow() {},
    },
    registration: { async showNotification() {} },
  };
  class FakeDate extends Date { static now() { return now; } }
  const publicKey = withKey ? fixture.publicKey : "__APEXIA_OFFLINE_PUBLIC_KEY__";
  const source = workerSource.replace("__APEXIA_OFFLINE_PUBLIC_KEY__", publicKey);
  vm.runInNewContext(source, {
    self, caches, fetch: fetchStub, crypto: webcrypto, TextEncoder, TextDecoder,
    Request, Response, Headers, URL, Date: FakeDate, Uint8Array, ArrayBuffer,
    atob, Map, Set, Number, String, JSON, Math, Promise, Error, RegExp, Object, Array,
    console,
  }, { filename: "public/sw.js" });
  function pageRequest(path) {
    return { url: ORIGIN + path, method: "GET", mode: "navigate", destination: "document",
      credentials: "same-origin", headers: new Headers() };
  }
  function fetchRequest(path, credentials = "omit") {
    return { url: ORIGIN + path, method: "GET", mode: "cors", destination: "",
      credentials, headers: new Headers() };
  }
  async function dispatch(request) {
    let pending;
    listeners.fetch({ request, clientId: "client-1", resultingClientId: "client-1",
      respondWith(value) { pending = value; } });
    return pending;
  }
  async function activate() {
    let pending;
    listeners.activate({ waitUntil(value) { pending = value; } });
    await pending;
  }
  return {
    fixture, store, opened, messages, listeners, network, caches, dispatch, activate,
    pageRequest, fetchRequest,
    setOffline(value) { network.offline = value; },
    setCorruptAsset(value) { network.corruptAsset = value; },
    setCorruptBankManifest(value) { network.corruptBankManifest = value; },
    setQuota(value, used = 0) { quota = value; baseUsage = used; },
    async currentUsage() { return await estimateUsage(); },
    setCorruptCacheReadback(path) { corruptCacheReadbackPath = path; },
    setFailReleaseStateWrite(value) { failReleaseStateWrite = value; },
    advance(ms) { now += ms; },
  };
}

test("an unsigned build remains network-only and never opens Cache Storage", async () => {
  const h = harness({ withKey: false });
  const result = await h.dispatch(h.pageRequest("/about"));
  assert.equal(await result.text(), h.fixture.about);
  assert.equal(h.opened.length, 0);
});

test("a signed exact hashed asset is integrity-checked, committed and reusable offline", async () => {
  const h = harness();
  await h.activate();
  const request = h.fetchRequest("/_next/static/chunks/app-abcdef123456.js");
  const first = await h.dispatch(request);
  assert.equal(await first.text(), h.fixture.js);
  assert.ok(h.store.has("apexia-offline-v1-b2g83-test-build"));
  h.setOffline(true);
  const second = await h.dispatch(h.fetchRequest("/_next/static/chunks/app-abcdef123456.js"));
  assert.equal(await second.text(), h.fixture.js);
  assert.equal(h.network.calls.filter((call) => call.pathname === "/_next/static/chunks/app-abcdef123456.js").length, 1);
});

test("a digest mismatch is rejected and never committed to Cache Storage", async () => {
  const h = harness();
  await h.activate();
  h.setCorruptAsset(true);
  const result = await h.dispatch(h.fetchRequest("/_next/static/chunks/app-abcdef123456.js"));
  assert.equal(result.status, 502);
  const cache = h.store.get("apexia-offline-v1-b2g83-test-build");
  assert.equal(cache?.has(ORIGIN + "/_next/static/chunks/app-abcdef123456.js") || false, false);
});

test("a bank-manifest digest mismatch fails closed without serving a second unverified response", async () => {
  const h = harness();
  await h.activate();
  h.setCorruptBankManifest(true);
  const result = await h.dispatch(h.fetchRequest("/bank/manifest.json"));
  assert.equal(result.status, 503);
  assert.match(await result.text(), /bank_manifest_unavailable_or_invalid/);
  assert.equal(h.network.calls.filter((call) => call.pathname === "/bank/manifest.json").length, 1);
  assert.equal(h.store.get("apexia-offline-v1-b2g83-test-build")?.has(ORIGIN + "/bank/manifest.json") || false, false);
});

test("a bank-manifest membership mismatch fails closed without an unverified fallback", async () => {
  const h = harness({ fixture: makeFixture({ mismatchBankSampler: true }) });
  await h.activate();
  const result = await h.dispatch(h.fetchRequest("/bank/manifest.json"));
  assert.equal(result.status, 503);
  assert.match(await result.text(), /bank_manifest_unavailable_or_invalid/);
  assert.equal(h.network.calls.filter((call) => call.pathname === "/bank/manifest.json").length, 1);
});

test("a signed release manifest with mismatched sampler metadata is rejected before activation", async () => {
  const h = harness({ fixture: makeFixture({ mismatchSamplerResource: true }) });
  await assert.rejects(h.activate(), /release manifest signature or schema rejected/);
  assert.equal(h.store.has("apexia-offline-v1-b2g83-test-build"), false);
});

test("unknown API and query-variant requests pass through without resource caching", async () => {
  const h = harness();
  await h.activate();
  const api = await h.dispatch(h.fetchRequest("/api/private/profile"));
  assert.match(await api.text(), /network-only/);
  const query = await h.dispatch(h.fetchRequest("/about?account=1"));
  assert.match(await query.text(), /network-only/);
  const cache = h.store.get("apexia-offline-v1-b2g83-test-build");
  assert.equal(cache?.has(ORIGIN + "/api/private/profile") || false, false);
  assert.equal(cache?.has(ORIGIN + "/about?account=1") || false, false);
});

test("exact legal page fallback is bounded and reports stale checkedAt", async () => {
  const h = harness();
  await h.activate();
  const first = await h.dispatch(h.pageRequest("/about"));
  assert.equal(await first.text(), h.fixture.about);
  h.advance(8 * DAY);
  h.setOffline(true);
  const second = await h.dispatch(h.pageRequest("/about"));
  assert.equal(await second.text(), h.fixture.about);
  assert.equal(h.messages.at(-1)?.state, "stale");
  assert.equal(h.messages.at(-1)?.checkedAt, Date.parse("2026-12-09T00:00:00Z"));
  h.advance(23 * DAY);
  const expired = await h.dispatch(h.pageRequest("/about"));
  assert.equal(expired.status, 504);
});

test("bank shard is admitted only with credential omission, signed membership, schema and digest", async () => {
  const h = harness();
  await h.activate();
  const ordinary = await h.dispatch(h.fetchRequest("/bank/s0.json", "same-origin"));
  assert.equal(await ordinary.text(), h.fixture.shard);
  assert.equal(h.store.get("apexia-offline-v1-b2g83-test-build")?.has(ORIGIN + "/bank/s0.json") || false, false);
  const admitted = await h.dispatch(h.fetchRequest("/bank/s0.json", "omit"));
  assert.equal(await admitted.text(), h.fixture.shard);
  assert.equal(h.store.get("apexia-offline-v1-b2g83-test-build")?.has(ORIGIN + "/bank/s0.json"), true);
  h.setOffline(true);
  const offline = await h.dispatch(h.fetchRequest("/bank/s0.json", "omit"));
  assert.equal(await offline.text(), h.fixture.shard);
});

test("unknown storage quota fails closed for writes but does not block valid network content", async () => {
  const h = harness();
  await h.activate();
  h.setQuota(100, 100);
  const result = await h.dispatch(h.fetchRequest("/_next/static/chunks/app-abcdef123456.js"));
  assert.equal(await result.text(), h.fixture.js);
  assert.equal(h.store.get("apexia-offline-v1-b2g83-test-build")?.has(ORIGIN + "/_next/static/chunks/app-abcdef123456.js") || false, false);
});

test("a page is not announced as saved when quota prevents its cache commit", async () => {
  const h = harness();
  await h.activate();
  h.setQuota(100, 100);
  const result = await h.dispatch(h.pageRequest("/about"));
  assert.equal(await result.text(), h.fixture.about);
  assert.equal(h.messages.length, 0);
  const cache = h.store.get("apexia-offline-v1-b2g83-test-build");
  assert.equal(cache?.has(ORIGIN + "/about") || false, false);
});

test("a bad release signature disables caching rather than falling back to an untrusted manifest", async () => {
  const f = makeFixture();
  f.signed = { ...f.signed, buildId: "tampered-build" };
  const h = harness({ fixture: f });
  const result = await h.dispatch(h.pageRequest("/about"));
  assert.equal(await result.text(), f.about);
  assert.equal(h.store.has("apexia-offline-v1-tampered-build"), false);
});

test("activation deletes only the exact audited legacy cache and preserves unrelated caches", async () => {
  const h = harness();
  h.store.set("apexia-v253-2026-11-06-wave36-editorial", new Map());
  h.store.set("unrelated-app-cache", new Map());
  await h.activate();
  assert.equal(h.store.has("apexia-v253-2026-11-06-wave36-editorial"), false);
  assert.equal(h.store.has("unrelated-app-cache"), true);
});

test("worker keeps browser-controlled activation and does not claim clients or skip waiting", () => {
  assert.doesNotMatch(workerSource, /self\.skipWaiting\s*\(/);
  assert.doesNotMatch(workerSource, /self\.clients\.claim\s*\(/);
  assert.match(workerSource, /await caches\.delete\(LEGACY_CACHE\)/);
  assert.match(workerSource, /CACHE_PREFIX/);
  assert.doesNotMatch(workerSource, /caches\.addAll\s*\(/);
});


test("release pointer is stored as one read-back-verified metadata record", async () => {
  const h = harness();
  await h.activate();
  const meta = h.store.get("apexia-offline-v1-meta");
  assert.ok(meta?.has(ORIGIN + "/__apexia_offline_meta__/release-state-v1"));
  assert.equal(meta?.has(ORIGIN + "/__apexia_offline_meta__/active-release") || false, false);
  assert.equal(meta?.has(ORIGIN + "/__apexia_offline_meta__/previous-release") || false, false);
  const state = await meta.get(ORIGIN + "/__apexia_offline_meta__/release-state-v1").clone().json();
  assert.equal(state.schemaVersion, 1);
  assert.equal(state.active.manifest.buildId, h.fixture.signed.buildId);
  assert.equal(state.previous, null);
});

test("release pointer write failure leaves no split active/previous state", async () => {
  const h = harness();
  h.setFailReleaseStateWrite(true);
  await assert.rejects(h.activate(), /injected release state write failure/);
  const meta = h.store.get("apexia-offline-v1-meta");
  assert.equal(meta?.has(ORIGIN + "/__apexia_offline_meta__/active-release") || false, false);
  assert.equal(meta?.has(ORIGIN + "/__apexia_offline_meta__/previous-release") || false, false);
  assert.equal(meta?.has(ORIGIN + "/__apexia_offline_meta__/release-state-v1") || false, false);
  assert.equal(h.store.has("apexia-offline-v1-b2g83-test-build"), false);
});

test("a cached body is read back and verified before its metadata commit marker", async () => {
  const h = harness();
  await h.activate();
  h.setCorruptCacheReadback("/about");
  const result = await h.dispatch(h.pageRequest("/about"));
  assert.equal(await result.text(), h.fixture.about);
  const resourceCache = h.store.get("apexia-offline-v1-b2g83-test-build");
  assert.equal(resourceCache?.has(ORIGIN + "/about") || false, false);
  const meta = h.store.get("apexia-offline-v1-meta");
  const markers = [...(meta?.keys() || [])].filter((key) => key.includes("/__apexia_offline_meta__/resource/"));
  assert.equal(markers.some((key) => key.includes(encodeURIComponent("/about"))), false);
});

test("bounded LRU eviction reclaims only Apexia-owned resources and preserves the recently used asset", async () => {
  const h = harness();
  await h.activate();
  h.store.set("unrelated-app-cache", new Map());
  h.store.set("apexia-offline-v1-foreign-build", new Map());

  await h.dispatch(h.pageRequest("/about"));
  h.advance(60 * 1000);
  const firstAsset = "/_next/static/chunks/app-abcdef123456.js";
  await h.dispatch(h.fetchRequest(firstAsset));
  h.advance(60 * 1000);
  await h.dispatch(h.fetchRequest(firstAsset)); // refresh its LRU timestamp

  const targetAsset = "/_next/static/chunks/other-fedcba987654.js";
  const requiredBytes = h.fixture.js2.length;
  const currentUsage = await h.currentUsage();
  h.setQuota(currentUsage + requiredBytes + 512 - 1);
  const target = await h.dispatch(h.fetchRequest(targetAsset));
  assert.equal(await target.text(), h.fixture.js2);

  const owned = h.store.get("apexia-offline-v1-b2g83-test-build");
  assert.equal(owned?.has(ORIGIN + "/about") || false, false);
  assert.equal(owned?.has(ORIGIN + firstAsset), true);
  assert.equal(owned?.has(ORIGIN + targetAsset), true);
  assert.equal(h.store.has("unrelated-app-cache"), true);
  assert.equal(h.store.has("apexia-offline-v1-foreign-build"), true);

  h.setOffline(true);
  const retained = await h.dispatch(h.fetchRequest(firstAsset));
  assert.equal(await retained.text(), h.fixture.js);
});
