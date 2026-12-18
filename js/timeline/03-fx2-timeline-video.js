/* == from 06-fx2-timeline-video-backup == */
try{
(function init6(){try{toast;flat;commit;R;pivot;dlf;$('fxb')}catch(e){return setTimeout(init6,200)}
const F=window.FX2={},mt=()=>['video/mp4','video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'].find(t=>window.MediaRecorder&&MediaRecorder.isTypeSupported(t));
const cp2=()=>{const c=document.createElement('canvas');c.width=S.width;c.height=S.height;c.getContext('2d').drawImage(flat(),0,0);return c};
let tl=[],lt=0,bf=null;const c0=window.commit;
window.commit=function(){const n=hist.length,r=c0.apply(this,arguments);if(hist.length>n&&Date.now()-lt>300){lt=Date.now();tl.push(cp2());if(tl.length>400)tl=tl.filter((_,i)=>i%2==0||i==tl.length-1)}return r};
F.resetTimeline=()=>{tl=[cp2()];lt=Date.now()};
F.exportTimeline=()=>tl.slice(0,400).map(c=>{try{return c.toDataURL('image/webp',.82)}catch(e){return c.toDataURL()}});
F.importTimeline=arr=>{const src=Array.isArray(arr)?arr.slice(0,400):[];Promise.all(src.map(u=>new Promise(resolve=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=im.naturalWidth||S.width;c.height=im.naturalHeight||S.height;c.getContext('2d').drawImage(im,0,0);resolve(c)};im.onerror=()=>resolve(null);im.src=u}))).then(a=>{tl=a.filter(Boolean);if(!tl.length)tl=[cp2()];lt=Date.now()})};

async function rec(w,h,fr,fps,name){const m=mt();if(!m){toast('Запись видео не поддерживается');return}const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.imageSmoothingEnabled=false;const mr=new MediaRecorder(c.captureStream(fps),{mimeType:m}),ch=[];mr.ondataavailable=e=>e.data.size&&ch.push(e.data);const end=new Promise(r=>mr.onstop=r);window.__rec=1;mr.start(250);
 for(let i=0;i<fr;i++){await F.draw(g,i,w,h);await new Promise(r=>setTimeout(r,1000/fps))}mr.stop();await end;window.__rec=0;F.show(new Blob(ch,{type:m.split(';')[0]}),name+(m.includes('mp4')?'.mp4':'.webm'))}
F.show=(bl,fn)=>{const u=URL.createObjectURL(bl),o=document.createElement('div');o.className='md';o.style.cssText='display:flex;z-index:40';o.innerHTML='<div class="pc"><b>Видео</b><video controls autoplay loop muted playsinline style="width:100%;max-height:60vh;border-radius:12px;background:#000"></video><div class="r"><button class="b" data-a="x">Закрыть</button><button class="b" data-a="sh">Поделиться</button><button class="b on" data-a="dl">Скачать</button></div></div>';
 o.onclick=e=>{const a=e.target.closest('[data-a]');if(!a)return;const k=a.dataset.a;if(k==='dl')dlf(fn,u);else if(k==='sh'){const f=new File([bl],fn,{type:bl.type});if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f]}).catch(()=>{});else{toast('Поделиться недоступно — скачиваю');dlf(fn,u)}}else{o.remove();setTimeout(()=>URL.revokeObjectURL(u),500)}};document.body.appendChild(o);if(en)tr(o);const v=o.querySelector('video'),er=document.createElement('div');er.style.cssText='display:none;font-size:12px;opacity:.7';er.textContent='Браузер не может показать это видео. Нажми «Скачать» и открой файл в Фото или Файлах.';v.after(er);v.onerror=()=>{v.style.display='none';er.style.display='block'};v.src=u;v.load();const p=v.play();if(p&&p.catch)p.catch(()=>{})};
