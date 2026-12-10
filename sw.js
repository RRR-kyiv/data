// Мінімальний service worker: нічого не кешує, лише дозволяє встановити застосунок.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {});
