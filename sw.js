/* Waddesdon Science revision app: saves the whole app for offline use. */
const VERSION = '20-December-2026-4a10569e';
const CACHE = 'wadd-science-' + VERSION;
const FILES = ["./", "favicon-32.png", "icon-180.png", "icon-192.png", "icon-512.png", "kf-098d7095d1.pdf", "kf-0fac14a305.pdf", "kf-24d9a3b5c8.pdf", "kf-24fd96ca5d.pdf", "kf-3a75cd7436.pdf", "kf-4446964d61.pdf", "kf-4c1e0cde49.pdf", "kf-4cbacbc665.pdf", "kf-5b76ff133f.pdf", "kf-5c8d003555.pdf", "kf-6090066acd.pdf", "kf-6338ca8d52.pdf", "kf-90a90d0d49.pdf", "kf-9ba68a1ec8.pdf", "kf-a1d10adeb8.pdf", "kf-a5ace02103.pdf", "kf-b83577c810.pdf", "kf-bb392ac6c0.pdf", "kf-c2236b2c6b.pdf", "kf-cdd1e2b0e3.pdf", "kf-d1a4c2651e.pdf", "kf-d687f22367.pdf", "kf-dd09e924b1.pdf", "kf-e1947ba241.pdf", "manifest.webmanifest", "maskable-192.png", "maskable-512.png", "mm-combbio.pdf", "mm-combchem.pdf", "mm-combphys.pdf", "mm-sepbio.pdf", "mm-sepchem.pdf", "mm-sepphys.pdf", "pdf-lib.min.js"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('wadd-science-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', e => { if (e.data && e.data.t === 'skipWaiting') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url); if (u.origin !== location.origin) return;
  if (r.mode === 'navigate') { e.respondWith(caches.match('./', { cacheName: CACHE }).then(m => m || fetch(r))); return; }
  e.respondWith(caches.match(r, { ignoreSearch: true, cacheName: CACHE }).then(m => m || fetch(r)));
});