F.tl=dur=>{if(tl.length<2){toast('Нарисуй что-нибудь: кадров пока мало');return}toast('Запись тайм-лапса…');const fps=12,n=Math.round((dur||10)*fps),k=n-fps,sel=Array.from({length:k},(_,i)=>tl[Math.round(i*(tl.length-1)/Math.max(1,k-1))]),fin=cp2(),sc=Math.max(1,Math.floor(512/S.width)),w=S.width*sc,h=S.height*sc;F.draw=async(g,i)=>{drawBG(g,w,h);g.drawImage(i>=k?fin:sel[i],0,0,w,h)};rec(w,h,n,fps,'skinpaint-timelapse')};
F.vid=()=>{const d=R.domElement,w=360,h=Math.round(d.height*360/d.width),oy=pivot.rotation.y;anim=null;cam.position.copy(cp);toast('Запись видео…');F.draw=async(g,i)=>{pivot.rotation.y=oy+i/120*Math.PI*2;R.render(scene,cam);drawBG(g,w,h);g.drawImage(d,0,0,w,h)};rec(w,h,120,30,'skinpaint-spin').then(()=>{pivot.rotation.y=oy;setPose(pose);req()})};
F.mem=()=>{bf=cp2();toast('Версия «до» запомнена')};
F.ba=()=>{if(!bf){toast('Сначала запомни «до»');return}const d=R.domElement,o=document.createElement('div');o.className='md';o.style.cssText='display:flex;z-index:40';
 o.innerHTML='<div class="pc"><b>До / После</b><canvas style="width:100%;max-height:60vh;object-fit:contain;border-radius:12px"></canvas><input type="range" min="0" max="100" value="50" style="width:100%"><div class="r"><button class="b on">Закрыть</button></div></div>';
 const cv=o.querySelector('canvas'),g=cv.getContext('2d'),sl=o.querySelector('input'),w=cv.width=d.width,h=cv.height=d.height,A=document.createElement('canvas'),B=document.createElement('canvas');A.width=B.width=w;A.height=B.height=h;
 const walk=jt.length>=6,oy=pivot.rotation.y;let raf=0,ok=1;if(walk){anim='walk';loop()}else anim=null;
 const fr=()=>{if(!ok)return;if(!walk)pivot.rotation.y+=.02;cam.position.copy(cp);const keep=tex.image;
  tex.image=bf;tex.needsUpdate=true;R.render(scene,cam);A.getContext('2d').clearRect(0,0,w,h);A.getContext('2d').drawImage(d,0,0,w,h);
  flat();tex.image=S;tex.needsUpdate=true;R.render(scene,cam);B.getContext('2d').clearRect(0,0,w,h);B.getContext('2d').drawImage(d,0,0,w,h);
  drawBG(g,w,h);const x=Math.round(w*sl.value/100);g.drawImage(A,0,0,x,h,0,0,x,h);g.drawImage(B,x,0,w-x,h,x,0,w-x,h);
  g.fillStyle='#fff';g.fillRect(x-1,0,2,h);g.font=Math.round(h/18)+'px sans-serif';g.fillStyle='#fff';g.shadowColor='#000';g.shadowBlur=4;g.fillText(en?'Before':'До',8,h/14);g.textAlign='right';g.fillText(en?'After':'После',w-8,h/14);g.textAlign='left';g.shadowBlur=0;
  raf=requestAnimationFrame(fr)};
 o.querySelector('button').onclick=()=>{ok=0;cancelAnimationFrame(raf);anim=null;pivot.rotation.y=oy;tex.image=S;tex.needsUpdate=true;setPose(pose);req();o.remove()};
 document.body.appendChild(o);fr()};
F.tl2=()=>{
 const sl=(id,a)=>'<select id="'+id+'" class="b" style="width:100%">'+a.map((t,i)=>'<option value="'+i+'">'+t+'</option>').join('')+'</select>',o=document.createElement('div');o.className='md';o.style.cssText='display:flex;z-index:40';
 o.innerHTML='<div class="pc"><b>Тайм-лапс</b><div>Длительность</div>'+sl('tdu',[])+'<div>Режим</div>'+sl('tm',['2D','3D','Только вращение'])+'<div id="t3" style="display:none"><div>Освещение</div>'+sl('tlt',['Обычное','Закат','Ночь','Неон','Студия'])+'<div>Анимация</div>'+sl('tan',['Нет','Ходьба','Бег','Махать'])+'<label id="tsl" style="display:block;margin:8px 0"><input type="checkbox" id="tsp"> Вращать</label><div id="tcm" style="display:none"><div>Время оборота</div>'+sl('trv',['4 с','8 с','12 с','20 с','30 с'])+'<div>Камера</div>'+sl('tcam',['По центру','Снизу вверх','Сверху вниз'])+'</div></div><div class="r"><button class="b" data-a="x">Отмена</button><button class="b on" data-a="go">Записать</button></div></div>';
 const q=i=>o.querySelector('#'+i),LB=s=>s<60?s+' с':s===60?'1 мин':s===90?'1,5 мин':'2 мин',fillDu=()=>{const v=+q('tdu').value||10,L=q('tm').value==='2'?[1,2,3,5,10,15,20,30,60,90,120]:[5,10,15,20,30,60,90,120];q('tdu').innerHTML=L.map(x=>'<option value="'+x+'">'+LB(x)+'</option>').join('');q('tdu').value=L.includes(v)?v:10;if(en)tr(q('tdu'))},sync=()=>{const m=q('tm').value;q('t3').style.display=m!=='0'?'block':'none';q('tcm').style.display=(m==='2'||q('tsp').checked)?'block':'none';q('tsl').style.display=m==='2'?'none':'block'};q('tm').onchange=()=>{sync();fillDu()};q('tsp').onchange=sync;q('trv').value='1';fillDu();
 o.onclick=e=>{const a=e.target.closest('[data-a]');if(!a)return;if(a.dataset.a==='x'){o.remove();return}
  if(q('tm').value!=='2'&&tl.length<2){toast('Нарисуй что-нибудь: кадров пока мало');return}const md=q('tm').value,m3=md!=='0',lt=+q('tlt').value,an=['',walkN,'run','wave'][+q('tan').value],sp=md==='2'||q('tsp').checked,cm=+q('tcam').value,rv=[4,8,12,20,30][+q('trv').value];const du=+q('tdu').value;o.remove();if(!m3){F.tl(du);return}
  const n=du*12,k=md==='2'?0:n-12,sel=Array.from({length:k},(_,i)=>tl[Math.round(i*(tl.length-1)/Math.max(1,k-1))]),fin=cp2(),d=R.domElement,w=360,h=Math.round(d.height*360/d.width),oy=pivot.rotation.y,camPos=cam.position.clone(),camQuat=cam.quaternion.clone(),camUp=cam.up.clone();
  const LP=[0,[0xffb27a,.35,0xff8a3d,1,0x6a5acd,.35],[0x3a4a8a,.35,0x8fb4ff,.55,0x223366,.3],[0x301040,.4,0xff2bd6,.9,0x20e0ff,.9],[0xffffff,.7,0xffffff,.9,0xffffff,.5]],ls=[amb,L1,L2],sv=ls.map(l=>[l.color.getHex(),l.intensity]);
  if(LP[lt])ls.forEach((l,j)=>{l.color.setHex(LP[lt][j*2]);l.intensity=LP[lt][j*2+1]});
  const ox=pivot.rotation.x;pivot.rotation.set(0,0,0);pivot.updateMatrixWorld(true);const bx=new THREE.Box3().setFromObject(pivot),tp=bx.max.y,bt=bx.min.y,HH=tp-bt;pivot.rotation.set(ox,oy,0);const CP=[[0,0,95],[0,bt-HH*.08,85],[0,tp+HH*.6,85]][cm],TG=[[0,0,0],[0,tp-HH/8,0],[0,tp-HH*.45,0]][cm];if(an&&jt.length>=6){anim=an;loop()}else anim=null;toast('Запись…');
  F.draw=async(g,i)=>{tex.image=i<k?sel[i]:fin;tex.needsUpdate=true;if(sp)pivot.rotation.y=oy+i/12*Math.PI*2/rv;if(sp){cam.position.set(...CP);cam.lookAt(...TG)}else{cam.position.copy(camPos);cam.quaternion.copy(camQuat);cam.up.copy(camUp)}R.render(scene,cam);drawBG(g,w,h);g.drawImage(d,0,0,w,h);tex.image=S;tex.needsUpdate=true};
  Promise.resolve(rec(w,h,n,12,'skinpaint-timelapse')).finally(()=>{anim=null;pivot.rotation.y=oy;cam.position.copy(camPos);cam.quaternion.copy(camQuat);cam.up.copy(camUp);cam.updateMatrixWorld(true);ls.forEach((l,j)=>{l.color.setHex(sv[j][0]);l.intensity=sv[j][1]});tex.image=S;setPose(pose);req()})};
 document.body.appendChild(o);if(en)tr(o)};
