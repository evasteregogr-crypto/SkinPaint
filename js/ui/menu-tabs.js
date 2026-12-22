/* menu-tabs.js — вкладки главного меню: Сохранённые / Ник / Создать / Градиент. Грузится после extras.js */
try{(()=>{
const $=id=>document.getElementById(id);
const mn=$('mn'),ms=$('ms'),nk=$('nkn'),ml=$('ml'),gs=$('gsec'),pf=$('pfsec'),hero=mn&&mn.querySelector('.hero');
if(!mn||!ms||!nk||!ml||!gs||!pf||!hero||$('mnt'))return;
const T=m=>{try{toast(m)}catch(e){}};
const jr=k=>{try{const a=JSON.parse(localStorage.getItem(k)||'[]');return Array.isArray(a)?a:[]}catch(e){return[]}};
const jw=(k,a,n)=>{try{localStorage.setItem(k,JSON.stringify(a.slice(0,n)))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const mk=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};

const sv=$('svb'),savedSec=(sv||ms).closest('section'),modelSec=ml.closest('section');
let nickSec=nk.closest('section');
if(!savedSec||!modelSec||!nickSec)return;
if(nickSec===savedSec){const s=mk('section',0,'<h4>Найти скин</h4>');s.appendChild(nk.closest('.r'));nickSec=s}
if(sv&&ms.closest('#skd'))sv.replaceWith(ms);

/* ник: история найденных */
const hist=mk('section',0,'<h4>Найденные скины</h4><div class="sl" id="nkl"></div>');
/* градиент: подвкладки */
const seg=mk('div','mtseg','<button type="button" data-s="g" class="on">Градиент</button><button type="button" data-s="p">Палитра</button><button type="button" data-s="h">Сохранённые</button>');
const sub={g:mk('div','mts on'),p:mk('div','mts'),h:mk('div','mts')};
const saveRow=mk('div','r','<button class="b on" type="button" id="bgsv">★ Сохранить фон</button>');
const bgl=mk('div',0);bgl.id='bgl';
gs.classList.add('open');const gh=gs.querySelector('h4');if(gh)gh.tabIndex=-1;
sub.g.append(gs,saveRow);sub.p.appendChild(pf);sub.h.appendChild(bgl);
seg.onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;seg.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));Object.keys(sub).forEach(k=>sub[k].classList.toggle('on',k===b.dataset.s))};

/* блок «Фоторежим» под «Создать» → js/ui/photo-mode.js (просмотр скина в 3D без рисования) */
const photoSec=mk('section',0,'<h4>Фоторежим</h4><div class="fh">Просмотр скина в 3D без редактирования: обычная и слим-модель, загрузка файла скина</div>');
const phb=mk('button','b','Открыть фоторежим'),phs=mk('div','fh');phb.type='button';phb.id='phb';phs.id='phs';photoSec.append(phb,phs);
const csb=mk('button','b','Конструктор скинов');csb.type='button';csb.id='csb';csb.onclick=()=>window.spCons.open();photoSec.append(csb);
const ldJs=src=>new Promise(r=>{const e=document.createElement('script');e.src=src+'?t='+Date.now();e.onload=()=>r(1);e.onerror=()=>r(0);document.head.appendChild(e)});
phb.onclick=async()=>{phs.textContent='';
 try{
  if(!window.SP_PHOTO||!window.spPhoto||window.spPhoto.err&&/данных/.test(window.spPhoto.err)){
   if(!window.SP_PHOTO)await ldJs('js/data/photo-models.js');
   if(window.SP_PHOTO&&(!window.spPhoto||window.spPhoto.err))await ldJs('js/ui/photo-mode.js')}
  if(!window.SP_PHOTO){phs.textContent='Не загрузился файл js/data/photo-models.js — проверь, что он лежит в папке js/data/';return}
  if(!window.spPhoto){phs.textContent='Не загрузился файл js/ui/photo-mode.js';return}
  window.spPhoto.open();
  if(window.spPhoto.err)phs.textContent=window.spPhoto.err;
 }catch(e){phs.textContent='Ошибка: '+(e&&e.message||e)}};

const accSec=mk('section');accSec.id='acc';
const mktSec=mk('section');mktSec.id='mkt';
const TABS=[['Сохранённые',[savedSec]],['Ник',[nickSec,hist]],['Создать',[modelSec,photoSec]],['Градиент',[seg,sub.g,sub.p,sub.h]],['Рынок',[mktSec]],['Профиль',[accSec]]];
const DEF=2,bar=mk('div'),box=mk('div'),btns=[],panes=[];
bar.id='mnt';box.id='mnp';bar.setAttribute('role','tablist');
TABS.forEach(([n,els],i)=>{const b=mk('button','mt',n);b.type='button';b.setAttribute('role','tab');b.onclick=()=>go(i);bar.appendChild(b);btns.push(b);
 const d=mk('div','mtp');els.forEach(e=>d.appendChild(e));box.appendChild(d);panes.push(d)});
hero.after(bar);bar.after(box);
let cur=DEF;
const go=i=>{if(i<0||i>=TABS.length)return;cur=i;btns.forEach((b,k)=>{b.classList.toggle('on',k===i);b.setAttribute('aria-selected',k===i)});panes.forEach((p,k)=>p.classList.toggle('on',k===i))};
go(DEF);
let was=mn.style.display==='block';
new MutationObserver(()=>{const on=mn.style.display==='block';if(on&&!was)go(DEF);was=on}).observe(mn,{attributes:true,attributeFilter:['style']});

let sx=0,sy=0,sk=false;
box.addEventListener('touchstart',e=>{const t=e.touches[0];sk=!!e.target.closest('input,select,textarea,canvas,#gp,#ms');sx=t.clientX;sy=t.clientY},{passive:true});
box.addEventListener('touchend',e=>{if(sk)return;const t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;if(Math.abs(dx)>70&&Math.abs(dy)<40)go(cur+(dx<0?1:-1))},{passive:true});

/* история ников (sp_found) */
const list=$('nkl'),NK='sp_found';
const drawN=()=>{const a=jr(NK);list.innerHTML=a.length?a.map((x,i)=>'<div class="it" data-i="'+i+'">'+(/^data:image\/png/.test(x.f||'')?'<img src="'+x.f+'" alt="">':'')+'<span>'+esc(x.n)+'</span><i data-x="1">✕</i></div>').join(''):'<div class="fh">Пока пусто</div>'};
list.addEventListener('click',e=>{const r=e.target.closest('.it');if(!r)return;const i=+r.dataset.i,a=jr(NK);if(e.target.closest('[data-x]')){a.splice(i,1);jw(NK,a,30);drawN();return}const x=a[i];if(!x)return;nk.value=x.n;$('nkb').click()});
const addN=n=>{let f='';try{const s=flat(),k=s.width/64,c=document.createElement('canvas');c.width=c.height=32;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(s,8*k,8*k,8*k,8*k,0,0,32,32);g.drawImage(s,40*k,8*k,8*k,8*k,0,0,32,32);f=c.toDataURL()}catch(e){}
 const a=jr(NK).filter(x=>String(x.n).toLowerCase()!==n.toLowerCase());a.unshift({n,f,t:Date.now()});jw(NK,a,30);drawN()};
let pend=null;
$('nkb').addEventListener('click',()=>{const n=nk.value.trim();pend=/^\w{1,16}$/.test(n)?n:null});
const ts=$('ts');if(ts)new MutationObserver(()=>{if(!pend)return;if((ts.textContent||'').indexOf('Скин '+pend)===0){const n=pend;pend=null;addN(n)}}).observe(ts,{childList:true,characterData:true,subtree:true});
drawN();

/* сохранённые фоны (sp_gbh): API window.spBgAdd для extras.js */
const BK='sp_gbh',okc=d=>d&&Array.isArray(d.c)&&d.c.length&&d.c.every(h=>/^#[0-9a-f]{3,8}$/i.test(h));
const bcss=d=>{try{return window.SPGBG.css(d)}catch(e){return 'linear-gradient(180deg,'+d.c.join(',')+')'}};
const key=d=>JSON.stringify([d.c,d.m||'smooth',d.dir||'b']);
const drawB=()=>{const a=jr(BK).filter(okc);bgl.innerHTML=a.length?a.map((d,i)=>'<div class="bc" data-i="'+i+'" style="background:'+bcss(d)+'"><i data-x="1">✕</i></div>').join(''):'<div class="fh">Пока пусто. Создай фон во вкладке «Градиент».</div>'};
window.spBgAdd=d=>{if(!okc(d))return;const n={c:d.c.slice(),m:d.m||'smooth',dir:d.dir||'b'},a=jr(BK).filter(x=>okc(x)&&key(x)!==key(n));a.unshift(n);jw(BK,a,60);drawB()};
$('bgsv').onclick=()=>{if(!window.SPGBG){T('Загрузка…');return}window.spBgAdd(window.SPGBG.cur());T('Фон сохранён')};
bgl.addEventListener('click',e=>{const c=e.target.closest('.bc');if(!c)return;const i=+c.dataset.i,a=jr(BK).filter(okc);if(e.target.closest('[data-x]')){a.splice(i,1);jw(BK,a,60);drawB();return}if(!a[i]||!window.SPGBG)return;window.SPGBG.apply(a[i]);T('Фон применён');const b=mn.querySelector('[data-a=close]');if(b)b.click()});
drawB();
})()}catch(e){console.error('menu-tabs.js',e)}

/* стартовый экран: открыть меню при запуске, когда ядро готово */
try{(()=>{let n=0;(function auto(){const b=document.getElementById('mnb'),mn=document.getElementById('mn');
if(b&&mn&&b.onclick&&typeof kvGet==='function'){Promise.all([kvGet('lib'),kvGet('mods')]).then(()=>{if(mn.style.display!=='block')b.click()}).catch(()=>{});return}
if(n++<240)setTimeout(auto,250)})()})()}catch(e){console.error('menu-tabs.js start',e)}
