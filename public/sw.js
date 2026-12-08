/* Apexia service worker — B2G-8.3 fail-closed cache-safety transition.

   The previous worker cached broad same-origin GET responses, including mixed
   and potentially personal routes. Until a trusted, measured resource manifest
   and the complete validation/commit path are implemented, this worker does
   not intercept fetches and does not read or write Cache Storage.

   The exact legacy namespace is removed only after this worker activates.
   Unknown cache namespaces are never enumerated or deleted. Push delivery is
   retained; push payloads and subscriptions are not cached here. */

const LEGACY_CACHE = "apexia-v253-2026-11-06-wave36-editorial";

self.addEventListener("activate", (event) => {
  // Activation waits for removal of the known broad-cache namespace. If the
  // deletion fails, activation fails closed rather than silently retaining it.
  event.waitUntil(caches.delete(LEGACY_CACHE));
});

/* Push delivery remains independent of offline page caching. */
self.addEventListener("push", (event) => {
  let data = {
    title: "Apexia",
    body: "New update for you",
    url: "/daily",
    tag: "apexia",
  };

  try {
    data = { ...data, ...event.data.json() };
  } catch {
    // Keep the safe default notification.
  }

  event.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      tag: data.tag,
      icon: "/brand/icon-192.png",
      badge: "/brand/icon-192.png",
      data: { url: data.url },
    })
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = (event.notification.data && event.notification.data.url) || "/daily";

  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((clients) => {
      for (const client of clients) {
        if ("focus" in client) {
          client.navigate(url);
          return client.focus();
        }
      }
      return self.clients.openWindow(url);
    })
  );
});