const KV=['lib','auto','mods'];let hdl=null,last='',fsa=!!window.showSaveFilePicker;try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
async function pack(){const kv={};for(const k of KV){const v=await kvGet(k);if(v!==undefined)kv[k]=v}const ls={};try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith('sp_'))ls[k]=localStorage.getItem(k)}}catch(e){}return JSON.stringify({app:'skinpaint',v:1,t:Date.now(),kv,ls})}
async function wr(h,t){const w=await h.createWritable();await w.write(t);await w.close()}
async function tick(force){if(!hdl)return;try{if(await hdl.queryPermission({mode:'readwrite'})!=='granted')return;const t=await pack();const key=t.replace(/"t":\d+,/,'');if(!force&&key===last)return;await wr(hdl,t);last=key}catch(e){}}
setInterval(tick,20000);addEventListener('visibilitychange',()=>{if(document.hidden)tick()});
kvGet('bkh').then(h=>{if(!h)return;hdl=h;addEventListener('pointerdown',async()=>{try{if(await h.queryPermission({mode:'readwrite'})==='prompt')await h.requestPermission({mode:'readwrite'});tick()}catch(e){}},{once:true})});
F.bk=async()=>{const t=await pack(),nm='skinpaint-backup.json';
 if(fsa){try{hdl=await showSaveFilePicker({suggestedName:nm,types:[{description:'Story E. Skin',accept:{'application/json':['.json']}}]});await kvSet('bkh',hdl);await wr(hdl,t);last=t.replace(/"t":\d+,/,'');toast('Автокопия включена: файл обновляется сам');return}catch(e){if(e&&e.name==='AbortError')return}}
 const bl=new Blob([t],{type:'application/json'}),f=new File([bl],nm,{type:'application/json'});
 if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});return}catch(e){if(e&&e.name==='AbortError')return}}dlf(nm,URL.createObjectURL(bl));toast('Копия скачана — сохрани файл в надёжное место')};
