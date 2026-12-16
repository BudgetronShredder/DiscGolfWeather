// Offline helper for DG Weather.
// Pages and pictures: try the internet first, fall back to the saved copy when there is no signal.
// Weather data is NOT saved here; the page saves the last forecast itself.
const CACHE = 'dgw-v2';   // v2: map library removed, so the old cache (with it) gets deleted
const APP_FILES = ['./', 'index.html', 'test.html', 'icons.webp', 'manifest.webmanifest',
  'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c =>
    // save each file on its own, so one missing file does not stop the rest
    Promise.all(APP_FILES.map(u => c.add(u).catch(() => {})))
  ).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
  ).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  if (url.origin === location.origin) {            // our own files: internet first
    e.respondWith(fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true })
      .then(hit => hit || (req.mode === 'navigate' ? caches.match('./') : Response.error()))));
    return;
  }
  // everything else (weather) goes straight to the internet
});
