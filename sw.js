/* Waddesdon Science revision app: saves the whole app for offline use. */
const VERSION = '29-December-2026-bf6733d6';
const CACHE = 'wadd-science-' + VERSION;
const FILES = ["./", "app-180.png", "app-192.png", "app-32.png", "app-48.png", "app-512.png", "app-maskable-192.png", "app-maskable-512.png", "badge-96.png", "favicon-32.png", "icon-180.png", "icon-192.png", "icon-512.png", "kf-1c5e78911c.pdf", "kf-20c3f0e831.pdf", "kf-336c73fc9a.pdf", "kf-482c8a8ffa.pdf", "kf-5639509739.pdf", "kf-580259c665.pdf", "kf-5b54f8a36e.pdf", "kf-614dde6617.pdf", "kf-683a7fbaf9.pdf", "kf-6a2c7e50d6.pdf", "kf-7931819ab1.pdf", "kf-7de1ccb12b.pdf", "kf-9123fcea35.pdf", "kf-97dfda5c20.pdf", "kf-99a070e205.pdf", "kf-9cfaaddfb3.pdf", "kf-a4ae184af0.pdf", "kf-b5837c0ced.pdf", "kf-bbe0e1110d.pdf", "kf-bddaad0a70.pdf", "kf-e13833465e.pdf", "kf-e40c36adaa.pdf", "kf-e5e7f7edf2.pdf", "kf-ea29eb66e1.pdf", "kw-blank.pdf", "kw-sheet.pdf", "manifest.webmanifest", "maskable-192.png", "maskable-512.png", "mm-combbio.pdf", "mm-combchem.pdf", "mm-combphys.pdf", "mm-sepbio.pdf", "mm-sepchem.pdf", "mm-sepphys.pdf", "pdf-lib.min.js", "pdfjs.min.js", "pdfjs.worker.min.js", "rp-bio1-comb.pdf", "rp-bio1-sep.pdf", "rp-bio2-comb.pdf", "rp-bio2-sep.pdf", "rp-chem1-comb.pdf", "rp-chem1-sep.pdf", "rp-chem2-comb.pdf", "rp-chem2-sep.pdf", "rp-phys1-comb.pdf", "rp-phys1-sep.pdf", "rp-phys2-comb.pdf", "rp-phys2-sep.pdf"];
/* each file's fingerprint. An update copies the files that are already on the device and downloads only the ones that have changed */
const SUMS = {"app-180.png": "1dc6f488bc71d454b30815e0", "app-192.png": "1fd0c936dbb28b58dbea7a33", "app-32.png": "079d1109db4307d33e0206d4", "app-48.png": "2e0619fb52b45b9166560ddf", "app-512.png": "d6cb169801e6f74fd8cee523", "app-maskable-192.png": "242adcbd5683fa8c937d2f6e", "app-maskable-512.png": "1a29f7fe593cb41c95dd0f99", "badge-96.png": "b825b2752f1d70ec01260479", "favicon-32.png": "48539e736869450bba255e5f", "icon-180.png": "1dc6f488bc71d454b30815e0", "icon-192.png": "7819cf1b028f4fd5c44e3969", "icon-512.png": "431379bb9bf71042f3121b17", "./": "78c0e09f7906e7c3ba3ecd9e", "kf-1c5e78911c.pdf": "e8cb37ace442d1d7828036a1", "kf-20c3f0e831.pdf": "f6069e3b4d5a69efeea29ed4", "kf-336c73fc9a.pdf": "06355d5e85733bf1b47acbe9", "kf-482c8a8ffa.pdf": "3a97804a7822d3da9dbb0c72", "kf-5639509739.pdf": "ddec159a174b7c5d4b3a860b", "kf-580259c665.pdf": "719918340e21319883e77256", "kf-5b54f8a36e.pdf": "e47e30f7d0f1948371d3f47e", "kf-614dde6617.pdf": "a73b5acebbd14732a821ba8a", "kf-683a7fbaf9.pdf": "bda7c3b36d6cfd24634d742e", "kf-6a2c7e50d6.pdf": "98e82ff7f9a1415e00a66e2e", "kf-7931819ab1.pdf": "205a054118e70b6c9dc834e7", "kf-7de1ccb12b.pdf": "6107654e365e6e177b5e87d0", "kf-9123fcea35.pdf": "3f431f382587c286ab6255f7", "kf-97dfda5c20.pdf": "8e45aea886ed2bd3fd71c77e", "kf-99a070e205.pdf": "f8f7fe16893ede0ff4da51b2", "kf-9cfaaddfb3.pdf": "501fda5da5b56f6cd1a003db", "kf-a4ae184af0.pdf": "706662297f6d532dc3c4226c", "kf-b5837c0ced.pdf": "bdeb4463ba05a25d5f020788", "kf-bbe0e1110d.pdf": "5e960bab3fe80f4acc848161", "kf-bddaad0a70.pdf": "b9e1d4c6b071433972d6e326", "kf-e13833465e.pdf": "319fda701b590eb3a0894ca2", "kf-e40c36adaa.pdf": "21dfbaf79ce2da5e79394f56", "kf-e5e7f7edf2.pdf": "5ab35c1c90d4b3a4d5dcae93", "kf-ea29eb66e1.pdf": "3681128aeb05bb5d2dd9323d", "kw-blank.pdf": "9315ea80fe602226441829da", "kw-sheet.pdf": "067abf322b87f19f72ea87a6", "manifest.webmanifest": "3384bcc7c8a423f7cb11377e", "maskable-192.png": "242adcbd5683fa8c937d2f6e", "maskable-512.png": "1a29f7fe593cb41c95dd0f99", "mm-combbio.pdf": "c1f36014b8491a544f67a08f", "mm-combchem.pdf": "312235cfceab3732f9b7db6f", "mm-combphys.pdf": "eb595a0d2763d9db982adfab", "mm-sepbio.pdf": "aaf1cb347f4b5cc30fe2a404", "mm-sepchem.pdf": "d397c5adf972db4b0ef547f8", "mm-sepphys.pdf": "7b7df15ac65febe7475d848a", "pdf-lib.min.js": "a04a2438b9b017eaa0d96fed", "pdfjs.min.js": "bc6f55d87cf936c2ab03a682", "pdfjs.worker.min.js": "bac04572d9c50c21cfebbad3", "rp-bio1-comb.pdf": "94b184878fc73047b50f8ee1", "rp-bio1-sep.pdf": "187a8cb972aaff1933ec9ab1", "rp-bio2-comb.pdf": "842e89f1142d85e1a510ebef", "rp-bio2-sep.pdf": "e9c6eea7f14ee8f817211a95", "rp-chem1-comb.pdf": "6c36cdaf2db89050d0c904dd", "rp-chem1-sep.pdf": "5639bb04cfe8965b9f07e784", "rp-chem2-comb.pdf": "4ab8e9207958e216f591cb57", "rp-chem2-sep.pdf": "e29620e9d34704dac3ab9c77", "rp-phys1-comb.pdf": "9b4058b513163ec0f4858d83", "rp-phys1-sep.pdf": "f54d76ba5d9f7a307cfb0fc7", "rp-phys2-comb.pdf": "109c9639c9937687358c97d6", "rp-phys2-sep.pdf": "66e906c88de2e768cefd0c61"};
const sum = async r => [...new Uint8Array(await crypto.subtle.digest('SHA-256', await r.arrayBuffer()))].slice(0, 12).map(x => x.toString(16).padStart(2, '0')).join('');
async function save() {
  const c = await caches.open(CACHE), old = []; for (const k of await caches.keys()) if (k.startsWith('wadd-science-') && k !== CACHE) old.push(await caches.open(k));
  const kept = async f => { try { for (const o of old) { const r = await o.match(f); if (r && r.ok && SUMS[f] && await sum(r.clone()) === SUMS[f]) { await c.put(f, r); return true; } } } catch (e) { } return false; };
  const need = []; for (const f of FILES) if (!await kept(f)) need.push(f);
  await c.addAll(need.map(f => new Request(f, { cache: 'reload' })));
}
self.addEventListener('install', e => {
  e.waitUntil(save());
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
