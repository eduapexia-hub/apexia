import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";
import { TextEncoder, TextDecoder } from "node:util";

const LEGACY_CACHE = "apexia-v253-2026-11-06-wave36-editorial";
const workerUrl = new URL("../../public/sw.js", import.meta.url);
const pwaSetupUrl = new URL("../../components/PwaSetup.tsx", import.meta.url);

async function loadWorker({ deleteFailure = null } = {}) {
  const source = await readFile(workerUrl, "utf8");
  const listeners = new Map();
  const deletedCaches = [];
  const notifications = [];
  const openedWindows = [];
  const self = {
    addEventListener(type, handler) {
      listeners.set(type, handler);
    },
    registration: {
      showNotification(title, options) {
        notifications.push({ title, options });
        return Promise.resolve();
      },
    },
    clients: {
      async matchAll() {
        return [];
      },
      async openWindow(url) {
        openedWindows.push(url);
        return { url };
      },
    },
  };
  const caches = {
    async delete(name) {
      deletedCaches.push(name);
      if (deleteFailure) throw deleteFailure;
      return true;
    },
    async open() {
      throw new Error("Cache Storage open must not be used by the safety worker");
    },
    async keys() {
      throw new Error("Unknown cache namespaces must not be enumerated");
    },
    async match() {
      throw new Error("Cache reads must remain disabled");
    },
  };
  vm.runInNewContext(source, { self, caches, TextEncoder, TextDecoder, console });
  return { source, listeners, deletedCaches, notifications, openedWindows };
}

test("worker intercepts only signed-manifest exact resources and has no generic cache strategy", async () => {
  const { source, listeners } = await loadWorker();
  assert.equal(listeners.has("fetch"), true, "B2G-8.3 exact-resource fetch handler is installed");
  assert.match(source, /PINNED_RELEASE_PUBLIC_KEY/);
  assert.match(source, /verifySignedManifest/);
  assert.match(source, /Exact allowlist only/);
  assert.match(source, /request\.method !== "GET"/);
  assert.match(source, /url\.search \|\| url\.hash/);
  assert.doesNotMatch(source, /caches\.addAll\s*\(/);
  assert.doesNotMatch(source, /skipWaiting\s*\(|clients\.claim\s*\(/);
  assert.match(source, /await caches\.delete\(LEGACY_CACHE\)/);
});

test("bank cache admission has no unverified network fallback after membership mismatch", async () => {
  const source = await readFile(workerUrl, "utf8");
  const start = source.indexOf("async function handleBankResource");
  const end = source.indexOf("async function handleFetch", start);
  assert.ok(start >= 0 && end > start);
  const handler = source.slice(start, end);
  assert.equal((handler.match(/return fetch\\(request\\)/g) || []).length, 1,
    "only credentialed requests may intentionally bypass the signed bank cache");
  assert.match(handler, /request\\.credentials !== "omit"/);
  assert.match(handler, /bank_resource_membership_mismatch/);
  assert.match(handler, /bank_sampler_membership_mismatch/);
  assert.match(source, /samplerEntries\.length !== 1/);
});

test("activation deletes only the exact known legacy broad-cache namespace", async () => {
  const { listeners, deletedCaches } = await loadWorker();
  const handler = listeners.get("activate");
  assert.equal(typeof handler, "function");
  let completion;
  handler({ waitUntil(promise) { completion = promise; } });
  assert.ok(completion, "activation must wait for cache cleanup");
  await completion;
  assert.deepEqual(deletedCaches, [LEGACY_CACHE]);
});

test("activation fails closed when exact legacy-cache cleanup rejects", async () => {
  const failure = new Error("legacy cache cleanup failed");
  const { listeners, deletedCaches } = await loadWorker({ deleteFailure: failure });
  let completion;
  listeners.get("activate")({ waitUntil(promise) { completion = promise; } });
  assert.ok(completion, "activation must await the exact legacy-cache deletion");
  await assert.rejects(completion, /legacy cache cleanup failed/);
  assert.deepEqual(deletedCaches, [LEGACY_CACHE]);
});

test("push notifications remain available without caching push data", async () => {
  const { listeners, notifications } = await loadWorker();
  let completion;
  listeners.get("push")({
    data: { json: () => ({ title: "Exam update", body: "A notice is available", url: "/daily", tag: "exam" }) },
    waitUntil(promise) { completion = promise; },
  });
  await completion;
  assert.equal(notifications.length, 1);
  assert.equal(notifications[0].title, "Exam update");
  assert.equal(notifications[0].options.body, "A notice is available");
  assert.equal(notifications[0].options.data.url, "/daily");
});

test("notification click keeps the supplied deep link", async () => {
  const { listeners, openedWindows } = await loadWorker();
  let closed = false;
  let completion;
  listeners.get("notificationclick")({
    notification: { data: { url: "/daily" }, close() { closed = true; } },
    waitUntil(promise) { completion = promise; },
  });
  await completion;
  assert.equal(closed, true);
  assert.deepEqual(openedWindows, ["/daily"]);
});

test("offline notice limits claims to previously saved integrity-checked content", async () => {
  const source = await readFile(pwaSetupUrl, "utf8");
  assert.match(source, /Previously saved, integrity-checked public pages, lessons and seed mocks may be available on this device/);
  assert.match(source, /live services and unsaved content need a connection/);
  assert.match(source, /Stale saved content/);
  assert.match(source, /Last checked/);
  assert.doesNotMatch(source, /all pages work offline/i);
});
