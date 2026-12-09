/* Apexia service worker — B2G-8.3 signed, exact-resource offline cache.
 *
 * Trust: Ed25519-signed release manifest, verified against a public key pinned
 * into the built worker. If the key/signature is absent or unsupported, all
 * requests remain network-only. The origin/deployment pipeline remains the
 * trust boundary; this does not claim protection after a compromised release
 * pipeline or replacement of the worker itself.
 *
 * Admission is exact-path + signed-manifest only. Unknown/private/API/DB,
 * mutation, cross-origin, query-variant and time-sensitive requests pass through
 * without Cache Storage access. Cache writes are per-resource staged commits:
 * body first, integrity marker second. Failed writes never become readable.
 */
const PINNED_RELEASE_PUBLIC_KEY = "__APEXIA_OFFLINE_PUBLIC_KEY__";
const RELEASE_MANIFEST_URL = "/offline-release/manifest.json";
const META_CACHE = "apexia-offline-v1-meta";
const CACHE_PREFIX = "apexia-offline-v1-";
const LEGACY_CACHE = "apexia-v253-2026-11-06-wave36-editorial";
const ACTIVE_KEY = "/__apexia_offline_meta__/active-release";
const PREVIOUS_KEY = "/__apexia_offline_meta__/previous-release";
const DAY = 24 * 60 * 60 * 1000;
const encoder = new TextEncoder();
let manifestMemo = null;
let manifestMemoAt = 0;

function absolute(path) { return new URL(path, self.location.origin).href; }
function isSafePath(path) {
  return typeof path === "string" && path.startsWith("/") && !path.startsWith("//") &&
    !path.includes("\\") && !path.includes("%") && !path.includes("?") && !path.includes("#") &&
    !path.split("/").includes("..");
}
function fromBase64(value) {
  const binary = atob(value);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}
function toHex(bytes) {
  return [...new Uint8Array(bytes)].map((value) => value.toString(16).padStart(2, "0")).join("");
}
function cacheName(buildId) { return CACHE_PREFIX + buildId; }
function metaRequest(path) { return new Request(absolute(path)); }

async function readMeta(path) {
  const cache = await caches.open(META_CACHE);
  const response = await cache.match(metaRequest(path));
  if (!response) return null;
  try { return await response.json(); } catch { return null; }
}
async function writeMeta(path, value) {
  const cache = await caches.open(META_CACHE);
  await cache.put(metaRequest(path), new Response(JSON.stringify(value), {
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  }));
}
async function deleteMeta(path) {
  const cache = await caches.open(META_CACHE);
  await cache.delete(metaRequest(path));
}

