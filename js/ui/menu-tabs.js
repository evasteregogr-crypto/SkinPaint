/* menu-tabs.js — главное меню в стиле TikTok: 4 вкладки (Скины / Поиск / Создать / Фоны).
   Грузится ПОСЛЕ extras.js. Существующие узлы меню (#ml,#ms,#nkn,#gsec,#pfsec…) только переносятся
   по вкладкам — их обработчики и id не меняются. История поиска: localStorage sp_nkh; история фонов: sp_gbh. */
try{(()=>{
const $=id=>document.getElementById(id),mn=$('mn');if(!mn||mn.classList.contains('tk'))return;
const LS=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
const E=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const T=m=>{try{toast(m)}catch(e){}};
const sec=id=>{const e=typeof id==='string'?$(id):id;return e&&e.closest('section')};
mn.classList.add('tk');
/* ── панели ── */
const P={};['saved','search','create','bg'].forEach(k=>{P[k]=el('div','tkp');P[k].dataset.p=k});
[$('hp'),mn.querySelector('.hero'),mn.querySelector('.mnav'),sec('ml')].forEach(n=>n&&P.create.appendChild(n));
const sS=sec(mn.querySelector('[data-a=save]')),ms=$('ms');
if(sS){if(ms){const h=sS.querySelector('h4');h?h.after(ms):sS.prepend(ms)}P.saved.appendChild(sS)}
const sN=sec('nkn');if(sN)P.search.appendChild(sN);
/* ── Поиск: история найденных ── */
const nb=$('nkb'),ni=$('nkn');
if(ni)ni.placeholder='Ник игрока';
const nkst=el('div','tkst'),nkh=el('div','tkhd','<b>История поиска <span id="tkn"></span></b>'),clr=el('button','b','Очистить'),grid=el('div','tkgrid');
nkh.appendChild(clr);P.search.append(nkst,nkh,grid);
const NK='sp_nkh';let H=LS(NK)||[];
const persist=()=>{if(LS(NK,H))return;H.forEach((h,i)=>{if(i>=12)delete h.d});if(LS(NK,H))return;H=H.slice(0,20);LS(NK,H)};
const front=im=>{const w=im.width,k=w/64,lg=im.height<w,c=document.createElement('canvas');c.width=16;c.height=32;const g=c.getContext('2d');g.imageSmoothingEnabled=false;
 const p=(sx,sy,sw,sh,dx,dy,m)=>{if(m){g.save();g.translate(dx+sw,dy);g.scale(-1,1);g.drawImage(im,sx*k,sy*k,sw*k,sh*k,0,0,sw,sh);g.restore()}else g.drawImage(im,sx*k,sy*k,sw*k,sh*k,dx,dy,sw,sh)};
 p(8,8,8,8,4,0);p(20,20,8,12,4,8);p(44,20,4,12,0,8);p(lg?44:36,lg?20:52,4,12,12,8,lg);p(4,20,4,12,4,20);p(lg?4:20,lg?20:52,4,12,8,20,lg);p(40,8,8,8,4,0);
 if(!lg){p(20,36,8,12,4,8);p(44,36,4,12,0,8);p(52,52,4,12,12,8);p(4,36,4,12,4,20);p(4,52,4,12,8,20)}
 return c.toDataURL()};
const same=(a,b)=>a.toLowerCase()===b.toLowerCase();
const renderH=hl=>{$('tkn').textContent=H.length?'· '+H.length:'';clr.style.display=H.length?'':'none';
 grid.innerHTML=H.length?H.map(h=>'<div class="tkc'+(hl&&same(h.n,hl)?' new':'')+'" data-n="'+E(h.n)+'"><img src="'+(h.f||'')+'" alt=""><i data-del="'+E(h.n)+'">✕</i><span>'+E(h.n)+'</span></div>').join('')
 :'<div class="tkem">Пока пусто. Введи ник или выбери:</div><div class="tkch">'+['Notch','jeb_','Dinnerbone','Technoblade','Dream'].map(n=>'<button class="b" data-q="'+n+'">'+n+'</button>').join('')+'</div>'};
const add=(n,im)=>{let d,f='';try{f=front(im)}catch(e){}
 try{if(im.width<=256){const c=document.createElement('canvas');c.width=im.width;c.height=im.height;c.getContext('2d').drawImage(im,0,0);d=c.toDataURL()}}catch(e){}
 H=H.filter(x=>!same(x.n,n));H.unshift({n,f,d,ts:Date.now()});H=H.slice(0,60);persist();renderH()};
const ld=u=>new Promise((r,j)=>{const i=new Image();i.crossOrigin='anonymous';i.onload=()=>r(i);i.onerror=j;i.src=u});
/* автосохранение: оборачиваем nickSkin — любой найденный по нику скин попадает в историю */
(function wrap(){if(typeof nickSkin!=='function'||nickSkin.__tk)return typeof nickSkin==='function'?0:setTimeout(wrap,300);
 const o=nickSkin,w=async function(n){const h=window.__nkUse===n&&(H.find(x=>same(x.n,n))||{}).d;window.__nkUse=null;
  if(h){try{return await ld(h)}catch(e){}}
  const im=await o(n);try{add(n,im)}catch(e){}return im};w.__tk=1;window.nickSkin=w})();
if(nb&&ni)nb.addEventListener('click',async e=>{if(window.__nkGo)return;e.stopImmediatePropagation();e.preventDefault();
 const n=ni.value.trim();if(!/^\w{1,16}$/.test(n)){T('Ник: до 16 символов, латиница, цифры, _');return}
 if(typeof nickSkin!=='function'){T('Загрузка…');return}
 nkst.textContent='Ищу «'+n+'»…';
 try{await window.nickSkin(n);nkst.textContent='Найден: '+n+' — нажми на карточку, чтобы открыть';renderH(n)}
 catch(er){nkst.textContent='Не найдено. Проверь ник и интернет'}},true);
grid.onclick=e=>{const d=e.target.closest('[data-del]');if(d){H=H.filter(x=>!same(x.n,d.dataset.del));persist();renderH();return}
 const q=e.target.closest('[data-q]');if(q){ni.value=q.dataset.q;nb.click();return}
 const c=e.target.closest('[data-n]');if(!c)return;window.__nkUse=c.dataset.n;window.__nkGo=1;ni.value=c.dataset.n;nb.click();window.__nkGo=0};
clr.onclick=()=>{H=[];persist();renderH();nkst.textContent=''};
renderH();
/* ── Фоны: градиент / палитра по фото / сохранённые ── */
const seg=el('div','tkseg','<button data-s="g" class="on">Градиент</button><button data-s="p">Палитра</button><button data-s="h">Сохранённые<span id="tkbn"></span></button>');
const sub={g:el('div','tks on'),p:el('div','tks'),h:el('div','tks')};
const gs=$('gsec'),pf=$('pfsec');
if(gs){gs.classList.add('open');sub.g.appendChild(gs)}
if(pf)sub.p.appendChild(pf);
const sv=el('div','r','<button class="b on" id="tkbs">★ Сохранить фон</button>');if(gs)gs.appendChild(sv);
const bgrid=el('div','tkgrid');sub.h.appendChild(bgrid);
P.bg.append(seg,sub.g,sub.p,sub.h);
seg.onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;seg.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));Object.keys(sub).forEach(k=>sub[k].classList.toggle('on',k===b.dataset.s))};
const BK='sp_gbh';let BH=LS(BK)||[];
const css=d=>{try{return window.SPGBG.css(d)}catch(e){return 'linear-gradient(180deg,'+d.c.join(',')+')'}};
const renderB=()=>{$('tkbn').textContent=BH.length?' · '+BH.length:'';
 bgrid.innerHTML=BH.length?BH.map((d,i)=>'<div class="tkc bg" data-i="'+i+'" style="background:'+css(d)+'"><i data-bdel="'+i+'">✕</i><span>Фон '+(BH.length-i)+'</span></div>').join(''):'<div class="tkem">Пока пусто. Создай фон во вкладке «Градиент» — он сохранится сюда.</div>'};
