/* Waddesdon Science revision app: saves the whole app for offline use. */
const VERSION = '26-December-2026-492b6251';
const CACHE = 'wadd-science-' + VERSION;
const FILES = ["./", "app-180.png", "app-192.png", "app-32.png", "app-48.png", "app-512.png", "app-maskable-192.png", "app-maskable-512.png", "badge-96.png", "favicon-32.png", "icon-180.png", "icon-192.png", "icon-512.png", "kf-1c5e78911c.pdf", "kf-20c3f0e831.pdf", "kf-336c73fc9a.pdf", "kf-482c8a8ffa.pdf", "kf-5639509739.pdf", "kf-580259c665.pdf", "kf-5b54f8a36e.pdf", "kf-614dde6617.pdf", "kf-683a7fbaf9.pdf", "kf-6a2c7e50d6.pdf", "kf-7931819ab1.pdf", "kf-7de1ccb12b.pdf", "kf-9123fcea35.pdf", "kf-97dfda5c20.pdf", "kf-99a070e205.pdf", "kf-9cfaaddfb3.pdf", "kf-a4ae184af0.pdf", "kf-b5837c0ced.pdf", "kf-bbe0e1110d.pdf", "kf-bddaad0a70.pdf", "kf-e13833465e.pdf", "kf-e40c36adaa.pdf", "kf-e5e7f7edf2.pdf", "kf-ea29eb66e1.pdf", "kw-blank.pdf", "kw-sheet.pdf", "manifest.webmanifest", "maskable-192.png", "maskable-512.png", "mm-combbio.pdf", "mm-combchem.pdf", "mm-combphys.pdf", "mm-sepbio.pdf", "mm-sepchem.pdf", "mm-sepphys.pdf", "pdf-lib.min.js", "pdfjs.min.js", "pdfjs.worker.min.js", "rp-bio1-comb.pdf", "rp-bio1-sep.pdf", "rp-bio2-comb.pdf", "rp-bio2-sep.pdf", "rp-chem1-comb.pdf", "rp-chem1-sep.pdf", "rp-chem2-comb.pdf", "rp-chem2-sep.pdf", "rp-phys1-comb.pdf", "rp-phys1-sep.pdf", "rp-phys2-comb.pdf", "rp-phys2-sep.pdf"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('wadd-science-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', e => { if (e.data && e.data.t === 'skipWaiting') self.skipWaiting(); if (e.data && e.data.t === 'version' && e.ports[0]) e.ports[0].postMessage(VERSION); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url); if (u.origin !== location.origin) return;
  if (r.mode === 'navigate') { e.respondWith(caches.match('./', { cacheName: CACHE }).then(m => m || fetch(r))); return; }
  e.respondWith(caches.match(r, { ignoreSearch: true, cacheName: CACHE }).then(m => m || fetch(r)));
});
/* one friendly reminder if the app has not been opened for more than three days. Everything is worked out on this device. */
const DAY = 864e5;
const remindDue = (s, now) => !!s && s.on === true && !s.sent && now - s.last > 3 * DAY && new Date(now).getHours() >= 8 && new Date(now).getHours() < 20;
async function remind() {
  const c = await caches.open('wadd-remind'), r = await c.match('./remind-state'); if (!r) return;
  const s = await r.json(), now = Date.now(); if (!remindDue(s, now)) return;
  const open = await self.clients.matchAll({ type: 'window' }); if (open.some(w => w.visibilityState === 'visible')) return;
  if (!self.Notification || Notification.permission !== 'granted') return;
  const d = new Date(now), lesson = d.getDay() > 0 && d.getDay() < 6 && d.getHours() < 16;
  await self.registration.showNotification('Ready for a quick five?', { body: 'Five short science questions is a great way back in.', icon: 'app-192.png', badge: 'badge-96.png', tag: 'wadd-remind', silent: lesson });
  await c.put('./remind-state', new Response(JSON.stringify(Object.assign(s, { sent: true }))));
}
/* one alert when the published version is newer than the one last opened here. No more until the app is opened again. */
async function checkUpdate() {
  const c = await caches.open('wadd-remind'), r = await c.match('./remind-state'); if (!r) return;
  const s = await r.json(); if (s.upd !== true || s.told || !s.ver) return;
  const open = await self.clients.matchAll({ type: 'window' }); if (open.some(w => w.visibilityState === 'visible')) return;
  const f = await fetch('./sw.js?t=' + Date.now(), { cache: 'no-store' }); if (!f.ok) return;
  const v = (/const VERSION = '([^']+)'/.exec(await f.text()) || [])[1]; if (!v || v === s.ver) return;
  if (self.navigator.setAppBadge && !/Android/i.test(self.navigator.userAgent)) await self.navigator.setAppBadge();
  else {
    const h = new Date().getHours(); if (h < 8 || h >= 20 || !self.Notification || Notification.permission !== 'granted') return;
    await self.registration.showNotification('A new version is ready', { body: 'Open the app to see what’s new.', icon: 'app-192.png', badge: 'badge-96.png', tag: 'wadd-update', silent: true });
  }
  await c.put('./remind-state', new Response(JSON.stringify(Object.assign(s, { told: true }))));
}
self.addEventListener('periodicsync', e => { if (e.tag === 'wadd-remind') e.waitUntil(remind().catch(() => { }).then(checkUpdate)); });
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(ws => ws.length ? ws[0].focus() : self.clients.openWindow('./')));
});
