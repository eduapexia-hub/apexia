import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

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
  vm.runInNewContext(source, { self, caches, console });
  return { source, listeners, deletedCaches, notifications, openedWindows };
}

test("worker does not intercept requests or access cache contents", async () => {
  const { source, listeners } = await loadWorker();
  assert.equal(listeners.has("fetch"), false, "no fetch handler means all requests remain network/browser controlled");
  assert.doesNotMatch(source, /caches\.(?:open|match|keys)\s*\(/);
  assert.doesNotMatch(source, /\.put\s*\(/);
  assert.doesNotMatch(source, /skipWaiting\s*\(|clients\.claim\s*\(/);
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

test("offline notice no longer promises saved pages or lessons work", async () => {
  const source = await readFile(pwaSetupUrl, "utf8");
  assert.match(source, /Your browser reports that you’re offline\. Live requests may fail; no offline content is guaranteed\./);
  assert.doesNotMatch(source, /saved Apexia pages & lessons still work/i);
});


const lifeWorkerUrl = new URL("../../public/jobs/life/sw.js", import.meta.url);
const lifeClientUrl = new URL("../../app/jobs/life/_client/life.js", import.meta.url);
const generatedLifeClientUrl = new URL("../../public/jobs/assets/life.js", import.meta.url);
const lifeBuilderUrl = new URL("../../app/jobs/life/_gen/build-life.mjs", import.meta.url);

async function loadLifeRetirementWorker({ cacheNames = [], deleteFailure = null } = {}) {
  const source = await readFile(lifeWorkerUrl, "utf8");
  const listeners = new Map();
  const deletedCaches = [];
  let unregisterCalls = 0;
  const self = {
    addEventListener(type, handler) { listeners.set(type, handler); },
    registration: {
      async unregister() { unregisterCalls += 1; return true; },
    },
  };
  const caches = {
    async keys() { return cacheNames; },
    async delete(name) {
      deletedCaches.push(name);
      if (deleteFailure) throw deleteFailure;
      return true;
    },
    async open() { throw new Error("Retired Life worker must not open Cache Storage"); },
    async match() { throw new Error("Retired Life worker must not read Cache Storage"); },
  };
  vm.runInNewContext(source, { self, caches, console });
  return { source, listeners, deletedCaches, get unregisterCalls() { return unregisterCalls; } };
}

test("Life Engine retires only its positively owned legacy cache namespaces", async () => {
  const state = await loadLifeRetirementWorker({
    cacheNames: ["other-app-cache", "apexia-life-dd5b8c0da7d1", "apexia-v253-legacy", "apexia-life-older"],
  });
  assert.equal(state.listeners.has("fetch"), false, "retired worker must not intercept requests");
  assert.doesNotMatch(state.source, /caches\.(?:open|match)\s*\(/);
  assert.doesNotMatch(state.source, /\.put\s*\(/);
  let completion;
  state.listeners.get("activate")({ waitUntil(promise) { completion = promise; } });
  assert.ok(completion, "retirement must await owned-cache cleanup");
  await completion;
  assert.deepEqual([...state.deletedCaches].sort(), ["apexia-life-dd5b8c0da7d1", "apexia-life-older"]);
  assert.equal(state.unregisterCalls, 1, "retired scoped registration unregisters after cleanup");
});

test("Life Engine retirement remains blocked when owned-cache cleanup fails", async () => {
  const failure = new Error("owned cache deletion failed");
  const state = await loadLifeRetirementWorker({
    cacheNames: ["apexia-life-dd5b8c0da7d1"],
    deleteFailure: failure,
  });
  let completion;
  state.listeners.get("activate")({ waitUntil(promise) { completion = promise; } });
  await assert.rejects(completion, /owned cache deletion failed/);
  assert.equal(state.unregisterCalls, 0, "registration must not unregister before cleanup succeeds");
});

test("Life Engine joins the root PWA worker and asks any legacy narrow scope to update", async () => {
  const [client, generatedClient, builder] = await Promise.all([
    readFile(lifeClientUrl, "utf8"),
    readFile(generatedLifeClientUrl, "utf8"),
    readFile(lifeBuilderUrl, "utf8"),
  ]);
  assert.equal(client, generatedClient, "generated browser client must match its maintained source");
  assert.match(client, /register\("\/sw\.js",\s*\{\s*scope: "\/" \}\)/);
  assert.match(client, /getRegistration\(legacyScope\)/);
  assert.match(client, /legacy\.update\(\)/);
  assert.doesNotMatch(client, /register\("\/jobs\/life\/sw\.js"/);
  const marker = "// Life Engine pages share the single origin-root PWA worker.";
  const end = 'writeFileSync(join(OUT, "build-report.json")';
  const startAt = builder.indexOf(marker);
  const endAt = builder.indexOf(end, startAt);
  assert.ok(startAt >= 0 && endAt > startAt, "generator must emit a migration shim");
  const generatedBlock = builder.slice(startAt, endAt);
  assert.match(generatedBlock, /LEGACY_CACHE_PREFIX/);
  assert.match(generatedBlock, /caches\.keys\(\)/);
  assert.match(generatedBlock, /self\.registration\.unregister\(\)/);
  assert.doesNotMatch(generatedBlock, /addEventListener\("fetch"/);
  assert.doesNotMatch(generatedBlock, /caches\.open\(/);
});
