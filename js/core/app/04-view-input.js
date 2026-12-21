/* 04-view-input — состояние, данные и код, выполняемый при загрузке (в исходном порядке). Функции зоны — в app/fn/04-view-input.fn.js */
// 3D input
const P=new Map(),rc=new THREE.Raycaster(),ndc=new THREE.Vector2();let pd=0;
const dist=()=>{const a=[...P.values()];return Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)||1};
cv.addEventListener('wheel',e=>{e.preventDefault();zoomAt(e.clientX,e.clientY,Math.exp(-e.deltaY*.002))},{passive:false});
cv.addEventListener('pointerdown',e=>{if(e.isPrimary)P.clear();cv.setPointerCapture(e.pointerId);const q={x:e.clientX,y:e.clientY,bg:false};P.set(e.pointerId,q);
 if(P.size===1&&tool!=='rot'){if(tool==='shape'||tool==='sel')q.bg=true;else if(pick3(e)){pushU();hit(e,true)}else if(pickAny(e))q.idle=true;else q.bg=true}if(P.size===2){pd=dist();P.forEach(v=>{v.bg=true;v.idle=false;v.pz=true})}});
cv.addEventListener('pointermove',e=>{const p=P.get(e.pointerId);if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;
 if(P.size===2){const d=dist(),a=[...P.values()];zoomAt((a[0].x+a[1].x)/2,(a[0].y+a[1].y)/2,d/pd);pd=d;pan(dx/2,dy/2)}
 else if(p.idle)return;else if(tool==='rot'||p.bg){if(p.pz&&tool!=='rot'&&pickAny(e))return;rot(dx,dy)}else hit(e,false)});
const up=e=>{const q=P.get(e.pointerId);if(q&&P.size===1&&tool!=='rot'&&!q.bg){recent();commit()}P.delete(e.pointerId)};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
// 2D
const LW=()=>Math.max(1,Math.round(dpr()*.75));const v2=$('v2'),D=$('d2'),DX=D.getContext('2d'),P2=new Map(),dpr=()=>Math.min(devicePixelRatio||1,3);let sc=8,ox=0,oy=0,grid=true,lp=null,pd2=0;
const bodyPartNames=['Голова','Тело','Рука слева','Рука справа','Нога слева','Нога справа'];
const bodyPartColors=['#ffcc55','#52d6a5','#55b9ff','#ff7b9b','#b58cff','#ff9d55'];
let bodyParts2D=false;

/* ===== Шаблон частей тела в 2D (как в MCSkins 3D): заливка граней, подписи, слой 2, подсказка под курсором ===== */
const tplFace=['Право','Лево','Верх','Низ','Перед','Зад'],tplPart=['Голова','Тело','Правая рука','Левая рука','Правая нога','Левая нога'];
let tplHover=null;
v2.addEventListener('pointermove',e=>{if(!bodyParts2D)return;const p=px(e);const n=inb(p)?{p,t:tplAt(p[0],p[1])}:null;if(!tplHover!==!n||(n&&(tplHover.p[0]!==p[0]||tplHover.p[1]!==p[1]))){tplHover=n;req()}});
v2.addEventListener('pointerleave',()=>{if(tplHover){tplHover=null;req()}});


/* ===== Сетка 2D v2, наведение, линейки, горячие клавиши, подсказка в 3D ===== */
let hv=null;
try{grid=localStorage.getItem('sp_grid2d')!=='0'}catch(e){}
v2.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const p=px(e),n=inb(p)?{p,t:tplAt(p[0],p[1])}:null;if(!hv!==!n||(n&&(hv.p[0]!==p[0]||hv.p[1]!==p[1]))){hv=n;req()}});
v2.addEventListener('pointerleave',()=>{if(hv){hv=null;req()}});
$('gr').addEventListener('click',()=>setTimeout(()=>{if(view==='2d'){try{localStorage.setItem('sp_grid2d',grid?'1':'0')}catch(e){}toast(grid?'Сетка: вкл':'Сетка: выкл')}},0));
addEventListener('keydown',e=>{const t=e.target;if(e.ctrlKey||e.metaKey||e.altKey||(t&&(/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)||t.isContentEditable)))return;
 if(e.code==='KeyG'&&e.shiftKey){$('gr').click();e.preventDefault()}else if(e.code==='KeyT'&&e.shiftKey&&view==='2d'){$('parts2d').click();e.preventDefault()}});
const hv3=document.createElement('div');hv3.id='hv3';$('stage').appendChild(hv3);let hvT=0;
cv.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||e.buttons||view!=='3d')return;const now=performance.now();if(now-hvT<60)return;hvT=now;const h=pickAny(e);if(!h||!h.uv){hv3.style.display='none';return}
 const x=Math.floor(h.uv.x*TW),y=Math.floor((1-h.uv.y)*TH),l=over.includes(h.object)?1:0,f=FT.find(t=>t.l===l&&x>=t.r[0]&&x<t.r[2]&&y>=t.r[1]&&y<t.r[3]);
 hv3.textContent=x+', '+y+(f?' · '+(tplPart[f.p]||'Часть')+' · '+tplFace[f.f]+(f.l?' (2)':''):'');hv3.style.display='block'});
cv.addEventListener('pointerleave',()=>{hv3.style.display='none'});cv.addEventListener('pointerdown',()=>{hv3.style.display='none'});
$('parts2d').style.display=view==='2d'?'':'none';
/* ===== Пипетка: вернуть прошлый инструмент; кнопка Wide ⇄ Slim (только в полной версии) ===== */
let lastT='rot',pickBackQ=false;
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-t]');if(b&&b.dataset.t&&b.dataset.t!=='pick')lastT=b.dataset.t},true);
const pickBack=()=>{if(!pickBackQ)return;pickBackQ=false;if(tool!=='pick'||!lastT||lastT==='pick')return;const b=document.querySelector('[data-t='+lastT+']');if(b)setTimeout(()=>b.click(),0)};
addEventListener('pointerup',pickBack);addEventListener('pointercancel',()=>{pickBackQ=false});
