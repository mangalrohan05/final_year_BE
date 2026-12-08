/* ==========================================================================
   FINAL YEAR B.E. STUDY HUB — OFFLINE SERVICE WORKER (PWA)
   Caches visited pages & static assets cleanly for offline revision.
   ========================================================================== */
const CACHE_NAME = "be-hub-v1";
const CORE_SHELL = [
  "./",
  "./index.html",
  "./mock-exam.html",
  "./manifest.json",
  "./assets/icon.svg",
  "./assets/annotate.js",
  "./assets/site-tools.js",
  "./assets/search-index.js",
  "./assets/quiz-bank.js",
  "./assets/sql-sandbox.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_SHELL)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(req)
      .then((resp) => {
        if (resp && resp.status === 200) {
          const copy = resp.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
        }
        return resp;
      })
      .catch(() => caches.match(req).then((hit) => hit || caches.match("./index.html")))
  );
});
