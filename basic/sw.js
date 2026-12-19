/* Nihongo & Routine (basic) — 오프라인 캐시 (홈 화면 추가·비행기 모드 대비) */
const CACHE = 'basic-nihongo-v1';
const ASSETS = [
  './', './index.html', './manifest.json',
  './assets/icon-192.png', './assets/icon-512.png', './assets/apple-touch-icon.png', './assets/logo.png',
  './study-curriculum.json'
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
      .then(function (keys) {
        return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  /* 학습 커리큘럼은 네트워크 우선: 새 파일을 올리면 바로 반영되고, 오프라인이면 마지막 사본을 씁니다. */
  if (/\/study-curriculum\.json$/.test(url.pathname)) {
    e.respondWith(
      fetch(req, { cache: 'no-store' }).then(function (r) {
        if (r && r.ok) { const copy = r.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); }
        return r;
      }).catch(function () {
        return caches.match(req).then(function (hit) { return hit || caches.match('./study-curriculum.json'); });
      })
    );
    return;
  }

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

  e.respondWith(
    caches.match(req).then(function (hit) {
      const net = fetch(req).then(function (r) {
        if (r && r.ok) { const copy = r.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); }
        return r;
      }).catch(function () { return hit; });
      return hit || net;
    })
  );
});
