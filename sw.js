/* Çevrimdışı çalışma: uygulama kabuğu önbelleğe alınır; veriler IndexedDB'dedir. Yeni sürümde VERSION artırılır. */
const VERSION = 'sbp-tobbetu-v1.5.1';
const ASSETS = ['./', 'index.html', 'manifest.webmanifest', 'app-icon.svg', 'logo.png', 'tobbetu-mark.png', 'tobbetu-logo.png', 'icon-192.png', 'icon-512.png', 'maskable-512.png', 'apple-touch-icon.png', 'favicon-32.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(ASSETS.map(u => new Request(u, { cache: 'reload' }))))); });
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request).then(res => { if (res.ok) { const cp = res.clone(); caches.open(VERSION).then(c => c.put(e.request, cp)); } return res; }).catch(() => caches.match('index.html'))));
});
