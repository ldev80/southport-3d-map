const CACHE_NAME = 'lord-street-v1';

const PRECACHE = [
  'interface.html',
  'interface_ui/_resources/tokens.css',
  'interface_ui/_resources/fonts/OPTIPermanent-Headline.otf',
  'lib/cesium/Cesium.js',
  'lib/cesium/widgets.css',
  'lib/fonts/inter-latin.woff2',
  'lib/fonts/inter-latin-ext.woff2',
  '_resources/logo_SouthportNow&Then.svg',
  'manifest.json'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);

  // Let Google Maps tile requests go straight to network
  if (url.hostname.includes('google') || url.hostname.includes('googleapis') ||
      url.hostname.includes('gstatic') || url.hostname.includes('cesium.com')) {
    return;
  }

  // Everything else: serve from cache, fall back to network and cache the response
  e.respondWith(
    caches.match(e.request).then(cached => {
      if (cached) return cached;
      return fetch(e.request).then(response => {
        if (response.ok) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(e.request, clone));
        }
        return response;
      });
    })
  );
});
