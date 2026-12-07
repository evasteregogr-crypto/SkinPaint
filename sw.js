const V = 'sp-v37';
const PRE = [
  './',
  'index.html',
  'manifest.webmanifest',
  'icon-192.png',
  'icon-512.png',
  'apple-touch-icon.png'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(V)
      .then(c => c.addAll(PRE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(x => x !== V).map(x => caches.delete(x))))
      .then(() => self.clients.claim())
  );
});

const isPage = u => {
  const p = new URL(u).pathname;
  return p.endsWith('/') || p.endsWith('/index.html');
};

async function notifyUpdate() {
  const list = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
  list.forEach(k => k.postMessage({ t: 'upd' }));
}

async function page(e) {
  const c = await caches.open(V);
  const old = await c.match(e.request, { ignoreSearch: true });
  try {
    const x = await Promise.race([
      fetch(e.request, { cache: 'no-store' }),
      new Promise((_, j) => setTimeout(j, 4000))
    ]);
    if (x && x.ok) {
      const nt = await x.clone().text();
      const ot = old ? await old.clone().text() : null;
      await c.put(e.request, x.clone());
      if (ot !== null && nt !== ot) {
        await notifyUpdate();
      }
      return x;
    }
  } catch (_) {}
  return old || fetch(e.request);
}

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;

  if (isPage(e.request.url)) {
    e.respondWith(page(e));
    return;
  }

  e.respondWith(
    caches.open(V).then(async c => {
      const cached = await c.match(e.request, { ignoreSearch: true });
      const net = fetch(e.request)
        .then(res => {
          if (res && (res.ok || res.type === 'opaque')) {
            c.put(e.request, res.clone()).catch(() => {});
          }
          return res;
        })
        .catch(() => null);

      return cached || net || new Response('', { status: 504, statusText: 'Offline' });
    })
  );
});
