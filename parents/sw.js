/* 정원 산책 — 오프라인 캐시 (홈 화면 추가·비행기 모드 대비) */
const CACHE = 'parents-english-v10';
const ASSETS = [
  './', './index.html', './style.css', './manifest.json',
  './data.js', './curriculum-1.js', './curriculum-2.js', './curriculum-3.js', './curriculum-4.js',
  './art.js', './art-garden.js', './art-garden2.js', './sync.js', './app-core.js', './app-ui.js',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png', './icons/icon.svg'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE)
      .then(function (c) { return c.addAll(ASSETS).catch(function () {}); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys()
      .then(function (keys) { return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; /* GitHub API 요청은 그대로 통과 */

  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then(function (r) {
        const copy = r.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
        return r;
      }).catch(function () {
        return caches.match(req).then(function (hit) { return hit || caches.match('./index.html'); });
      })
    );
    return;
  }

  /* 파일은 네트워크 우선(업데이트 즉시 반영), 오프라인이면 캐시 */
  e.respondWith(
    fetch(req, { cache: 'no-cache' }).then(function (r) {
      if (r && r.ok) { const copy = r.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); }
      return r;
    }).catch(function () {
      return caches.match(req).then(function (hit) { return hit || caches.match('./index.html'); });
    })
  );
});
