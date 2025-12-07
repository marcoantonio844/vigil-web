self.addEventListener('install', (e) => {
  console.log('VIGIL Service Worker: Instalado');
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  console.log('VIGIL Service Worker: Ativo');
});

self.addEventListener('fetch', (e) => {
  // Necessário para o PWA funcionar, mesmo que apenas repasse o pedido
  e.respondWith(fetch(e.request));
});