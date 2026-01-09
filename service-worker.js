self.addEventListener("install", e => {
  e.waitUntil(
    caches.open("png-cache").then(cache =>
      cache.addAll(["image.png", "index.html"])
    )
  );
});

self.addEventListener("fetch", e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});
