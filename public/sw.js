/* Apexia Service Worker — offline-first for static assets, network-first for pages.
   Gold rule: never cache Supabase/API or admin/auth responses. */
const CACHE = "apexia-v85-2026-11-10-step528";
const CORE = [
  "/",
  "/practice",
  "/tests",
  "/lessons",
  "/current-affairs",
  "/daily-quiz",
  "/pyq",
  "/exams",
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
    caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting())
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
  if (url.origin !== self.location.origin || url.pathname.startsWith("/api")) return;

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
