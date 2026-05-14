const CACHE_NAME = 'antigravity-habit-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/icon.svg',
  '/manifest.json'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if (response) {
          return response;
        }
        return fetch(event.request);
      })
  );
});

self.addEventListener('push', event => {
  const data = event.data ? event.data.json() : {};
  const title = data.title || 'Habit Reminder';
  const options = {
    body: data.body || 'Time to complete your habit!',
    icon: '/icon.svg',
    badge: '/icon.svg'
  };

  event.waitUntil(
    self.registration.showNotification(title, options)
  );
});
