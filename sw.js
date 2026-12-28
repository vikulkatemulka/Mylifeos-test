// MY LIFE OS 3.0 — service worker refresh for Release 46.6.15
// Pages are always loaded from the network; application data remains in localStorage.
const CACHE = 'my-life-os-release46-6-16';

self.addEventListener('install', function (event) {
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil((async function () {
    try {
      const keys = await caches.keys();
      await Promise.all(keys.filter(function (key) { return key !== CACHE; }).map(function (key) { return caches.delete(key); }));
    } catch (error) {
      // Cache cleanup is best-effort; do not interfere with the app's local data.
    }
    await self.clients.claim();
  })());
});

// Deliberately do not cache HTML or app data: navigation uses the current GitHub Pages files.
self.addEventListener('fetch', function (event) {});
