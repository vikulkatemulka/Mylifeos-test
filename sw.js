const CACHE_NAME = 'my-life-os-offline-v1';
const ASSETS = [
  '/',                  // основной файл
  '/manifest.json',     // манифест приложения
  '/index.html'         // главный HTML-файл
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      console.log('Service Worker: Caching shell assets');
      return cache.addAll(ASSETS);
    })
  );
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(response => {
      // Если в кэше есть ответ — возвращаем его
      if (response) {
        return response;
      }
      // Иначе делаем сетевой запрос
      return fetch(e.request).then(networkResponse => {
        if (networkResponse.ok) {
          // Сохраняем успешный ответ в кэш
          caches.open(CACHE_NAME)
            .then(cache => {
              cache.put(e.request, networkResponse.clone());
            });
          return networkResponse;
        }
        // Если сетевой запрос не удался — возвращаем ошибку
        return caches.match('/');
      });
    })
  );
});
