
(function b1(){
 try{act;px1;pickAny;comp;XC;setColor;toast;P;P2;cv;D;v2;px;inb;rects;FT;PAIR;base;over;req;setInfo;TW;TH;ndc;rc;cam;cp;scene;r2h;commit}catch(e){return setTimeout(b1,250)}
 const g=id=>document.getElementById(id),st=g('stage'),qd=g('qd'),qpe=g('qpe');
 if(!st||!qd||!qpe)return setTimeout(b1,250);
 if(window.__b1)return;window.__b1=1;
 const LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
 let soloOn=false,soloArm=false,prev=null,lockOn=LS('sp_lock')==='1',lockR=null,lockM=null;

 /* ---------- 1. Долгое нажатие: взять цвет ---------- */
 const MS=450,TOL=9;let lt=0,lid=null,sx=0,sy=0,ex=0,ey=0,blk=null;const down=new Set();
 const skip=()=>!gOn('lpick')||tool==='pick'||tool==='shape'||tool==='sel'||soloArm||document.body.classList.contains('mp-on');
 const stop=()=>{clearTimeout(lt);lt=0;lid=null};
 function sample(){
  const id=lid;lt=0;lid=null;let hex=null;
  if(snap){X.putImageData(snap,0,0);snap=null;req()}
  if(view==='2d'){
   const p=px({clientX:ex,clientY:ey});if(!inb(p))return;
   comp();const d=XC.getImageData(p[0],p[1],1,1).data;if(d[3])hex=r2h(d[0],d[1],d[2]);
  }else{
   const r=cv.getBoundingClientRect();
   ndc.set((ex-r.left)/r.width*2-1,-((ey-r.top)/r.height)*2+1);
   cam.position.copy(cp);cam.updateMatrixWorld();scene.updateMatrixWorld(true);rc.setFromCamera(ndc,cam);comp();
   for(const h of rc.intersectObjects(base.concat(over).filter(m=>m.visible),false)){
    if(!h.uv)continue;
    const x=Math.max(0,Math.min(TW-1,Math.floor(h.uv.x*TW))),y=Math.max(0,Math.min(TH-1,Math.floor((1-h.uv.y)*TH))),d=XC.getImageData(x,y,1,1).data;
    if(d[3]>=Math.max(1,mat.alphaTest*255)){hex=r2h(d[0],d[1],d[2]);break}
   }
  }
  if(snap){X.putImageData(snap,0,0);snap=null}
  blk=id;const q=P.get(id);if(q)q.idle=true;
  if(!hex){toast('Здесь пусто');req();return}
  setColor(hex);try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}
  toast('Цвет '+hex);req();
 }
 st.addEventListener('pointerdown',e=>{
  if(e.pointerType==='mouse')return;
  down.add(e.pointerId);
  if(down.size>1){stop();return}
  if(!(e.target===cv||e.target===D||e.target===v2)||skip())return;
  lid=e.pointerId;sx=ex=e.clientX;sy=ey=e.clientY;clearTimeout(lt);lt=setTimeout(sample,MS);
 },true);
 st.addEventListener('pointermove',e=>{
  if(e.pointerId===blk){e.stopPropagation();return}
  if(e.pointerId===lid){ex=e.clientX;ey=e.clientY;if(Math.hypot(ex-sx,ey-sy)>TOL)stop()}
 },true);
 const end=e=>{down.delete(e.pointerId);if(e.pointerId===lid)stop();if(e.pointerId===blk)blk=null;lockR=lockM=null};
 ['pointerup','pointercancel'].forEach(n=>addEventListener(n,end,true));

 /* ---------- 2. Не вылезать за грань ---------- */
 const faceAt=(x,y)=>rects.find(r=>x>=r[0]&&x<r[2]&&y>=r[1]&&y<r[3])||null;
 const mirR=r=>{const f=FT.find(t=>t.r===r);if(!f)return null;const ff=f.f<2?1-f.f:f.f,t=FT.find(q=>q.p===PAIR[f.p]&&q.l===f.l&&q.f===ff);return t?t.r:null};
 const setLock=r=>{lockR=r;lockM=r?mirR(r):null};
 const act0=window.act,px0=window.px1;
 window.act=function(x,y,first){
  if(lockOn&&first)setLock(faceAt(Math.max(0,Math.min(TW-1,x)),Math.max(0,Math.min(TH-1,y))));
  return act0.apply(this,arguments);
 };
 window.__lockOK=function(x,y){if(!lockOn)return true;const r=faceAt(x,y);if(!r)return false;if(!lockR)setLock(r);return r===lockR||r===lockM};
 window.px1=function(x,y){
  if(lockOn&&!window.__symB&&!window.__lockOK(x,y))return;
  return px0.apply(this,arguments);
 };

 /* ---------- 3–4. Кнопки: слой / грань / часть ---------- */
 const mk=(id,t,title,fn)=>{const b=document.createElement('button');b.className='b b1';b.id=id;b.type='button';b.title=title;b.setAttribute('aria-label',title);b.textContent=t;b.onclick=fn;return b};
 const sync=()=>{
  {const t=layer?'Вн':'Осн';if(bL.textContent!==t)bL.textContent=t}bL.classList.toggle('on',!!layer);
  bK.classList.toggle('on',lockOn);bS.classList.toggle('on',soloOn||soloArm);
  if(soloOn&&prev&&base.length&&!prev.has(base[0])){prev=null;soloOn=false}
 };
 const bL=mk('b1L','Осн','Слой модели: основа / внешний',()=>{commit();layer^=1;sync();try{setInfo()}catch(e){}req();toast(layer?'Внешний слой модели':'Основа модели')});
 const bK=mk('b1K','▣','Не вылезать за грань',()=>{lockOn=!lockOn;LS('sp_lock',lockOn?'1':'0');lockR=lockM=null;sync();toast(lockOn?'Рисую только внутри грани':'Рисование без ограничений')});
 const bS=mk('b1S','◎','Только выбранная часть',()=>{
  if(soloOn){if(prev)prev.forEach((v,m)=>{m.visible=v});prev=null;soloOn=false;sync();req();toast('Все части показаны');return}
  if(view!=='3d'){toast('Режим «только часть» — в 3D');return}
  soloArm=!soloArm;sync();toast(soloArm?'Тапни по части модели':'Отменено');
 });
 qpe.after(document.createElement('i'),bL,bK,bS);

 let tid=null,tx=0,ty=0;
 st.addEventListener('pointerdown',e=>{
  if(!soloArm||e.target!==cv)return;
  e.stopPropagation();e.preventDefault();tid=e.pointerId;tx=e.clientX;ty=e.clientY;
 },true);
 addEventListener('pointerup',e=>{
  if(e.pointerId!==tid)return;tid=null;
  if(!soloArm||Math.hypot(e.clientX-tx,e.clientY-ty)>10)return;
  const h=pickAny(e);soloArm=false;
  if(!h){sync();toast('Мимо модели');return}
  const part=h.object.parent;prev=new Map();
  base.concat(over).forEach(m=>{prev.set(m,m.visible);m.visible=(m.parent===part)});
  soloOn=true;sync();req();toast('Показана только эта часть');
 },true);

 sync();setInterval(sync,500);
})();
