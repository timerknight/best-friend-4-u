/* Best Friend 4 U — offline support.
   Serves the app from the phone's cache so it opens without internet,
   and quietly refreshes the cache from the server whenever it is online.
   Bump VERSION when files are added or removed. */
const VERSION = 'bf-v3';
const FILES = [
  './', './index.html', './manifest.webmanifest', './css/app.css',
  './js/data-refs.js', './js/data-core.js', './js/data-ages-a.js', './js/data-ages-b.js', './js/data-acts-a.js', './js/data-acts-b.js',
  './js/printables.js', './js/tts.js', './js/app.js',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png'
];
const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const same = url.origin === self.location.origin;
  if (!same && !FONT_HOSTS.includes(url.hostname)) return;
  // Page loads: any app URL opens the cached shell (routing is by #hash).
  const key = req.mode === 'navigate' ? './index.html' : req;
  e.respondWith(caches.open(VERSION).then(async cache => {
    const cached = await cache.match(key, {ignoreSearch: req.mode === 'navigate'});
    const fresh = fetch(req).then(res => {
      // Never cache a redirect or a sign-in page from an access gate in place of the app.
      const good = same ? res.ok && !res.redirected && res.type === 'basic' : (res.ok || res.type === 'opaque');
      if (good) cache.put(key, res.clone());
      return res;
    }).catch(() => null);
    if (cached) { e.waitUntil(fresh); return cached; }
    return (await fresh) || new Response('Offline', {status: 503, headers: {'Content-Type': 'text/plain'}});
  }));
});
