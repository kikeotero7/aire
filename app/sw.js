// Aire · funciona sin conexión: guarda la app en caché y la sirve aunque no haya red.
const CACHE = 'aire-v20';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon.svg', './icon-192.png', './icon-512.png', '../img/airi-feliz.webp', '../img/airi-celebra.webp', '../img/airi-medalla.webp', '../img/pulmones.webp', '../img/logo-pulmones.webp', '../img/portada-pareja-900.webp', '../img/portada-fusionada-900.webp', '../fonts/fonts.css', '../fonts/bricolage-grotesque-400-800-latin.woff2', '../fonts/figtree-400-700-latin.woff2', '../fonts/dm-mono-400-latin.woff2', '../fonts/dm-mono-500-latin.woff2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return; // las llamadas de licencias van siempre a la red
  e.respondWith(
    fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
  );
});
