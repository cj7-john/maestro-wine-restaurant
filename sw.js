/*
 * ═══════════════════════════════════════════════════════════
 *   MAESTRO CLUB — sw.js  (Service Worker)
 *   Strategy:
 *     • Cache-first for all app shell assets (html/css/js/fonts/icons)
 *     • Network-first with cache fallback for images
 *     • Offline fallback page if network and cache both fail
 * ═══════════════════════════════════════════════════════════
 */

var CACHE_NAME    = 'maestro-club-v1';
var OFFLINE_PAGE  = '/html/offline.html';

/* All app shell assets to pre-cache on install */
var PRECACHE_URLS = [
  '/html/index.html',
  '/html/locations.html',
  '/html/menu.html',
  '/html/booking.html',
  '/html/about.html',
  '/html/offline.html',
  '/css/base.css',
  '/css/home.css',
  '/css/locations.css',
  '/css/menu.css',
  '/css/booking.css',
  '/css/about.css',
  '/js/nav.js',
  '/js/menu.js',
  '/js/booking.js',
  '/js/about.js',
  '/manifest.json',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/icons/apple-touch-icon.png',
  /* Google Fonts */
  'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Jost:wght@300;400;500;600&display=swap'
];

/* ── Install: pre-cache app shell ────────────────────────── */
self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(PRECACHE_URLS);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

/* ── Activate: remove old caches ─────────────────────────── */
self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.filter(function (key) { return key !== CACHE_NAME; })
            .map(function (key)   { return caches.delete(key); })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

/* ── Fetch: smart caching strategy ───────────────────────── */
self.addEventListener('fetch', function (event) {
  var url = new URL(event.request.url);

  /* Skip non-GET and browser-extension requests */
  if (event.request.method !== 'GET') return;
  if (url.protocol === 'chrome-extension:') return;

  /* Images → Network-first, fallback to cache */
  if (event.request.destination === 'image') {
    event.respondWith(
      fetch(event.request)
        .then(function (response) {
          var clone = response.clone();
          caches.open(CACHE_NAME).then(function (c) { c.put(event.request, clone); });
          return response;
        })
        .catch(function () {
          return caches.match(event.request);
        })
    );
    return;
  }

  /* Everything else → Cache-first, fallback to network, then offline page */
  event.respondWith(
    caches.match(event.request).then(function (cached) {
      if (cached) return cached;
      return fetch(event.request)
        .then(function (response) {
          var clone = response.clone();
          caches.open(CACHE_NAME).then(function (c) { c.put(event.request, clone); });
          return response;
        })
        .catch(function () {
          if (event.request.destination === 'document') {
            return caches.match(OFFLINE_PAGE);
          }
        });
    })
  );
});
