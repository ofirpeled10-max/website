const CACHE = 'muza-v33';

// Network-first — עדכונים תמיד נטענים, cache רק כגיבוי
self.addEventListener('install', e => {
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  // רק קבצים גדולים וסטטיים נשמרים — הכל אחר תמיד מרשת
  const url = new URL(e.request.url);
  const isStatic = /\.(webm|mov|png|svg|woff2?|otf|ttf)$/.test(url.pathname);

  if (!isStatic) {
    // HTML, JS, JSON — תמיד מהרשת
    e.respondWith(
      fetch(e.request).catch(() => caches.match(e.request))
    );
    return;
  }

  // קבצים גדולים — cache-first
  e.respondWith(
    caches.match(e.request).then(cached => {
      if (cached) return cached;
      return fetch(e.request).then(res => {
        if (res.ok) {
          const clone = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, clone));
        }
        return res;
      });
    })
  );
});