window.spBgAdd=d=>{if(!d||!d.c)return;const k=JSON.stringify([d.c,d.m||'smooth',d.dir||'b']);BH=BH.filter(x=>JSON.stringify([x.c,x.m||'smooth',x.dir||'b'])!==k);BH.unshift({c:d.c.slice(),m:d.m||'smooth',dir:d.dir||'b'});BH=BH.slice(0,60);LS(BK,BH);renderB()};
$('tkbs').onclick=()=>{if(!window.SPGBG){T('Загрузка…');return}spBgAdd(SPGBG.cur());T('Фон сохранён во вкладку «Сохранённые»')};
bgrid.onclick=e=>{const x=e.target.closest('[data-bdel]');if(x){BH.splice(+x.dataset.bdel,1);LS(BK,BH);renderB();return}
 const c=e.target.closest('[data-i]');if(!c||!window.SPGBG)return;SPGBG.apply(BH[+c.dataset.i]);T('Фон применён');const b=mn.querySelector('[data-a=close]');if(b)b.click()};
renderB();
/* ── шапка и нижняя панель ── */
const top=el('div','',''),bar=el('nav','','');top.id='tktop';bar.id='tkbar';
top.innerHTML='<b id="tktt"></b><button class="b on" id="tkx">Продолжить ›</button>';
const TABS=[['saved','▤','Скины'],['search','⌕','Поиск'],['create','＋','Создать'],['bg','◐','Фоны']];
bar.innerHTML=TABS.map(t=>'<button data-t="'+t[0]+'"'+(t[0]==='create'?' class="mid"':'')+'><b>'+t[1]+'</b>'+t[2]+'</button>').join('');
mn.prepend(top);mn.append(P.saved,P.search,P.create,P.bg,bar);
const setTab=k=>{mn.dataset.tab=k;Object.keys(P).forEach(n=>P[n].classList.toggle('on',n===k));bar.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.t===k));
 $('tktt').textContent=(TABS.find(t=>t[0]===k)||[])[2]==='Создать'?'':({saved:'Сохранённые скины',search:'Поиск игрока',bg:'Фоны'})[k]||'';mn.scrollTop=0};
bar.onclick=e=>{const b=e.target.closest('[data-t]');if(b)setTab(b.dataset.t)};
$('tkx').onclick=()=>{const b=mn.querySelector('[data-a=close]');if(b)b.click()};
const hl=$('hnl');if(hl)hl.addEventListener('click',()=>setTab('saved'));
let was=mn.style.display==='block';
new MutationObserver(()=>{const on=mn.style.display==='block';if(on&&!was)setTab('create');was=on}).observe(mn,{attributes:true,attributeFilter:['style']});
setTab('create');
})();
}catch(e){console.error("menu-tabs.js",e)}
