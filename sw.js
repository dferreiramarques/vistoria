'use strict';
// Offline: guarda a app no primeiro acesso. Vai sempre à rede primeiro (revalidando a
// cache HTTP), por isso um push novo chega sem subir a versão. Só a mudes para limpar caches.
var CACHE = 'vistoria-v3';
var FILES = ['./', 'index.html', 'app.css', 'js/theme.js', 'js/dados.js', 'js/fotos.js', 'js/app.js', 'js/pwa.js',
  'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
// rede primeiro (apanha atualizações do git), cache se estiver offline
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  var pedido = e.request.cache === 'no-store' ? e.request : new Request(e.request.url, { cache: 'no-cache', credentials: 'same-origin' });
  e.respondWith(fetch(pedido).then(function (r) {
    if (!r.ok) return r;
    var copia = r.clone();
    caches.open(CACHE).then(function (c) { c.put(e.request, copia); });
    return r;
  }).catch(function () {
    return caches.match(e.request).then(function (r) { return r || caches.match('index.html'); });
  }));
});
