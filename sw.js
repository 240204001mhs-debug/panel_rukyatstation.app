// Service Worker Minimalis untuk Syarat PWA
self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Biarkan kosong. Chrome hanya butuh event 'fetch' ini 
  // agar aplikasi dianggap valid dan bisa di-install.
});
