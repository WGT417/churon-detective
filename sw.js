// 오프라인 캐시: 한 번 받은 화면·교과서 쪽은 인터넷이 없어도 열림. 학생 기록 저장(Firebase)은 건드리지 않음.
const VER = '2612091330';
const CACHE = 'churon-' + VER;
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png',
  'assets/style.css?v=' + VER, 'assets/game.js?v=' + VER, 'assets/config.js?v=' + VER, 'assets/fb.js?v=' + VER, 'assets/content.bin?v=' + VER];

self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('churon-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request; if (req.method !== 'GET') return;
  const u = new URL(req.url);
  const same = u.origin === self.location.origin;
  const cdn = u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com' || u.hostname === 'www.gstatic.com';
  if (!same && !cdn) return;
  if (req.mode === 'navigate') { // 첫 화면은 늘 새로 받아 보고, 안 되면 저장본
    e.respondWith(fetch(req).then((r) => { const cp = r.clone(); caches.open(CACHE).then((c) => c.put('index.html', cp)); return r; }).catch(() => caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((r) => {
    if (r.ok || r.type === 'opaque') { const cp = r.clone(); caches.open(CACHE).then((c) => c.put(req, cp)); }
    return r;
  })));
});
