// Bump VERSION on every release (keep in sync with app.js) so phones pick up the update.
const VERSION = '1.0.0';
const CACHE = 'lernheft-' + VERSION;
const ASSETS = ['./', './index.html', './styles.css', './app.js', './manifest.webmanifest',
  './data-a1.js', './data-a2.js', './data-a2tools.js', './data-nw1.js', './data-nw2.js',
  './data-c1.js', './data-c2.js', './data-c3.js', './data-c4.js', './data-c5.js', './data-b1.js', './data-s1.js',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'];
const FONTS = /^https:\/\/fonts\.(googleapis|gstatic)\.com\//;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS.map(u => new Request(u, { cache: 'reload' })))));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('lernheft-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('message', e => { if (e.data === 'skipWaiting') self.skipWaiting(); });

// Cache-first: works fully offline; new versions arrive via the update banner.
// Google Fonts are cached the first time they load, so they work offline too.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: !FONTS.test(e.request.url) }).then(r => r || fetch(e.request).then(res => {
    if (FONTS.test(e.request.url) && res && (res.ok || res.type === 'opaque')) {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
    }
    return res;
  })));
});
