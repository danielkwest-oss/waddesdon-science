/* Waddesdon Science revision app: saves the whole app for offline use. */
const VERSION = '23-December-2026-8aa980f7';
const CACHE = 'wadd-science-' + VERSION;
const FILES = ["./", "app-180.png", "app-192.png", "app-32.png", "app-48.png", "app-512.png", "app-maskable-192.png", "app-maskable-512.png", "favicon-32.png", "icon-180.png", "icon-192.png", "icon-512.png", "kf-1c5e78911c.pdf", "kf-1cf09192ec.pdf", "kf-20c3f0e831.pdf", "kf-482c8a8ffa.pdf", "kf-5639509739.pdf", "kf-580259c665.pdf", "kf-5b54f8a36e.pdf", "kf-614dde6617.pdf", "kf-683a7fbaf9.pdf", "kf-6a2c7e50d6.pdf", "kf-7931819ab1.pdf", "kf-7de1ccb12b.pdf", "kf-9123fcea35.pdf", "kf-97dfda5c20.pdf", "kf-99a070e205.pdf", "kf-9cfaaddfb3.pdf", "kf-a4ae184af0.pdf", "kf-b5837c0ced.pdf", "kf-bbe0e1110d.pdf", "kf-bddaad0a70.pdf", "kf-e13833465e.pdf", "kf-e40c36adaa.pdf", "kf-e5e7f7edf2.pdf", "kf-ea29eb66e1.pdf", "kw-blank.pdf", "kw-sheet.pdf", "manifest.webmanifest", "maskable-192.png", "maskable-512.png", "mm-combbio.pdf", "mm-combchem.pdf", "mm-combphys.pdf", "mm-sepbio.pdf", "mm-sepchem.pdf", "mm-sepphys.pdf", "pdf-lib.min.js", "pdfjs.min.js", "pdfjs.worker.min.js", "rp-bio1-comb.pdf", "rp-bio1-sep.pdf", "rp-bio2-comb.pdf", "rp-bio2-sep.pdf", "rp-chem1-comb.pdf", "rp-chem1-sep.pdf", "rp-chem2-comb.pdf", "rp-chem2-sep.pdf", "rp-phys1-comb.pdf", "rp-phys1-sep.pdf", "rp-phys2-comb.pdf", "rp-phys2-sep.pdf"];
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
