const CACHE_NAME = "readify-cache-v1";

const urlsToCache = [
  "./",
  "index.html",
  "explorer.html",
  "progress.html",
  "recommender.html",
  "flow.html",
  "feedback.html",
  "style.css",
  "script.js",
  "data.js",
  "manifest.json",
  "service-worker.js"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
  );
});
