/* Apexia Service Worker — offline-first for static assets, network-first for pages.
   Gold rule: never cache Supabase/API or admin/auth responses. */
const CACHE = "apexia-v246-2026-11-06-phase15-candidate";
const CORE = [
  "/",
  "/practice",
  "/tests",
  "/learn",
  "/current-affairs",
  "/daily-quiz",
  "/pyq",
  "/exams",
  "/syllabus-prototype",
  "/data/syllabus-intelligence-blueprint-v1.json",
  "/eligibility",
  "/notifications",
  "/daily",
  "/onboarding",
  "/formulas",
  "/manifest.json",
  "/brand/icon-192.png",
  "/brand/icon-512.png",
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE).then(async (c) => {
      await c.addAll(CORE);
      // The prerendered page needs its hashed Next.js assets on a first-ever
      // offline visit, not just the HTML and data file. Only cache same-origin
      // static build paths found in the trusted, locally built page.
      const page = await c.match("/syllabus-prototype");
      if (!page) throw new Error("Blueprint page missing from precache");
      const html = await page.text();
      const assets = [...new Set(html.match(/\/_next\/static\/[A-Za-z0-9_./-]+\.(?:js|css)/g) || [])];
      if (!assets.length) throw new Error("Blueprint static assets missing from page");
      await c.addAll(assets);
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== "GET") return;
  // Never touch API / auth / supabase traffic
  if (url.origin !== self.location.origin || /^\/(api|admin|auth)(\/|$)/.test(url.pathname)) return;

  // Question-bank shards (Step 578): cache-first, versioned by CACHE name on
  // every release; only slices a student actually opens are ever cached —
  // the bank is NEVER precached whole.
  if (url.pathname.startsWith("/bank/")) {
    e.respondWith(
      caches.match(req).then((hit) => hit || fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy));
        return res;
      }))
    );
    return;
  }

  // Static build assets & brand files: cache-first (they are content-hashed)
  if (url.pathname.startsWith("/_next/static/") || url.pathname.startsWith("/brand/") || url.pathname === "/manifest.json") {
    e.respondWith(
      caches.match(req).then((hit) => hit || fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy));
        return res;
      }))
    );
    return;
  }

  // Pages: network-first, fall back to cache (offline study of visited pages/lessons)
  e.respondWith(
    fetch(req).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(req, copy));
      return res;
    }).catch(() => caches.match(req).then((hit) => hit || caches.match("/")))
  );
});

/* 🔔 Lightning Push (Step 531): show the notification; a tap lands on the
   EXACT screen it was about (deep link in data.url), never just the homepage. */
self.addEventListener("push", (e) => {
  let d = { title: "Apexia", body: "New update for you", url: "/daily", tag: "apexia" };
  try { d = { ...d, ...e.data.json() }; } catch { /* keep defaults */ }
  e.waitUntil(self.registration.showNotification(d.title, {
    body: d.body, tag: d.tag, icon: "/brand/icon-192.png", badge: "/brand/icon-192.png",
    data: { url: d.url },
  }));
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || "/daily";
  e.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
      for (const c of list) { if ("focus" in c) { c.navigate(url); return c.focus(); } }
      return self.clients.openWindow(url);
    })
  );
});
