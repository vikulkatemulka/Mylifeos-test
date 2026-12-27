// MY LIFE OS sw.js v22 — только пропуск в сеть, без кэша страниц.
const CACHE = 'my-life-os-release46-6-1';
self.addEventListener('install', function (e) { self.skipWaiting(); e && e.waitUntil && e.waitUntil(Promise.resolve()); });
self.addEventListener('activate', function (e) { e.waitUntil((async function () { try { const keys=await caches.keys(); await Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))); } catch(err) {} await self.clients.claim(); })()); });
self.addEventListener('fetch', function (e) {});
