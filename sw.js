/* Çevrimdışı çalışma: uygulama kabuğu önbelleğe alınır; veriler IndexedDB'dedir. Yeni sürümde VERSION artırılır. */
const VERSION = 'sbp-tobbetu-v1.5.0';
const ASSETS = ['./', 'index.html', 'manifest.webmanifest', 'app-icon.svg', 'logo.png', 'icon-192.png', 'icon-512.png', 'maskable-512.png', 'apple-touch-icon.png', 'favicon-32.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(VERSION).then(c => c.addAll(ASSETS))); });
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION && k.startsWith('sbp-tobbetu-')).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin || /users\.json$/.test(new URL(e.request.url).pathname)) return;
  const nav = e.request.mode === 'navigate' || /\/(index\.html)?$/.test(new URL(e.request.url).pathname);
  if (nav) { e.respondWith(fetch(e.request, { cache: 'no-store' }).then(res => { if (res.ok) { const cp = res.clone(); caches.open(VERSION).then(c => c.put('index.html', cp)); } return res; }).catch(() => caches.match('index.html'))); return; }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request).then(res => { if (res.ok) { const cp = res.clone(); caches.open(VERSION).then(c => c.put(e.request, cp)); } return res; }).catch(() => caches.match('index.html'))));
});
