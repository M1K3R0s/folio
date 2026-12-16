// Funzionamento offline: serve i file dalla cache e la aggiorna in sottofondo.
const CACHE = 'cronache-ca6b384798';
const FILES = ["./","./index.html","./parte-CDFFJU7R.js","./parte-DPH6GEZ3.js","./parte-V3EP574R.js","./parte-VC4I7E6C.js","./parte-VN45PRC4.js","./manifest.webmanifest","./icon-192.png","./icon-512.png","./icon-180.png","./icon-maskable.png","./icona.svg","./amano.woff2","./atkinson-corsivo.woff2","./atkinson-grassetto.woff2","./atkinson.woff2","./baskerville-corsivo.woff2","./baskerville-grassetto.woff2","./baskerville.woff2","./courier-corsivo.woff2","./courier-grassetto.woff2","./courier.woff2","./crimson-corsivo.woff2","./crimson.woff2","./dislessia-corsivo.woff2","./dislessia-grassetto.woff2","./dislessia.woff2","./garamond-corsivo.woff2","./garamond.woff2","./inter-corsivo.woff2","./literata-corsivo.woff2","./literata.woff2","./suono-bar.mp4","./suono-fiume.mp4","./suono-fuoco.mp4","./suono-mare.mp4","./suono-pioggia.mp4","./suono-tuoni.mp4"];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  // la pagina di presentazione e il trailer non servono offline: vanno sempre in rete
  if (e.request.method !== 'GET' || u.origin !== location.origin || e.request.headers.has('range') || /\/(scopri\.html|folio-trailer\.\w+)$/.test(u.pathname)) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  }));
});
