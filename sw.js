// Сначала свежая версия из интернета, без интернета последняя сохранённая
const C = 'komanda-261227-2044';
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(['./', 'bridge.js?v=261227-2044', 'app.js?v=261227-2044', 'office3d.js', 'icon-192.png', 'manifest.webmanifest'])).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('komanda-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.pathname.endsWith('version.json')) return;
  if (u.origin !== location.origin && !/jsdelivr|fonts\.g/.test(u.host)) return;
  e.respondWith(fetch(e.request, u.origin === location.origin ? { cache: 'no-cache' } : undefined).then(r => { if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); } return r; }).catch(() => caches.match(e.request).then(r => r || caches.match('./'))));
});
