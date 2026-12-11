import { precacheAndRoute } from 'workbox-precaching';

// Daftar aset app shell diinjeksi oleh vite-plugin-pwa saat build.
precacheAndRoute(self.__WB_MANIFEST);

const API_URL = 'https://story-api.dicoding.dev/v1';
const SHELL_CACHE = 'story-shell-v1';
const API_CACHE = 'story-api-v1';
const IMAGE_CACHE = 'story-images-v1';

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keep = new Set([SHELL_CACHE, API_CACHE, IMAGE_CACHE]);
      const keys = await caches.keys();
      await Promise.all(keys.filter((key) => !keep.has(key)).map((key) => caches.delete(key)));
      await self.clients.claim();
    })()
  );
});

// Stale-while-revalidate untuk data dinamis dari API.
async function staleWhileRevalidate(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);
  const network = fetch(request)
    .then((response) => {
      if (response && response.ok) cache.put(request, response.clone());
      return response;
    })
    .catch(() => null);
  return cached || (await network) || Response.error();
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  if (url.href.startsWith(API_URL)) {
    event.respondWith(staleWhileRevalidate(request, API_CACHE));
    return;
  }

  if (/tile\.openstreetmap\.org|basemaps\.cartocdn\.com/.test(url.hostname)) {
    event.respondWith(
      caches.open(IMAGE_CACHE).then(async (cache) => {
        const cached = await cache.match(request);
        if (cached) return cached;
        try {
          const response = await fetch(request);
          if (response.ok) cache.put(request, response.clone());
          return response;
        } catch {
          return cached || Response.error();
        }
      })
    );
    return;
  }

  if (url.origin === self.location.origin && request.mode === 'navigate') {
    event.respondWith(
      (async () => {
        try {
          const response = await fetch(request);
          const cache = await caches.open(SHELL_CACHE);
          cache.put(request, response.clone());
          return response;
        } catch {
          const cache = await caches.open(SHELL_CACHE);
          const shellUrl = new URL('index.html', self.location.href).href;
          return (await cache.match(request)) || (await cache.match(shellUrl)) || Response.error();
        }
      })()
    );
  }
});

// Push notification: judul, icon, dan pesan diambil dari data event.
self.addEventListener('push', (event) => {
  const payload = (() => {
    try {
      return event.data ? event.data.json() : {};
    } catch {
      return { title: 'Cerita baru', body: event.data?.text() || '' };
    }
  })();

  const options = payload.options || {};
  // Skema Dicoding: { title, options: { body, data: { id } } }
  const storyId = options.data?.id || payload.data?.id || payload.storyId;

  event.waitUntil(
    self.registration.showNotification(payload.title || 'Cerita baru di Dicoding Story', {
      body: options.body || payload.body || 'Ada cerita baru untuk kamu.',
      icon: options.icon || payload.icon || 'icons/icon-192.png',
      badge: 'icons/icon-192.png',
      data: { storyId },
      actions: [{ action: 'view', title: 'Lihat detail' }],
    })
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const storyId = event.notification.data?.storyId;
  const target = new URL(storyId ? `#/story/${storyId}` : '#/', self.registration.scope).href;

  event.waitUntil(
    (async () => {
      const clientsList = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
      for (const client of clientsList) {
        if ('focus' in client) {
          client.navigate(target);
          return client.focus();
        }
      }
      return self.clients.openWindow(target);
    })()
  );
});
