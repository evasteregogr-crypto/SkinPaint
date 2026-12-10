const V = 'sp-v39';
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
      .then(c => Promise.all(PRE.map(u =>
        fetch(new Request(u, { cache: 'reload' })).then(r => r.ok && c.put(u, r)).catch(() => {})
      )))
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

// Любая страница: навигация, адрес с / на конце, без расширения или index.html
const isPage = r => {
  if (r.mode === 'navigate' || r.destination === 'document') return true;
  const p = new URL(r.url).pathname;
  return p.endsWith('/') || p.endsWith('/index.html');
};

async function notifyUpdate() {
  const list = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
  list.forEach(k => k.postMessage({ t: 'upd' }));
}

// Ключ кэша один и тот же для любого адреса страницы (без ?параметров)
const keyOf = r => {
  const u = new URL(r.url);
  u.search = '';
  u.hash = '';
  return u.href;
};

async function save(c, e, res, servedOld) {
  const key = keyOf(e.request);
  const old = await c.match(key);
  const ot = old ? await old.clone().text() : null;
  const nt = await res.clone().text();
  await c.put(key, res.clone());
  // Сообщаем об обновлении только если пользователю показали старую версию
  if (servedOld && ot !== null && nt !== ot) await notifyUpdate();
}

async function page(e) {
  const c = await caches.open(V);
  const key = keyOf(e.request);
  const old = await c.match(key);

  const net = fetch(e.request.url, { cache: 'no-cache' }).then(r => {
    if (!r || !r.ok) throw 0;
    return r;
  });

  let timedOut = false;
  const timer = new Promise(res => setTimeout(() => { timedOut = true; res(null); }, 4000));

  try {
    const x = await Promise.race([net, timer]);
    if (x) {
      // Проверка из самой страницы (не загрузка): если версия изменилась, сообщаем
      if (e.request.mode !== 'navigate') await save(c, e, x, true);
      else await c.put(key, x.clone());
      return x;
    }
  } catch (_) {}

  // Сеть медленная или недоступна: отдаём старое, но дожидаемся новой версии
  if (old) {
    e.waitUntil(
      net.then(r => save(c, e, r, true)).catch(() => {})
    );
    return old;
  }
  return net.catch(() => fetch(e.request));
}

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;

  if (isPage(e.request)) {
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
