/* 11-move-parts — состояние, данные и код, выполняемый при загрузке (в исходном порядке). Функции зоны — в app/fn/11-move-parts.fn.js */
// Инструмент перемещения отдельных частей модели (только 3D и полный режим)
(function initMoveParts(){
 const btn=$('movePartsBtn'),panel=$('movePartsPanel'),hint=$('movePartsHint'),title=$('movePartsTitle'),step=$('mpStep'),inputs=[$('mpX'),$('mpY'),$('mpZ')],stage=$('stage');
 let active=false,selected=-1,helper=null,toolAtStart=null;
 const originals=new Map(),rotOrig=new Map(),pts=new Map();let gmode='move',gz3=null,gd=null;const RX=[$('mpRX'),$('mpRY'),$('mpRZ')];
 const AX=['x','y','z'],NAMES=['Голова','Тело','Правая рука','Левая рука','Правая нога','Левая нога'];
 const partsNow=()=>jt.length?jt:Array.from(new Set(base.map(m=>m.parent).filter(Boolean)));
 const remember=o=>{if(o&&!originals.has(o))originals.set(o,o.position.clone());if(o&&!rotOrig.has(o))rotOrig.set(o,o.rotation.clone())};
 partsNow().forEach(remember);
 const cur=()=>{const a=partsNow();return selected>=0?a[selected]||null:null};
 const POFF=[[0,-4,0],[0,0,0],[0,4,0],[0,4,0],[0,6,0],[0,6,0]];
  const offOf=o=>{const a=partsNow(),i=a.indexOf(o);return(a===jt&&a.length===6&&i>=0)?new THREE.Vector3(POFF[i][0],POFF[i][1],POFF[i][2]):new THREE.Vector3()};
  const pivotPos=o=>o.position.clone().add(offOf(o).applyEuler(o.rotation));
  const setRot=(o,k,val)=>{const f=offOf(o),p0=f.clone().applyEuler(o.rotation);o.rotation[k]=val;const p1=f.clone().applyEuler(o.rotation);o.position.add(p0).sub(p1)};
  const accent=()=>getComputedStyle(document.documentElement).getPropertyValue('--ac').trim()||'#2f7cf6';
 const enabled=()=>active&&view==='3d'&&!document.body.classList.contains('lite');
 const stp=()=>Math.max(.1,Math.min(16,Number(step.value)||1));
 const r1=v=>Math.round(v*10)/10;
 const syncInputs=()=>{const o=cur();if(o)AX.forEach((k,i)=>{inputs[i].value=String(r1(o.position[k]));RX[i].value=String(Math.round(o.rotation[k]*180/Math.PI*10)/10)})};
 const clearGizmo=()=>{if(gz3){if(gz3.parent)gz3.parent.remove(gz3);gz3.traverse(m=>{if(m.geometry)m.geometry.dispose();if(m.material)m.material.dispose()});gz3=null}};
  const clearHelper=()=>{clearGizmo();gd=null;if(helper){if(helper.parent)helper.parent.remove(helper);helper.geometry.dispose();helper.material.dispose();helper=null}};
  const GCOL=[0xe74c3c,0x2ecc71,0x3498db],GHI=0xffd54a;
  const buildGizmo=o=>{clearGizmo();const g=new THREE.Group();g.renderOrder=999;g.userData.vis=[];
   const vis=c=>{const m=new THREE.MeshBasicMaterial({color:c,depthTest:false,depthWrite:false,transparent:true,opacity:.95});return m},hid=()=>new THREE.MeshBasicMaterial({visible:false});
   const add=(geo,mat,pos,q,i,hit)=>{const m=new THREE.Mesh(geo,mat);m.position.copy(pos);m.quaternion.copy(q);m.frustumCulled=false;m.renderOrder=999;m.userData.k=i;m.userData.hit=!!hit;g.add(m);if(!hit)g.userData.vis.push(m)};
   AX.forEach((k,i)=>{const d=new THREE.Vector3(i===0?1:0,i===1?1:0,i===2?1:0);
    if(gmode==='move'){const q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d);
     add(new THREE.CylinderGeometry(.22,.22,9.2,8),vis(GCOL[i]),d.clone().multiplyScalar(4.6),q,i,false);
     add(new THREE.ConeGeometry(.95,2.8,16),vis(GCOL[i]),d.clone().multiplyScalar(10.4),q,i,false);
     add(new THREE.CylinderGeometry(1.7,1.7,14,6),hid(),d.clone().multiplyScalar(7.5),q,i,true)}
    else{const q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,0,1),d);
     add(new THREE.TorusGeometry(9,.2,8,72),vis(GCOL[i]),new THREE.Vector3(),q,i,false);
     add(new THREE.TorusGeometry(9,1.7,6,48),hid(),new THREE.Vector3(),q,i,true)}});
   add(new THREE.SphereGeometry(.75,12,10),vis(0xffffff),new THREE.Vector3(),new THREE.Quaternion(),-1,false);
   g.position.copy(pivotPos(o));pivot.add(g);gz3=g;scaleGizmo()};
  const markGizmo=k=>{if(!gz3)return;gz3.userData.vis.forEach(m=>{const i=m.userData.k;if(i<0)return;m.material.color.set(k===i?GHI:GCOL[i]);m.material.opacity=(k===null||k===i)?.95:.25})};
  const scaleGizmo=()=>{if(!gz3)return;const o=cur();if(!o)return;gz3.position.copy(pivotPos(o));pivot.updateMatrixWorld(true);const w=new THREE.Vector3();gz3.getWorldPosition(w);gz3.scale.setScalar(Math.max(.2,cam.position.distanceTo(w)/95*.62))};
  const tip=document.createElement('div');tip.style.cssText='position:absolute;z-index:7;pointer-events:none;padding:2px 8px;border-radius:7px;background:rgba(0,0,0,.75);color:#fff;font:600 12px ui-monospace,Menlo,monospace;display:none;white-space:nowrap';stage.appendChild(tip);
  const showTip=(e,t)=>{const r=stage.getBoundingClientRect();tip.textContent=t;tip.style.display='block';tip.style.left=Math.min(r.width-70,Math.max(4,e.clientX-r.left+14))+'px';tip.style.top=Math.max(4,e.clientY-r.top-34)+'px'};
  const updateHelper=()=>{const o=cur();if(!o){clearHelper();return}if(!gz3||gz3.userData.mode!==gmode){buildGizmo(o);gz3.userData.mode=gmode}else scaleGizmo();if(helper&&helper.userData.joint!==o)clearHelperOnly();if(!helper)helper=makeOutline(o);else helper.material.color.set(accent())};
  const clearHelperOnly=()=>{if(helper){if(helper.parent)helper.parent.remove(helper);helper.geometry.dispose();helper.material.dispose();helper=null}};
  const makeOutline=o=>{const bb=new THREE.Box3();let any=false;o.children.forEach(m=>{if(!m.isMesh||m.material===gMat||m.renderOrder>=998||!m.geometry)return;m.geometry.computeBoundingBox();const b=m.geometry.boundingBox.clone().translate(m.position);bb.union(b);any=true});
   if(!any)bb.set(new THREE.Vector3(-2,-2,-2),new THREE.Vector3(2,2,2));const sz=new THREE.Vector3(),c=new THREE.Vector3();bb.getSize(sz);bb.getCenter(c);
   const ln=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(sz.x+.3,sz.y+.3,sz.z+.3)),new THREE.LineBasicMaterial({color:accent(),depthTest:false,depthWrite:false,transparent:true,opacity:.95}));
   ln.position.copy(c);ln.renderOrder=998;ln.userData.joint=o;ln.frustumCulled=false;ln.update=()=>{};o.add(ln);return ln};
 // Панель встаёт по центру снизу и сама поднимается над панелью инструментов/видов, если те пристыкованы вниз
 const place=()=>{if(panel.style.display==='none')return;panel.style.bottom='';if(panel._x||panel._y)return;
  for(let n=0;n<4;n++){const r=panel.getBoundingClientRect();let need=0;
   ['tb','vr','gz'].forEach(id=>{const el=$(id);if(!el||getComputedStyle(el).display==='none')return;const q=el.getBoundingClientRect();if(q.width&&q.right>r.left+1&&q.left<r.right-1&&q.bottom>r.top&&q.top<r.bottom)need=Math.max(need,r.bottom-q.top+8)});
   if(!need)break;panel.style.bottom=((parseFloat(getComputedStyle(panel).bottom)||0)+need)+'px'}};
 const show=()=>{const on=enabled();panel.style.display=on?'flex':'none';if(on)place()};
 const resetUI=()=>{panel.classList.remove('has-selection');title.textContent='Моделирование';hint.textContent='Нажми на часть модели, затем тяни цветные оси (двигать) или кольца (вращать). Пустое место — вращение камеры.'};
 const deselect=()=>{if(selected<0&&!helper)return;selected=-1;clearHelper();resetUI();place();req()};
 const pickPart=e=>{const r=cv.getBoundingClientRect();ndc.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);cam.position.copy(cp);cam.updateMatrixWorld();scene.updateMatrixWorld(true);rc.setFromCamera(ndc,cam);
  const hits=rc.intersectObjects(base.concat(over).filter(m=>m.visible&&m.parent&&m.parent.visible),false);
  if(!hits.length){deselect();return}
  const a=partsNow(),i=a.indexOf(hits[0].object.parent);if(i<0){deselect();return}
  selected=i;remember(a[i]);panel.classList.add('has-selection');
  title.textContent=(a===jt&&a.length===NAMES.length?NAMES[i]:'Часть '+(i+1));
  syncInputs();updateHelper();place();req()};
 const move=(k,d)=>{const o=cur();if(!o)return;o.position[k]=Math.max(-128,Math.min(128,Math.round((o.position[k]+d)*100)/100));syncInputs();updateHelper();req()};
 const setActive=v=>{active=!!v;selected=-1;clearHelper();resetUI();pts.clear();btn.classList.toggle('on',active);document.body.classList.toggle('mp-on',active);
  if(active){anim=null;toolAtStart=tool;const ol=$('ol');if(ol&&getComputedStyle(ol).display!=='none'&&$('olx'))$('olx').click();try{closeTS()}catch(e){}}
  show();req()};
 btn.addEventListener('click',()=>setActive(!active));
 // Нажатие перехватываем до обычных инструментов (чтобы не рисовать по скину).
 // Короткое касание — выбор части, перетаскивание — вращение камеры, два пальца — масштаб и сдвиг.

 // ---- Блокбенч-подобные манипуляторы: тянем цветную ось (двигать) или кольцо (вращать) ----
 const setupCam=()=>{cam.position.copy(cp);cam.updateMatrixWorld();scene.updateMatrixWorld(true)};
 const hitGizmo=e=>{const r=cv.getBoundingClientRect();ndc.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);setupCam();rc.setFromCamera(ndc,cam);
  const hs=rc.intersectObjects(gz3.children.filter(m=>m.userData.hit),false);return hs.length?hs[0].object.userData.k:null};
 const proj=v=>{const r=cv.getBoundingClientRect(),p=v.clone().project(cam);return new THREE.Vector2((p.x+1)/2*r.width,(1-p.y)/2*r.height)};
 const startGizmo=(e,k)=>{const o=cur();anim=null;remember(o);setupCam();const w=new THREE.Vector3();gz3.getWorldPosition(w);
  const d=new THREE.Vector3(k===0?1:0,k===1?1:0,k===2?1:0).transformDirection(pivot.matrixWorld);
  const r=cv.getBoundingClientRect(),a=proj(w);
  gd={id:e.pointerId,k,mode:gmode,sx:e.clientX,sy:e.clientY,a};markGizmo(k);
  if(gmode==='move'){const b=proj(w.clone().addScaledVector(d,1)),df=b.clone().sub(a),len=df.length()||1e-6;gd.dir=df.multiplyScalar(1/len);gd.ppu=len;gd.p0=o.position[AX[k]]}
  else{const v=cam.position.clone().sub(w).normalize();gd.sign=Math.sign(d.dot(v))||1;gd.cx=r.left+a.x;gd.cy=r.top+a.y;gd.last=Math.atan2(e.clientY-gd.cy,e.clientX-gd.cx);gd.acc=0;gd.r0=o.rotation[AX[k]]}};
 cv.addEventListener('pointermove',e=>{if(!gd||e.pointerId!==gd.id)return;const o=cur();if(!o)return;const key=AX[gd.k];
  if(gd.mode==='move'){const t=((e.clientX-gd.sx)*gd.dir.x+(e.clientY-gd.sy)*gd.dir.y)/gd.ppu,sn=stp();o.position[key]=Math.max(-128,Math.min(128,Math.round(Math.round((gd.p0+t)/sn)*sn*100)/100))}
  else{const an=Math.atan2(e.clientY-gd.cy,e.clientX-gd.cx);let df=an-gd.last;if(df>Math.PI)df-=2*Math.PI;if(df<-Math.PI)df+=2*Math.PI;gd.acc+=df;gd.last=an;const deg=Math.round(gd.r0*180/Math.PI-gd.sign*gd.acc*180/Math.PI);setRot(o,key,deg*Math.PI/180);showTip(e,'∠'+key.toUpperCase()+' '+deg+'°')}
  if(gd.mode==='move')showTip(e,key.toUpperCase()+' '+(Math.round(o.position[key]*100)/100));
  syncInputs();updateHelper();markGizmo(gd.k);req()},true);
 const endG=e=>{if(gd&&e.pointerId===gd.id){gd=null;tip.style.display='none';markGizmo(null)}};cv.addEventListener('pointerup',endG);cv.addEventListener('pointercancel',endG);
 let pd0=1,multi=false;
 cv.addEventListener('pointerdown',e=>{if(!enabled())return;e.preventDefault();e.stopImmediatePropagation();if(e.pointerType==='mouse'&&e.button!==0)return;
  if(e.isPrimary){pts.clear();gd=null}
  try{cv.setPointerCapture(e.pointerId)}catch(_){}
  if(gz3&&cur()&&!gd&&pts.size===0){const h=hitGizmo(e);if(h!==null){startGizmo(e,h);return}}
  pts.set(e.pointerId,{x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY,mv:false});
  if(pts.size>=2){multi=true;const a=[...pts.values()];pd0=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)||1}else multi=false},true);
 cv.addEventListener('pointermove',e=>{const p=pts.get(e.pointerId);if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;
  if(pts.size>=2){const a=[...pts.values()],d=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)||1;zoomAt((a[0].x+a[1].x)/2,(a[0].y+a[1].y)/2,d/pd0);pd0=d;pan(dx/2,dy/2);p.mv=true;return}
  if(!p.mv&&Math.hypot(e.clientX-p.sx,e.clientY-p.sy)<6)return;p.mv=true;rot(dx,dy);if(helper)helper.update()});
 const end=e=>{const p=pts.get(e.pointerId);if(!p)return;pts.delete(e.pointerId);if(e.type==='pointerup'&&!p.mv&&!multi&&enabled())pickPart(e);if(!pts.size)multi=false};
 cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
 const rotBy=(k,deg)=>{const o=cur();if(!o)return;anim=null;setRot(o,k,o.rotation[k]+deg*Math.PI/180);syncInputs();updateHelper();req()};
  document.querySelectorAll('#movePartsPanel [data-axis]').forEach(b=>b.addEventListener('click',()=>{const d=(Number(b.dataset.dir)||1)*stp();if(gmode==='rot')rotBy(b.dataset.axis,Math.sign(d));else move(b.dataset.axis,d)}));
  RX.forEach((el,i)=>el.addEventListener('change',()=>{const o=cur(),v=Number(el.value);if(!o||!Number.isFinite(v))return;anim=null;setRot(o,AX[i],v*Math.PI/180);syncInputs();updateHelper();req()}));
  const setMode=m=>{gmode=m;panel.classList.toggle('m-move',m==='move');panel.classList.toggle('m-rot',m==='rot');$('mpModeMove').classList.toggle('on',m==='move');$('mpModeRot').classList.toggle('on',m==='rot');updateHelper();req()};
  panel.classList.add('m-move');$('mpMore').addEventListener('click',()=>panel.classList.toggle('more'));$('mpModeMove').addEventListener('click',()=>setMode('move'));$('mpModeRot').addEventListener('click',()=>setMode('rot'));
 inputs.forEach((el,i)=>el.addEventListener('change',()=>{const o=cur(),v=Number(el.value);if(!o)return;if(Number.isFinite(v))o.position[AX[i]]=Math.max(-128,Math.min(128,v));syncInputs();updateHelper();req()}));
 $('mpReset').addEventListener('click',()=>{const o=cur(),p=o&&originals.get(o);if(p){o.position.copy(p);const r=rotOrig.get(o);if(r)o.rotation.copy(r);syncInputs();updateHelper();req();toast('Часть возвращена на место')}});
 $('mpResetAll').addEventListener('click',()=>{partsNow().forEach(o=>{const p=originals.get(o);if(p)o.position.copy(p);const r=rotOrig.get(o);if(r)o.rotation.copy(r)});syncInputs();updateHelper();req();toast('Все части возвращены на места')});
 $('mpClose').addEventListener('click',()=>setActive(false));
 if(typeof addHandle==='function')addHandle(panel);
 const oldReq=req;req=function(){if(helper&&selected>=0)helper.update();if(gz3)scaleGizmo();oldReq()};
 const oldSetView=setView;setView=function(v){oldSetView(v);if(v!=='3d'){selected=-1;clearHelper();resetUI();pts.clear()}show()};
 // При смене модели (классика/slim, импорт JSON) выбор и запомненные позиции сбрасываются
 const oldClear=clearModel;clearModel=function(){const r=oldClear.apply(this,arguments);originals.clear();rotOrig.clear();gz3=null;if(selected>=0||helper){selected=-1;clearHelper();resetUI()}return r};
 // Выбрали другой инструмент (кнопкой или горячей клавишей) — режим перемещения выключается, чтобы не было двух активных
 const obs=new MutationObserver(()=>{if(active&&tool!==toolAtStart)setActive(false)});obs.observe($('tb'),{attributes:true,attributeFilter:['class'],subtree:true});
 // Открыли панель «Части модели» — перемещение закрываем, чтобы панели не накладывались
 const olb=$('olb');if(olb)olb.addEventListener('click',()=>{if(active)setActive(false)},true);
 // Панель инструментов или видов пристыковали в другое место / сменили размер окна — пересчитываем положение
 const relayout=new MutationObserver(place);[$('tb'),$('vr')].forEach(el=>el&&relayout.observe(el,{attributes:true,attributeFilter:['class','style']}));
 addEventListener('resize',place);
 const modeObs=new MutationObserver(show);modeObs.observe(document.body,{attributes:true,attributeFilter:['class']});
})();
