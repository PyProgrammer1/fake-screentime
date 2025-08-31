const CACHE_NAME = 'my-cache-v1';
const FILES_TO_CACHE = [
  '/',
  '/index.html',
  '/code.html',
  'crk.mp4',
  'crk.webm',
  'code.js',
  'index.js',
  'manifest.json',
  '/sw.js',
  'hourglass.png',
  'apple-touch-icon.png',
  'apple-touch-icon-precomposed.png',
  '/node_modules',
  'package.json',
  'package-lock.json'
];

self.addEventListener('install', (event) => {
  console.log('[SW] Install event');
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('[SW] Caching:', FILES_TO_CACHE);
        return cache.addAll(FILES_TO_CACHE);
      })
      .catch((err) => {
        console.error('[SW] Cache addAll error:', err);
      })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  console.log('[SW] Activate event');
  event.waitUntil(
    caches.keys().then((keyList) =>
      Promise.all(
        keyList.map((key) => {
          if (key !== CACHE_NAME) {
            console.log('[SW] Deleting old cache:', key);
            return caches.delete(key);
          }
        })
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  console.log('[SW] Fetch:', event.request.url);
  event.respondWith(
    caches.match(event.request).then((response) => {
      if (response) {
        console.log('[SW] Serving from cache:', event.request.url);
        return response;
      }
      console.log('[SW] Fetching from network:', event.request.url);
      return fetch(event.request);
    })
  );
});
