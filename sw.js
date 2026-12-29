/* Waddesdon Science revision app: saves the whole app for offline use. */
const VERSION = '29-December-2026-151ad16b';
const CACHE = 'wadd-science-' + VERSION;
const FILES = ["./", "app-180.png", "app-192.png", "app-32.png", "app-48.png", "app-512.png", "app-maskable-192.png", "app-maskable-512.png", "badge-96.png", "favicon-32.png", "icon-180.png", "icon-192.png", "icon-512.png", "kf-1c5e78911c.pdf", "kf-20c3f0e831.pdf", "kf-336c73fc9a.pdf", "kf-482c8a8ffa.pdf", "kf-5639509739.pdf", "kf-580259c665.pdf", "kf-5b54f8a36e.pdf", "kf-614dde6617.pdf", "kf-683a7fbaf9.pdf", "kf-6a2c7e50d6.pdf", "kf-7931819ab1.pdf", "kf-7de1ccb12b.pdf", "kf-9123fcea35.pdf", "kf-97dfda5c20.pdf", "kf-99a070e205.pdf", "kf-9cfaaddfb3.pdf", "kf-a4ae184af0.pdf", "kf-b5837c0ced.pdf", "kf-bbe0e1110d.pdf", "kf-bddaad0a70.pdf", "kf-e13833465e.pdf", "kf-e40c36adaa.pdf", "kf-e5e7f7edf2.pdf", "kf-ea29eb66e1.pdf", "kw-blank.pdf", "kw-sheet.pdf", "manifest.webmanifest", "maskable-192.png", "maskable-512.png", "mm-combbio.pdf", "mm-combchem.pdf", "mm-combphys.pdf", "mm-sepbio.pdf", "mm-sepchem.pdf", "mm-sepphys.pdf", "pdf-lib.min.js", "pdfjs.min.js", "pdfjs.worker.min.js", "rp-bio1-comb.pdf", "rp-bio1-sep.pdf", "rp-bio2-comb.pdf", "rp-bio2-sep.pdf", "rp-chem1-comb.pdf", "rp-chem1-sep.pdf", "rp-chem2-comb.pdf", "rp-chem2-sep.pdf", "rp-phys1-comb.pdf", "rp-phys1-sep.pdf", "rp-phys2-comb.pdf", "rp-phys2-sep.pdf"];
/* each file's fingerprint. An update copies the files that are already on the device and downloads only the ones that have changed */
const SUMS = {"app-180.png": "1dc6f488bc71d454b30815e0", "app-192.png": "1fd0c936dbb28b58dbea7a33", "app-32.png": "079d1109db4307d33e0206d4", "app-48.png": "2e0619fb52b45b9166560ddf", "app-512.png": "d6cb169801e6f74fd8cee523", "app-maskable-192.png": "242adcbd5683fa8c937d2f6e", "app-maskable-512.png": "1a29f7fe593cb41c95dd0f99", "badge-96.png": "b825b2752f1d70ec01260479", "favicon-32.png": "48539e736869450bba255e5f", "icon-180.png": "1dc6f488bc71d454b30815e0", "icon-192.png": "7819cf1b028f4fd5c44e3969", "icon-512.png": "431379bb9bf71042f3121b17", "./": "04a415437c15dae11cd6a974", "kf-1c5e78911c.pdf": "b570975c225319d809cc72c7", "kf-20c3f0e831.pdf": "07048088e0c2eae21a7e441d", "kf-336c73fc9a.pdf": "bfca1deb272e8b98765c6df3", "kf-482c8a8ffa.pdf": "ef6e335f48efaef2f56161ee", "kf-5639509739.pdf": "1c6246c0b2b2fe2ca44cd096", "kf-580259c665.pdf": "0893419c6c13283718867f3b", "kf-5b54f8a36e.pdf": "b5dfe4138cc30213d00688f4", "kf-614dde6617.pdf": "b461e95aa0b92618c45b7fd7", "kf-683a7fbaf9.pdf": "994f6ad0c72ce025903e745b", "kf-6a2c7e50d6.pdf": "84f44fb4647a7f05167f9999", "kf-7931819ab1.pdf": "cede5ca74c52b6eabd6dd5d2", "kf-7de1ccb12b.pdf": "b26cf018261bbabd1f08a923", "kf-9123fcea35.pdf": "ad9cfc4c7c6187c18ca5b38e", "kf-97dfda5c20.pdf": "d1c0627ab22ea8ae5ed02bab", "kf-99a070e205.pdf": "703f3db5bbc83f9db4bbb62d", "kf-9cfaaddfb3.pdf": "4e6d9e4ac2b5a3ae33836e11", "kf-a4ae184af0.pdf": "ae5616ecb43794d504584d6f", "kf-b5837c0ced.pdf": "ad34c0c09b4f0a3adeaceb78", "kf-bbe0e1110d.pdf": "4dd1767bee60eaaaf7615809", "kf-bddaad0a70.pdf": "1bcb2aa1413a91ad2f879503", "kf-e13833465e.pdf": "3e83842c8282ac44d4481527", "kf-e40c36adaa.pdf": "befabf8736571e045a0d4bbd", "kf-e5e7f7edf2.pdf": "aa0c83691e0ad44871da8416", "kf-ea29eb66e1.pdf": "1a9ea8bc3a39bbcdd8da0d7e", "kw-blank.pdf": "9315ea80fe602226441829da", "kw-sheet.pdf": "067abf322b87f19f72ea87a6", "manifest.webmanifest": "3384bcc7c8a423f7cb11377e", "maskable-192.png": "242adcbd5683fa8c937d2f6e", "maskable-512.png": "1a29f7fe593cb41c95dd0f99", "mm-combbio.pdf": "c1f36014b8491a544f67a08f", "mm-combchem.pdf": "312235cfceab3732f9b7db6f", "mm-combphys.pdf": "eb595a0d2763d9db982adfab", "mm-sepbio.pdf": "aaf1cb347f4b5cc30fe2a404", "mm-sepchem.pdf": "d397c5adf972db4b0ef547f8", "mm-sepphys.pdf": "7b7df15ac65febe7475d848a", "pdf-lib.min.js": "a04a2438b9b017eaa0d96fed", "pdfjs.min.js": "bc6f55d87cf936c2ab03a682", "pdfjs.worker.min.js": "bac04572d9c50c21cfebbad3", "rp-bio1-comb.pdf": "94b184878fc73047b50f8ee1", "rp-bio1-sep.pdf": "187a8cb972aaff1933ec9ab1", "rp-bio2-comb.pdf": "842e89f1142d85e1a510ebef", "rp-bio2-sep.pdf": "e9c6eea7f14ee8f817211a95", "rp-chem1-comb.pdf": "6c36cdaf2db89050d0c904dd", "rp-chem1-sep.pdf": "5639bb04cfe8965b9f07e784", "rp-chem2-comb.pdf": "4ab8e9207958e216f591cb57", "rp-chem2-sep.pdf": "e29620e9d34704dac3ab9c77", "rp-phys1-comb.pdf": "9b4058b513163ec0f4858d83", "rp-phys1-sep.pdf": "f54d76ba5d9f7a307cfb0fc7", "rp-phys2-comb.pdf": "109c9639c9937687358c97d6", "rp-phys2-sep.pdf": "66e906c88de2e768cefd0c61"};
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
