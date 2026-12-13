/* Service worker FJDE-CI : rend le site installable et utilisable hors connexion (pages déjà vues). */
const CACHE = 'fjde-v1';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'img/symbole.png', 'img/logo.png', 'img/app-icon-192.png', 'img/app-icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  if (url.pathname.includes('/video/') || req.headers.has('range')) return; // vidéos : toujours en direct
  if (req.mode === 'navigate') {
    // Pages : réseau d'abord (contenu toujours à jour), cache si hors connexion
    e.respondWith(fetch(req).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put('index.html', copy)); return r; })
      .catch(() => caches.match('index.html')));
    return;
  }
  // Images et fichiers : cache d'abord, mise à jour en arrière-plan
  e.respondWith(caches.match(req).then(hit => {
    const net = fetch(req).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return r; }).catch(() => hit);
    return hit || net;
  }));
});
