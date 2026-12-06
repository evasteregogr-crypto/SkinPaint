const V='sp-v18',PRE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(PRE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.open(V).then(async c=>{const r=await c.match(e.request,{ignoreSearch:true});const n=fetch(e.request).then(x=>{if(x&&(x.ok||x.type==='opaque'))c.put(e.request,x.clone());return x}).catch(()=>r);return r||n}))});
