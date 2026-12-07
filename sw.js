// Cleanup worker for aidanstevens112.github.io.
// Atlas's service worker was uploaded here by mistake. This replacement removes it
// from any browser that picked it up, clears its cache, and reloads the real site.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) await caches.delete(k);
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url);
})()));
