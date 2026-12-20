/* photo-mode.js — режим «Фото»: просмотр скина в 3D без инструментов рисования.
   Модели (обычная/слим) берутся из js/data/photo-models.js (window.SP_PHOTO). Кнопка добавляется в menu-tabs.js.
   API: window.spPhoto.open(), window.spPhoto.close() */
try{(()=>{
const D=window.SP_PHOTO;
if(!D){window.spPhoto={open(){window.spPhoto.err='нет данных моделей (js/data/photo-models.js)'},close(){},err:'нет данных моделей (js/data/photo-models.js)'};return}
const T=m=>{try{toast(m)}catch(e){}};
const mk=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const VARS=['--mn-bg','--mn-panel','--mn-panel2','--mn-line','--mn-text','--mn-muted','--mn-blue'];
const HOME={yaw:Math.PI-0.5,pitch:0.12,dist:6.2},GAP=0.7;

let ov,cv,R,scene,cam,amb,L1,L2,tex,mat,rig,raf=0,need=true;
let kind='wide',posed=true,litP=true,skinSrc=null,tgt=null,ws,shb,psb,stg,onCfg=null;
const v={yaw:HOME.yaw,pitch:HOME.pitch,dist:HOME.dist};
let own=false;

/* ---------- скин: приведение к 64x64 (старый 64x32 конвертируется) ---------- */
function norm(src){
 const w=src.width,h=src.height;if(!w||!h)return null;
 if(w!==h&&w!==h*2)return null;
 const c=document.createElement('canvas');c.width=c.height=w;
 const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(src,0,0);
 if(w===h*2){
  const k=w/64;
  const fl=(sx,sy,sw,sh,dx,dy)=>{g.save();g.translate((dx+sw)*k,dy*k);g.scale(-1,1);g.drawImage(src,sx*k,sy*k,sw*k,sh*k,0,0,sw*k,sh*k);g.restore()};
  [[4,16,4,4,20,48],[8,16,4,4,24,48],[0,20,4,12,24,52],[4,20,4,12,20,52],[8,20,4,12,16,52],[12,20,4,12,28,52],
   [44,16,4,4,36,48],[48,16,4,4,40,48],[40,20,4,12,40,52],[44,20,4,12,36,52],[48,20,4,12,32,52],[52,20,4,12,44,52]].forEach(a=>fl(...a));
 }
 return c;
}
/* тонкие руки: колонки 54–55 (y 20–31) полностью прозрачны */
function isSlim(c){
 try{const k=c.width/64,d=c.getContext('2d').getImageData(54*k,20*k,2*k,12*k).data;
  for(let i=3;i<d.length;i+=4)if(d[i]>8)return false;return true}catch(e){return false}
}
function setSkin(src,auto,def){
 const c=norm(src);if(!c){T('Нужен скин PNG 64×64 или 64×32');return false}
 skinSrc=c;own=!def;
 if(tex)tex.dispose();
 tex=new THREE.CanvasTexture(c);tex.flipY=false;tex.magFilter=tex.minFilter=THREE.NearestFilter;tex.generateMipmaps=false;tex.needsUpdate=true;
 if(mat){mat.map=tex;mat.needsUpdate=true}
 if(auto){const s=isSlim(c)?'slim':'wide';if(s!==kind){kind=s;buildFig();syncSeg();T(s==='slim'?'Определена слим-модель':'Определена обычная модель')}}
 req();return true;
}
function loadDefault(){
 const k=kind,im=new Image();im.onload=()=>{if(!own&&k===kind)setSkin(im,false,true)};im.src=D[kind].skin;
}

/* ---------- модель ---------- */
function geo(m){
 if(m._g)return m._g;
 const g=new THREE.BufferGeometry();
 g.setAttribute('position',new THREE.Float32BufferAttribute(m.p,3));
 g.setAttribute('normal',new THREE.Float32BufferAttribute(m.n,3));
 g.setAttribute('uv',new THREE.Float32BufferAttribute(m.u,2));
 g.setIndex(m.i);
 return m._g=g;
}
function mkFig(M){
 const ns=M.nodes.map(n=>{
  const o=n.m!=null?new THREE.Mesh(geo(M.meshes[n.m]),mat):new THREE.Object3D();
  if(n.t)o.position.set(n.t[0],n.t[1],n.t[2]);
  if(n.r){o.quaternion.set(n.r[0],n.r[1],n.r[2],n.r[3]);o.userData.q0=o.quaternion.clone()}
  return o;
 });
 M.nodes.forEach((n,i)=>(n.c||[]).forEach(c=>ns[i].add(ns[c])));
 return ns[M.root];
}
/* две фигуры с одним материалом: спереди и (правее на экране) сзади */
function buildFig(){
 if(rig)scene.remove(rig);
 const M=D[kind],hs=[];rig=new THREE.Group();
 [1,-1].forEach((k,i)=>{const f=mkFig(M),h=new THREE.Group();h.add(f);rig.add(h);hs.push([h,f,k,i])});
 applyPose();
 hs.forEach(([h,f,k,i])=>{const c=new THREE.Box3().setFromObject(f).getCenter(new THREE.Vector3());f.position.x-=c.x;f.position.z-=c.z;h.position.x=k*GAP;if(i)h.rotation.y=Math.PI});
 scene.add(rig);rig.updateMatrixWorld(true);
 new THREE.Box3().setFromObject(rig).getCenter(tgt);
 req();
}
function applyPose(){
 if(!rig)return;
 rig.traverse(o=>{if(o.userData.q0){if(posed)o.quaternion.copy(o.userData.q0);else o.quaternion.identity()}});
 req();
}

/* ---------- свет и фон: берутся из настроек редактора (cfg) ---------- */
const C=()=>{try{return typeof cfg!=='undefined'&&cfg?cfg:{}}catch(e){return{}}};
const gv=(k,d)=>{const x=C()[k];return x==null?d:x};
function applyLight(){
 if(!amb)return;
 const b=gv('lb',100)/100,s=gv('ls',60)/100,k=.85*s;
 if(litP&&gv('lm','bb')==='bb'){L1.intensity=k*b;L2.intensity=.4*s*b;amb.intensity=b*(1.05-k);L1.visible=L2.visible=true}
 else{amb.intensity=b;L1.visible=L2.visible=false}
 req();
}
function lightPos(){
 const o=cam.position.clone().sub(tgt),d=o.length();
 if(gv('lf',true)){L1.position.copy(cam.position).add(new THREE.Vector3(0,d*.8,0));L2.position.set(tgt.x-o.x*.3,tgt.y+d*.4,tgt.z-o.z*.5)}
 else{L1.position.set(.2*3,3,-.7*3);L2.position.set(-.2*3,3,.7*3)}
}
function bg(){
 if(!ov)return;
 const c=C();ov.style.background='';
 if(c.b3){ov.style.background=c.b3;return}
 ov.style.backgroundColor='var(--bg)';
 const st=document.getElementById('stage');if(!st)return;
 const s=getComputedStyle(st);
 if(s.backgroundColor&&s.backgroundColor!=='rgba(0, 0, 0, 0)')ov.style.backgroundColor=s.backgroundColor;
 if(s.backgroundImage&&s.backgroundImage!=='none'){ov.style.backgroundImage=s.backgroundImage;ov.style.backgroundSize=s.backgroundSize;ov.style.backgroundPosition=s.backgroundPosition}
}

/* ---------- камера и ввод ---------- */
function place(){
 const cp=Math.cos(v.pitch);
 cam.position.set(tgt.x+v.dist*Math.sin(v.yaw)*cp,tgt.y+v.dist*Math.sin(v.pitch),tgt.z+v.dist*Math.cos(v.yaw)*cp);
 cam.lookAt(tgt);
 lightPos();
}
function pan(dx,dy){
 const s=v.dist*0.0016,r=new THREE.Vector3(),u=new THREE.Vector3();
 cam.matrixWorld.extractBasis(r,u,new THREE.Vector3());
 tgt.addScaledVector(r,-dx*s).addScaledVector(u,dy*s);
 tgt.y=Math.max(-0.5,Math.min(2.5,tgt.y));req();
}
const ptr=new Map();let pd=0,pm=null;
function bind(){
 cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);ptr.set(e.pointerId,{x:e.clientX,y:e.clientY,b:e.button});
  if(ptr.size===2){const a=[...ptr.values()];pd=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y);pm={x:(a[0].x+a[1].x)/2,y:(a[0].y+a[1].y)/2}}});
 cv.addEventListener('pointermove',e=>{const p=ptr.get(e.pointerId);if(!p)return;
  if(ptr.size===1){const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;
   if(p.b===2||e.shiftKey)pan(dx,dy);
   else{v.yaw-=dx*0.01;v.pitch=Math.max(-1.45,Math.min(1.45,v.pitch+dy*0.01));req()}}
  else if(ptr.size===2){p.x=e.clientX;p.y=e.clientY;const a=[...ptr.values()],d=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y),m={x:(a[0].x+a[1].x)/2,y:(a[0].y+a[1].y)/2};
   if(pd>0)v.dist=Math.max(1.5,Math.min(12,v.dist*pd/d));
   if(pm)pan(m.x-pm.x,m.y-pm.y);
   pd=d;pm=m;req()}});
 const up=e=>{ptr.delete(e.pointerId);if(ptr.size<2){pd=0;pm=null}};
 cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 cv.addEventListener('contextmenu',e=>e.preventDefault());
 cv.addEventListener('wheel',e=>{e.preventDefault();v.dist=Math.max(1.5,Math.min(12,v.dist*Math.exp(e.deltaY*0.001)));req()},{passive:false});
}
function size(){
 if(!R)return;const w=cv.clientWidth||innerWidth,h=cv.clientHeight||innerHeight;
 R.setPixelRatio(Math.min(devicePixelRatio||1,2));R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();req();
}
function req(){need=true;if(!raf&&R)raf=requestAnimationFrame(frame)}
function frame(){raf=0;if(!R||!need)return;need=false;place();R.render(scene,cam)}
function reset(){v.yaw=HOME.yaw;v.pitch=HOME.pitch;v.dist=HOME.dist;new THREE.Box3().setFromObject(rig).getCenter(tgt);req()}

