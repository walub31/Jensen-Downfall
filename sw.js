/* Jensen's Downfall PWA updater — keep this filename exactly as sw.js. */
const APP_VERSION = '3.5.28';
const CACHE_PREFIX = 'jd-runtime-';
const CACHE_NAME = CACHE_PREFIX + APP_VERSION;

function compareVersions(a, b) {
  const parse = value => String(value || '').match(/^(\d+)\.(\d+)\.(\d+)/)?.slice(1).map(Number) || [0,0,0];
  const left = parse(a), right = parse(b);
  for (let i = 0; i < 3; i++) { if (left[i] !== right[i]) return left[i] - right[i]; }
  return 0;
}

self.addEventListener('install', event => {
  // New worker waits until the player explicitly confirms the in-app update.
  event.waitUntil(caches.open(CACHE_NAME));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const appCaches = (await caches.keys()).filter(name => name.startsWith(CACHE_PREFIX));
    const older = appCaches.filter(name => name !== CACHE_NAME)
      .sort((a, b) => compareVersions(b.slice(CACHE_PREFIX.length), a.slice(CACHE_PREFIX.length)));
    // Keep the previous cache as a rollback/offline fallback; prune only older generations.
    await Promise.all(older.slice(1).map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', event => {
  const data = event.data || {};
  if (data.type === 'GET_VERSION' && event.ports && event.ports[0]) {
    event.ports[0].postMessage({ version: APP_VERSION });
    return;
  }
  if (data.type === 'SKIP_WAITING') event.waitUntil(self.skipWaiting());
});

async function findCachedResponse(request) {
  const names = (await caches.keys()).filter(name => name.startsWith(CACHE_PREFIX));
  names.sort((a, b) => compareVersions(b.slice(CACHE_PREFIX.length), a.slice(CACHE_PREFIX.length)));
  for (const name of names) {
    const cache = await caches.open(name);
    const match = await cache.match(request);
    if (match) return match;
  }
  return null;
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Version checks must always reach GitHub Pages and must never be stored.
  if (url.pathname.endsWith('/version.json')) {
    event.respondWith(fetch(request, { cache: 'no-store' }));
    return;
  }

  // Network-first: the installed app sees deployed HTML/assets as soon as Pages serves them.
  event.respondWith((async () => {
    try {
      const live = await fetch(request, { cache: 'no-store' });
      if (live && live.ok) {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(request, live.clone()).catch(() => {});
        if (request.mode === 'navigate') {
          const shellUrl = new URL('index.html', self.registration.scope).href;
          await cache.put(shellUrl, live.clone()).catch(() => {});
        }
      }
      return live;
    } catch (error) {
      const cached = await findCachedResponse(request);
      if (cached) return cached;
      if (request.mode === 'navigate') {
        const shellUrl = new URL('index.html', self.registration.scope).href;
        const shell = await findCachedResponse(new Request(shellUrl));
        if (shell) return shell;
      }
      throw error;
    }
  })());
});
