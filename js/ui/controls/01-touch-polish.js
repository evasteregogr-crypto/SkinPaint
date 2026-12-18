/* == from 07-touch-polish == */
try{
(function init7(){
try{toast;tool;setInfo;cv;scene;THREE;P;hit;rot;pan;brush;TS;mpx;D;v2;px;dpr;req;rects;base;over;cp;pivot;saveTS;openTS;rc;ndc;cam;XC;$('ib');$('un');$('zr')}catch(e){return setTimeout(init7,200)}
const T=f=>{try{f()}catch(e){console.warn('polish',e)}};
const INK=new Set(['pen','erase','noise','light','blur']),ONE=new Set(['fill','wand','bevel','stamp','pick']),html=document.documentElement;
let spc=false,p3=null,pn=null,lx=null,hap=true,OL=null,OF=null,okey='',raf=0,lastE=null;
try{hap=localStorage.getItem('sp_hap')!=='0'}catch(e){}

// 1. Заставка исчезает, когда редактор готов
T(()=>{const s=$('splashScreen');if(s)setTimeout(()=>{s.style.opacity=0;setTimeout(()=>s.remove(),500)},350)});

// 2. Подсказки с горячими клавишами + текущий инструмент для курсоров
T(()=>{const K={pen:'B',erase:'E',fill:'G',pick:'I',rot:'R',noise:'N',light:'L',shape:'U',sel:'M'};
 document.querySelectorAll('[data-t]').forEach(b=>{const k=K[b.dataset.t];if(k&&b.title&&b.title.indexOf(' · ')<0)b.title+=' · '+k});
 $('un').title='Отменить · Ctrl+Z';$('rd').title='Вернуть · Ctrl+Shift+Z';$('cs').title='Поменять цвета местами · S';$('zr').title='Вернуть вид по центру · F';
 document.body.dataset.tool=tool;
 document.addEventListener('click',e=>{if(e.target.closest('[data-t]')){document.body.dataset.tool=tool;okey='';if(lastE)updOL()}})});

// 3. Лёгкий отклик (вибрация на Android, «тик» на iPhone)
const sw=document.createElement('label');sw.style.cssText='position:fixed;left:-99px;top:0;opacity:0;pointer-events:none';sw.innerHTML='<input type="checkbox" switch>';document.body.appendChild(sw);
const tick=()=>{if(!hap)return;try{if(navigator.vibrate)navigator.vibrate(8);else sw.click()}catch(e){}};
document.addEventListener('click',e=>{if(e.target.closest('[data-t],.sw,#vs i,#un,#rd,#t2,#t3,#cs,.gb'))tick()},true);
T(()=>{const kh=$('khq');if(!kh)return;const b=document.createElement('b');b.textContent='Отклик';const r=document.createElement('div');r.className='r';
 const mk=(n,v)=>{const x=document.createElement('button');x.className='b'+(hap===v?' on':'');x.textContent=n;x.onclick=()=>{hap=v;try{localStorage.setItem('sp_hap',v?'1':'0')}catch(e){}[...r.children].forEach(c=>c.classList.toggle('on',c===x));if(v)tick()};r.appendChild(x)};
 mk('Вибро вкл',true);mk('Выкл',false);kh.after(b,r)});

// 4. Клавиши: [ ] размер кисти, S обмен цветов, F вид по центру, Alt — пипетка, Пробел — сдвиг
let alt=null;
addEventListener('keydown',e=>{const t=e.target;if(e.ctrlKey||e.metaKey||(t&&(/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)||t.isContentEditable||t.closest&&t.closest('[contenteditable="true"]'))))return;
 if(e.code==='Space'){spc=true;e.preventDefault();return}
 if(e.key==='Alt'&&!e.repeat&&tool!=='pick'){const b=document.querySelector('[data-t=pick]');if(b){alt=tool;b.click()}e.preventDefault();return}
 if($('mn').style.display==='block')return;const k=e.key;
 if(k==='['||k===']'){const t=TS[tool];if(t&&t.size!=null){t.size=Math.max(1,Math.min(16,t.size+(k===']'?1:-1)));saveTS();toast('Размер кисти: '+t.size+' px');if($('tp').style.display==='flex')openTS(tool);okey='';show2();if(lastE)updOL()}e.preventDefault()}
 else if(k==='s'||k==='S')$('cs').click();else if(k==='f'||k==='F')$('zr').click()});
addEventListener('keyup',e=>{if(e.code==='Space')spc=false;if(e.key==='Alt'&&alt){const b=document.querySelector('[data-t='+alt+']');alt=null;if(b)b.click()}});
addEventListener('blur',()=>{spc=false;if(alt){const b=document.querySelector('[data-t='+alt+']');alt=null;if(b)b.click()}});

// 5. 2D: контур кисти (и зеркальный), колесо — масштаб, средняя кнопка / пробел — сдвиг
const c1=document.createElement('div'),c2=document.createElement('div');c1.className='bcur';c2.className='bcur';c2.id='bc2';v2.append(c1,c2);
function put(el,x,y,s){const k=dpr(),c=Math.max(1,Math.round(sc)),o=-Math.floor((s-1)/2);el.style.cssText='display:block;left:'+(ox+(x+o)*c)/k+'px;top:'+(oy+(y+o)*c)/k+'px;width:'+s*c/k+'px;height:'+s*c/k+'px'}
function show2(){try{if(view!=='2d'||!lx||!(INK.has(tool)||ONE.has(tool))||!inb(lx)){c1.style.display=c2.style.display='none';return}
 const s=INK.has(tool)&&TS[tool]?TS[tool].size||1:1;put(c1,lx[0],lx[1],s);const m=mir&&mpx(lx[0],lx[1]);if(m)put(c2,m[0],m[1],s);else c2.style.display='none'}catch(e){}}
v2.addEventListener('pointermove',e=>{if(pn)return;if(e.pointerType==='touch'&&P2.size!==1){lx=null;show2();return}lx=px(e);show2();if(inb(lx)&&!e.buttons)setInfo(lx[0],lx[1])});
v2.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'&&e.button===0&&!spc){lx=px(e);show2()}});
v2.addEventListener('pointerup',e=>{if(e.pointerType==='touch')setTimeout(()=>{if(!P2.size){lx=null;show2()}},350)});
v2.addEventListener('pointerleave',()=>{lx=null;show2()});
v2.addEventListener('wheel',e=>{e.preventDefault();const k=dpr(),r=D.getBoundingClientRect(),mx=(e.clientX-r.left)*k,my=(e.clientY-r.top)*k,c0=Math.max(1,Math.round(sc));
 sc=Math.max(2,Math.min(80,sc*Math.exp(-e.deltaY*(e.ctrlKey?.01:.0015))));const n=Math.max(1,Math.round(sc)),u=(mx-ox)/c0,v=(my-oy)/c0;ox=Math.round(mx-u*n);oy=Math.round(my-v*n);req();setInfo();setTimeout(show2,30)},{passive:false});
v2.addEventListener('mousedown',e=>{if(e.button===1)e.preventDefault()});
v2.addEventListener('pointerdown',e=>{if(e.button===1||(spc&&e.button===0)){pn={x:e.clientX,y:e.clientY};v2.setPointerCapture(e.pointerId);e.stopPropagation();e.preventDefault()}},true);
v2.addEventListener('pointermove',e=>{if(!pn)return;const k=dpr();ox+=Math.round((e.clientX-pn.x)*k);oy+=Math.round((e.clientY-pn.y)*k);pn.x=e.clientX;pn.y=e.clientY;req();show2();e.stopPropagation()},true);
v2.addEventListener('pointerup',e=>{if(pn){pn=null;e.stopPropagation()}},true);

// 6. 3D: правая/средняя кнопка или пробел — сдвиг, штрих без «дырок» при быстром движении
cv.addEventListener('contextmenu',e=>e.preventDefault());
cv.addEventListener('mousedown',e=>{if(e.button===1)e.preventDefault()});
cv.addEventListener('pointerdown',e=>{if(e.button===2||e.button===1||(spc&&e.button===0)){p3={x:e.clientX,y:e.clientY};cv.setPointerCapture(e.pointerId);e.stopPropagation();e.preventDefault()}},true);
cv.addEventListener('pointermove',e=>{if(!p3)return;pan(e.clientX-p3.x,e.clientY-p3.y);p3.x=e.clientX;p3.y=e.clientY;e.stopPropagation()},true);
cv.addEventListener('pointerup',e=>{if(p3){p3=null;e.stopPropagation()}},true);
cv.addEventListener('pointermove',e=>{const p=P.get(e.pointerId);if(!p||p3||P.size!==1||p.bg||p.idle||p.pz||!INK.has(tool))return;
 const dx=e.clientX-p.x,dy=e.clientY-p.y,n=Math.min(24,Math.floor(Math.hypot(dx,dy)/2));for(let i=1;i<n;i++)hit({clientX:p.x+dx*i/n,clientY:p.y+dy*i/n},false)},true);

// 7. 3D: контур пикселя (или кисти) под курсором, как в Blockbench
T(()=>{OL=new THREE.LineSegments(new THREE.BufferGeometry(),new THREE.LineBasicMaterial({color:0xffffff,depthTest:true,transparent:true,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));OL.renderOrder=999;OL.frustumCulled=false;OL.visible=false;scene.add(OL);OF=new THREE.Mesh(new THREE.BufferGeometry(),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.3,depthTest:true,depthWrite:false,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));OF.renderOrder=998;OF.frustumCulled=false;OF.visible=false;scene.add(OF)});
function hideOL(){okey='';if(OL&&OL.visible){OL.visible=false;if(OF)OF.visible=false;req()}}
function updOL(){raf=0;const e=lastE;if(!OL||!e||view!=='3d'||!(INK.has(tool)||ONE.has(tool))||P.size>1||window.__rec)return hideOL();
 try{const r=cv.getBoundingClientRect();ndc.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);cam.position.copy(cp);cam.updateMatrixWorld();scene.updateMatrixWorld(true);rc.setFromCamera(ndc,cam);
 const h=rc.intersectObjects((layer?over:base).filter(m=>m.visible),false)[0];if(!h||!h.uv||!h.face)return hideOL();
 const tx=Math.floor(h.uv.x*TW),ty=Math.floor((1-h.uv.y)*TH),s=INK.has(tool)&&TS[tool]?TS[tool].size||1:1,key=tx+','+ty+','+s+','+h.object.id;if(key===okey)return;okey=key;
 const g=h.object.geometry,pa=g.attributes.position,ua=g.attributes.uv,f=h.face,V=THREE.Vector3,U=THREE.Vector2,
  p0=new V().fromBufferAttribute(pa,f.a),e1=new V().fromBufferAttribute(pa,f.b).sub(p0),e2=new V().fromBufferAttribute(pa,f.c).sub(p0),
  u0=new U().fromBufferAttribute(ua,f.a),d1=new U().fromBufferAttribute(ua,f.b).sub(u0),d2=new U().fromBufferAttribute(ua,f.c).sub(u0),det=d1.x*d2.y-d1.y*d2.x;
 if(Math.abs(det)<1e-12)return hideOL();
 const rr=rects.find(q=>tx>=q[0]&&tx<q[2]&&ty>=q[1]&&ty<q[3]),o=Math.floor((s-1)/2),cells=new Set(),W=h.object.matrixWorld,memo=new Map(),pts=[];
 for(let i=0;i<s;i++)for(let j=0;j<s;j++){const x=tx+i-o,y=ty+j-o;if(rr?(x>=rr[0]&&x<rr[2]&&y>=rr[1]&&y<rr[3]):(x>=0&&y>=0&&x<TW&&y<TH))cells.add(x+','+y)}
 const Pt=(x,y)=>{const k=x+','+y;let v=memo.get(k);if(!v){const wx=x/TW-u0.x,wy=1-y/TH-u0.y;v=p0.clone().addScaledVector(e1,(wx*d2.y-wy*d2.x)/det).addScaledVector(e2,(d1.x*wy-d1.y*wx)/det).applyMatrix4(W);memo.set(k,v)}return v};
 cells.forEach(c=>{const [x,y]=c.split(',').map(Number);
  if(!cells.has(x+','+(y-1)))pts.push(Pt(x,y),Pt(x+1,y));if(!cells.has(x+','+(y+1)))pts.push(Pt(x,y+1),Pt(x+1,y+1));
  if(!cells.has((x-1)+','+y))pts.push(Pt(x,y),Pt(x,y+1));if(!cells.has((x+1)+','+y))pts.push(Pt(x+1,y),Pt(x+1,y+1))});
 const d=XC.getImageData(Math.max(0,Math.min(TW-1,tx)),Math.max(0,Math.min(TH-1,ty)),1,1).data,light=d[3]<40||(d[0]*.3+d[1]*.59+d[2]*.11)>150;
 OL.material.color.set(light?0x111111:0xffffff);const og=OL.geometry;OL.geometry=new THREE.BufferGeometry().setFromPoints(pts);og.dispose();
 const fp=[];cells.forEach(c=>{const [x,y]=c.split(',').map(Number);fp.push(Pt(x,y),Pt(x+1,y),Pt(x,y+1),Pt(x+1,y),Pt(x+1,y+1),Pt(x,y+1))});
 OF.material.color.set(light?0x000000:0xffffff);const fg0=OF.geometry;OF.geometry=new THREE.BufferGeometry().setFromPoints(fp);fg0.dispose();OF.visible=OL.visible=true;req()}catch(err){hideOL()}}
cv.addEventListener('pointermove',e=>{if(p3)return;lastE=e;if(!raf)raf=requestAnimationFrame(updOL)});
cv.addEventListener('pointerleave',e=>{if(e.pointerType==='touch')return;lastE=null;hideOL()});
cv.addEventListener('pointerup',e=>{if(e.pointerType==='touch')setTimeout(()=>{if(!P.size){lastE=null;hideOL()}},350)});
cv.addEventListener('pointercancel',()=>setTimeout(()=>{if(!P.size){lastE=null;hideOL()}},350));
cv.addEventListener('pointerdown',e=>{if(e.button===0){lastE=e;okey='';if(!raf)raf=requestAnimationFrame(updOL)}});

// 8. Инерция при вращении модели
let vx=0,vy=0,lt=0,inr=0,lm=0;
cv.addEventListener('pointerdown',()=>{cancelAnimationFrame(inr);vx=vy=0},true);
cv.addEventListener('pointermove',e=>{if(tool!=='rot'||P.size!==1||p3)return;const p=P.get(e.pointerId);if(!p)return;const t=performance.now(),dt=Math.max(1,t-lm);lm=t;
 vx=vx*.5+(e.clientX-p.x)/dt*.5;vy=vy*.5+(e.clientY-p.y)/dt*.5},true);
cv.addEventListener('pointerup',e=>{if(tool!=='rot'||P.size!==1||p3||!gOn('inertia')||performance.now()-lm>90||Math.hypot(vx,vy)<.08)return;
 const st=()=>{vx*=.93;vy*=.93;rot(vx*16,vy*16);if(Math.hypot(vx,vy)>.01)inr=requestAnimationFrame(st)};inr=requestAnimationFrame(st)},true);

// 9. Плавный возврат вида по центру
$('zr').addEventListener('click',e=>{if(view!=='3d')return;e.stopImmediatePropagation();cancelAnimationFrame(inr);
 const c0=cp.clone(),tg=new THREE.Vector3(0,0,95),x0=pivot.rotation.x,y0=pivot.rotation.y,ty=-.6+2*Math.PI*Math.round((y0+.6)/(2*Math.PI)),t0=performance.now();
 const st=t=>{const k=Math.min(1,(t-t0)/420),m=1-Math.pow(1-k,3);cp.lerpVectors(c0,tg,m);pivot.rotation.x=x0+(.15-x0)*m;pivot.rotation.y=y0+(ty-y0)*m;req();if(k<1)requestAnimationFrame(st)};requestAnimationFrame(st)},true);

// 10. Инфопанель: цвет-точка, масштаб в 2D, отметка автосохранения, «пружинка» цвета
T(()=>{const si=window.setInfo;window.setInfo=function(){si.apply(this,arguments);try{const ib=$('ib');ib.insertAdjacentHTML('afterbegin','<i class="ibs" style="background:'+color+'"></i>');if(view==='2d')ib.append('  ·  '+Math.max(1,Math.round(sc))+'×')}catch(e){}};setInfo()});
T(()=>{const a0=window.autoSave;let st;window.autoSave=function(){a0.apply(this,arguments);clearTimeout(st);st=setTimeout(()=>{const ib=$('ib');ib.classList.add('sv');setTimeout(()=>ib.classList.remove('sv'),1900)},1000)}});
let lc=color;setInterval(()=>{if(color!==lc){lc=color;setInfo();const c=$('c');c.classList.remove('pop');void c.offsetWidth;c.classList.add('pop')}if(window.__rec&&OL&&OL.visible){OL.visible=false;if(OF)OF.visible=false;req()}},200);

// 11. Плавная смена темы
T(()=>{let th=html.getAttribute('data-theme');const go=()=>{html.classList.add('tx');clearTimeout(html._t);html._t=setTimeout(()=>html.classList.remove('tx'),400)};
 new MutationObserver(()=>{const n=html.getAttribute('data-theme');if(n!==th){th=n;go()}}).observe(html,{attributes:true,attributeFilter:['data-theme']});
 matchMedia('(prefers-color-scheme:dark)').addEventListener('change',go)});
})();
}catch(e){console.error("07-touch-polish.js",e)}
