/* == from 13-saved-drawer-js == */
try{
(()=>{
const mn=document.getElementById('mn'),ms=document.getElementById('ms');if(!mn||!ms)return;
const btn=document.createElement('button');btn.className='b';btn.id='svb';btn.textContent='Сохранённые скины';
ms.replaceWith(btn);
const bd=document.createElement('div');bd.id='skdb';
const sd=document.createElement('div');sd.id='skd';
sd.innerHTML='<div class="sh"><span>Сохранённые скины</span><button class="b" id="skdx" aria-label="Закрыть">✕</button></div>';
sd.appendChild(ms);mn.appendChild(bd);mn.appendChild(sd);
const set=on=>{sd.classList.toggle('on',on);bd.classList.toggle('on',on)};
btn.addEventListener('click',()=>set(true));bd.addEventListener('click',()=>set(false));
document.getElementById('skdx').addEventListener('click',()=>set(false));
const cnt=()=>{const n=ms.querySelectorAll('.it').length;btn.textContent='Сохранённые скины'+(n?' · '+n:'')};
new MutationObserver(cnt).observe(ms,{childList:true});cnt();
const mb=document.getElementById('mnb');if(mb)mb.addEventListener('click',()=>set(false));
addEventListener('keydown',e=>{if(e.key==='Escape'&&sd.classList.contains('on')){set(false);e.stopImmediatePropagation()}},true);
})();
}catch(e){console.error("13-saved-drawer-js.js",e)}

/* == from 14-tidy-pack-js == */
try{
(()=>{
const st=document.getElementById('stage'),qd=document.getElementById('qd');if(!st||!qd)return;
const t=document.createElement('button');t.className='b';t.id='qt';t.textContent='⚡';t.setAttribute('aria-label','Показать панель быстрых действий');st.appendChild(t);
const get=()=>{try{return localStorage.getItem('qdon')!=='0'}catch(e){return true}};
const set=on=>{st.classList.toggle('qon',on);try{localStorage.setItem('qdon',on?'1':'0')}catch(e){}if(on)requestAnimationFrame(()=>dispatchEvent(new Event('resize')))};
set(get());
t.addEventListener('click',()=>set(true));
const qx=document.getElementById('qx');if(qx)qx.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();set(false)});
addEventListener('keydown',e=>{const t=e.target;if(e.ctrlKey||e.metaKey||e.altKey||(t&&(/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)||t.isContentEditable||t.closest&&t.closest('[contenteditable="true"]'))))return;if(e.key.toLowerCase()==='q'){set(!st.classList.contains('qon'))}});
})();
}catch(e){console.error("14-tidy-pack-js.js",e)}

/* == from 15-ib-fit-js == */
try{
(()=>{
const st=document.getElementById('stage'),ib=document.getElementById('ib');if(!st||!ib)return;
const vis=e=>e&&e.offsetParent!==null||e&&getComputedStyle(e).position==='fixed';
// ставим плашку в свободный промежуток между левой и правой панелью
const fit=()=>{const R=st.getBoundingClientRect(),y0=ib.offsetTop,y1=y0+ib.offsetHeight;let lb=6,rb=R.width-6;
['tb','vr','tp','ol'].forEach(id=>{const e=document.getElementById(id);if(!e||getComputedStyle(e).display==='none')return;const r=e.getBoundingClientRect();
if(r.bottom-R.top<y0||r.top-R.top>y1)return;const l=r.left-R.left,rt=r.right-R.left;
if(l+rt<R.width)lb=Math.max(lb,rt+6);else rb=Math.min(rb,l-6)});
const w=Math.max(60,rb-lb);ib.style.transform='none';ib.style.left=lb+'px';ib.style.maxWidth=w+'px'};
const run=()=>requestAnimationFrame(fit);
addEventListener('resize',run);new ResizeObserver(run).observe(st);
const mo=new MutationObserver(run);['tb','vr','tp','ol'].forEach(id=>{const e=document.getElementById(id);if(e)mo.observe(e,{attributes:true,attributeFilter:['style','class']})});
mo.observe(ib,{childList:true,characterData:true,subtree:true});
run();
})();
}catch(e){console.error("15-ib-fit-js.js",e)}

