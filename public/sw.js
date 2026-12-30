/* Cerro de Nutibara Sculpture Park - PWA service worker */
const CACHE_NAME = 'nutibara-pwa-v3';
const OFFLINE_PRECACHE = [
  '/es/',
  '/manifest.webmanifest',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(OFFLINE_PRECACHE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;

  // Only handle same-origin GET requests
  if (request.method !== 'GET' || !request.url.startsWith(self.location.origin)) return;

  const url = new URL(request.url);
  const itineraryPath = /^\/(?:es|en|zh)\/medellin-itinerary-map(?:\/|\.html|\/index\.html)?$/;
  if (url.origin === self.location.origin && itineraryPath.test(url.pathname)) {
    // Keep itinerary requests out of the legacy homepage cache and offline fallback.
    event.respondWith(fetch(request, { cache: 'no-store' }));
    return;
  }

  // Never cache the Google Analytics / AdSense beacons via this handler
  if (request.url.includes('googletagmanager.com') || request.url.includes('google-analytics.com')) return;

  event.respondWith(
    caches.match(request).then((cached) => {
      const networkFetch = fetch(request)
        .then((response) => {
          if (response && response.status === 200 && response.type === 'basic') {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
          }
          return response;
        })
        .catch(() => cached || caches.match('/es/'));

      return cached || networkFetch;
    })
  );
});