function validateManifestShape(manifest) {
  if (!manifest || manifest.schemaVersion !== 1 || typeof manifest.buildId !== "string" ||
      !/^[a-zA-Z0-9_-]{1,64}$/.test(manifest.buildId) || !Array.isArray(manifest.resources) ||
      !manifest.bank || typeof manifest.bank.version !== "string" ||
      !Number.isInteger(manifest.bank.total) || manifest.bank.total < 1 ||
      !Array.isArray(manifest.bank.subjects) || !manifest.bank.sampler ||
      manifest.bank.sampler.file !== "sampler.json" || !Number.isInteger(manifest.bank.sampler.count) ||
      !/^[a-f0-9]{64}$/.test(manifest.bank.sampler.sha256 || "") ||
      !Number.isInteger(manifest.bank.sampler.bytes) || manifest.bank.sampler.bytes < 0 ||
      !Number.isInteger(manifest.measured?.totalBytes) || manifest.measured.totalBytes < 0) return false;
  const seen = new Set();
  for (const entry of manifest.resources) {
    if (!entry || !isSafePath(entry.path) || seen.has(entry.path) ||
        !/^[a-f0-9]{64}$/.test(entry.sha256 || "") ||
        !Number.isInteger(entry.bytes) || entry.bytes < 0) return false;
    if (["legal-page", "subject-page", "topic-page", "lesson-page", "lesson-index", "seed-test-page", "bank-manifest", "seed-test-data"].includes(entry.kind) &&
        (!Number.isFinite(entry.freshMs) || entry.freshMs < 0 || !Number.isFinite(entry.staleMs) || entry.staleMs < entry.freshMs)) return false;
    if (!["immutable-asset", "legal-page", "subject-page", "topic-page", "lesson-page",
      "lesson-index", "seed-test-page", "bank-manifest", "bank-shard", "seed-test-data"].includes(entry.kind)) return false;
    seen.add(entry.path);
  }
  if (manifest.resources.reduce((sum, entry) => sum + entry.bytes, 0) !== manifest.measured.totalBytes) return false;
  const bankManifest = manifest.resources.find((entry) => entry.kind === "bank-manifest");
  if (!bankManifest || bankManifest.path !== manifest.bank.manifestPath ||
      bankManifest.sha256 !== manifest.bank.manifestSha256) return false;
  const shards = manifest.resources.filter((entry) => entry.kind === "bank-shard");
  if (shards.length !== manifest.bank.subjects.length) return false;
  for (const subject of manifest.bank.subjects) {
    const entry = shards.find((candidate) => candidate.path === "/bank/" + subject.file);
    if (!entry || entry.subject !== subject.name || entry.count !== subject.count ||
        entry.sha256 !== subject.sha256 || entry.bytes !== subject.bytes ||
        entry.bankVersion !== manifest.bank.version) return false;
  }
  const samplerEntries = manifest.resources.filter((entry) => entry.kind === "seed-test-data");
  if (samplerEntries.length !== 1) return false;
  const samplerEntry = samplerEntries[0];
  if (samplerEntry.path !== "/bank/" + manifest.bank.sampler.file ||
      samplerEntry.count !== manifest.bank.sampler.count ||
      samplerEntry.sha256 !== manifest.bank.sampler.sha256 ||
      samplerEntry.bytes !== manifest.bank.sampler.bytes ||
      samplerEntry.bankVersion !== manifest.bank.version) return false;
  return true;
}

async function verifySignedManifest(manifest) {
  if (!PINNED_RELEASE_PUBLIC_KEY || PINNED_RELEASE_PUBLIC_KEY === "__APEXIA_OFFLINE_PUBLIC_KEY__" ||
      !manifest?.signature || manifest.signature.algorithm !== "Ed25519" ||
      typeof manifest.signature.value !== "string") return false;
  try {
    const publicBytes = fromBase64(PINNED_RELEASE_PUBLIC_KEY);
    if (publicBytes.length !== 32) return false;
    const keyId = toHex(await crypto.subtle.digest("SHA-256", publicBytes)).slice(0, 16);
    if (manifest.signature.keyId !== keyId) return false;
    const key = await crypto.subtle.importKey("raw", publicBytes, { name: "Ed25519" }, false, ["verify"]);
    const payload = { ...manifest, signature: null };
    return await crypto.subtle.verify(
      { name: "Ed25519" }, key, fromBase64(manifest.signature.value),
      encoder.encode(JSON.stringify(payload)),
    );
  } catch {
    // Unsupported Ed25519/WebCrypto or malformed signature means no cache trust.
    return false;
  }
}

async function fetchSignedManifest() {
  if (!PINNED_RELEASE_PUBLIC_KEY || PINNED_RELEASE_PUBLIC_KEY === "__APEXIA_OFFLINE_PUBLIC_KEY__") return null;
  const response = await fetch(RELEASE_MANIFEST_URL, { cache: "no-store", credentials: "omit" });
  if (!response.ok || response.type === "opaque" || response.redirected) throw new Error("release manifest unavailable");
  const manifest = await response.json();
  if (!validateManifestShape(manifest) || !(await verifySignedManifest(manifest))) {
    throw new Error("release manifest signature or schema rejected");
  }
  return manifest;
}

async function persistActiveManifest(manifest) {
  const active = await readMeta(ACTIVE_KEY);
  if (active?.manifest?.buildId && active.manifest.buildId !== manifest.buildId) {
    await writeMeta(PREVIOUS_KEY, active);
  }
  await writeMeta(ACTIVE_KEY, { manifest, verifiedAt: Date.now() });
}

