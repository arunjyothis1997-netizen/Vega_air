/* VEGA Air — keeps the app available offline after the first visit. */
var CACHE = 'vega-air-v1';
var FILES = ['./', 'index.html', 'styles.css', 'runtime.js', 'app-logic.js', 'boot.js', 'manifest.webmanifest',
  'assets/jet.jpg', 'assets/cabin.jpg', 'assets/chauffeur.jpg', 'assets/splash-jet.png',
  'assets/icon-192.png', 'assets/icon-512.png', 'assets/apple-touch-icon.png'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); })); self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); })); });
self.addEventListener('fetch', function (e) {
  e.respondWith(caches.match(e.request).then(function (r) {
    return r || fetch(e.request).then(function (res) {
      var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, copy); }); return res;
    });
  }));
});
