import { precacheAndRoute, cleanupOutdatedCaches, createHandlerBoundToURL } from 'workbox-precaching';
import { registerRoute, NavigationRoute } from 'workbox-routing';
import { StaleWhileRevalidate, CacheFirst, NetworkFirst } from 'workbox-strategies';
import { ExpirationPlugin } from 'workbox-expiration';
import { CacheableResponsePlugin } from 'workbox-cacheable-response';

// --- Precaching: app shell hasil build (vite-plugin-pwa injectManifest) ---
precacheAndRoute(self.__WB_MANIFEST);
cleanupOutdatedCaches();

// SPA dengan hash router: semua navigasi dilayani shell yang sudah di-precache.
registerRoute(new NavigationRoute(createHandlerBoundToURL('index.html')));

// --- Runtime caching ---

// Daftar cerita dari API: NetworkFirst, jatuh ke cache saat offline.
registerRoute(
  ({ url, request }) => url.origin === 'https://story-api.dicoding.dev' && request.mode !== 'navigate' && !url.pathname.includes('/images/'),
  new NetworkFirst({
    cacheName: 'story-api-v1',
    networkTimeoutSeconds: 8,
    plugins: [
      new CacheableResponsePlugin({ statuses: [0, 200] }),
      new ExpirationPlugin({ maxEntries: 60, maxAgeSeconds: 60 * 60 * 24 }),
    ],
  })
);

// Foto cerita: CacheFirst, tahan 30 hari, maksimal 80 foto.
registerRoute(
  ({ url }) => url.origin === 'https://story-api.dicoding.dev' && url.pathname.includes('/images/'),
  new CacheFirst({
    cacheName: 'story-images-v1',
    plugins: [
      new CacheableResponsePlugin({ statuses: [0, 200] }),
      new ExpirationPlugin({ maxEntries: 80, maxAgeSeconds: 60 * 60 * 24 * 30 }),
    ],
  })
);

// Tile peta: CacheFirst dengan batas umur dan jumlah.
registerRoute(
  ({ url }) => /tile\.openstreetmap\.org|basemaps\.cartocdn\.com|arcgisonline\.com|opentopomap\.org/.test(url.hostname),
  new CacheFirst({
    cacheName: 'map-tiles-v1',
    plugins: [
      new CacheableResponsePlugin({ statuses: [0, 200] }),
      new ExpirationPlugin({ maxEntries: 300, maxAgeSeconds: 60 * 60 * 24 * 7 }),
    ],
  })
);

// Aset CDN pihak ketiga (Leaflet): StaleWhileRevalidate.
registerRoute(
  ({ url }) => url.origin === 'https://unpkg.com',
  new StaleWhileRevalidate({
    cacheName: 'cdn-assets-v1',
    plugins: [new CacheableResponsePlugin({ statuses: [0, 200] })],
  })
);

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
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