async function getReleaseManifests() {
  if (!PINNED_RELEASE_PUBLIC_KEY || PINNED_RELEASE_PUBLIC_KEY === "__APEXIA_OFFLINE_PUBLIC_KEY__") return [];
  if (manifestMemo && Date.now() - manifestMemoAt < 30_000) return manifestMemo;
  let manifests = [];
  let networkFailed = false;
  try {
    const current = await fetchSignedManifest();
    await persistActiveManifest(current);
    manifests.push(current);
  } catch (error) {
    // A bad signature/schema is not treated as an offline condition.
    if (String(error?.message || "").includes("signature or schema rejected")) return [];
    networkFailed = true;
  }
  if (networkFailed) {
    const active = await readMeta(ACTIVE_KEY);
    const previous = await readMeta(PREVIOUS_KEY);
    for (const saved of [active, previous]) {
      if (!saved?.manifest || !Number.isFinite(saved.verifiedAt) ||
          Date.now() < saved.verifiedAt) continue;
      if (validateManifestShape(saved.manifest) && await verifySignedManifest(saved.manifest)) manifests.push(saved.manifest);
    }
  } else {
    const previous = await readMeta(PREVIOUS_KEY);
    if (previous?.manifest && validateManifestShape(previous.manifest) &&
        await verifySignedManifest(previous.manifest)) manifests.push(previous.manifest);
  }
  const unique = new Map();
  for (const manifest of manifests) unique.set(manifest.buildId, manifest);
  manifestMemo = [...unique.values()];
  manifestMemoAt = Date.now();
  return manifestMemo;
}

async function shaAndSize(response) {
  const bytes = new Uint8Array(await response.clone().arrayBuffer());
  return { bytes: bytes.byteLength, sha256: toHex(await crypto.subtle.digest("SHA-256", bytes)), bytesBuffer: bytes };
}
function expectedMime(entry, response) {
  const type = (response.headers.get("content-type") || "").toLowerCase();
  if (entry.kind.endsWith("-page") || entry.kind === "subject-page" || entry.kind === "topic-page" ||
      entry.kind === "lesson-page" || entry.kind === "legal-page") return type.includes("text/html");
  if (entry.kind === "bank-manifest" || entry.kind === "bank-shard" ||
      entry.kind === "seed-test-data" || entry.kind === "lesson-index") return type.includes("application/json") || type.includes("text/json");
  if (entry.kind === "immutable-asset") {
    return type.includes("javascript") || type.includes("text/css") || type.includes("font/") ||
      type.includes("application/font") || type.includes("application/octet-stream");
  }
  return false;
}
async function validateResponse(response, entry, requestUrl) {
  if (!response || response.status !== 200 || response.type === "opaque" || response.redirected ||
      !expectedMime(entry, response)) return null;
  const url = new URL(response.url || requestUrl);
  const requested = new URL(requestUrl);
  if (url.origin !== self.location.origin || url.pathname !== entry.path ||
      requested.origin !== self.location.origin || requested.pathname !== entry.path ||
      requested.search || requested.hash) return null;
  const cacheControl = (response.headers.get("cache-control") || "").toLowerCase();
  const vary = (response.headers.get("vary") || "").trim();
  if (cacheControl.includes("private") || cacheControl.includes("no-store") ||
      cacheControl.includes("no-cache") || vary === "*") return null;
  const measured = await shaAndSize(response);
  if (measured.bytes !== entry.bytes || measured.sha256 !== entry.sha256) return null;
  if (entry.kind === "legal-page" || entry.kind.endsWith("-page")) {
    const text = new TextDecoder().decode(measured.bytesBuffer);
    if (!/<html[\s>]/i.test(text) || !/<\/html>/i.test(text)) return null;
  }
  if (entry.kind === "bank-manifest") {
    let value;
    try { value = JSON.parse(new TextDecoder().decode(measured.bytesBuffer)); } catch { return null; }
    if (!bankManifestMatches(value, entry, currentBankMetadata(entry))) return null;
  }
  if (entry.kind === "bank-shard" || entry.kind === "seed-test-data") {
    let rows;
    try { rows = JSON.parse(new TextDecoder().decode(measured.bytesBuffer)); } catch { return null; }
    if (!validateQuestionRows(rows, entry)) return null;
  }
  return measured;
}