F.rs=()=>{const i=document.createElement('input');i.type='file';i.accept='.json,application/json';i.onchange=async()=>{const f=i.files[0];if(!f)return;try{const j=JSON.parse(await f.text());if(j.app!=='skinpaint')throw 0;if(!confirm('Заменить текущие сохранения и пресеты данными из копии?'))return;for(const k in j.kv)await kvSet(k,j.kv[k]);for(const k in j.ls)localStorage.setItem(k,j.ls[k]);toast('Восстановлено, перезагрузка…');setTimeout(()=>location.reload(),900)}catch(e){toast('Это не копия Story E. Skin')}};i.click()};
if('serviceWorker' in navigator){let dn=0,had=!!navigator.serviceWorker.controller;addEventListener('pointerdown',()=>dn=1,true);addEventListener('pointerup',()=>dn=0,true);addEventListener('pointercancel',()=>dn=0,true);
 const go=()=>{if(dn||window.__rec||document.querySelector('.md[style*="flex"]')){setTimeout(go,4000);return}try{autoSave()}catch(e){}toast('Доступно обновление — обновляю…');setTimeout(()=>location.reload(),1500)};let u=0;const upd=()=>{if(u)return;u=1;go()};
 navigator.serviceWorker.addEventListener('message',e=>{if(e.data&&e.data.t==='upd')upd()});navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had)upd()});
 const chk=()=>{if(!navigator.onLine)return;navigator.serviceWorker.getRegistration().then(r=>r&&r.update()).catch(()=>{});fetch('index.html',{cache:'no-store'}).catch(()=>{})};
 setInterval(chk,600000);addEventListener('online',chk);document.addEventListener('visibilitychange',()=>{if(!document.hidden)chk()});setTimeout(chk,5000)}
{const st=document.createElement('style');st.textContent='.cps{-webkit-appearance:none;appearance:none;width:100%;height:14px;border-radius:7px;margin:8px 0;display:block}.cps::-webkit-slider-thumb{-webkit-appearance:none;width:22px;height:22px;border-radius:50%;background:#fff;box-shadow:0 0 0 2px rgba(0,0,0,.4)}.cps::-moz-range-thumb{width:22px;height:22px;border-radius:50%;background:#fff;border:0;box-shadow:0 0 0 2px rgba(0,0,0,.4)}#cph .sg{display:grid;grid-template-columns:repeat(8,1fr);gap:6px}#cph .sg i{aspect-ratio:1;border-radius:8px;box-shadow:inset 0 0 0 1px rgba(128,128,128,.35)}#cph .tl{display:flex;gap:4px;margin-bottom:8px;overflow-x:auto}#cph .tl .b{flex:none;padding:6px 10px}';document.head.appendChild(st);
const v=$('vr'),c=$('c');if(v&&c){c.style.display='none';
 const dot=document.createElement('button');dot.style.cssText='flex:none;width:30px;height:30px;padding:0;border:0;border-radius:50%;align-self:center;margin:4px 0 2px;box-shadow:inset 0 0 0 1px rgba(128,128,128,.4);background:'+c.value;dot.title='Цвет';dot.setAttribute('aria-label','Выбор цвета');v.appendChild(dot);const syncDot=()=>{dot.style.background=c.value};syncDot();addEventListener('spcolorchange',syncDot);c.addEventListener('input',syncDot);c.addEventListener('change',syncDot);
 const h2r=window.spHsv2rgb,
 r2h=(r,g,b)=>{r/=255;g/=255;b/=255;const m=Math.max(r,g,b),d=m-Math.min(r,g,b),h=d?m===r?((g-b)/d+6)%6:m===g?(b-r)/d+2:(r-g)/d+4:0;return[h*60,m?d/m:0,m]},
 r2l=(r,g,b)=>{const[h]=r2h(r,g,b);r/=255;g/=255;b/=255;const M=Math.max(r,g,b),m=Math.min(r,g,b),l=(M+m)/2,d=M-m;return[h,d?d/(1-Math.abs(2*l-1)):0,l]},
 l2r=(h,s,l)=>{const a=s*Math.min(l,1-l),f=n=>{const k=(n+h/30)%12;return Math.round(255*(l-a*Math.max(-1,Math.min(k-3,9-k,1))))};return[f(0),f(8),f(4)]},
 hex=a=>'#'+a.map(x=>x.toString(16).padStart(2,'0')).join(''),rgb=h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]},
 SW=['#000000','#1d1d21','#474f52','#9d9d97','#f9fffe','#b02e26','#f9801d','#fed83d','#80c71f','#5e7c16','#3ab3da','#169c9c','#3c44aa','#8932b8','#c74ebd','#f38baa','#835432','#a1887f','#e0ac82','#f5cba7','#8d5a3b','#4a2f1b','#2b1b0e','#ffd7b5','#7fb238','#ffeb3b','#ff5722','#9c27b0','#2196f3','#00bcd4','#4caf50','#795548'];
 let H=0,S=1,V=1,md=0,T=null;try{md=+localStorage.getItem('sp_cpm')||0}catch(e){}
 const sl=(id,l,mx,bg)=>`<div style="font-size:11px;opacity:.7">${l}</div><input class="cps" id="${id}" type="range" min="0" max="${mx}" value="0" style="background:${bg}">`;
 const P=document.createElement('div');P.id='cph';P.style.cssText='display:none;position:fixed;left:50%;transform:translateX(-50%);bottom:calc(58px*var(--u,1) + env(safe-area-inset-bottom,0px));width:min(calc(100% - 16px),340px);max-height:72vh;overflow-y:auto;box-sizing:border-box;z-index:30;background:var(--card);border:1px solid var(--bd);border-radius:16px;padding:10px;box-shadow:0 4px 20px rgba(0,0,0,.25)';
 const GR='linear-gradient(90deg,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00)',BK='linear-gradient(90deg,#000,#fff)';
 P.innerHTML=`<div class="tl">${['Круг','Квадрат','RGB','HSL','Образцы'].map((t,i)=>`<button class="b" data-m="${i}">${t}</button>`).join('')}</div>
<div data-v="0"><canvas id="cw" width="200" height="200" style="width:min(100%,220px);display:block;margin:0 auto;touch-action:none"></canvas></div>
<div data-v="1"><canvas id="cq" width="200" height="120" style="width:100%;height:130px;border-radius:10px;touch-action:none;display:block"></canvas>${sl('cqh','Оттенок',360,GR)}</div>
<div data-v="2">${sl('cr','R',255,'linear-gradient(90deg,#000,#f00)')}${sl('cg','G',255,'linear-gradient(90deg,#000,#0f0)')}${sl('cb','B',255,'linear-gradient(90deg,#000,#00f)')}</div>
<div data-v="3">${sl('ch','H',360,GR)}${sl('cs','S',100,BK)}${sl('cl','L',100,BK)}</div>
<div data-v="4" class="sg">${SW.map(h=>`<i data-h="${h}" style="background:${h}"></i>`).join('')}</div>
<div style="display:flex;gap:8px;align-items:center;margin-top:10px"><i id="cpv" style="flex:none;width:32px;height:32px;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(128,128,128,.4)"></i><input id="cpx" class="b" style="flex:1;min-width:0;text-align:center;font-family:monospace" maxlength="7"><button class="b" id="cpc" title="Скопировать код цвета" aria-label="Скопировать код цвета" style="flex:none;padding:8px 10px"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg></button><button class="b" id="cpp" title="Вставить код цвета из буфера" aria-label="Вставить код цвета из буфера" style="flex:none;padding:8px 10px"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9z"/><path d="M9 12h6M9 16h4"/></svg></button><button class="b on" id="cpo">Готово</button></div>`;
 const q=i=>P.querySelector('#'+i),w=q('cw'),gw=w.getContext('2d'),sq=q('cq'),gq=sq.getContext('2d'),hx=q('cpx'),pv=q('cpv');
 const K=Math.min(3,Math.max(2,Math.ceil(window.devicePixelRatio||2)));w.width=w.height=200*K;sq.width=200*K;sq.height=120*K;let ring=null;
 const mkRing=()=>{const n=200*K,c=document.createElement('canvas');c.width=c.height=n;const g=c.getContext('2d'),im=g.createImageData(n,n),d=im.data,ro=100*K,ri=76*K,m=n/2;
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const dx=x+.5-m,dy=y+.5-m,r=Math.hypot(dx,dy),al=Math.max(0,Math.min(1,Math.min(ro-r,r-ri)+.5));if(al<=0)continue;const c3=h2r((Math.atan2(dy,dx)*180/Math.PI+360)%360,1,1),o=(y*n+x)*4;d[o]=c3[0];d[o+1]=c3[1];d[o+2]=c3[2];d[o+3]=Math.round(al*255)}
  g.putImageData(im,0,0);return c};
 const rr=(g,x,y,w2,h2,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w2,y,x+w2,y+h2,r);g.arcTo(x+w2,y+h2,x,y+h2,r);g.arcTo(x,y+h2,x,y,r);g.arcTo(x,y,x+w2,y,r);g.closePath()};
 const dw=()=>{const n=200*K,hs=52,x0=100-hs,y0=100-hs,sz=2*hs;if(!ring)ring=mkRing();
 gw.setTransform(1,0,0,1,0,0);gw.clearRect(0,0,n,n);gw.drawImage(ring,0,0);gw.setTransform(K,0,0,K,0,0);
 gw.save();rr(gw,x0,y0,sz,sz,6);gw.clip();gw.fillStyle='hsl('+H+',100%,50%)';gw.fillRect(x0,y0,sz,sz);
 let l=gw.createLinearGradient(x0,0,x0+sz,0);l.addColorStop(0,'#fff');l.addColorStop(1,'rgba(255,255,255,0)');gw.fillStyle=l;gw.fillRect(x0,y0,sz,sz);
 l=gw.createLinearGradient(0,y0,0,y0+sz);l.addColorStop(0,'rgba(0,0,0,0)');l.addColorStop(1,'#000');gw.fillStyle=l;gw.fillRect(x0,y0,sz,sz);gw.restore();
 const a=H*Math.PI/180,mk=(x,y)=>{gw.beginPath();gw.arc(x,y,7,0,7);gw.lineWidth=2;gw.strokeStyle='#fff';gw.stroke();gw.beginPath();gw.arc(x,y,8.5,0,7);gw.lineWidth=1;gw.strokeStyle='#0008';gw.stroke()};
 mk(100+Math.cos(a)*88,100+Math.sin(a)*88);mk(x0+S*sz,y0+(1-V)*sz);gw.setTransform(1,0,0,1,0,0)},
 dq=()=>{const W=200,h=120;gq.setTransform(K,0,0,K,0,0);gq.clearRect(0,0,W,h);gq.fillStyle='hsl('+H+',100%,50%)';gq.fillRect(0,0,W,h);let l=gq.createLinearGradient(0,0,W,0);l.addColorStop(0,'#fff');l.addColorStop(1,'rgba(255,255,255,0)');gq.fillStyle=l;gq.fillRect(0,0,W,h);l=gq.createLinearGradient(0,0,0,h);l.addColorStop(0,'rgba(0,0,0,0)');l.addColorStop(1,'#000');gq.fillStyle=l;gq.fillRect(0,0,W,h);gq.beginPath();gq.arc(S*W,(1-V)*h,6,0,7);gq.lineWidth=2;gq.strokeStyle='#fff';gq.stroke();gq.beginPath();gq.arc(S*W,(1-V)*h,7.5,0,7);gq.lineWidth=1;gq.strokeStyle='#0008';gq.stroke();gq.setTransform(1,0,0,1,0,0)},
 vw=(id,x)=>{q(id).value=Math.round(x)},
 show=()=>{P.querySelectorAll('[data-v]').forEach(e=>e.style.display=+e.dataset.v===md?(md===4?'grid':'block'):'none');P.querySelectorAll('[data-m]').forEach(e=>e.classList.toggle('on',+e.dataset.m===md));
  if(md===0)dw();if(md===1){vw('cqh',H);dq()}if(md===2){const a=h2r(H,S,V);vw('cr',a[0]);vw('cg',a[1]);vw('cb',a[2])}if(md===3){const a=h2r(H,S,V),l=r2l(...a);vw('ch',l[0]);vw('cs',l[1]*100);vw('cl',l[2]*100)}},
 ap=()=>{const t=hex(h2r(H,S,V));hx.value=t;pv.style.background=t;if(T){T.value=t;T.dispatchEvent(new Event('input',{bubbles:true}))}else setColor(t);show()},
 fr=t=>{[H,S,V]=r2h(...rgb(t))};
 P.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{md=+b.dataset.m;try{localStorage.setItem('sp_cpm',md)}catch(e){}show()});
 const drag=(el,f)=>{el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);el.dn=1;f(e)};el.onpointermove=e=>{if(el.dn)f(e)};el.onpointerup=el.onpointercancel=()=>{el.dn=0}};
 let wm=0;const wf=(e,st)=>{const r=w.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*200-100,y=(e.clientY-r.top)/r.height*200-100;if(st)wm=Math.abs(x)<=56&&Math.abs(y)<=56?2:Math.hypot(x,y)>=70?1:0;if(wm===1)H=(Math.atan2(y,x)*180/Math.PI+360)%360;else if(wm===2){S=Math.min(1,Math.max(0,(x+52)/104));V=1-Math.min(1,Math.max(0,(y+52)/104))}else return;ap()};
 w.onpointerdown=e=>{w.setPointerCapture(e.pointerId);w.dn=1;wf(e,1)};w.onpointermove=e=>{if(w.dn)wf(e,0)};w.onpointerup=w.onpointercancel=()=>{w.dn=0};
 drag(sq,e=>{const r=sq.getBoundingClientRect();S=Math.min(1,Math.max(0,(e.clientX-r.left)/r.width));V=1-Math.min(1,Math.max(0,(e.clientY-r.top)/r.height));ap()});
 q('cqh').oninput=e=>{H=+e.target.value;ap()};
 const rg=()=>{[H,S,V]=r2h(+q('cr').value,+q('cg').value,+q('cb').value);ap()};['cr','cg','cb'].forEach(i=>q(i).oninput=rg);
 const hl=()=>{[H,S,V]=r2h(...l2r(+q('ch').value,q('cs').value/100,q('cl').value/100));ap()};['ch','cs','cl'].forEach(i=>q(i).oninput=hl);
 P.querySelectorAll('[data-h]').forEach(e=>e.onclick=()=>{fr(e.dataset.h);ap()});
 hx.oninput=()=>{let v=(hx.value||'').trim().replace(/^#/,'');if(/^[0-9a-f]{3}$/i.test(v))v=v.replace(/./g,c=>c+c);if(/^[0-9a-f]{6}$/i.test(v)){const t='#'+v.toLowerCase();fr(t);pv.style.background=t;if(T){T.value=t;T.dispatchEvent(new Event('input',{bubbles:true}))}else setColor(t);show()}};
 q('cpo').onclick=()=>{if(T){T.dispatchEvent(new Event('change',{bubbles:true}));T=null}P.style.display='none'};
 dot.onclick=()=>{if(P.style.display==='block'&&!T){P.style.display='none';return}if(T){T.dispatchEvent(new Event('change',{bubbles:true}));T=null}P.style.zIndex='30';fr(c.value);hx.value=c.value;pv.style.background=c.value;P.style.display='block';show();if(en)tr(P)};
 window.__cpOpen=t=>{if(T&&T!==t)T.dispatchEvent(new Event('change',{bubbles:true}));T=t;const v=/^#[0-9a-f]{6}$/i.test(t.value)?t.value:'#000000';fr(v);hx.value=v;pv.style.background=v;P.style.zIndex='80';P.style.display='block';show();if(en)tr(P)};
  /* кнопка «скопировать» рядом с кодом цвета */
  /* кнопка «вставить» — берёт код цвета из буфера обмена */
  q('cpp').onclick=async()=>{let t='';try{t=await navigator.clipboard.readText()}catch(e){toast('Нет доступа к буферу — вставь код в поле вручную');return}
   const m=String(t).match(/#?\b([0-9a-f]{6}|[0-9a-f]{3})\b/i);if(!m){toast('В буфере нет кода цвета');return}
   hx.value='#'+m[1].toLowerCase();hx.oninput();toast('Вставлено '+hx.value)};
  q('cpc').onclick=()=>{const h=(hx.value||'').trim();if(!/^#?[0-9a-f]{6}$/i.test(h)){toast('Нет цвета для копирования');return}const t=h[0]==='#'?h:'#'+h,ok=()=>toast('Скопировано '+t),
   fb=()=>{const x=document.createElement('textarea');x.value=t;x.style.cssText='position:fixed;left:-99px;top:0;opacity:0';document.body.appendChild(x);x.select();x.setSelectionRange(0,9);let r=false;try{r=document.execCommand('copy')}catch(e){}x.remove();r?ok():toast('Не удалось скопировать')};
   if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok,fb);else fb()};
  document.body.appendChild(P)}}
{const im=new Image();im.style.cssText='position:fixed;left:0;top:0;width:1px;height:1px;opacity:0;pointer-events:none';document.body.appendChild(im);
 const stl=document.createElement('style');document.head.appendChild(stl);let bp='',url='';try{bp=localStorage.getItem('sp_bgp')||''}catch(e){}
 
 let room=null,roomOn=true;try{roomOn=localStorage.getItem('sp_room')!=='0'}catch(e){}
 const mkRoom=()=>{const S=150,cn=document.createElement('canvas');cn.width=cn.height=256;const t=cn.getContext('2d'),gr=t.createLinearGradient(0,0,256,256);gr.addColorStop(0,'#050505');gr.addColorStop(1,'#3a3a3a');t.fillStyle=gr;t.fillRect(0,0,256,256);t.fillStyle='#000';t.fillRect(2,0,2,256);t.fillRect(0,2,256,2);t.fillStyle='#ff7a00';t.fillRect(0,0,2,256);t.fillRect(0,0,256,2);
  const tx=new THREE.CanvasTexture(cn);tx.wrapS=tx.wrapT=THREE.RepeatWrapping;tx.repeat.set(12,12);tx.anisotropy=4;
  const mats=[0xcccccc,0xcccccc,0x777777,0xffffff,0xcccccc,0xcccccc].map(c=>new THREE.MeshBasicMaterial({map:tx,color:c,side:THREE.BackSide}));
  const ox=pivot.rotation.x,oy=pivot.rotation.y;pivot.rotation.set(0,0,0);pivot.updateMatrixWorld(true);const bt=new THREE.Box3().setFromObject(pivot).min.y;pivot.rotation.set(ox,oy,0);
  const rm0=new THREE.Mesh(new THREE.BoxGeometry(S*2,S*2,S*2),mats);rm0.renderOrder=-10;scene.add(rm0);
  const r0=R.render.bind(R);R.render=function(sc,cm){if(rm0.visible){rm0.rotation.copy(pivot.rotation);const k=Math.max(1,cm.position.length()/(S*.8));rm0.scale.setScalar(k);rm0.position.set(0,bt+S*k,0)}return r0(sc,cm)};room=rm0},
 rm=()=>{const on=bp==='stripes'&&roomOn;if(on&&!room)try{mkRoom()}catch(e){console.error(e)}if(room)room.visible=on};
 const ST='linear-gradient(#ff7a00 1px,transparent 1px) 0 0/32px 32px,linear-gradient(90deg,#ff7a00 1px,transparent 1px) 0 0/32px 32px,linear-gradient(#000 1px,transparent 1px) 1px 1px/32px 32px,linear-gradient(90deg,#000 1px,transparent 1px) 1px 1px/32px 32px,linear-gradient(160deg,#050505,#3a3a3a)';
 const ap=()=>{stl.textContent=bp==='stripes'?'html #stage{background:'+ST+'!important}':bp==='img'&&url?'html #stage{background:url('+url+') center/cover no-repeat,var(--card)!important}':'';if(bp==='img'&&url)im.src=url;rm();try{req()}catch(e){}};
 const setP=p=>{bp=p;try{localStorage.setItem('sp_bgp',p)}catch(e){}ap()};
 const useBlob=b=>{if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(b)};
 if(bp==='img')kvGet('bgimg').then(b=>{if(b){useBlob(b);ap()}else setP('')}).catch(()=>{});else ap();
 window.drawBG=(g,w,h)=>{if(bp==='img'&&im.complete&&im.naturalWidth){g.fillStyle='#000';g.fillRect(0,0,w,h);const k=Math.max(w/im.naturalWidth,h/im.naturalHeight),iw=im.naturalWidth*k,ih=im.naturalHeight*k;g.drawImage(im,(w-iw)/2,(h-ih)/2,iw,ih)}
  else if(bp==='stripes'){const gr=g.createLinearGradient(0,0,w*.35,h);gr.addColorStop(0,'#050505');gr.addColorStop(1,'#3a3a3a');g.fillStyle=gr;g.fillRect(0,0,w,h);const c=Math.max(10,Math.round(w/11)),lw=Math.max(1,w/360);for(let x=0;x<w;x+=c){g.fillStyle='#ff7a00';g.fillRect(x,0,lw,h);g.fillStyle='#000';g.fillRect(x+lw,0,lw,h)}for(let y=0;y<h;y+=c){g.fillStyle='#ff7a00';g.fillRect(0,y,w,lw);g.fillStyle='#000';g.fillRect(0,y+lw,w,lw)}}
  else{g.fillStyle=bgCol();g.fillRect(0,0,w,h)}};
 F.bg=()=>{const o=document.createElement('div');o.className='md';o.style.cssText='display:flex;z-index:40';
  o.innerHTML='<div class="pc"><b>Фон</b><button class="b'+(bp===''?' on':'')+'" data-a="">Обычный фон</button><button class="b'+(bp==='stripes'?' on':'')+'" data-a="stripes">Чёрно-серый, оранжевая сетка</button><button class="b'+(bp==='img'?' on':'')+'" data-a="img">Своя картинка или GIF…</button><div class="r"><button class="b" data-a="x">Закрыть</button></div></div>';
  o.onclick=e=>{const a=e.target.closest('[data-a]');if(!a)return;const k=a.dataset.a;if(k==='x'){o.remove();return}
   if(k==='img'){const i=document.createElement('input');i.type='file';i.accept='image/*';i.onchange=async()=>{const f=i.files[0];if(!f)return;try{await kvSet('bgimg',f)}catch(e){}useBlob(f);setP('img');o.remove();toast('Фон установлен')};i.click();return}
   setP(k);o.remove()};document.body.appendChild(o);if(en)tr(o)}
 const row=$('kbg');if(row){let rb;const mark=()=>{row.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.k===bp));if(rb)rb.classList.toggle('on',roomOn&&bp==='stripes')},
  pick=()=>{const i=document.createElement('input');i.type='file';i.accept='image/*';i.onchange=async()=>{const f=i.files[0];if(!f)return;try{await kvSet('bgimg',f)}catch(e){}useBlob(f);setP('img');mark();toast('Фон установлен')};i.click()};
  [['Обычный',''],['Оранжевая сетка','stripes'],['Картинка / GIF…','img']].forEach(([t,k])=>{const b=document.createElement('button');b.className='b';b.textContent=t;b.dataset.k=k;b.onclick=()=>{if(k==='img')pick();else{setP(k);mark()}};row.appendChild(b)});
  rb=document.createElement('button');rb.className='b';rb.textContent='Объём (комната)';rb.onclick=()=>{roomOn=!roomOn;try{localStorage.setItem('sp_room',roomOn?'1':'0')}catch(e){}rm();req();mark()};row.appendChild(rb);
  mark();$('st').addEventListener('click',mark)}}
