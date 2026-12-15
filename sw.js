// Funzionamento offline: serve i file dalla cache e la aggiorna in sottofondo.
const CACHE = 'cronache-e20eaf506b';
const FILES = ["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png","./icon-180.png","./icon-maskable.png","./icona.svg","./amano.woff2","./atkinson-corsivo.woff2","./atkinson-grassetto.woff2","./atkinson.woff2","./baskerville-corsivo.woff2","./baskerville-grassetto.woff2","./baskerville.woff2","./courier-corsivo.woff2","./courier-grassetto.woff2","./courier.woff2","./crimson-corsivo.woff2","./crimson.woff2","./dislessia-corsivo.woff2","./dislessia-grassetto.woff2","./dislessia.woff2","./garamond-corsivo.woff2","./garamond.woff2","./inter-corsivo.woff2","./literata-corsivo.woff2","./literata.woff2"];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  }));
});