function currentBankMetadata(manifestEntry) {
  // The bank metadata is attached to the signed release manifest and supplied by callers.
  return manifestEntry.__bank || null;
}
function bankManifestMatches(value, entry, bank) {
  if (!bank || !value || value.v !== 1 || value.hash !== bank.version ||
      value.total !== bank.total || value.totalRaw !== bank.totalRaw || !Array.isArray(value.subjects) ||
      value.subjects.length !== bank.subjects.length ||
      value.sampler?.file !== bank.sampler.file || value.sampler?.count !== bank.sampler.count) return false;
  const countTotal = bank.subjects.reduce((sum, item) => sum + item.count, 0);
  if (countTotal !== bank.total) return false;
  return bank.subjects.every((expected) => {
    const found = value.subjects.find((item) => item.name === expected.name);
    return found && found.file === expected.file && found.count === expected.count;
  });
}
function validateQuestionRows(rows, entry) {
  if (!Array.isArray(rows) || !Number.isInteger(entry.count) || rows.length !== entry.count) return false;
  const ids = new Set();
  for (const row of rows) {
    if (!row || typeof row.id !== "string" || !row.id || ids.has(row.id) ||
        typeof row.q !== "string" || !row.q.trim() || !Array.isArray(row.options) ||
        row.options.length < 2 || !row.options.every((option) => typeof option === "string" && option.trim()) ||
        !Number.isInteger(row.answer) || row.answer < 0 ||
        row.answer >= row.options.length || typeof row.why !== "string" || !row.why.trim()) return false;
    if (entry.subject && row.subject !== entry.subject) return false;
    ids.add(row.id);
  }
  return true;
}

function resourceMetaKey(buildId, path) {
  return "/__apexia_offline_meta__/resource/" + buildId + "/" + encodeURIComponent(path);
}
async function canStore(bytes) {
  try {
    const estimate = await self.navigator.storage.estimate();
    if (!Number.isFinite(estimate.quota) || !Number.isFinite(estimate.usage)) return false;
    return estimate.usage + bytes <= estimate.quota;
  } catch {
    // Unknown quota means no new persistent cache writes.
    return false;
  }
}
async function storeValidated(request, response, manifest, entry, checkedAt = Date.now()) {
  const name = cacheName(manifest.buildId);
  const cache = await caches.open(name);
  const marker = resourceMetaKey(manifest.buildId, entry.path);
  try {
    if (!(await canStore(entry.bytes))) return false;
    // Per-resource staging: bytes first; the marker is the commit record written last.
    await cache.put(request, response.clone());
    await writeMeta(marker, {
      buildId: manifest.buildId, path: entry.path, sha256: entry.sha256,
      bytes: entry.bytes, checkedAt, kind: entry.kind, bankVersion: entry.bankVersion || null,
    });
    return true;
  } catch {
    await cache.delete(request);
    await deleteMeta(marker);
    return false;
  }
}
async function readValidated(request, manifest, entry, bank = null) {
  const cache = await caches.open(cacheName(manifest.buildId));
  const response = await cache.match(request);
  if (!response) return null;
  const marker = await readMeta(resourceMetaKey(manifest.buildId, entry.path));
  if (!marker || marker.buildId !== manifest.buildId || marker.path !== entry.path ||
      marker.sha256 !== entry.sha256 || marker.bytes !== entry.bytes) {
    await cache.delete(request);
    await deleteMeta(resourceMetaKey(manifest.buildId, entry.path));
    return null;
  }
  const measured = await validateResponse(response, bank ? { ...entry, __bank: bank } : entry, request.url);
  if (!measured) {
    await cache.delete(request);
    await deleteMeta(resourceMetaKey(manifest.buildId, entry.path));
    return null;
  }
  return { response, marker };
}
async function postOfflineStatus(event, entry, checkedAt, state) {
  const id = event.clientId || event.resultingClientId;
  if (!id) return;
  try {
    const client = await self.clients.get(id);
    client?.postMessage({ type: "APEXIA_OFFLINE_CONTENT", path: entry.path, kind: entry.kind, state, checkedAt });
  } catch {}
}
async function cachedPageFallback(event, request, manifests, path) {
  for (const manifest of manifests) {
    const entry = manifest.resources.find((candidate) => candidate.path === path &&
      ["legal-page", "subject-page", "topic-page", "lesson-page", "lesson-index", "seed-test-page"].includes(candidate.kind));
    if (!entry) continue;
    const saved = await readValidated(request, manifest, entry);
    if (!saved) continue;
    const age = Date.now() - saved.marker.checkedAt;
    if (!Number.isFinite(age) || age < 0 || age > entry.staleMs) continue;
    const state = age > entry.freshMs ? "stale" : "fresh";
    await postOfflineStatus(event, entry, saved.marker.checkedAt, state);
    return saved.response;
  }
  return null;
}

