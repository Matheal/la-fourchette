// Hors ligne : réseau d'abord pour la page, cache d'abord pour les gros fichiers stables
const C = 'fourchette-1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || !(u.origin === location.origin || /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))) return;
  const put = r => { if (r.ok) { const c = r.clone(); caches.open(C).then(k => k.put(e.request, c)) } return r }, net = () => fetch(e.request).then(put);
  e.respondWith(/\/(engine|assets)\//.test(u.pathname) || u.hostname === 'fonts.gstatic.com' ? caches.match(e.request).then(r => r || net()) : net().catch(() => caches.match(e.request).then(r => r || Response.error())));
});
