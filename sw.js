/* Skep app shell — small offline cache for installable app use. */
const CACHE = 'skep-shell-v12';
const SHELL = [
  './', './index.html', './styles.css?v=12', './app.js?v=12', './manifest.webmanifest',
  './assets/watch.jpg', './assets/dorm.jpg', './assets/glow.svg', './assets/notes.jpg',
  './assets/fest.jpg', './assets/hamper.jpg', './assets/cafe.jpg', './assets/profile-cover.jpg', './assets/icon-192.png', './assets/icon-512.png',
  './assets/apple-touch-icon.png', './assets/skep-logo.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  // Network first, so app updates appear right away. Cache is the offline fallback.
  event.respondWith(
    fetch(request).then((response) => {
      if (response && response.ok) {
        const copy = response.clone();
        caches.open(CACHE).then((cache) => cache.put(request, copy)).catch(() => {});
      }
      return response;
    }).catch(() => caches.match(request).then((cached) => cached || (request.mode === 'navigate' ? caches.match('./index.html') : Response.error())))
  );
});