/* ---------- интерфейс: урезанная копия редактора (без рисования) ---------- */
function syncSeg(){if(ws)ws.textContent=kind==='slim'?'Slim':'Wide'}
function ico(sel,fb){const e=document.querySelector(sel),g=e&&e.querySelector('svg');return g?g.outerHTML:fb}
function btn(h,t,f,c){const b=mk('button','b'+(c?' '+c:''),h);b.type='button';b.title=t;b.setAttribute('aria-label',t);b.onclick=f;return b}
function chips(P,key,opts){
 const r=mk('div','r'),bs=opts.map(([n,val])=>{const b=btn(n,n,()=>setCfg(key,val));b._v=val;r.appendChild(b);return b});
 P.appendChild(r);return()=>bs.forEach(b=>b.classList.toggle('on',gv(key,null)===b._v));
}
function slider(P,key,name,mn,mx){
 const l=mk('label'),e=mk('em',null,name),i=mk('input'),o=mk('span');
 i.type='range';i.min=mn;i.max=mx;l.append(e,i,o);P.appendChild(l);
 i.oninput=()=>setCfg(key,+i.value);
 return()=>{i.value=gv(key,100);o.textContent=i.value+'%'};
}
function setCfg(k,val){
 try{if(typeof setc==='function')setc(k,val);else C()[k]=val}catch(e){}
 applyLight();bg();syncSet();
}
let syncs=[];
function syncSet(){syncs.forEach(f=>f())}
function ui(){
 ov=mk('div');ov.id='ph';ov.setAttribute('role','dialog');
 cv=mk('canvas');
 const top=mk('div','pt'),tb=mk('div','ptb'),hint=mk('div','phn','Вращение — одним пальцем, масштаб и сдвиг — двумя');
 const fin=mk('input');fin.type='file';fin.accept='image/png,image/*';fin.hidden=true;
 fin.onchange=()=>{const f=fin.files&&fin.files[0];fin.value='';if(!f)return;
  const u=URL.createObjectURL(f),im=new Image();
  im.onload=()=>{setSkin(im,true);URL.revokeObjectURL(u)};
  im.onerror=()=>{URL.revokeObjectURL(u);T('Не удалось открыть файл')};im.src=u};
 ws=btn('Wide','Модель: Wide ⇄ Slim',()=>{kind=kind==='wide'?'slim':'wide';buildFig();syncSeg();if(!own)loadDefault()});
 top.append(btn('←','Назад',close,'ic'),ws,mk('i','sp'),
  btn('Загрузить скин','Загрузить скин',()=>fin.click()),
  btn('Из редактора','Скин из редактора',()=>{try{const s=flat();if(s&&s.width){setSkin(s,false);T('Скин из редактора')}}catch(e){T('Редактор ещё не готов')}}),fin);
 /* левая панель — те же иконки, что в редакторе; только просмотр */
 shb=btn(ico('#sh','☀'),'Освещение и тени вкл/выкл',()=>{litP=!litP;shb.classList.toggle('on',litP);applyLight()},'on');
 psb=btn(ico('#zb','🧍'),'Поза из модели / прямая стойка',()=>{posed=!posed;psb.classList.toggle('on',posed);applyPose();T(posed?'Поза из модели':'Прямая стойка')},'on');
 stg=btn('⚙','Настройки',()=>sp.classList.toggle('on'));
 tb.append(btn(ico('[data-t=rot]','⟳'),'Вращение / сдвиг',()=>{},'on'),shb,psb,
  btn(ico('#zr','⌖'),'Вернуть вид по центру',reset),
  btn('📷','Снимок',()=>{try{place();R.render(scene,cam);cv.toBlob(b=>{if(!b)return;const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='skin-photo.png';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)},'image/png')}catch(e){T('Не удалось сделать снимок')}}),stg);
 /* шторка настроек (общие cfg с редактором) */
 const sp=mk('div','pps');
 sp.append(mk('b',null,'Настройки'),mk('div','hn','Свет и фон — те же, что в настройках редактора'));
 syncs=[];
 syncs.push(chips(sp,'lm',[['Blockbench','bb'],['Плоский','flat']]));
 syncs.push(chips(sp,'lf',[['Свет за камерой',true],['Свет за моделью',false]]));
 syncs.push(slider(sp,'lb','Яркость',40,160));
 syncs.push(slider(sp,'ls','Тени',0,100));
 const bc=mk('label',null,'<em>Фон 3D</em>'),ci=mk('input');ci.type='color';
 ci.oninput=()=>setCfg('b3',ci.value);bc.appendChild(ci);sp.appendChild(bc);
 sp.appendChild(btn('Фон как в редакторе','Фон как в редакторе',()=>setCfg('b3','')));
 syncs.push(()=>{const c=gv('b3','');if(/^#/.test(c))ci.value=c});
 onCfg=()=>{if(ov&&ov.classList.contains('on')){applyLight();bg();syncSet()}};
 addEventListener('spcfgchange',onCfg);
 ov.append(cv,top,tb,hint,sp);document.body.appendChild(ov);
 bind();
}
function theme(){
 try{const s=getComputedStyle(document.getElementById('mn'));VARS.forEach(k=>{const x=s.getPropertyValue(k);if(x)ov.style.setProperty(k,x)})}catch(e){}
}
function showErr(m){
 if(!ov)return;let e=ov.querySelector('.pe');if(!e){e=mk('div','pe');ov.appendChild(e)}e.textContent=m;e.style.display='block';
}
function open(){
 SP.err='';
 if(typeof THREE==='undefined'){SP.err='3D-библиотека ещё загружается, попробуй через пару секунд';return}
 if(ov&&ov.classList.contains('on'))return;
 try{
  if(!ov)ui();
  theme();ov.classList.add('on');try{if(typeof lit!=='undefined')litP=!!lit}catch(e){}if(shb)shb.classList.toggle('on',litP);bg();syncSet();const e0=ov.querySelector('.pe');if(e0)e0.style.display='none';
  tgt=new THREE.Vector3(0,1,0);
  go();
 }catch(e){console.error('photo-mode open',e);SP.err=String(e&&e.message||e);showErr('Ошибка: '+SP.err)}
}
function go(){
 try{
  R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true,preserveDrawingBuffer:false});
 }catch(e){R=null;throw new Error('WebGL недоступен на этом устройстве')}
 R.setClearColor(0x000000,0);
 scene=new THREE.Scene();cam=new THREE.PerspectiveCamera(35,1,0.1,50);
 amb=new THREE.AmbientLight(0xffffff,0.5);L1=new THREE.DirectionalLight(0xffffff,0.5);L2=new THREE.DirectionalLight(0xffffff,0.25);scene.add(amb,L1,L2);applyLight();
 mat=new THREE.MeshLambertMaterial({map:tex||null,alphaTest:0.05,side:THREE.DoubleSide});
 buildFig();syncSeg();size();
 if(!own)loadDefault();
 addEventListener('resize',size);
 reset();
}
function close(){
 if(!ov)return;ov.classList.remove('on');
 removeEventListener('resize',size);
 if(raf){cancelAnimationFrame(raf);raf=0}
 if(R){R.dispose();try{R.forceContextLoss()}catch(e){}R=null}
 rig=null;scene=null;mat=null;amb=L1=L2=null;ptr.clear();
}
const SP={open,close,err:''};window.spPhoto=SP;
})()}catch(e){console.error('photo-mode.js',e)}
