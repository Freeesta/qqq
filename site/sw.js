// Replaces the service worker of the old lab site: it takes over, removes itself and reloads its open pages, which then show the notice.
// It deletes no cache: the main mzLab site shares this origin and its cache names.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil((async () => {
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({ type: "window" })) c.navigate(c.url).catch(() => {});
})()));
