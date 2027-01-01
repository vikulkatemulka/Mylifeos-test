// MY LIFE OS 3.0 — offline service worker (Release 46.6.25)
// Первый заход с интернетом кэширует оболочку приложения.
// Далее: если сеть доступна — берём свежую версию и обновляем кэш;
// если сети нет — отдаём приложение из кэша.
const CACHE = 'my-life-os-offline-v6';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './tp-images/red-room.jpg',
  './tp-images/double-r.jpg',
  './tp-images/great-northern.jpg',
  './tp-images/misty-lake.jpg'
];

self.addEventListener('install', function (event) {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.addAll(ASSETS).catch(function (err) { console.error('MY LIFE OS SW: не удалось закэшировать оболочку', err); });
    })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil((async function () {
    try {
      const keys = await caches.keys();
      await Promise.all(keys.filter(function (key) { return key !== CACHE; }).map(function (key) { return caches.delete(key); }));
    } catch (error) { console.error('MY LIFE OS SW: очистка старых кэшей не удалась', error); }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', function (event) {
  const req = event.request;
  if (req.method !== 'GET') return;
  event.respondWith(
    fetch(req).then(function (resp) {
      if (resp && resp.ok && new URL(req.url).origin === location.origin) {
        const copy = resp.clone();
        caches.open(CACHE).then(function (cache) { cache.put(req, copy); });
      }
      return resp;
    }).catch(function () {
      return caches.match(req).then(function (cached) {
        return cached || caches.match('./index.html');
      });
    })
  );
});
