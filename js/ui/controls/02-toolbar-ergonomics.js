/* == from 08-toolbar-overflow == */
try{
(function init8(){
try{tool;$('tb');$('mnb');$('ly')}catch(e){return setTimeout(init8,250)}
const tb=$('tb');if(!tb.querySelector('.hq')||!tb.querySelector('.gb'))return setTimeout(init8,250);
const S1=(n)=>'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+n+'</svg>';
const DOTS=S1('<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>'),UP=S1('<path d="M6 15l6-6 6 6"/>');
// 1. Редкие инструменты прячутся за кнопкой «⋯» (активный всегда виден)
['shape','sel','bevel','blur','wand','stamp','noise','light'].forEach(t=>{const b=tb.querySelector('[data-t='+t+']');if(b)(b.closest('.tw,.hqw')||b).classList.add('sec')});
let cm=true;try{cm=localStorage.getItem('sp_more')!=='0'}catch(e){}
const mb=document.createElement('button');mb.className='b';mb.id='tmore';
const ap=()=>{tb.classList.toggle('cm',cm);mb.classList.toggle('open',!cm);mb.innerHTML=cm?DOTS:UP;mb.title=mb.ariaLabel=cm?'Больше инструментов':'Свернуть инструменты'};
mb.onclick=()=>{cm=!cm;try{localStorage.setItem('sp_more',cm?'1':'0')}catch(e){}ap()};
const sh=$('sh');sh?sh.after(mb):tb.appendChild(mb);ap();
// 2. Верхняя строка: редкие кнопки переехали в меню «⋯» (функции и обработчики те же)
const pm=document.createElement('div');pm.id='vpm';document.body.appendChild(pm);
['zb','olb','rfb','im'].forEach(id=>{const b=$(id);if(!b)return;const l=document.createElement('span');l.className='lbl';l.textContent=b.title;b.appendChild(l);pm.appendChild(b.closest('.hqw')||b)});
const vb=document.createElement('button');vb.className='b ic';vb.id='vmb';vb.title=vb.ariaLabel='Ещё';vb.innerHTML=DOTS;const ly=$('ly');(ly.closest('.hqw')||ly).after(vb);
vb.onclick=()=>{if(pm.classList.toggle('on')){const r=vb.getBoundingClientRect(),ph=pm.offsetHeight||240;pm.style.top=(r.bottom+6+ph>innerHeight-8?Math.max(8,r.top-ph-6):r.bottom+6)+'px';pm.style.left=Math.max(8,Math.min(r.left,innerWidth-pm.offsetWidth-8))+'px'}};
pm.addEventListener('click',()=>setTimeout(()=>pm.classList.remove('on'),0));
document.addEventListener('pointerdown',e=>{if(pm.classList.contains('on')&&!e.target.closest('#vpm,#vmb'))pm.classList.remove('on')},true);
// 3. Подсказка «?» по долгому нажатию на любую кнопку инструмента
let lt=0,lh=0,sx=0,sy=0;
document.addEventListener('pointerdown',e=>{const b=e.target.closest('.tw>.b:not(.gb),.hqw>.b');if(!b||e.target.closest('#vpm'))return;const q=b.parentElement.querySelector('.hq');if(!q)return;sx=e.clientX;sy=e.clientY;lt=setTimeout(()=>{q.click();lh=1},550)},true);
document.addEventListener('pointermove',e=>{if(lt&&Math.hypot(e.clientX-sx,e.clientY-sy)>10){clearTimeout(lt);lt=0}},true);
['pointerup','pointercancel'].forEach(ev=>document.addEventListener(ev,()=>{clearTimeout(lt);lt=0;setTimeout(()=>{lh=0},400)},true));
document.addEventListener('click',e=>{if(lh){lh=0;e.stopImmediatePropagation();e.preventDefault()}},true);
})();
}catch(e){console.error("08-toolbar-overflow.js",e)}

/* == from 09-ergonomics-misc == */
try{
(function init9(){
try{tool;$('tp');closeTS;kvSet;flat;layerData;layers;curM}catch(e){return setTimeout(init9,300)}
// :active на iPhone работает только при touch-слушателе
document.addEventListener('touchstart',()=>{},{passive:true});
// Esc закрывает меню «⋯» и панель настроек инструмента
addEventListener('keydown',e=>{if(e.key!=='Escape')return;const m=$('vpm');if(m)m.classList.remove('on');if($('tp').style.display==='flex')closeTS()});
// iOS может выгрузить приложение при сворачивании: сохраняем сразу, не ждём паузу автосохранения
const flush=()=>{try{clearTimeout(at);kvSet('auto',{m:curM,d:flat().toDataURL(),L:layers.length>1?layerData():undefined})}catch(e){}};
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')flush()});
addEventListener('pagehide',flush);
})();
}catch(e){console.error("09-ergonomics-misc.js",e)}