async function handlePage(event, request, manifests, manifest, entry) {
  try {
    const response = await fetch(request);
    if (response.status >= 500) throw new Error("upstream server error");
    const measured = await validateResponse(response, entry, request.url);
    if (!measured) throw new Error("page response integrity rejected");
    const checkedAt = Date.now();
    const stored = await storeValidated(request, response, manifest, entry, checkedAt);
    // Never tell the UI content is saved when quota/storage prevented the commit.
    if (stored) await postOfflineStatus(event, entry, checkedAt, "saved");
    return response;
  } catch {
    const fallback = await cachedPageFallback(event, request, manifests, entry.path);
    if (fallback) return fallback;
    return new Response("This exact page is not available offline. Reconnect and try again.", {
      status: 504, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
    });
  }
}

async function handleImmutableAsset(request, manifests, manifest, entry) {
  for (const candidate of manifests) {
    const candidateEntry = candidate.resources.find((item) => item.path === entry.path && item.kind === "immutable-asset");
    if (!candidateEntry) continue;
    const saved = await readValidated(request, candidate, candidateEntry);
    if (saved) return saved.response;
  }
  const response = await fetch(request);
  const measured = await validateResponse(response, entry, request.url);
  if (!measured) return new Response("Static asset integrity validation failed.", { status: 502 });
  await storeValidated(request, response, manifest, entry, Date.now());
  return response;
}

async function getBankManifest(manifest) {
  const entry = manifest.resources.find((item) => item.kind === "bank-manifest");
  if (!entry) return null;
  const request = new Request(absolute(entry.path), { method: "GET", credentials: "omit" });
  const saved = await readValidated(request, manifest, entry, manifest.bank);
  const now = Date.now();
  if (saved && now >= saved.marker.checkedAt && now - saved.marker.checkedAt < entry.freshMs) {
    try { return await saved.response.clone().json(); } catch { return null; }
  }
  try {
    const response = await fetch(request);
    const measured = await validateResponse(response, { ...entry, __bank: manifest.bank }, request.url);
    if (!measured) throw new Error("bank manifest integrity/schema rejected");
    const value = JSON.parse(new TextDecoder().decode(measured.bytesBuffer));
    if (!bankManifestMatches(value, entry, manifest.bank)) throw new Error("bank manifest membership mismatch");
    await storeValidated(request, response, manifest, entry, now);
    return value;
  } catch {
    if (saved && now >= saved.marker.checkedAt && now - saved.marker.checkedAt <= entry.staleMs) {
      try { return await saved.response.clone().json(); } catch {}
    }
    return null;
  }
}

async function handleBankResource(request, manifest, entry) {
  if (request.credentials !== "omit") return fetch(request);
  const bankManifest = await getBankManifest(manifest);
  if (!bankManifest) {
    // A failed/mismatched bank manifest must never fall through to an unverified second fetch.
    return new Response(JSON.stringify({ error: "bank_manifest_unavailable_or_invalid" }), {
      status: 503, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
    });
  }
  if (entry.kind === "bank-shard") {
    const subject = manifest.bank.subjects.find((item) => item.name === entry.subject);
    const member = bankManifest.subjects.find((item) => item.name === entry.subject);
    if (!subject || !member || member.file !== entry.path.split("/").pop() ||
        member.count !== entry.count || subject.sha256 !== entry.sha256) {
      return new Response(JSON.stringify({ error: "bank_resource_membership_mismatch" }), {
        status: 502, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
      });
    }
  } else if (entry.kind === "seed-test-data") {
    if (bankManifest.sampler?.file !== entry.path.split("/").pop() ||
        bankManifest.sampler?.count !== entry.count) {
      return new Response(JSON.stringify({ error: "bank_sampler_membership_mismatch" }), {
        status: 502, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
      });
    }
  }
  const saved = await readValidated(request, manifest, entry, entry.kind === "bank-manifest" ? manifest.bank : null);
  if (saved) return saved.response;
  try {
    const response = await fetch(request);
    const measured = await validateResponse(response, entry, request.url);
    if (!measured) return new Response("Question-bank integrity validation failed.", {
      status: 502, headers: { "Content-Type": "text/plain", "Cache-Control": "no-store" },
    });
    await storeValidated(request, response, manifest, entry, Date.now());
    return response;
  } catch {
    return new Response(JSON.stringify({ error: "not_available_offline", message: "This question-bank resource has not been saved and validated on this device." }), {
      status: 503, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
    });
  }
}

