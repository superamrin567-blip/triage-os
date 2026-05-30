const CACHE_NAME = 'triageos-v6';
const SYNC_TAG = 'sync-triages';
const LOCAL_ASSETS = [
  '/triage-os/index.html',
  '/triage-os/manifest.json',
  '/triage-os/coreEngine.js',
  '/triage-os/privacy.js',
  '/triage-os/syncTelemetry.js',
  '/triage-os/openMRS.js',
  '/triage-os/crypto-worker.js',
  '/triage-os/sw.js'
];
const EXTERNAL_ASSETS = [
  'https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:ital,wght@0,400;0,500;1,400&display=swap',
  'https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@3.19.0/dist/tabler-icons.min.css'
];
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async cache => {
      await cache.addAll(LOCAL_ASSETS);
      await Promise.allSettled(EXTERNAL_ASSETS.map(url => fetch(url, { mode: 'cors' }).then(res => { if (res.ok) cache.put(url, res); }).catch(() => {})));
    }).then(() => self.skipWaiting())
  );
});
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))).then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) return cached;
      return fetch(event.request).then(response => {
        if (event.request.method === 'GET' && response && response.status === 200) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        }
        return response;
      }).catch(() => {
        if (event.request.mode === 'navigate') return caches.match('/triage-os/index.html');
        return new Response('', { status: 408, statusText: 'Offline' });
      });
    })
  );
});