/* == from 10-polish-pack-js == */
try{
(()=>{
const ed=t=>t&&/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName);
// без зума щипком и двойным тапом (iOS)
['gesturestart','gesturechange','gestureend'].forEach(n=>document.addEventListener(n,e=>{if(!window.__pz)e.preventDefault()},{passive:false}));
let lt=0;document.addEventListener('touchend',e=>{const n=Date.now();if(!window.__pz&&n-lt<320&&!ed(e.target)&&!e.target.closest('button,.b,.sw,label,a,summary,[role=button],#vs i,.it,.lr,.tr'))e.preventDefault();lt=n},{passive:false});
// без контекстного меню на холсте и картинках
document.addEventListener('contextmenu',e=>{if(!ed(e.target))e.preventDefault()});
// экран не гаснет, пока рисуешь
let wl=null;const lock=async()=>{try{if('wakeLock' in navigator&&document.visibilityState==='visible'&&!wl){wl=await navigator.wakeLock.request('screen');wl.addEventListener('release',()=>{wl=null})}}catch(e){}};
document.addEventListener('visibilitychange',lock);addEventListener('pointerdown',lock,{once:true,passive:true});lock();
// тост о потере/возврате сети (PWA работает офлайн)
const ts=document.getElementById('ts'),tt=m=>{if(!ts)return;ts.textContent=m;ts.classList.add('on');clearTimeout(tt.t);tt.t=setTimeout(()=>ts.classList.remove('on'),1800)};
addEventListener('offline',()=>tt('Офлайн: всё работает'));addEventListener('online',()=>tt('Сеть появилась'));
// защита от случайного закрытия вкладки на десктопе во время рисования
let dirty=false;addEventListener('pointerup',()=>{dirty=true},{passive:true});
})();
}catch(e){console.error("10-polish-pack-js.js",e)}

/* == from 11-ergo-pack-js == */
try{
(()=>{
if(window.__skinpaintErgoPack)return;window.__skinpaintErgoPack=true;
const $=id=>document.getElementById(id),st=$('stage');if(!st)return;
const clk=sel=>{const b=typeof sel==='string'?document.querySelector(sel):sel;if(b&&!b.disabled)b.click()};
const toast=m=>{const t=$('ts');if(!t)return;t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),1100)};
const key=k=>document.dispatchEvent(new KeyboardEvent('keydown',{key:k,bubbles:true}));
// панель быстрых действий в зоне большого пальца
const d=document.createElement('div');d.id='qd';
d.innerHTML='<span id="qh" title="Перетащи (двойной тап — на место)">⠿</span><button class="b q2" id="qsm" aria-label="Кисть меньше">−</button><button class="b q2" id="qsp" aria-label="Кисть больше">+</button><i></i><button class="b" id="qpe" aria-label="Кисть или ластик">✎</button><i></i><button class="b q2" id="qx" aria-label="Скрыть панель">✕</button><i></i><button class="b" id="qun" aria-label="Отменить">↶</button><button class="b" id="qrd" aria-label="Повторить">↷</button>';
st.appendChild(d);
const n=document.createElement('div');n.id='qn';n.setAttribute('aria-live','polite');n.setAttribute('aria-label','Текущий инструмент');st.appendChild(n);
const on=(id,f)=>$(id).addEventListener('click',f);
const hold=(id,f)=>{const b=$(id);let t,iv;const stop=()=>{clearTimeout(t);clearInterval(iv)};b.addEventListener('pointerdown',e=>{e.preventDefault();f();stop();t=setTimeout(()=>{iv=setInterval(f,90)},380)});['pointerup','pointercancel','pointerleave'].forEach(n=>b.addEventListener(n,stop))};
hold('qsm',()=>key('['));hold('qsp',()=>key(']'));hold('qun',()=>clk('#un'));hold('qrd',()=>clk('#rd'));
on('qpe',()=>{const cur=document.querySelector('#tb [data-t].on');clk(cur&&cur.dataset.t==='pen'?'[data-t=erase]':'[data-t=pen]')});
// состояние: имя инструмента, значок, доступность undo/redo
const sync=()=>{const c=document.querySelector('#tb [data-t].on');n.textContent=c?(c.getAttribute('aria-label')||c.title||'').replace(/\s*\(.\)$/,''):'';
$('qpe').textContent=c&&c.dataset.t==='erase'?'⌫':'✎';
$('qun').disabled=!!($('un')&&$('un').disabled);$('qrd').disabled=!!($('rd')&&$('rd').disabled)};
const mo=new MutationObserver(sync);
['tb','un','rd'].forEach(i=>{const e=$(i);if(e)mo.observe(e,{attributes:true,subtree:true,attributeFilter:['class','disabled']})});sync();

// Горячие клавиши обрабатываются основным редактором: здесь намеренно нет второго обработчика.
})();
}catch(e){console.error("11-ergo-pack-js.js",e)}

