/* VEGA Air — keeps the app available offline after the first visit. */
var CACHE = 'vega-air-v2';
var FILES = ['./', 'index.html', 'styles.css', 'runtime.js', 'app-logic.js', 'boot.js', 'manifest.webmanifest',
  './jet.jpg', './cabin.jpg', './chauffeur.jpg', './splash-jet.png',
  './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); })); self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); })); });
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  // Always try the network first so a new upload replaces the old version; fall back to the saved copy offline.
  e.respondWith(fetch(e.request).then(function (res) {
    if (res && res.ok) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, copy); }); }
    return res;
  }).catch(function () { return caches.match(e.request); }));
});