const walkN='walk';
const AT=['Голова: 8×8 px. Глаза — по 2 px, между ними 2 px, на 4–5 строке сверху. Рот — 1–2 строки под носом.','Тело: 8×12×4. Руки: 4×12×4 (тонкие — 3 px). Ноги: 4×12×4.','Свет сверху-слева: блик — верх и левый край, тень — низ и правый край.','Внешний слой (шапка, куртка) чуть больше основы. Волосы на основе — 1–2 верхние строки лица.','Не используй чистый чёрный и белый: берите оттенки на 10–15% темнее и светлее.'];
F.an=()=>{const o=document.createElement('div');o.className='md';o.style.cssText='display:flex;z-index:40';o.innerHTML='<div class="pc"><b>Подсказки по анатомии</b>'+AT.map(t=>'<div>• '+t+'</div>').join('')+'<div class="r"><button class="b on">Закрыть</button></div></div>';o.querySelector('button').onclick=()=>o.remove();document.body.appendChild(o);if(en)tr(o)};
const D=window.FX2_DICT;
let en=false;try{en=localStorage.getItem('sp_lang')==='en'}catch(e){}
const orig=new WeakMap(),AT2=['title','aria-label','placeholder'];
function tn(n){if(n.nodeType===3){const t=n.nodeValue.trim();if(!t)return;let o=orig.get(n);if(o===undefined||(D[o.trim()]!==undefined&&!en&&0))o=n.nodeValue;if(!orig.has(n))orig.set(n,n.nodeValue);const src=orig.get(n).trim();if(en&&D[src]!==undefined&&D[t]===undefined&&t!==D[src]||en&&D[t]!==undefined){orig.set(n,n.nodeValue);n.nodeValue=n.nodeValue.replace(t,D[t])}return}
 if(n.nodeType!==1)return;AT2.forEach(a=>{const v=n.getAttribute&&n.getAttribute(a);if(v&&D[v]!==undefined)n.setAttribute(a,D[v])})}
const RV=Object.fromEntries(Object.entries(D).map(([k,v])=>[v,k]));
function tr(root){const w=document.createTreeWalker(root,NodeFilter.SHOW_ALL);let n=w.currentNode;while(n){if(n.nodeType===3){const t=n.nodeValue.trim(),m=en?D[t]:RV[t];if(m!==undefined)n.nodeValue=n.nodeValue.replace(t,m)}else if(n.nodeType===1)AT2.forEach(a=>{const v=n.getAttribute(a),m=v&&(en?D[v]:RV[v]);if(m!==undefined)n.setAttribute(a,m)});n=w.nextNode()}}
let busy=0;const mo=new MutationObserver(()=>{if(busy||!en)return;busy=1;tr(document.body);busy=0});mo.observe(document.body,{childList:true,subtree:true,characterData:true});
F.lg=()=>{en=!en;try{localStorage.setItem('sp_lang',en?'en':'ru')}catch(e){}busy=1;tr(document.body);busy=0;document.documentElement.lang=en?'en':'ru'};
if(en)tr(document.body);
})();
}catch(e){console.error("06-fx2-timeline-video-backup.js",e)}
