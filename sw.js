/* Waddesdon Science revision app: saves the whole app for offline use. */
const VERSION = '29-December-2026-f907e113';
const CACHE = 'wadd-science-' + VERSION;
const FILES = ["./", "app-180.png", "app-192.png", "app-32.png", "app-48.png", "app-512.png", "app-maskable-192.png", "app-maskable-512.png", "badge-96.png", "favicon-32.png", "icon-180.png", "icon-192.png", "icon-512.png", "kf-1c5e78911c.pdf", "kf-20c3f0e831.pdf", "kf-336c73fc9a.pdf", "kf-482c8a8ffa.pdf", "kf-5639509739.pdf", "kf-580259c665.pdf", "kf-5b54f8a36e.pdf", "kf-614dde6617.pdf", "kf-683a7fbaf9.pdf", "kf-6a2c7e50d6.pdf", "kf-7931819ab1.pdf", "kf-7de1ccb12b.pdf", "kf-9123fcea35.pdf", "kf-97dfda5c20.pdf", "kf-99a070e205.pdf", "kf-9cfaaddfb3.pdf", "kf-a4ae184af0.pdf", "kf-b5837c0ced.pdf", "kf-bbe0e1110d.pdf", "kf-bddaad0a70.pdf", "kf-e13833465e.pdf", "kf-e40c36adaa.pdf", "kf-e5e7f7edf2.pdf", "kf-ea29eb66e1.pdf", "kw-blank.pdf", "kw-sheet.pdf", "manifest.webmanifest", "maskable-192.png", "maskable-512.png", "mm-combbio.pdf", "mm-combchem.pdf", "mm-combphys.pdf", "mm-sepbio.pdf", "mm-sepchem.pdf", "mm-sepphys.pdf", "pdf-lib.min.js", "pdfjs.min.js", "pdfjs.worker.min.js", "rp-bio1-comb.pdf", "rp-bio1-sep.pdf", "rp-bio2-comb.pdf", "rp-bio2-sep.pdf", "rp-chem1-comb.pdf", "rp-chem1-sep.pdf", "rp-chem2-comb.pdf", "rp-chem2-sep.pdf", "rp-phys1-comb.pdf", "rp-phys1-sep.pdf", "rp-phys2-comb.pdf", "rp-phys2-sep.pdf"];
/* each file's fingerprint. An update copies the files that are already on the device and downloads only the ones that have changed */
const SUMS = {"app-180.png": "1dc6f488bc71d454b30815e0", "app-192.png": "1fd0c936dbb28b58dbea7a33", "app-32.png": "079d1109db4307d33e0206d4", "app-48.png": "2e0619fb52b45b9166560ddf", "app-512.png": "d6cb169801e6f74fd8cee523", "app-maskable-192.png": "242adcbd5683fa8c937d2f6e", "app-maskable-512.png": "1a29f7fe593cb41c95dd0f99", "badge-96.png": "b825b2752f1d70ec01260479", "favicon-32.png": "48539e736869450bba255e5f", "icon-180.png": "1dc6f488bc71d454b30815e0", "icon-192.png": "7819cf1b028f4fd5c44e3969", "icon-512.png": "431379bb9bf71042f3121b17", "./": "98938538db5be9cac81fb7f8", "kf-1c5e78911c.pdf": "50e7dca5f5a02b93f4c115a7", "kf-20c3f0e831.pdf": "0e6b732c8785251b095c6c15", "kf-336c73fc9a.pdf": "8155d911c706b8fbcb671067", "kf-482c8a8ffa.pdf": "18dec23fb74eab12bcc6f212", "kf-5639509739.pdf": "8e83c064d34e6bce784093e9", "kf-580259c665.pdf": "7cfb817ba856f6f7b5d0d76a", "kf-5b54f8a36e.pdf": "894149b6bf94fbb1efe7b2e3", "kf-614dde6617.pdf": "23c390c161f01239b45c0ea8", "kf-683a7fbaf9.pdf": "61843983794f05e1d7488882", "kf-6a2c7e50d6.pdf": "82e11b4810998eefd852eaed", "kf-7931819ab1.pdf": "dbebaa6f6ed4cf429b92e22d", "kf-7de1ccb12b.pdf": "067556d6ea748c2f44b95eb7", "kf-9123fcea35.pdf": "7d281afa4f4d6ca4f1c8d33b", "kf-97dfda5c20.pdf": "156ebf23b2fc1491104d5596", "kf-99a070e205.pdf": "52bbdd5e6ded14e7c9250b56", "kf-9cfaaddfb3.pdf": "81d455e127346964e3da8e1c", "kf-a4ae184af0.pdf": "714b1c1f8f0c9e91bc293849", "kf-b5837c0ced.pdf": "da56e45e996def46a4b3fdb2", "kf-bbe0e1110d.pdf": "feb3dffdc8f61c09f6331f01", "kf-bddaad0a70.pdf": "05027465ad413b67baef2d09", "kf-e13833465e.pdf": "53c8dd0455394d6947c3849e", "kf-e40c36adaa.pdf": "4ae55b6756cf01b9df14a98f", "kf-e5e7f7edf2.pdf": "20935ff26ffafd4a25fda0e1", "kf-ea29eb66e1.pdf": "f1dd82dd6e4245cc8cc9f018", "kw-blank.pdf": "9315ea80fe602226441829da", "kw-sheet.pdf": "067abf322b87f19f72ea87a6", "manifest.webmanifest": "3384bcc7c8a423f7cb11377e", "maskable-192.png": "242adcbd5683fa8c937d2f6e", "maskable-512.png": "1a29f7fe593cb41c95dd0f99", "mm-combbio.pdf": "c1f36014b8491a544f67a08f", "mm-combchem.pdf": "312235cfceab3732f9b7db6f", "mm-combphys.pdf": "eb595a0d2763d9db982adfab", "mm-sepbio.pdf": "aaf1cb347f4b5cc30fe2a404", "mm-sepchem.pdf": "d397c5adf972db4b0ef547f8", "mm-sepphys.pdf": "7b7df15ac65febe7475d848a", "pdf-lib.min.js": "a04a2438b9b017eaa0d96fed", "pdfjs.min.js": "bc6f55d87cf936c2ab03a682", "pdfjs.worker.min.js": "bac04572d9c50c21cfebbad3", "rp-bio1-comb.pdf": "94b184878fc73047b50f8ee1", "rp-bio1-sep.pdf": "187a8cb972aaff1933ec9ab1", "rp-bio2-comb.pdf": "842e89f1142d85e1a510ebef", "rp-bio2-sep.pdf": "e9c6eea7f14ee8f817211a95", "rp-chem1-comb.pdf": "6c36cdaf2db89050d0c904dd", "rp-chem1-sep.pdf": "5639bb04cfe8965b9f07e784", "rp-chem2-comb.pdf": "4ab8e9207958e216f591cb57", "rp-chem2-sep.pdf": "e29620e9d34704dac3ab9c77", "rp-phys1-comb.pdf": "9b4058b513163ec0f4858d83", "rp-phys1-sep.pdf": "f54d76ba5d9f7a307cfb0fc7", "rp-phys2-comb.pdf": "109c9639c9937687358c97d6", "rp-phys2-sep.pdf": "66e906c88de2e768cefd0c61"};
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
