// ВАЖНО: при любом изменении файлов в css/ или js/ увеличивай номер версии (sp-v41, sp-v42 ...),
// тогда пользователи получат обновление и увидят сообщение «обновлено».
const V = 'sp-v41';
const PRE = [
  './',
  'index.html',
  'manifest.webmanifest',
  'icon-192.png',
  'icon-512.png',
  'apple-touch-icon.png',
  'css/01-base.css',
  'css/02-theme-colors.css',
  'css/03-ui-scale.css',
  'css/04-main-menu.css',
  'css/05-selection-bar.css',
  'css/06-touch-feedback.css',
  'css/07-dialog-new.css',
  'css/08-number-input.css',
  'css/09-dialog-save.css',
  'css/10-list-previews.css',
  'css/11-menu-rows.css',
  'css/12-menu-ranges.css',
  'css/13-side-panels.css',
  'css/14-move-parts-style.css',
  'css/15-compact-body-parts.css',
  'css/16-added-controls-native-style.css',
  'css/17-move-parts-tool-placement.css',
  'css/18-move-parts-polish.css',
  'css/19-fx-sheet.css',
  'css/20-blockbench-menu-theme.css',
  'css/21-skin-import-presets-style.css',
  'css/22-skinpaint-professional-ui.css',
  'css/23-body-part-uv-overlay-style.css',
  'css/24-color-wheel.css',
  'css/25-fx-panel.css',
  'css/26-polish.css',
  'css/27-declutter-full-mode.css',
  'css/28-visual-finish.css',
  'css/29-raw-edges.css',
  'css/30-polish-pack.css',
  'css/31-ergo-pack.css',
  'css/32-ergo-pack2.css',
  'css/33-saved-drawer.css',
  'css/34-tidy-pack.css',
  'css/35-swap-pack.css',
  'css/36-bolt-pack.css',
  'css/37-mn-redesign.css',
  'css/38-multi-workspace-style.css',
  'css/39-mp-compact.css',
  'css/40-bb-editor-theme.css',
  'css/41-ergo-layout.css',
  'css/42-micro-details.css',
  'css/43-ui-scale-layout.css',
  'css/44-themes-css.css',
  'css/45-b1-style.css',
  'css/46-b2-style.css',
  'css/47-b3-style.css',
  'css/48-b5-style.css',
  'css/49-calm-style.css',
  'css/50-fix1-style.css',
  'css/51-bb2-style.css',
  'css/52-bb3-style.css',
  'css/53-s2-style.css',
  'css/54-s3-style.css',
  'css/55-fix3-style.css',
  'css/56-fix-ref.css',
  'css/57-gesture-settings.css',
  'css/58-fix-light.css',
  'css/59-fix-ring.css',
  'css/60-fix-shades.css',
  'css/61-cur-ring.css',
  'css/62-floor-style.css',
  'css/63-floor-style2.css',
  'js/core/app.js',
  'js/core/loader-three-and-hints.js',
  'js/core/splash-hide.js',
  'js/modules/02-gest-core.js',
  'js/modules/04-color-wheel.js',
  'js/modules/05-fx-init.js',
  'js/modules/06-fx2-timeline-video-backup.js',
  'js/modules/07-touch-polish.js',
  'js/modules/08-toolbar-overflow.js',
  'js/modules/09-ergonomics-misc.js',
  'js/modules/10-polish-pack-js.js',
  'js/modules/11-ergo-pack-js.js',
  'js/modules/12-ergo-pack2-js.js',
  'js/modules/13-saved-drawer-js.js',
  'js/modules/14-tidy-pack-js.js',
  'js/modules/15-ib-fit-js.js',
  'js/modules/16-swap-pack-js.js',
  'js/modules/17-bolt-pack-js.js',
  'js/modules/18-mn-redesign-js.js',
  'js/modules/19-double-tap-zoom.js',
  'js/modules/20-multi-workspace-js.js',
  'js/modules/21-live-3d-preview.js',
  'js/modules/22-move-secondary-buttons.js',
  'js/modules/23-micro-details-js.js',
  'js/modules/24-ui-scale-layout-js.js',
  'js/modules/25-themes-js.js',
  'js/modules/26-b1-js.js',
  'js/modules/27-b2-js.js',
  'js/modules/28-b3-js.js',
  'js/modules/29-b4-js.js',
  'js/modules/30-b5-js.js',
  'js/modules/31-fix1-js.js',
  'js/modules/32-fix2-js.js',
  'js/modules/33-bb2-js.js',
  'js/modules/34-s1-js.js',
  'js/modules/35-s2-js.js',
  'js/modules/36-s3-js.js',
  'js/modules/37-fix3-js.js',
  'js/modules/38-qc-js.js',
  'js/modules/39-gest-ui.js',
  'js/modules/40-cur-ring-js.js',
  'js/modules/41-floor-js.js',
  'js/modules/42-tod-js.js',
  'js/modules/43-gradbg-js.js'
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
