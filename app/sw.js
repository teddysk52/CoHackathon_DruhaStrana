/* Offline cache: aplikace se po prvním otevření spustí i bez internetu.
   Videa a ikony se ukládají při prvním přehrání nebo tlačítkem „Offline“ v režimu učitele. */
const CORE = 'ds-core-v26';
const MEDIA = 'ds-media-v11';
const FILES = ['./', 'index.html', 'css/app.css', 'js/core.js', 'js/qr.js', 'js/story-junior.js', 'js/story-senior.js',
  'js/scenes.js', 'js/game.js', 'js/screens.js', 'js/teacher.js', 'js/pitch.js', 'js/graph.js', 'js/main.js', 'manifest.webmanifest',
  'assets/fonts/GeneralSans-400.woff2', 'assets/fonts/GeneralSans-500.woff2', 'assets/fonts/GeneralSans-600.woff2', 'assets/fonts/GeneralSans-700.woff2'];

self.addEventListener('install', e => { e.waitUntil(caches.open(CORE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CORE && k !== MEDIA).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  if (url.pathname.includes('/assets/')) {
    // média: nejdřív cache, jinak síť a uložit
    e.respondWith(caches.open(MEDIA).then(async c => {
      const hit = await caches.match(e.request, { ignoreSearch: true });   // i písmo z CORE
      if (hit) return hit;
      const r = await fetch(e.request);
      if (r.ok && r.status === 200) c.put(e.request, r.clone());
      return r;
    }));
    return;
  }
  // aplikace: síť, při výpadku cache
  e.respondWith(fetch(e.request).then(r => {
    const copy = r.clone(); caches.open(CORE).then(c => c.put(e.request, copy)); return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
