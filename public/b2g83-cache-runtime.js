/* Apexia B2G-8.3 offline snapshot runtime.
 *
 * This engine is inert unless a separately trusted release key, manifest URL
 * and explicit enabled flag are supplied by the service-worker build.
 * Production configuration remains disabled until the owner-approved
 * trust-root, exact resource manifest and device/transfer budgets exist.
 *
 * Cache Storage is used only for exact resources in a verified signed manifest.
 * No wildcard path rules, route-wide caching, API caching or personal state.
 */
(function attachApexiaOfflineRuntime(scope) {
  "use strict";

  const RUNTIME_SCHEMA = "apexia.b2g83.offline-runtime/1";
  const MANIFEST_SCHEMA = "apexia.b2g83.offline-snapshot/1";
  const POINTER_SCHEMA = "apexia.b2g83.offline-active-pointer/1";
  const COMMIT_SCHEMA = "apexia.b2g83.offline-commit-marker/1";
  const META_CACHE = "apexia-offline-meta-v1";
  const SNAPSHOT_PREFIX = "apexia-offline-snapshot-v1-";
  const POINTER_PATH = "/__apexia_b2g83__/active-pointer";
  const MANIFEST_PATH_PREFIX = "/__apexia_b2g83__/manifest/";
  const COMMIT_PATH_PREFIX = "/__apexia_b2g83__/commit/";
  const MAX_MANIFEST_ENTRIES = 2000;
  const LEGAL_PAGES = new Set([
    "/about", "/contact", "/disclaimer", "/privacy", "/refund", "/terms"
  ]);

  const FRESHNESS = Object.freeze({
    HASHED_ASSET: { maxAgeSeconds: null, staleAllowanceSeconds: 0 },
    VERSIONED_BRAND_ASSET: { maxAgeSeconds: 2592000, staleAllowanceSeconds: 2592000 },
    LEGAL_PAGE: { maxAgeSeconds: 604800, staleAllowanceSeconds: 2592000 },
    LESSON_PAYLOAD: { maxAgeSeconds: 604800, staleAllowanceSeconds: 2592000 },
    SEED_TEST_CONTENT: { maxAgeSeconds: 86400, staleAllowanceSeconds: 604800 },
    BANK_MANIFEST: { maxAgeSeconds: 43200, staleAllowanceSeconds: 259200 },
    BANK_SHARD: { maxAgeSeconds: null, staleAllowanceSeconds: 0 }
  });

  function fail(code) {
    const error = new Error(code);
    error.code = code;
    return error;
  }

  function canonicalJson(value) {
    if (value === null || typeof value !== "object") return JSON.stringify(value);
    if (Array.isArray(value)) return "[" + value.map(canonicalJson).join(",") + "]";
    return "{" + Object.keys(value).sort().filter(key => value[key] !== undefined)
      .map(key => JSON.stringify(key) + ":" + canonicalJson(value[key])).join(",") + "}";
  }

  function encodeUtf8(value) {
    return new TextEncoder().encode(value);
  }

  function base64UrlToBytes(value) {
    if (typeof value !== "string" || !/^[A-Za-z0-9_-]+$/.test(value)) throw fail("SIGNATURE_ENCODING_INVALID");
    const base64 = value.replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64 + "=".repeat((4 - (base64.length % 4)) % 4);
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
    return bytes;
  }

  function bytesToHex(bytes) {
    return Array.from(bytes, byte => byte.toString(16).padStart(2, "0")).join("");
  }

  function safeId(value) {
    return typeof value === "string" && /^[A-Za-z0-9][A-Za-z0-9._-]{2,95}$/.test(value);
  }

  function safePath(value) {
    if (typeof value !== "string" || !value.startsWith("/") || value.startsWith("//") ||
        value.includes("?") || value.includes("#") || value.includes("\\") ||
        value.includes("\u0000") || /%2f|%5c|%2e/i.test(value)) return false;
    const parts = value.split("/");
    return parts.every(part => part !== "." && part !== "..");
  }

  function allowedClassPath(resource) {
    const file = resource.path.split("/").pop() || "";
    switch (resource.resourceClass) {
      case "HASHED_ASSET":
        return resource.path.startsWith("/_next/static/") &&
          /(?:^|[-.])[a-f0-9]{12,}\.(?:js|css)$/i.test(file) &&
          (resource.contentType === "text/javascript" || resource.contentType === "application/javascript" || resource.contentType === "text/css");
      case "VERSIONED_BRAND_ASSET":
        return resource.path.startsWith("/brand/") &&
          /(?:^|[-.])[a-f0-9]{12,}\.(?:png|svg|webp|jpe?g|woff2?|ttf|ico)$/i.test(file) &&
          /^(?:image\/|font\/)/.test(resource.contentType);
      case "LEGAL_PAGE":
        return LEGAL_PAGES.has(resource.path) && resource.contentType === "text/html";
      case "LESSON_PAYLOAD":
        return resource.path.startsWith("/offline/lessons/") && resource.path.endsWith(".json") && resource.contentType === "application/json";
      case "SEED_TEST_CONTENT":
        return resource.path.startsWith("/offline/seed-tests/") && resource.path.endsWith(".json") && resource.contentType === "application/json";
      case "BANK_MANIFEST":
        return resource.path === "/offline/bank/manifest.json" && resource.contentType === "application/json";
      case "BANK_SHARD":
        return resource.path.startsWith("/offline/bank/shards/") && resource.path.endsWith(".json") && resource.contentType === "application/json";
      default:
        return false;
    }
  }

  function validatePayload(payload, nowMs) {
    if (!payload || payload.schema !== MANIFEST_SCHEMA) throw fail("MANIFEST_SCHEMA_INVALID");
    if (!safeId(payload.snapshotId)) throw fail("SNAPSHOT_ID_INVALID");
    if (typeof payload.releaseCommit !== "string" || !/^[a-f0-9]{40}$/i.test(payload.releaseCommit)) throw fail("RELEASE_COMMIT_INVALID");
    const createdAt = Date.parse(payload.createdAt);
    if (!Number.isFinite(createdAt) || createdAt > nowMs + 300000) throw fail("MANIFEST_CREATED_AT_INVALID");
    if (!Array.isArray(payload.resources) || payload.resources.length < 1 || payload.resources.length > MAX_MANIFEST_ENTRIES) throw fail("MANIFEST_RESOURCE_COUNT_INVALID");

    const budget = payload.budget;
    if (!budget || !Number.isSafeInteger(budget.maxEntries) || budget.maxEntries < 1 ||
        !Number.isSafeInteger(budget.maxResourceBytes) || budget.maxResourceBytes < 1 ||
        !Number.isSafeInteger(budget.maxSnapshotBytes) || budget.maxSnapshotBytes < 1 ||
        payload.resources.length > budget.maxEntries || payload.resources.length > MAX_MANIFEST_ENTRIES) {
      throw fail("MANIFEST_BUDGET_INVALID");
    }

    const paths = new Set();
    const ids = new Set();
    const bankManifests = new Set();
    let totalBytes = 0;
    for (const resource of payload.resources) {
      if (!resource || !safeId(resource.resourceId) || ids.has(resource.resourceId)) throw fail("RESOURCE_ID_INVALID_OR_DUPLICATE");
      if (!safePath(resource.path) || paths.has(resource.path)) throw fail("RESOURCE_PATH_INVALID_OR_DUPLICATE");
      if (!allowedClassPath(resource)) throw fail("RESOURCE_CLASS_PATH_NOT_ALLOWLISTED:" + resource.path);
      if (!/^[a-f0-9]{64}$/i.test(resource.sha256 || "")) throw fail("RESOURCE_SHA256_INVALID:" + resource.path);
      if (!Number.isSafeInteger(resource.byteLength) || resource.byteLength < 1 || resource.byteLength > budget.maxResourceBytes) throw fail("RESOURCE_BYTE_LENGTH_INVALID:" + resource.path);
      if (typeof resource.contentVersion !== "string" || !resource.contentVersion.trim() || resource.contentVersion.length > 128) throw fail("RESOURCE_CONTENT_VERSION_INVALID:" + resource.path);
      if (resource.publishedAt !== null && resource.publishedAt !== undefined && !Number.isFinite(Date.parse(resource.publishedAt))) throw fail("RESOURCE_PUBLISHED_AT_INVALID:" + resource.path);
      if (resource.resourceClass !== "HASHED_ASSET" && (typeof resource.schemaVersion !== "string" || !resource.schemaVersion.trim())) {
        throw fail("RESOURCE_SCHEMA_VERSION_REQUIRED:" + resource.path);
      }
      const freshness = FRESHNESS[resource.resourceClass];
      if (!freshness || resource.maxAgeSeconds !== freshness.maxAgeSeconds ||
          resource.staleAllowanceSeconds !== freshness.staleAllowanceSeconds) {
        throw fail("RESOURCE_FRESHNESS_CONTRACT_MISMATCH:" + resource.path);
      }
      if (resource.resourceClass === "BANK_MANIFEST") bankManifests.add(resource.resourceId);
      totalBytes += resource.byteLength;
      if (!Number.isSafeInteger(totalBytes) || totalBytes > budget.maxSnapshotBytes) throw fail("SNAPSHOT_BYTE_BUDGET_EXCEEDED");
      paths.add(resource.path);
      ids.add(resource.resourceId);
    }
    for (const resource of payload.resources) {
      if (resource.resourceClass === "BANK_SHARD" &&
          (!safeId(resource.manifestResourceId) || !bankManifests.has(resource.manifestResourceId))) {
        throw fail("BANK_SHARD_WITHOUT_INCLUDED_MANIFEST:" + resource.path);
      }
    }
    return { createdAt, totalBytes, resourceCount: payload.resources.length };
  }

  async function sha256Hex(cryptoObject, bytes) {
    const digest = await cryptoObject.subtle.digest("SHA-256", bytes);
    return bytesToHex(new Uint8Array(digest));
  }

  async function verifyEnvelope(envelope, config, cryptoObject, nowMs) {
    if (!config || config.enabled !== true || !safeId(config.keyId) ||
        !config.publicKeyJwk || typeof config.manifestUrl !== "string") {
      throw fail("TRUST_ROOT_NOT_CONFIGURED");
    }
    if (!envelope || envelope.algorithm !== "ECDSA_P256_SHA256" ||
        envelope.keyId !== config.keyId || !envelope.payload || typeof envelope.signature !== "string") {
      throw fail("MANIFEST_ENVELOPE_INVALID");
    }
    const validation = validatePayload(envelope.payload, nowMs);
    let publicKey;
    try {
      publicKey = await cryptoObject.subtle.importKey(
        "jwk", config.publicKeyJwk, { name: "ECDSA", namedCurve: "P-256" }, false, ["verify"]
      );
    } catch {
      throw fail("TRUSTED_PUBLIC_KEY_INVALID");
    }
    const signature = base64UrlToBytes(envelope.signature);
    const valid = await cryptoObject.subtle.verify(
      { name: "ECDSA", hash: "SHA-256" },
      publicKey,
      signature,
      encodeUtf8(canonicalJson(envelope.payload))
    );
    if (!valid) throw fail("MANIFEST_SIGNATURE_INVALID");
    const manifestDigest = await sha256Hex(cryptoObject, encodeUtf8(canonicalJson(envelope)));
    return { payload: envelope.payload, manifestDigest, validation };
  }

  function createRuntime(dependencies) {
    const deps = dependencies || {};
    const cacheStorage = deps.caches;
    const fetchResource = deps.fetch;
    const cryptoObject = deps.crypto;
    const ResponseType = deps.Response;
    const HeadersType = deps.Headers;
    const origin = deps.origin;
    const now = deps.now || (() => Date.now());
    const config = deps.config || { enabled: false };
    if (!cacheStorage || typeof fetchResource !== "function" || !cryptoObject ||
        !ResponseType || !HeadersType || typeof origin !== "string") {
      throw new TypeError("B2G-8.3 runtime dependencies are incomplete.");
    }

    let serial = Promise.resolve();

    function enqueue(operation) {
      const result = serial.then(operation, operation);
      serial = result.catch(() => undefined);
      return result;
    }

    function absolute(path) {
      return new URL(path, origin).href;
    }

    function internal(path) {
      return absolute("/__apexia_b2g83__/" + path);
    }

    function isQuotaError(error) {
      return !!error && (error.name === "QuotaExceededError" || error.code === 22 || /quota/i.test(error.message || ""));
    }

    async function readPointer() {
      const meta = await cacheStorage.open(META_CACHE);
      const response = await meta.match(internal("active-pointer"));
      if (!response) return { activeSnapshotId: null, previousSnapshotId: null };
      let pointer;
      try { pointer = await response.json(); } catch { throw fail("ACTIVE_POINTER_CORRUPT"); }
      if (pointer.schema !== POINTER_SCHEMA ||
          (pointer.activeSnapshotId !== null && !safeId(pointer.activeSnapshotId)) ||
          (pointer.previousSnapshotId !== null && !safeId(pointer.previousSnapshotId))) {
        throw fail("ACTIVE_POINTER_INVALID");
      }
      return pointer;
    }

    async function writePointer(pointer) {
      const meta = await cacheStorage.open(META_CACHE);
      const value = { schema: POINTER_SCHEMA, ...pointer };
      await meta.put(internal("active-pointer"), new ResponseType(JSON.stringify(value), {
        status: 200, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }
      }));
      const readBack = await meta.match(internal("active-pointer"));
      if (!readBack) throw fail("ACTIVE_POINTER_READBACK_MISSING");
      const confirmed = await readBack.json();
      if (confirmed.schema !== POINTER_SCHEMA ||
          confirmed.activeSnapshotId !== value.activeSnapshotId ||
          confirmed.previousSnapshotId !== value.previousSnapshotId) {
        throw fail("ACTIVE_POINTER_READBACK_MISMATCH");
      }
      return confirmed;
    }

    async function verifyStoredResource(cache, payload, resource, snapshotId) {
      const response = await cache.match(absolute(resource.path));
      if (!response || response.status !== 200) throw fail("SNAPSHOT_RESOURCE_MISSING:" + resource.path);
      const headers = response.headers;
      if (headers.get("X-Apexia-Snapshot-Id") !== snapshotId ||
          headers.get("X-Apexia-Resource-SHA256") !== resource.sha256) {
        throw fail("SNAPSHOT_RESOURCE_METADATA_MISMATCH:" + resource.path);
      }
      const bytes = new Uint8Array(await response.arrayBuffer());
      if (bytes.byteLength !== resource.byteLength ||
          await sha256Hex(cryptoObject, bytes) !== resource.sha256) {
        throw fail("SNAPSHOT_RESOURCE_INTEGRITY_MISMATCH:" + resource.path);
      }
      return { bytes, response };
    }

    async function validateNetworkResponse(response, resource, snapshotId, checkedAt) {
      if (!response || response.status !== 200 || response.type === "opaque" ||
          response.redirected === true) throw fail("RESPONSE_STATUS_OR_REDIRECT_REJECTED:" + resource.path);
      if (response.url) {
        const responseUrl = new URL(response.url);
        if (responseUrl.origin !== origin || responseUrl.pathname !== resource.path || responseUrl.search || responseUrl.hash) {
          throw fail("RESPONSE_FINAL_URL_MISMATCH:" + resource.path);
        }
      }
      const headers = response.headers;
      if (!headers || headers.has("Set-Cookie")) throw fail("RESPONSE_SET_COOKIE_REJECTED:" + resource.path);
      const contentType = (headers.get("Content-Type") || "").split(";")[0].trim().toLowerCase();
      if (contentType !== resource.contentType.toLowerCase()) throw fail("RESPONSE_MIME_MISMATCH:" + resource.path);
      const cacheControl = headers.get("Cache-Control") || "";
      if (/\b(?:private|no-store|no-cache)\b/i.test(cacheControl)) throw fail("RESPONSE_CACHE_CONTROL_REJECTED:" + resource.path);
      const vary = headers.get("Vary") || "";
      if (/(?:^|,)\s*(?:\*|cookie|authorization)\s*(?:,|$)/i.test(vary)) throw fail("RESPONSE_VARY_REJECTED:" + resource.path);
      const lengthHeader = headers.get("Content-Length");
      if (lengthHeader !== null && (!/^\d+$/.test(lengthHeader) || Number(lengthHeader) !== resource.byteLength)) {
        throw fail("RESPONSE_CONTENT_LENGTH_MISMATCH:" + resource.path);
      }
      const bytes = new Uint8Array(await response.arrayBuffer());
      if (bytes.byteLength !== resource.byteLength || bytes.byteLength > resource.byteLength) throw fail("RESPONSE_BYTE_LENGTH_MISMATCH:" + resource.path);
      if (await sha256Hex(cryptoObject, bytes) !== resource.sha256) throw fail("RESPONSE_SHA256_MISMATCH:" + resource.path);

      if (resource.contentType === "application/json") {
        let document;
        try { document = JSON.parse(new TextDecoder().decode(bytes)); } catch { throw fail("RESPONSE_JSON_INVALID:" + resource.path); }
        if (!document || typeof document !== "object" ||
            document.schemaVersion !== resource.schemaVersion ||
            (document.resourceId !== resource.resourceId && document.id !== resource.resourceId)) {
          throw fail("RESPONSE_JSON_IDENTITY_OR_SCHEMA_MISMATCH:" + resource.path);
        }
        if (resource.resourceClass === "BANK_SHARD" && document.manifestId !== resource.manifestResourceId) {
          throw fail("BANK_SHARD_MANIFEST_MISMATCH:" + resource.path);
        }
        if (resource.resourceClass === "BANK_MANIFEST" && document.resourceId !== resource.resourceId) {
          throw fail("BANK_MANIFEST_IDENTITY_MISMATCH:" + resource.path);
        }
      }

      const storedHeaders = new HeadersType();
      storedHeaders.set("Content-Type", contentType);
      storedHeaders.set("Cache-Control", "no-store");
      storedHeaders.set("X-Apexia-Snapshot-Id", snapshotId);
      storedHeaders.set("X-Apexia-Resource-SHA256", resource.sha256);
      storedHeaders.set("X-Apexia-Content-Version", resource.contentVersion);
      storedHeaders.set("X-Apexia-Checked-At", checkedAt);
      if (resource.publishedAt) storedHeaders.set("X-Apexia-Published-At", resource.publishedAt);
      return new ResponseType(bytes, { status: 200, headers: storedHeaders });
    }

    async function loadSnapshot(snapshotId) {
      if (!safeId(snapshotId)) throw fail("SNAPSHOT_ID_INVALID");
      const cacheName = SNAPSHOT_PREFIX + snapshotId;
      const names = await cacheStorage.keys();
      if (!names.includes(cacheName)) throw fail("SNAPSHOT_CACHE_MISSING");
      const cache = await cacheStorage.open(cacheName);
      const envelopeResponse = await cache.match(internal("manifest/" + snapshotId));
      const markerResponse = await cache.match(internal("commit/" + snapshotId));
      if (!envelopeResponse || !markerResponse) throw fail("SNAPSHOT_COMMIT_MARKER_MISSING");
      let envelope, marker;
      try { envelope = await envelopeResponse.json(); marker = await markerResponse.json(); }
      catch { throw fail("SNAPSHOT_METADATA_CORRUPT"); }
      const verified = await verifyEnvelope(envelope, config, cryptoObject, now());
      if (verified.payload.snapshotId !== snapshotId ||
          marker.schema !== COMMIT_SCHEMA || marker.snapshotId !== snapshotId ||
          marker.manifestDigest !== verified.manifestDigest ||
          marker.entryCount !== verified.payload.resources.length) {
        throw fail("SNAPSHOT_COMMIT_MARKER_INVALID");
      }
      return { cache, envelope, payload: verified.payload, manifestDigest: verified.manifestDigest };
    }

    async function pruneOrphanSnapshots(protectedIds) {
      const protectedSet = new Set((protectedIds || []).filter(Boolean).map(id => SNAPSHOT_PREFIX + id));
      const names = await cacheStorage.keys();
      for (const name of names) {
        if (name.startsWith(SNAPSHOT_PREFIX) && !protectedSet.has(name)) {
          await cacheStorage.delete(name);
        }
      }
    }

    async function cleanupTarget(snapshotId) {
      try {
        const pointer = await readPointer();
        if (pointer.activeSnapshotId !== snapshotId && pointer.previousSnapshotId !== snapshotId) {
          await cacheStorage.delete(SNAPSHOT_PREFIX + snapshotId);
        }
      } catch {
        // If pointer state is corrupt/unknown, preserve snapshots rather than risk deleting the only copy.
      }
    }

    async function stageOnce(envelope) {
      const verified = await verifyEnvelope(envelope, config, cryptoObject, now());
      const payload = verified.payload;
      const pointer = await readPointer();
      if (pointer.activeSnapshotId === payload.snapshotId) {
        return { status: "already-active", snapshotId: payload.snapshotId, manifestDigest: verified.manifestDigest };
      }
      if (pointer.previousSnapshotId === payload.snapshotId) {
        return { status: "already-previous", snapshotId: payload.snapshotId, manifestDigest: verified.manifestDigest };
      }
      const cacheName = SNAPSHOT_PREFIX + payload.snapshotId;
      if ((await cacheStorage.keys()).includes(cacheName)) await cacheStorage.delete(cacheName);
      const cache = await cacheStorage.open(cacheName);
      for (const resource of payload.resources) {
        const url = absolute(resource.path);
        const response = await fetchResource(url, {
          method: "GET", credentials: "omit", redirect: "error", cache: "no-store"
        });
        const checkedAt = new Date(now()).toISOString();
        const validated = await validateNetworkResponse(response, resource, payload.snapshotId, checkedAt);
        await cache.put(url, validated.clone());
        await verifyStoredResource(cache, payload, resource, payload.snapshotId);
      }

      const envelopeUrl = internal("manifest/" + payload.snapshotId);
      await cache.put(envelopeUrl, new ResponseType(JSON.stringify(envelope), {
        status: 200, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }
      }));
      const marker = {
        schema: COMMIT_SCHEMA,
        snapshotId: payload.snapshotId,
        manifestDigest: verified.manifestDigest,
        entryCount: payload.resources.length,
        committedAt: new Date(now()).toISOString()
      };
      const markerUrl = internal("commit/" + payload.snapshotId);
      await cache.put(markerUrl, new ResponseType(JSON.stringify(marker), {
        status: 200, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }
      }));
      const markerReadBack = await cache.match(markerUrl);
      if (!markerReadBack) throw fail("COMMIT_MARKER_READBACK_MISSING");
      const markerConfirmed = await markerReadBack.json();
      if (markerConfirmed.manifestDigest !== verified.manifestDigest ||
          markerConfirmed.entryCount !== payload.resources.length) throw fail("COMMIT_MARKER_READBACK_MISMATCH");

      const newPointer = await writePointer({
        activeSnapshotId: payload.snapshotId,
        previousSnapshotId: pointer.activeSnapshotId,
        activeManifestDigest: verified.manifestDigest,
        committedAt: marker.committedAt
      });
      await pruneOrphanSnapshots([newPointer.activeSnapshotId, newPointer.previousSnapshotId]);
      return {
        status: "committed",
        snapshotId: payload.snapshotId,
        manifestDigest: verified.manifestDigest,
        resourceCount: payload.resources.length,
        totalBytes: verified.validation.totalBytes,
        previousSnapshotId: newPointer.previousSnapshotId
      };
    }

    async function stageSnapshot(envelope) {
      return enqueue(async () => {
        if (!config.enabled) throw fail("OFFLINE_CACHE_DISABLED");
        if (!envelope) throw fail("SIGNED_MANIFEST_REQUIRED");
        let lastError;
        for (let attempt = 0; attempt < 2; attempt += 1) {
          try {
            return await stageOnce(envelope);
          } catch (error) {
            lastError = error;
            let snapshotId = envelope && envelope.payload && envelope.payload.snapshotId;
            if (snapshotId && safeId(snapshotId)) await cleanupTarget(snapshotId);
            if (!isQuotaError(error) || attempt === 1) throw error;
            const pointer = await readPointer();
            await pruneOrphanSnapshots([pointer.activeSnapshotId, pointer.previousSnapshotId]);
          }
        }
        throw lastError || fail("SNAPSHOT_STAGE_FAILED");
      });
    }

    async function validateSnapshotContents(snapshot) {
      for (const resource of snapshot.payload.resources) {
        await verifyStoredResource(snapshot.cache, snapshot.payload, resource, snapshot.payload.snapshotId);
      }
      return true;
    }

    async function rollbackSnapshot() {
      return enqueue(async () => {
        if (!config.enabled) throw fail("OFFLINE_CACHE_DISABLED");
        const pointer = await readPointer();
        if (!pointer.previousSnapshotId) throw fail("NO_PREVIOUS_SNAPSHOT");
        const previous = await loadSnapshot(pointer.previousSnapshotId);
        await validateSnapshotContents(previous);
        const next = await writePointer({
          activeSnapshotId: pointer.previousSnapshotId,
          previousSnapshotId: pointer.activeSnapshotId,
          activeManifestDigest: previous.manifestDigest,
          committedAt: new Date(now()).toISOString()
        });
        await pruneOrphanSnapshots([next.activeSnapshotId, next.previousSnapshotId]);
        return { status: "rolled-back", activeSnapshotId: next.activeSnapshotId, previousSnapshotId: next.previousSnapshotId };
      });
    }

    async function cachedFromSnapshot(snapshotId, path) {
      const snapshot = await loadSnapshot(snapshotId);
      const resource = snapshot.payload.resources.find(item => item.path === path);
      if (!resource) return null;
      const stored = await verifyStoredResource(snapshot.cache, snapshot.payload, resource, snapshotId);
      const checkedAt = Date.parse(stored.response.headers.get("X-Apexia-Checked-At") || "");
      if (!Number.isFinite(checkedAt)) return null;
      const ageSeconds = Math.max(0, Math.floor((now() - checkedAt) / 1000));
      const maxAge = resource.maxAgeSeconds;
      const staleLimit = maxAge === null ? null : maxAge + resource.staleAllowanceSeconds;
      if (maxAge !== null && ageSeconds > staleLimit) return null;
      const stale = maxAge !== null && ageSeconds > maxAge;
      const headers = new HeadersType(stored.response.headers);
      headers.set("X-Apexia-Offline-State", stale ? "stale" : "fresh");
      return new ResponseType(stored.bytes, { status: 200, headers });
    }

    async function getCachedResource(path) {
      if (!safePath(path)) return null;
      const pointer = await readPointer();
      for (const snapshotId of [pointer.activeSnapshotId, pointer.previousSnapshotId]) {
        if (!snapshotId) continue;
        try {
          const response = await cachedFromSnapshot(snapshotId, path);
          if (response) return response;
        } catch {
          // Corrupt/partial snapshots are never served; a previous validated snapshot may still work.
        }
      }
      return null;
    }

    async function findResource(path) {
      const pointer = await readPointer();
      if (!pointer.activeSnapshotId) return null;
      const snapshot = await loadSnapshot(pointer.activeSnapshotId);
      return snapshot.payload.resources.find(item => item.path === path) || null;
    }

    async function networkResponse(path, resource) {
      const response = await fetchResource(absolute(path), {
        method: "GET", credentials: "omit", redirect: "error", cache: "no-store"
      });
      return validateNetworkResponse(response, resource, "network", new Date(now()).toISOString());
    }

    async function handleFetch(request) {
      const url = new URL(request.url);
      if (request.method !== "GET" || url.origin !== origin || url.search || url.hash ||
          request.headers.has("Authorization")) return fetchResource(request);
      const resource = await findResource(url.pathname);
      if (!resource) return fetchResource(request);
      const cached = await getCachedResource(url.pathname);
      const networkFirst = resource.resourceClass === "LEGAL_PAGE" || resource.resourceClass === "BANK_MANIFEST";
      if (cached && !networkFirst && cached.headers.get("X-Apexia-Offline-State") === "fresh") return cached;
      try {
        return await networkResponse(url.pathname, resource);
      } catch (error) {
        if (cached) return cached;
        throw error;
      }
    }

    async function handleMessage(data) {
      if (!data || typeof data.type !== "string") throw fail("MESSAGE_TYPE_INVALID");
      if (data.type === "APEXIA_B2G83_STAGE_SNAPSHOT") return stageSnapshot(data.envelope);
      if (data.type === "APEXIA_B2G83_ROLLBACK") return rollbackSnapshot();
      if (data.type === "APEXIA_B2G83_STATUS") return readPointer();
      throw fail("MESSAGE_TYPE_UNSUPPORTED");
    }

    return {
      stageSnapshot,
      rollbackSnapshot,
      getCachedResource,
      handleFetch,
      handleMessage,
      readPointer,
      enabled: config.enabled === true && !!config.keyId && !!config.publicKeyJwk
    };
  }

  function install(target, config) {
    if (!config || config.enabled !== true || !config.keyId ||
        !config.publicKeyJwk || !config.manifestUrl) {
      return { enabled: false, reason: "TRUST_ROOT_OR_MANIFEST_NOT_CONFIGURED" };
    }
    let runtime;
    try {
      runtime = createRuntime({
        caches: target.caches,
        fetch: target.fetch.bind(target),
        crypto: target.crypto,
        Response: target.Response,
        Headers: target.Headers,
        origin: target.location.origin,
        config
      });
    } catch {
      return { enabled: false, reason: "RUNTIME_DEPENDENCY_UNAVAILABLE" };
    }
    target.addEventListener("fetch", event => {
      event.respondWith(runtime.handleFetch(event.request));
    });
    target.addEventListener("message", event => {
      const operation = runtime.handleMessage(event.data);
      if (event.waitUntil) event.waitUntil(operation);
      operation.then(result => {
        if (event.ports && event.ports[0]) event.ports[0].postMessage({ ok: true, result });
      }).catch(error => {
        if (event.ports && event.ports[0]) event.ports[0].postMessage({ ok: false, code: error.code || "OFFLINE_CACHE_ERROR" });
      });
    });
    return { enabled: true, runtime };
  }

  scope.ApexiaB2G83OfflineCache = {
    runtimeSchema: RUNTIME_SCHEMA,
    manifestSchema: MANIFEST_SCHEMA,
    canonicalJson,
    createRuntime,
    install,
    freshnessContract: FRESHNESS
  };
})(self);
