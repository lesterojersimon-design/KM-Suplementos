// App de KM: siempre pide lo nuevo a internet; lo guardado solo se usa si no hay conexión.
// Los datos del panel (/api) nunca se guardan aquí, para que los precios estén siempre al día.
const CACHE = 'km-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/api/')) return;
  e.respondWith((async () => {
    try {
      const r = await fetch(e.request);
      if (r.ok && r.type === 'basic') { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); }
      return r;
    } catch (err) {
      return (await caches.match(e.request, { ignoreSearch: e.request.mode === 'navigate' })) || (e.request.mode === 'navigate' && await caches.match('/')) || Response.error();
    }
  })());
});
