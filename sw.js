/* Jensen's Downfall PWA updater — keep this filename exactly as sw.js. */
const APP_VERSION = '3.5.8';
const CACHE_PREFIX = 'jd-runtime-';
const CACHE_NAME = CACHE_PREFIX + APP_VERSION;

self.addEventListener('install', event => {
  // Do not activate over a running game automatically; the in-app Update button
  // sends SKIP_WAITING when the player is ready to refresh.
  event.waitUntil(caches.open(CACHE_NAME));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // The version endpoint must always be fresh; never satisfy it from Cache Storage.
  if (url.pathname.endsWith('/version.json')) {
    event.respondWith(fetch(request, { cache: 'no-store' }));
    return;
  }

  // Network-first for the app shell and same-origin assets. This avoids stale
  // GitHub Pages files while retaining an offline fallback for previously used files.
  event.respondWith((async () => {
    try {
      const live = await fetch(request, { cache: 'no-store' });
      if (live && live.ok) {
        const cache = await caches.open(CACHE_NAME);
        cache.put(request, live.clone()).catch(() => {});
      }
      return live;
    } catch (error) {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(request);
      if (cached) return cached;
      if (request.mode === 'navigate') {
        const shell = await cache.match(new URL('index.html', self.registration.scope).href);
        if (shell) return shell;
      }
      throw error;
    }
  })());
});
