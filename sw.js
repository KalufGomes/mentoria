// Service worker mínimo: permite instalar como app. Não guarda dados em cache (tudo vem sempre do servidor).
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