/* == from 16-swap-pack-js == */
try{
(()=>{
const $=id=>document.getElementById(id),vr=$('vr'),vs=$('vs'),cols=$('cols'),vq=$('vq');if(!vr||!vs||!cols||!vq)return;
const btn=document.createElement('button');btn.className='b';btn.id='vsw';btn.textContent='⇅';
btn.title='Поменять местами палитру и оттенки';btn.setAttribute('aria-label','Поменять местами палитру и оттенки');vq.after(btn);
const pm=document.createElement('div');pm.id='pmir';vs.after(pm);
const bs=document.createElement('div');bs.id='bsh';cols.appendChild(bs);
let raf=0;
const sync=()=>{raf=0;
const sw=[...cols.children].filter(n=>n.classList.contains('sw')),sh=[...vs.children];
pm.textContent='';sw.forEach((o,k)=>{const e=document.createElement('div');e.className=o.className+' mir';e.style.cssText=o.style.cssText;e.textContent=o.textContent;
e.addEventListener('click',()=>{const l=[...cols.children].filter(n=>n.classList.contains('sw'));if(l[k])l[k].click()});pm.appendChild(e)});
bs.textContent='';sh.forEach((o,k)=>{const e=document.createElement('i');e.className=o.className;e.style.cssText=o.style.cssText;
e.addEventListener('click',()=>{if(vs.children[k])vs.children[k].click()});bs.appendChild(e)})};
const q=()=>{if(!raf)raf=requestAnimationFrame(sync)};
new MutationObserver(m=>{if(m.some(x=>!(x.target.closest&&x.target.closest('#bsh'))))q()}).observe(cols,{childList:true,attributes:true,subtree:true,attributeFilter:['class','style']});
new MutationObserver(q).observe(vs,{childList:true,attributes:true,subtree:true,attributeFilter:['class','style']});
const set=on=>{document.body.classList.toggle('vsw',on);try{localStorage.setItem('vswap',on?'1':'0')}catch(e){}};
btn.addEventListener('click',()=>set(!document.body.classList.contains('vsw')));
let v=null;try{v=localStorage.getItem('vswap')}catch(e){}set(v==='1');sync();
/* стрелки ▲▼: выбор соседнего оттенка (или цвета палитры, если они поменяны местами) без нажатия на сам цвет */
const up=$('vup'),dn=$('vdn');
if(up&&dn){const step=d=>{const sv=document.body.classList.contains('vsw'),L=[...(sv?pm:vs).children];if(!L.length)return;
let i=L.findIndex(e=>e.classList.contains('on'));i=i<0?(d>0?0:L.length-1):Math.max(0,Math.min(L.length-1,i+d));L[i].click();
requestAnimationFrame(()=>requestAnimationFrame(()=>{const e=(sv?pm:vs).querySelector('.on');if(e&&e.scrollIntoView)e.scrollIntoView({block:'nearest',inline:'nearest'})}))};
up.addEventListener('click',()=>step(-1));dn.addEventListener('click',()=>step(1))}
/* панель не налезает на другие верхние/нижние окна: ограничиваем её высоту/ширину свободным местом */
const stg=$('stage');
if(stg){const OB=['qd','ol','tp','movePartsPanel','sb','ib','bbStat','hint'];let fr=0;
const fit=()=>{fr=0;const hz=vr.classList.contains('hz');vr.style.maxHeight='';vr.style.maxWidth='';
const R=stg.getBoundingClientRect(),r=vr.getBoundingClientRect();if(!r.width)return;let lo=R.top+6,hi=R.bottom-6,lf=R.left+6,rt=R.right-6;
OB.forEach(id=>{const e=$(id);if(!e||e===vr)return;const cs=getComputedStyle(e);if(cs.display==='none'||cs.visibility==='hidden')return;const o=e.getBoundingClientRect();if(!o.width||!o.height)return;
if(hz){if(o.bottom<=r.top||o.top>=r.bottom)return;if(o.right<=r.left)lf=Math.max(lf,o.right+6);else if(o.left>=r.right)rt=Math.min(rt,o.left-6)}
else{if(o.right<=r.left||o.left>=r.right)return;if(o.bottom<=r.top)lo=Math.max(lo,o.bottom+6);else if(o.top>=r.bottom)hi=Math.min(hi,o.top-6)}});
if(hz){const w=Math.max(120,rt-Math.max(lf,r.left));if(w<r.width)vr.style.maxWidth=w+'px'}
else{const h=Math.max(120,hi-Math.max(lo,r.top));if(h<r.height)vr.style.maxHeight=h+'px'}};
const run=()=>{if(!fr)fr=requestAnimationFrame(fit)};
addEventListener('resize',run);new ResizeObserver(run).observe(stg);
const mo=new MutationObserver(run);OB.forEach(id=>{const e=$(id);if(e)mo.observe(e,{attributes:true,attributeFilter:['style','class']})});
mo.observe(vr,{attributes:true,attributeFilter:['class']});mo.observe(vs,{childList:true});addEventListener('pointerup',run);run()}
})();
}catch(e){console.error("16-swap-pack-js.js",e)}

/* == from 17-bolt-pack-js == */
try{
(()=>{
const $=id=>document.getElementById(id),st=$('stage'),qt=$('qt'),qx=$('qx'),ly=$('ly'),un=$('un');if(!st||!qt||!qx||!(ly||un))return;
const b=document.createElement('button');b.className='b ic';b.id='qbt';b.title='Быстрые действия';b.setAttribute('aria-label','Быстрые действия');
b.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 4.5 13.5H11L10 22l8.5-11.5H12L13 2z"/></svg>';
($('st')?$('st').before(b):(ly||un.previousElementSibling).after(b));
const sync=()=>b.classList.toggle('on',st.classList.contains('qon'));
b.addEventListener('click',()=>{st.classList.contains('qon')?qx.click():qt.click()});
new MutationObserver(sync).observe(st,{attributes:true,attributeFilter:['class']});sync();
})();
}catch(e){console.error("17-bolt-pack-js.js",e)}

/* == from 18-mn-redesign-js == */
try{
(()=>{const nk=document.getElementById('nkn'),row=nk&&nk.closest('.r'),sec=row&&row.closest('section');
if(sec){const n=document.createElement('section'),t=document.createElement('h4');t.textContent='Найти скин';n.appendChild(t);n.appendChild(row);sec.before(n)}
const g=document.getElementById('gsec');if(!g)return;const h=g.querySelector('h4');if(!h)return;
h.setAttribute('role','button');h.tabIndex=0;h.setAttribute('aria-expanded','false');
const t=()=>{g.classList.toggle('open');h.setAttribute('aria-expanded',g.classList.contains('open'))};
h.addEventListener('click',t);h.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();t()}})})();
}catch(e){console.error("18-mn-redesign-js.js",e)}
