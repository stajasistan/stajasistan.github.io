const CACHE_NAME = 'stajasistan-v1';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        const clone = res.clone();
        caches.open(CACHE_NAME).then((cache) => {
          try { cache.put(event.request, clone); } catch (_e) {}
        });
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
