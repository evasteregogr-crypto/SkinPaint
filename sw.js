const V='sp-v32',PRE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(PRE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim()))});
const isPage=u=>{const p=new URL(u).pathname;return p.endsWith('/')||p.endsWith('/index.html')};
async function page(e){const c=await caches.open(V),old=await c.match(e.request,{ignoreSearch:true});
 try{const x=await Promise.race([fetch(e.request,{cache:'no-store'}),new Promise((_,j)=>setTimeout(j,4000))]);
  if(x&&x.ok){const nt=await x.clone().text(),ot=old?await old.clone().text():null;await c.put(e.request,x.clone());
   if(ot!==null&&nt!==ot&&e.request.mode!=='navigate')(await self.clients.matchAll()).forEach(k=>k.postMessage({t:'upd'}));return x}}catch(_){}
 return old||fetch(e.request)}
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 if(isPage(e.request.url)){e.respondWith(page(e));return}
 e.respondWith(caches.open(V).then(async c=>{const r=await c.match(e.request,{ignoreSearch:true});const n=fetch(e.request).then(x=>{if(x&&(x.ok||x.type==='opaque'))c.put(e.request,x.clone());return x}).catch(()=>r);return r||n}))});