async function handleFetch(event) {
  const request = event.request;
  if (request.method !== "GET" || request.headers.has("authorization")) return fetch(request);
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || url.search || url.hash || url.username || url.password) return fetch(request);
  const manifests = await getReleaseManifests();
  if (!manifests.length) return fetch(request);
  const path = url.pathname;
  for (const manifest of manifests) {
    const entry = manifest.resources.find((item) => item.path === path);
    if (!entry) continue;
    if (["legal-page", "subject-page", "topic-page", "lesson-page", "lesson-index", "seed-test-page"].includes(entry.kind)) {
      if (request.mode !== "navigate" && entry.kind !== "lesson-index") return fetch(request);
      return handlePage(event, request, manifests, manifest, entry);
    }
    if (entry.kind === "immutable-asset") {
      if (!["script", "style", "font", ""].includes(request.destination)) return fetch(request);
      return handleImmutableAsset(request, manifests, manifest, entry);
    }
    if (entry.kind === "bank-manifest" || entry.kind === "bank-shard" || entry.kind === "seed-test-data") {
      return handleBankResource(request, manifest, entry);
    }
  }
  // Exact allowlist only. API, auth, Supabase, private, live, mutation and unknown paths never enter Cache Storage.
  return fetch(request);
}

self.addEventListener("install", (event) => {
  // No skipWaiting: the browser keeps the previous worker alive for existing tabs.
  // An unsigned development/CI build installs as network-only.
  if (!PINNED_RELEASE_PUBLIC_KEY || PINNED_RELEASE_PUBLIC_KEY === "__APEXIA_OFFLINE_PUBLIC_KEY__") return;
  event.waitUntil(fetchSignedManifest().then(() => undefined));
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    // Delete only the exact audited predecessor namespace. Never enumerate/delete unknown origin caches.
    await caches.delete(LEGACY_CACHE);
    if (!PINNED_RELEASE_PUBLIC_KEY || PINNED_RELEASE_PUBLIC_KEY === "__APEXIA_OFFLINE_PUBLIC_KEY__") return;
    const current = await fetchSignedManifest();
    const active = await readMeta(ACTIVE_KEY);
    if (active?.manifest?.buildId && active.manifest.buildId !== current.buildId) await writeMeta(PREVIOUS_KEY, active);
    await writeMeta(ACTIVE_KEY, { manifest: current, verifiedAt: Date.now() });
    const previous = await readMeta(PREVIOUS_KEY);
    const keep = new Set([current.buildId, previous?.manifest?.buildId].filter(Boolean));
    for (const name of await caches.keys()) {
      if (name.startsWith(CACHE_PREFIX) && name !== META_CACHE &&
          ![...keep].some((buildId) => name === cacheName(buildId))) await caches.delete(name);
    }
    manifestMemo = [current, ...(previous?.manifest ? [previous.manifest] : [])];
    manifestMemoAt = Date.now();
  })());
});

self.addEventListener("fetch", (event) => {
  event.respondWith(handleFetch(event));
});

/* Push delivery remains independent of offline content caching. */
self.addEventListener("push", (event) => {
  let data = { title: "Apexia", body: "New update for you", url: "/daily", tag: "apexia" };
  try { data = { ...data, ...event.data.json() }; } catch {}
  event.waitUntil(self.registration.showNotification(data.title, {
    body: data.body, tag: data.tag, icon: "/brand/icon-192.png",
    badge: "/brand/icon-192.png", data: { url: data.url },
  }));
});
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = (event.notification.data && event.notification.data.url) || "/daily";
  event.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((clients) => {
    for (const client of clients) {
      if ("focus" in client) { client.navigate(url); return client.focus(); }
    }
    return self.clients.openWindow(url);
  }));
});
