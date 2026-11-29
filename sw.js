const C = 'etymon-v3';
const ASSETS = ['./', './index.html', './app.js', './data-morphs.js', './data-roots.js', './data-words.js', './manifest.json', './icon.svg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(C).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  // documents: network first, cache fallback (stops stale deploys sticking to the home-screen icon)
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then(r => {
        const copy = r.clone();
        caches.open(C).then(c => c.put(req, copy));
        return r;
      }).catch(() => caches.match(req).then(r => r || caches.match('./index.html')))
    );
    return;
  }
  // assets: cache first, refresh in background
  e.respondWith(
    caches.match(req).then(hit => {
      if (hit) {
        fetch(req).then(r => { if (r && r.ok) caches.open(C).then(c => c.put(req, r)); }).catch(() => {});
        return hit;
      }
      return fetch(req).then(r => {
        if (r && r.ok && new URL(req.url).origin === location.origin) {
          const copy = r.clone();
          caches.open(C).then(c => c.put(req, copy));
        }
        return r;
      }).catch(() => caches.match('./index.html'));
    })
  );
});
