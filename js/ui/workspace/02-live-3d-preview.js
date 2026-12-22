/* == from 21-live-3d-preview == */
try{
/* Живой 3D-предпросмотр игрока под 2D-холстом: вертится сам; пальцем можно крутить, двумя пальцами — двигать и масштабировать */
(function pv2init(){
 try{THREE;pivot;base;mat;tex;gMat;fg;setView;view;v2;resize;dpr;$('stage')}catch(e){return setTimeout(pv2init,200)}
 const stage=$('stage');let on=false;try{on=localStorage.getItem('sp_pv2')==='1'}catch(e){}
 const box=document.createElement('div');box.id='pv2';
 box.style.cssText='position:absolute;left:0;right:0;bottom:0;display:none;z-index:2;border-top:1px solid var(--bd);background:rgba(0,0,0,.18);touch-action:none;cursor:grab';
 const btn=document.createElement('button');btn.id='pv2open';btn.type='button';btn.className='b';btn.textContent='3D ▾';btn.title='Показать или скрыть 3D-предпросмотр';
 btn.style.cssText='position:absolute;right:8px;top:6px;z-index:3;pointer-events:auto;padding:2px 8px;font-size:12px;min-height:0;height:auto';
 const rb=document.createElement('button');rb.type='button';rb.className='b';rb.textContent='⟲';rb.title='Сбросить вид';
 rb.style.cssText='position:absolute;right:8px;top:6px;z-index:3;padding:2px 8px;font-size:13px;min-height:0;height:auto';
 stage.appendChild(box);stage.appendChild(btn);box.appendChild(rb);
 const R2=new THREE.WebGLRenderer({antialias:false,alpha:true});R2.setPixelRatio(Math.min(devicePixelRatio||1,1.25));
 const cv2=R2.domElement;cv2.style.cssText='display:block;width:100%;height:100%';box.appendChild(cv2);
 const sc2=new THREE.Scene(),cam2=new THREE.PerspectiveCamera(32,1,.1,500);
 sc2.add(new THREE.AmbientLight(0xffffff,.55));
 const l1=new THREE.DirectionalLight(0xffffff,.6);l1.position.set(.2,1,.7);sc2.add(l1);
 const l2=new THREE.DirectionalLight(0xffffff,.35);l2.position.set(-.5,.4,-.8);sc2.add(l2);
 const move=new THREE.Group(),spin=new THREE.Group(),holder=new THREE.Group();spin.add(holder);move.add(spin);sc2.add(move);
 let rx=.12,ry=0,zoom=1,px0=0,py0=0,auto=true,resumeT=0;
 const camZ=78;
 let cache=[],pairs=[],af=0,last=0,fc=0;
 const valid=()=>pivot.children.filter(c=>!c.isLight&&c!==fg);
 function rebuild(v){
  holder.clear();pairs=[];cache=v;
  v.forEach(c=>{const cl=c.clone(true),a=[],b=[];c.traverse(o=>a.push(o));cl.traverse(o=>b.push(o));
   const rm=[];b.forEach((o,i)=>{if(o.material===gMat||(o.isMesh&&o.renderOrder===3)||o.renderOrder>=998)rm.push(o);else pairs.push([a[i],o])});
   rm.forEach(o=>o.parent&&o.parent.remove(o));holder.add(cl)})}
 function layout(){
  const show=on&&view==='2d';box.style.display=show?'block':'none';btn.style.display=view==='2d'?'block':'none';btn.textContent=on?'3D ▾':'3D ▸';
  btn.style.top=on&&view==='2d'?'':'6px';
  const h=show?Math.round(Math.max(96,Math.min(150,stage.clientHeight*.2))):0;
  box.style.height=h+'px';v2.style.bottom=h+'px';
  if(show){btn.style.display='none';const w=stage.clientWidth;R2.setSize(w,h,false);cam2.aspect=w/h;cam2.updateProjectionMatrix();start()}else stop();
  resize()}
 function frame(t){
  af=requestAnimationFrame(frame);
  if(document.hidden||window.spCons&&window.spCons.on())return;
  if(last&&t-last<(cfg.hd?12:30))return;
  if(!(fc++&7)||!cache.length){const v=valid();if(v.length!==cache.length||v.some((c,i)=>c!==cache[i]))rebuild(v)}
  pairs.forEach(([a,b])=>{b.position.copy(a.position);b.quaternion.copy(a.quaternion);b.scale.copy(a.scale);b.visible=a.visible});
  const dt=last?Math.min(.1,(t-last)/1000):0;last=t;
  if(auto&&!pts.size)ry+=dt*.9;
  spin.rotation.set(rx,ry,0);move.position.set(px0,py0,0);
  cam2.position.set(0,0,camZ/zoom);R2.render(sc2,cam2)}
 function start(){if(!af){last=0;af=requestAnimationFrame(frame)}}
 function stop(){if(af){cancelAnimationFrame(af);af=0}}
 /* управление: 1 палец — крутить, 2 пальца — двигать и приближать */
 const pts=new Map();let pd=0;
 const hold=()=>{auto=false;clearTimeout(resumeT)};const rel=()=>{clearTimeout(resumeT);resumeT=setTimeout(()=>{auto=true},2500)};
 box.addEventListener('pointerdown',e=>{if(e.target===rb)return;e.preventDefault();e.stopPropagation();box.setPointerCapture(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY});hold();
  if(pts.size===2){const a=[...pts.values()];pd=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)||1}});
 box.addEventListener('pointermove',e=>{const p=pts.get(e.pointerId);if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;
  if(pts.size>=2){const a=[...pts.values()],d=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)||1;zoom=Math.max(.5,Math.min(3,zoom*d/pd));pd=d;
   const k=(camZ/zoom)*Math.tan(cam2.fov*Math.PI/360)*2/(box.clientHeight||1);px0+=dx/2*k;py0-=dy/2*k;
   px0=Math.max(-40,Math.min(40,px0));py0=Math.max(-40,Math.min(40,py0))}
  else{ry+=dx*.012;rx=Math.max(-1.4,Math.min(1.4,rx+dy*.012))}});
 const up=e=>{if(!pts.delete(e.pointerId))return;if(pts.size===1){const a=[...pts.values()][0];if(a){a.x=a.x}}if(!pts.size)rel()};
 box.addEventListener('pointerup',up);box.addEventListener('pointercancel',up);
 box.addEventListener('wheel',e=>{e.preventDefault();zoom=Math.max(.5,Math.min(3,zoom*(e.deltaY<0?1.1:.9)));hold();rel()},{passive:false});
 rb.onclick=e=>{e.stopPropagation();rx=.12;zoom=1;px0=py0=0;auto=true};
 rb.addEventListener('pointerdown',e=>e.stopPropagation());
 /* кнопка скрытия: когда окно скрыто — маленькая кнопка в углу стейджа; когда видно — скрываем крестиком через двойной тап по ⟲ не нужен, используем отдельную */
 const hb=document.createElement('button');hb.type='button';hb.className='b';hb.id='pv2close';hb.textContent='✕';hb.title='Скрыть 3D-предпросмотр';
 hb.style.cssText='position:absolute;left:6px;top:6px;z-index:3;width:40px;height:34px;padding:0;font-size:16px;display:flex;align-items:center;justify-content:center';box.appendChild(hb);
 hb.addEventListener('pointerdown',e=>e.stopPropagation());
 hb.onclick=e=>{e.stopPropagation();on=false;try{localStorage.setItem('sp_pv2','0')}catch(_){}layout()};
 btn.onclick=()=>{on=true;try{localStorage.setItem('sp_pv2','1')}catch(e){}layout()};
 addEventListener('spcfgchange',()=>{const p=cfg.hd?2:Math.min(devicePixelRatio||1,1.25);if(R2.getPixelRatio()!==p){R2.setPixelRatio(p);layout()}});
  const oldSV=setView;setView=function(v){oldSV(v);layout()};
 new ResizeObserver(()=>{if(on&&view==='2d')layout()}).observe(stage);
 layout();
})();
}catch(e){console.error("21-live-3d-preview.js",e)}
