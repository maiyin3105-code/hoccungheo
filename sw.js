/* Lưu sẵn các file để web mở được cả khi mất mạng. Đổi số phiên bản khi sửa file. */
const V = 'hoc-cung-heo-v3';
const FILES = ['./', 'index.html', 'style.css', 'app.js', 'data.js', 'nguyen-ly.js', 'icon.svg', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'apple-touch-icon-167.png', 'apple-touch-icon-152.png', 'apple-touch-icon-120.png', 'icon-maskable-512.png', 'favicon-32.png', 'manifest.webmanifest'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(V).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request)));
});
