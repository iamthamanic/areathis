self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
	event.waitUntil(self.clients.claim());
});
// Minimal passthrough; hook for future asset caching
self.addEventListener('fetch', () => {});
