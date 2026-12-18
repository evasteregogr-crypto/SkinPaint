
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
