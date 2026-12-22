// ВАЖНО: при любом изменении файлов в css/ или js/ увеличивай номер версии (sp-v41, sp-v42 ...),
// тогда пользователи получат обновление и увидят сообщение «обновлено».
const V = 'sp-v100';
const PRE = [
  './',
  'index.html',
  'manifest.webmanifest',
  'icon-192.png',
  'icon-512.png',
  'apple-touch-icon.png',
  'css/base.css',
  'css/layout.css',
  'css/components.css',
  'css/editor.css',
  'css/mobile.css',
  'css/polish.css',
  'js/ui/constructor.js',
  'css/menu-tabs.css',
  'js/core/boot.js',
  'js/core/util.js',
  'js/core/loader-three-and-hints.js',
  'js/core/app.js',
  'js/core/app/fn/01-state.fn.js',
  'js/core/app/fn/02-scene3d.fn.js',
  'js/core/app/fn/03-paint-history.fn.js',
  'js/core/app/fn/04-view-input.fn.js',
  'js/core/app/fn/05-wideslim-import.fn.js',
  'js/core/app/fn/06-settings-poses.fn.js',
  'js/core/app/fn/07-library-export.fn.js',
  'js/core/app/fn/08-loop-newskin.fn.js',
  'js/core/app/fn/09-io-tools.fn.js',
  'js/core/app/fn/10-fx-dialogs.fn.js',
  'js/core/app/01-state.js',
  'js/core/app/02-scene3d.js',
  'js/core/app/03-paint-history.js',
  'js/core/app/04-view-input.js',
  'js/core/app/05-wideslim-import.js',
  'js/core/app/06-settings-poses.js',
  'js/core/app/07-library-export.js',
  'js/core/app/08-loop-newskin.js',
  'js/core/app/09-io-tools.js',
  'js/core/app/10-fx-dialogs.js',
  'js/core/app/11-move-parts.js',
  'js/editor/timeline/00-fx2-dict.js',
  'js/editor/timeline/01-color-wheel.js',
  'js/editor/timeline/02-fx-init.js',
  'js/editor/timeline/03-fx2-timeline-video.js',
  'js/ui/controls/01-touch-polish.js',
  'js/ui/controls/02-toolbar-ergonomics.js',
  'js/ui/controls/03-saved-tidy-fit-swap.js',
  'js/ui/workspace/01-doubletap-multiworkspace.js',
  'js/ui/workspace/02-live-3d-preview.js',
  'js/ui/workspace/03-secondary-microdetails-uiscale.js',
  'js/ui/workspace/04-themes.js',
  'js/editor/tools/01-b1-b2.js',
  'js/editor/tools/02-b3.js',
  'js/editor/tools/03-b4-b5-fixes.js',
  'js/editor/tools/04-s1.js',
  'js/editor/tools/05-s2.js',
  'js/editor/tools/06-s3.js',
  'js/editor/tools/07-fix3-qc.js',
  'js/ui/extras.js',
  'js/data/photo-models.js',
  'js/ui/photo-mode.js',
  'js/ui/menu-tabs.js',
  'css/account.css',
  'js/online/config.js',
  'js/online/account.js',
  'js/online/market.js',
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
  if (new URL(e.request.url).hostname.endsWith('.supabase.co')) return;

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
