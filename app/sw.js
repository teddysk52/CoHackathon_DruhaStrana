/* Offline cache: aplikace se po prvním otevření spustí i bez internetu.
   Videa a ikony se ukládají při prvním přehrání nebo tlačítkem „Offline“ v režimu učitele. */
const CORE = 'ds-core-v17';
const MEDIA = 'ds-media-v10';
const FILES = ['./', 'index.html', 'css/app.css', 'js/core.js', 'js/qr.js', 'js/story-junior.js', 'js/story-senior.js',
  'js/scenes.js', 'js/game.js', 'js/screens.js', 'js/teacher.js', 'js/pitch.js', 'js/main.js', 'manifest.webmanifest'];

self.addEventListener('install', e => { e.waitUntil(caches.open(CORE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CORE && k !== MEDIA).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  // písmo General Sans (Fontshare): po prvním načtení z cache, ať vypadá stejně i offline
  if (/(^|\.)fontshare\.com$/.test(url.hostname)) {
    e.respondWith(caches.open(MEDIA).then(async c => (await c.match(e.request)) ||
      fetch(e.request).then(r => { if (r.ok || r.type === 'opaque') c.put(e.request, r.clone()); return r; })));
    return;
  }
  if (url.origin !== location.origin) return;
  if (url.pathname.includes('/assets/')) {
    // média: nejdřív cache, jinak síť a uložit
    e.respondWith(caches.open(MEDIA).then(async c => {
      const hit = await c.match(e.request, { ignoreSearch: true });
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