/* == from 12-ergo-pack2-js == */
try{
(()=>{
if(window.__skinpaintErgoPack2)return;window.__skinpaintErgoPack2=true;
const $=id=>document.getElementById(id),st=$('stage'),qd=$('qd');if(!st||!qd)return;
const K=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},W=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
// не мешать панели быстрых действий во время рисования
const dr=e=>{if(e.target.closest&&e.target.closest('canvas'))st.classList.add('drw')},un=()=>st.classList.remove('drw');
st.addEventListener('pointerdown',dr,{passive:true,capture:true});['pointerup','pointercancel'].forEach(n=>addEventListener(n,un,{passive:true}));
// перетаскиваемая панель быстрых действий с прилипанием к краю
const place=(fx,fy)=>{const r=st.getBoundingClientRect(),w=qd.offsetWidth,h=qd.offsetHeight;qd.style.right='auto';qd.style.bottom='auto';
qd.style.left=cl(fx*r.width,6,r.width-w-6)+'px';qd.style.top=cl(fy*r.height,6,r.height-h-6)+'px'};
const rst=()=>{qd.style.left=qd.style.top='';qd.style.right=qd.style.bottom='';W('qdpos',null)};
let p=K('qdpos');if(p)place(p.x,p.y);
const h=$('qh');let d=null;
h.addEventListener('pointerdown',e=>{e.preventDefault();h.setPointerCapture(e.pointerId);const r=qd.getBoundingClientRect();d={dx:e.clientX-r.left,dy:e.clientY-r.top}});
h.addEventListener('pointermove',e=>{if(!d)return;const r=st.getBoundingClientRect();place((e.clientX-d.dx-r.left)/r.width,(e.clientY-d.dy-r.top)/r.height)});
h.addEventListener('pointerup',()=>{if(!d)return;d=null;const r=st.getBoundingClientRect(),q=qd.getBoundingClientRect(),w=r.width;
const left=(q.left-r.left)+q.width/2<w/2;const fx=(left?6:w-q.width-6)/w;place(fx,(q.top-r.top)/r.height);W('qdpos',{x:fx,y:(q.top-r.top)/r.height})});
h.addEventListener('dblclick',rst);
addEventListener('resize',()=>{const p=K('qdpos');if(p)place(p.x,p.y)});
// двигаемые панели (кроме верхней строки и цветов): за заголовок
const mv=(id,hs,key)=>{const el=$(id);if(!el)return;const hd=el.querySelector(hs);if(!hd)return;let o=K(key)||{x:0,y:0},s=null;
const ap=()=>{el.style.translate=o.x+'px '+o.y+'px'};ap();
hd.addEventListener('pointerdown',e=>{if(e.target.closest('button,input'))return;hd.setPointerCapture(e.pointerId);s={x:e.clientX-o.x,y:e.clientY-o.y}});
hd.addEventListener('pointermove',e=>{if(!s)return;o={x:e.clientX-s.x,y:e.clientY-s.y};ap();const r=el.getBoundingClientRect();
o.x+=r.left<0?-r.left:Math.min(0,innerWidth-r.right);o.y+=r.top<0?-r.top:Math.min(0,innerHeight-r.bottom);ap()});
hd.addEventListener('pointerup',()=>{if(s){s=null;W(key,o)}});hd.addEventListener('dblclick',()=>{o={x:0,y:0};ap();W(key,null)})};
mv('ol','b','mv_ol');mv('movePartsPanel','.mp-head','mv_mp');
})();
}catch(e){console.error("12-ergo-pack2-js.js",e)}
