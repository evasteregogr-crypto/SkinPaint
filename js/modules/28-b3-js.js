
(function b3(){
 try{tool;view;TW;TH;sc;ox;oy;dpr;fit2;req;toast;pickAny;px;inb;D;cv;v2;cp;zoomAt}catch(e){return setTimeout(b3,250)}
 const g=id=>document.getElementById(id),st=g('stage'),strip=g('viewStrip');
 if(!st||!strip||!g('tb')||!g('vr'))return setTimeout(b3,250);
 if(window.__b3)return;window.__b3=1;
 const LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
 const svg=p=>'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>';

 /* ---------- 1. Только холст ---------- */
 const clean=on=>{document.body.classList.toggle('b3c',on);requestAnimationFrame(()=>{try{dispatchEvent(new Event('resize'))}catch(e){}});toast(on?'Панели скрыты · круглая кнопка справа сверху вернёт их':'Панели показаны')};
 const bH=document.createElement('button');bH.className='b';bH.id='b3H';bH.type='button';bH.title=bH.ariaLabel='Скрыть панели (только холст)';
 bH.innerHTML=svg('<path d="M4 9V5h4M20 9V5h-4M4 15v4h4M20 15v4h-4"/>');bH.onclick=()=>clean(true);
 const bR=document.createElement('button');bR.className='b';bR.id='b3R';bR.type='button';bR.title=bR.ariaLabel='Вернуть панели';
 bR.innerHTML=svg('<path d="M4 9V5h4M20 9V5h-4M4 15v4h4M20 15v4h-4"/><rect x="9" y="9" width="6" height="6" rx="1"/>');bR.onclick=()=>clean(false);
 strip.append(bH);document.body.appendChild(bR);

 /* ---------- 2. Фиксация позиций, сброс, защита от съезжания ---------- */
 let locked=LS('sp_plock')==='1';
 const HS='.hd,#qh,#ol>b,#movePartsPanel .mp-head';
 ['pointerdown','dblclick'].forEach(n=>document.addEventListener(n,e=>{
  if(locked&&e.target.closest&&e.target.closest(HS)){e.stopPropagation();e.preventDefault()}
 },true));
 const KEYS={ol:'mv_ol',movePartsPanel:'mv_mp'};
 const shown=el=>el&&getComputedStyle(el).display!=='none'&&el.getBoundingClientRect().width>2;
 function clamp(el){
  if(!shown(el))return;
  const r=el.getBoundingClientRect(),inStage=el.id==='tb'||el.id==='vr'||el.id==='qd',B=inStage?st.getBoundingClientRect():{left:0,top:0,right:innerWidth,bottom:innerHeight},p=4;
  let dx=0,dy=0;
  if(r.width>B.right-B.left||r.left<B.left+p)dx=B.left+p-r.left;else if(r.right>B.right-p)dx=B.right-p-r.right;
  if(r.height>B.bottom-B.top||r.top<B.top+p)dy=B.top+p-r.top;else if(r.bottom>B.bottom-p)dy=B.bottom-p-r.bottom;
  if(!dx&&!dy)return;
  dx=Math.round(dx);dy=Math.round(dy);
  if(el.id==='qd'){if(el.style.left){el.style.left=(parseFloat(el.style.left)+dx)+'px';el.style.top=(parseFloat(el.style.top)+dy)+'px'}return}
  if(KEYS[el.id]){const m=(el.style.translate||'').match(/(-?[\d.]+)px\s+(-?[\d.]+)px/),x=(m?+m[1]:0)+dx,y=(m?+m[2]:0)+dy;el.style.translate=x+'px '+y+'px';LS(KEYS[el.id],JSON.stringify({x,y}));return}
  const z=(el.id==='tb'||el.id==='vr')?(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--ui'))||1):1;el._x=(el._x||0)+dx/z;el._y=(el._y||0)+dy/z;el.style.transform='translate('+el._x+'px,'+el._y+'px)';
 }
 const clampAll=()=>{['tb','vr','qd','ol','movePartsPanel','tp'].forEach(i=>clamp(g(i)));document.querySelectorAll('.pc').forEach(el=>{if(el._x||el._y)clamp(el)})};
 let ct=0;const soon=()=>{clearTimeout(ct);ct=setTimeout(clampAll,180)};
 addEventListener('resize',soon);addEventListener('orientationchange',soon);
 function resetPanels(){
  ['tb','vr','tp'].forEach(i=>{const el=g(i);if(!el)return;el._x=el._y=0;el.style.transform='';el.classList.remove('hz')});
  document.querySelectorAll('.pc').forEach(el=>{el._x=el._y=0;el.style.transform=''});
  Object.keys(KEYS).forEach(i=>{const el=g(i);if(el)el.style.translate='';LS(KEYS[i],null);try{localStorage.removeItem(KEYS[i])}catch(e){}});
  const q=g('qd');if(q){q.style.left=q.style.top=q.style.right=q.style.bottom='';try{localStorage.removeItem('qdpos')}catch(e){}}
  requestAnimationFrame(()=>{try{dispatchEvent(new Event('resize'))}catch(e){}});toast('Панели вернулись на места');
 }
 function settings(n){
  if(g('b3Set'))return;
  const anchor=g('themeSet')||g('uiSet');
  if(!anchor&&n<40)return setTimeout(()=>settings(n+1),250);
  const sec=document.createElement('div');sec.id='b3Set';
  sec.innerHTML='<b>Панели</b><div class="r"><button class="b tg" id="b3Lock" type="button"></button></div><div class="r"><button class="b" id="b3Reset" type="button">Сбросить позиции панелей</button></div>';
  const pc=document.querySelector('#sm .pc');
  anchor?anchor.after(sec):pc.prepend(sec);
  const lb=g('b3Lock'),upd=()=>{lb.innerHTML='<span>Фиксировать позиции панелей</span><i>'+(locked?'вкл':'выкл')+'</i>'};
  lb.onclick=()=>{locked=!locked;LS('sp_plock',locked?'1':'0');upd()};upd();
  g('b3Reset').onclick=resetPanels;
 }
 settings(0);

 /* ---------- 3. Двойной тап по свободному месту: подогнать / приблизить ---------- */
 const ids=new Set();let dn=null,last=null;
 const fitScale=()=>{const k=dpr();return Math.max(2,Math.floor(Math.min(D.width/TW,(D.height-8*k)/TH)))};
 const free=e=>tool==='rot'||(view==='3d'?!pickAny(e):!inb(px(e)));
 function dbl(e){
  if(!gOn('dbl'))return;
  if(view==='2d'){
   const f=fitScale();
   if(Math.abs(Math.round(sc)-f)<=1){
    const k=dpr(),r=D.getBoundingClientRect(),mx=(e.clientX-r.left)*k,my=(e.clientY-r.top)*k,c0=Math.max(1,Math.round(sc));
    sc=Math.min(80,f*3);const n=Math.max(1,Math.round(sc)),u=(mx-ox)/c0,v=(my-oy)/c0;ox=Math.round(mx-u*n);oy=Math.round(my-v*n);req();toast('Приближение ×'+Math.round(n/k));
   }else{fit2();req();toast('По размеру экрана')}
  }else{
   if(cp.z>85&&Math.abs(cp.x)<1&&Math.abs(cp.y)<1){zoomAt(e.clientX,e.clientY,1.9);toast('Приближение')}
   else{const b=g('zr');if(b)b.click();toast('Вид по центру')}
  }
 }
 st.addEventListener('pointerdown',e=>{
  if(e.pointerType==='mouse')return;
  ids.add(e.pointerId);
  if(ids.size>1){dn=null;last=null;return}
  dn=(e.target===cv||e.target===D||e.target===v2)?{id:e.pointerId,t:performance.now(),x:e.clientX,y:e.clientY}:null;
 },true);
 addEventListener('pointerup',e=>{
  ids.delete(e.pointerId);
  if(!dn||dn.id!==e.pointerId)return;
  const d=dn,now=performance.now();dn=null;
  if(now-d.t>250||Math.hypot(e.clientX-d.x,e.clientY-d.y)>10||!free(e)){last=null;return}
  if(last&&now-last.t<320&&Math.hypot(e.clientX-last.x,e.clientY-last.y)<30){last=null;dbl(e)}
  else last={t:now,x:e.clientX,y:e.clientY};
 },true);
 addEventListener('pointercancel',e=>{ids.delete(e.pointerId);dn=null});
})();
