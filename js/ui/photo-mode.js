/* photo-mode.js — режим «Фото»: просмотр скина в 3D без инструментов рисования.
   Рендер — собственный растеризатор на Canvas 2D: без WebGL, без three.js, без интернета.
   Модели (обычная/слим) берутся из js/data/photo-models.js (window.SP_PHOTO). Кнопка добавляется в menu-tabs.js.
   Свет и фон — из настроек редактора (cfg). API: window.spPhoto.open(), window.spPhoto.close() */
try{(()=>{
const D=window.SP_PHOTO;
if(!D){window.spPhoto={open(){window.spPhoto.err='нет данных моделей (js/data/photo-models.js)'},close(){},err:'нет данных моделей (js/data/photo-models.js)'};return}
const T=m=>{try{toast(m)}catch(e){}};
const mk=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const VARS=['--mn-bg','--mn-panel','--mn-panel2','--mn-line','--mn-text','--mn-muted','--mn-blue'];
const HOME={yaw:Math.PI-0.5,pitch:0.12,dist:6.2},GAP=0.7,TANH=Math.tan(17.5*Math.PI/180),NEAR=0.05;
const I9=[1,0,0,0,1,0,0,0,1];

let ov,cv,ctx,img=null,buf,zb,tex=null,raf=0,idleT=0,need=true,fast=false;
let kind='wide',posed=true,litP=true,own=false,Fs=[],figs=[],ctr=[0,1,0],tgt=[0,1,0];
let ws,shb,psb,sp,onCfg=null,syncs=[];
const v={yaw:HOME.yaw,pitch:HOME.pitch,dist:HOME.dist};
const C={px:0,py:0,pz:0,rx:1,ry:0,rz:0,ux:0,uy:1,uz:0,fx:0,fy:0,fz:1,l1:[0,1,0],l2:[0,1,0]};
const LI={a:.54,i1:.51,i2:.24};

/* ---------- скин: приведение к квадрату 64k (старый 64x32 конвертируется) ---------- */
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
 try{const d=c.getContext('2d').getImageData(0,0,c.width,c.height);tex={s:c.width,d:new Uint32Array(d.data.buffer)}}
 catch(e){T('Не удалось прочитать скин');return false}
 own=!def;
 if(auto){const s=isSlim(c)?'slim':'wide';if(s!==kind){kind=s;layout();syncSeg();T(s==='slim'?'Определена слим-модель':'Определена обычная модель')}}
 req();return true;
}
function loadDefault(){
 const k=kind,im=new Image();im.onload=()=>{if(!own&&k===kind)setSkin(im,false,true)};im.src=D[kind].skin;
}

/* ---------- геометрия: аффинные преобразования 3x3 + сдвиг ---------- */
const mm=(a,b)=>{const r=new Array(9);for(let i=0;i<3;i++)for(let j=0;j<3;j++)r[i*3+j]=a[i*3]*b[j]+a[i*3+1]*b[3+j]+a[i*3+2]*b[6+j];return r};
const mv=(a,p)=>[a[0]*p[0]+a[1]*p[1]+a[2]*p[2],a[3]*p[0]+a[4]*p[1]+a[5]*p[2],a[6]*p[0]+a[7]*p[1]+a[8]*p[2]];
const comp=(A,B)=>{const t=mv(A.m,B.t);return{m:mm(A.m,B.m),t:[t[0]+A.t[0],t[1]+A.t[1],t[2]+A.t[2]]}};
function qmat(q){
 const x=q[0],y=q[1],z=q[2],w=q[3],x2=x+x,y2=y+y,z2=z+z,xx=x*x2,xy=x*y2,xz=x*z2,yy=y*y2,yz=y*z2,zz=z*z2,wx=w*x2,wy=w*y2,wz=w*z2;
 return[1-(yy+zz),xy-wz,xz+wy,xy+wz,1-(xx+zz),yz-wx,xz-wy,yz+wx,1-(xx+yy)];
}
function worlds(M,F){
 const w=new Array(M.nodes.length);
 const go=(i,P)=>{const n=M.nodes[i],L={m:(posed&&n.r)?qmat(n.r):I9,t:n.t||[0,0,0]},W=comp(P,L);w[i]=W;(n.c||[]).forEach(c=>go(c,W))};
 go(M.root,F);return w;
}
/* две фигуры из одних данных: спереди и (правее на экране) сзади */
function layout(){
 const M=D[kind],id={m:I9,t:[0,0,0]};Fs=[];
 [1,-1].forEach((k,i)=>{
  const w0=worlds(M,id);let a0=1e9,a1=-1e9,c0=1e9,c1=-1e9;
  M.nodes.forEach((n,ni)=>{if(n.m==null)return;const m=M.meshes[n.m],a=w0[ni];
   for(let j=0;j<m.p.length;j+=3){const p=mv(a.m,[m.p[j],m.p[j+1],m.p[j+2]]),x=p[0]+a.t[0],z=p[2]+a.t[2];
    if(x<a0)a0=x;if(x>a1)a1=x;if(z<c0)c0=z;if(z>c1)c1=z}});
  Fs.push(comp({m:i?[-1,0,0,0,1,0,0,0,-1]:I9,t:[k*GAP,0,0]},{m:I9,t:[-(a0+a1)/2,0,-(c0+c1)/2]}));
 });
 figs=Fs.map(F=>worlds(M,F));
 const lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];
 figs.forEach(w=>M.nodes.forEach((n,ni)=>{if(n.m==null)return;const m=M.meshes[n.m],a=w[ni];
  for(let j=0;j<m.p.length;j+=3){const p=mv(a.m,[m.p[j],m.p[j+1],m.p[j+2]]);
   for(let q=0;q<3;q++){const x=p[q]+a.t[q];if(x<lo[q])lo[q]=x;if(x>hi[q])hi[q]=x}}}));
 ctr=[(lo[0]+hi[0])/2,(lo[1]+hi[1])/2,(lo[2]+hi[2])/2];tgt=ctr.slice();
 req();
}
function applyPose(){figs=Fs.map(F=>worlds(D[kind],F));req()}

/* ---------- свет и фон: берутся из настроек редактора (cfg) ---------- */
const CF=()=>{try{return typeof cfg!=='undefined'&&cfg?cfg:{}}catch(e){return{}}};
const gv=(k,d)=>{const x=CF()[k];return x==null?d:x};
function applyLight(){
 const b=gv('lb',100)/100,s=gv('ls',60)/100,k=.85*s;
 if(litP&&gv('lm','bb')==='bb'){LI.i1=k*b;LI.i2=.4*s*b;LI.a=b*(1.05-k)}
 else{LI.a=b;LI.i1=LI.i2=0}
 req();
}
function bg(){
 if(!ov)return;
 const c=CF();ov.style.background='';
 if(c.b3){ov.style.background=c.b3;return}
 ov.style.backgroundColor='var(--bg)';
 const st=document.getElementById('stage');if(!st)return;
 const s=getComputedStyle(st);
 if(s.backgroundColor&&s.backgroundColor!=='rgba(0, 0, 0, 0)')ov.style.backgroundColor=s.backgroundColor;
 if(s.backgroundImage&&s.backgroundImage!=='none'){ov.style.backgroundImage=s.backgroundImage;ov.style.backgroundSize=s.backgroundSize;ov.style.backgroundPosition=s.backgroundPosition}
}

/* ---------- камера ---------- */
const nz=(x,y,z)=>{const l=Math.hypot(x,y,z)||1;return[x/l,y/l,z/l]};
function place(){
 const cp=Math.cos(v.pitch),ox=v.dist*Math.sin(v.yaw)*cp,oy=v.dist*Math.sin(v.pitch),oz=v.dist*Math.cos(v.yaw)*cp;
 C.px=tgt[0]+ox;C.py=tgt[1]+oy;C.pz=tgt[2]+oz;
 const f=nz(-ox,-oy,-oz),r=nz(-f[2],0,f[0]);
 C.fx=f[0];C.fy=f[1];C.fz=f[2];C.rx=r[0];C.ry=r[1];C.rz=r[2];
 C.ux=r[1]*f[2]-r[2]*f[1];C.uy=r[2]*f[0]-r[0]*f[2];C.uz=r[0]*f[1]-r[1]*f[0];
 if(gv('lf',true)){C.l1=nz(ox,oy+v.dist*.8,oz);C.l2=nz(-ox*.3,v.dist*.4,-oz*.5)}
 else{C.l1=nz(.2,1,-.7);C.l2=nz(-.2,1,.7)}
}
function pan(dx,dy){
 const s=v.dist*0.0016;
 tgt[0]+=-dx*s*C.rx+dy*s*C.ux;tgt[1]+=-dx*s*C.ry+dy*s*C.uy;tgt[2]+=-dx*s*C.rz+dy*s*C.uz;
 tgt[1]=Math.max(-0.5,Math.min(2.5,tgt[1]));req(true);
}

/* ---------- растеризатор ---------- */
let RW=1,RH=1,RHW=0,RHH=0,RKX=1,RKY=1;
const VX=new Float64Array(64),VY=new Float64Array(64),VW=new Float64Array(64),WX=new Float64Array(64),WY=new Float64Array(64),WZ=new Float64Array(64);
function clipNear(p){
 const o=[];
 for(let i=0;i<p.length;i++){
  const a=p[i],b=p[(i+1)%p.length],ai=a[2]>=NEAR,bi=b[2]>=NEAR;
  if(ai)o.push(a);
  if(ai!==bi){const t=(NEAR-a[2])/(b[2]-a[2]);o.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,NEAR,a[3]+(b[3]-a[3])*t,a[4]+(b[4]-a[4])*t])}
 }
 return o;
}
function tri(a,b,c,f){
 const x0=RHW+a[0]/a[2]*RKX,y0=RHH-a[1]/a[2]*RKY,x1=RHW+b[0]/b[2]*RKX,y1=RHH-b[1]/b[2]*RKY,x2=RHW+c[0]/c[2]*RKX,y2=RHH-c[1]/c[2]*RKY;
 const area=(x1-x0)*(y2-y0)-(x2-x0)*(y1-y0);if(Math.abs(area)<1e-9)return;
 const ia=1/area,i0=1/a[2],i1=1/b[2],i2=1/c[2],u0=a[3]*i0,u1=b[3]*i1,u2=c[3]*i2,t0=a[4]*i0,t1=b[4]*i1,t2=c[4]*i2;
 const mnx=Math.max(0,Math.floor(Math.min(x0,x1,x2))),mxx=Math.min(RW-1,Math.ceil(Math.max(x0,x1,x2)));
 const mny=Math.max(0,Math.floor(Math.min(y0,y1,y2))),mxy=Math.min(RH-1,Math.ceil(Math.max(y0,y1,y2)));
 if(mnx>mxx||mny>mxy)return;
 const d1=(y2-y0)*ia,d2=-(y1-y0)*ia,TS=tex.s,TD=tex.d,E=-1e-5;
 for(let y=mny;y<=mxy;y++){
  const py=y+.5,px=mnx+.5;
  let l1=((px-x0)*(y2-y0)-(py-y0)*(x2-x0))*ia,l2=((x1-x0)*(py-y0)-(y1-y0)*(px-x0))*ia,row=y*RW;
  for(let x=mnx;x<=mxx;x++,l1+=d1,l2+=d2){
   if(l1<E||l2<E)continue;const l0=1-l1-l2;if(l0<E)continue;
   const iw=l0*i0+l1*i1+l2*i2,k=row+x;if(iw<=zb[k])continue;
   let tx=((l0*u0+l1*u1+l2*u2)/iw*TS)|0,ty=((l0*t0+l1*t1+l2*t2)/iw*TS)|0;
   if(tx<0)tx=0;else if(tx>=TS)tx=TS-1;if(ty<0)ty=0;else if(ty>=TS)ty=TS-1;
   const p=TD[ty*TS+tx];if((p>>>24)<13)continue;
   let r=(p&255)*f,g=((p>>8)&255)*f,bl=((p>>16)&255)*f;
   if(r>255)r=255;if(g>255)g=255;if(bl>255)bl=255;
   buf[k]=0xff000000|((bl|0)<<16)|((g|0)<<8)|(r|0);zb[k]=iw;
  }
 }
}
function mesh(m,a){
 const P=m.p,N=m.n,U=m.u,I=m.i,nv=P.length/3,A=a.m,tt=a.t;
 for(let k=0;k<nv;k++){
  const x=P[k*3],y=P[k*3+1],z=P[k*3+2];
  const wx=A[0]*x+A[1]*y+A[2]*z+tt[0],wy=A[3]*x+A[4]*y+A[5]*z+tt[1],wz=A[6]*x+A[7]*y+A[8]*z+tt[2];
  WX[k]=wx;WY[k]=wy;WZ[k]=wz;
  const dx=wx-C.px,dy=wy-C.py,dz=wz-C.pz;
  VX[k]=dx*C.rx+dy*C.ry+dz*C.rz;VY[k]=dx*C.ux+dy*C.uy+dz*C.uz;VW[k]=dx*C.fx+dy*C.fy+dz*C.fz;
 }
 for(let t=0;t<I.length;t+=3){
  const q0=I[t],q1=I[t+1],q2=I[t+2];
  if(VW[q0]<NEAR&&VW[q1]<NEAR&&VW[q2]<NEAR)continue;
  const nx=N[q0*3],ny=N[q0*3+1],nzz=N[q0*3+2];
  const wnx=A[0]*nx+A[1]*ny+A[2]*nzz,wny=A[3]*nx+A[4]*ny+A[5]*nzz,wnz=A[6]*nx+A[7]*ny+A[8]*nzz;
  if(wnx*(WX[q0]-C.px)+wny*(WY[q0]-C.py)+wnz*(WZ[q0]-C.pz)>=0)continue;
  const f=LI.a+LI.i1*Math.max(0,wnx*C.l1[0]+wny*C.l1[1]+wnz*C.l1[2])+LI.i2*Math.max(0,wnx*C.l2[0]+wny*C.l2[1]+wnz*C.l2[2]);
  let poly=[[VX[q0],VY[q0],VW[q0],U[q0*2],U[q0*2+1]],[VX[q1],VY[q1],VW[q1],U[q1*2],U[q1*2+1]],[VX[q2],VY[q2],VW[q2],U[q2*2],U[q2*2+1]]];
  if(VW[q0]<NEAR||VW[q1]<NEAR||VW[q2]<NEAR)poly=clipNear(poly);
  for(let j=1;j+1<poly.length;j++)tri(poly[0],poly[j],poly[j+1],f);
 }
}
function render(scale){
 if(!ctx||!cv)return;
 const cw=cv.clientWidth,ch=cv.clientHeight;if(!cw||!ch)return;
 let pr=Math.min(devicePixelRatio||1,2)*scale;if(cw*ch*pr*pr>1.8e6)pr=Math.sqrt(1.8e6/(cw*ch));
 const W=Math.max(1,Math.round(cw*pr)),H=Math.max(1,Math.round(ch*pr));
 if(!img||cv.width!==W||cv.height!==H){cv.width=W;cv.height=H;img=ctx.createImageData(W,H);buf=new Uint32Array(img.data.buffer);zb=new Float32Array(W*H)}
 buf.fill(0);zb.fill(0);
 RW=W;RH=H;RHW=W/2;RHH=H/2;RKY=RHH/TANH;RKX=RHW/(TANH*(cw/ch));
 if(tex){const M=D[kind];figs.forEach(w=>M.nodes.forEach((n,ni)=>{if(n.m!=null)mesh(M.meshes[n.m],w[ni])}))}
 ctx.putImageData(img,0,0);
}

/* ---------- ввод ---------- */
const ptr=new Map();let pd=0,pm=null;
function bind(){
 cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);ptr.set(e.pointerId,{x:e.clientX,y:e.clientY,b:e.button});
  if(ptr.size===2){const a=[...ptr.values()];pd=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y);pm={x:(a[0].x+a[1].x)/2,y:(a[0].y+a[1].y)/2}}});
 cv.addEventListener('pointermove',e=>{const p=ptr.get(e.pointerId);if(!p)return;
  if(ptr.size===1){const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;
   if(p.b===2||e.shiftKey)pan(dx,dy);
   else{v.yaw-=dx*0.01;v.pitch=Math.max(-1.45,Math.min(1.45,v.pitch+dy*0.01));req(true)}}
  else if(ptr.size===2){p.x=e.clientX;p.y=e.clientY;const a=[...ptr.values()],d=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y),m={x:(a[0].x+a[1].x)/2,y:(a[0].y+a[1].y)/2};
   if(pd>0)v.dist=Math.max(1.5,Math.min(14,v.dist*pd/d));
   if(pm)pan(m.x-pm.x,m.y-pm.y);
   pd=d;pm=m;req(true)}});
 const up=e=>{ptr.delete(e.pointerId);if(ptr.size<2){pd=0;pm=null}};
 cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 cv.addEventListener('contextmenu',e=>e.preventDefault());
 cv.addEventListener('wheel',e=>{e.preventDefault();v.dist=Math.max(1.5,Math.min(14,v.dist*Math.exp(e.deltaY*0.001)));req(true)},{passive:false});
}
function req(f){if(f)fast=true;need=true;if(!raf&&ctx)raf=requestAnimationFrame(frame)}
function frame(){
 raf=0;if(!ctx||!need)return;need=false;const fs=fast;fast=false;
 place();render(fs?0.5:1);
 if(fs){clearTimeout(idleT);idleT=setTimeout(()=>req(false),160)}
}
function reset(){v.yaw=HOME.yaw;v.pitch=HOME.pitch;v.dist=HOME.dist;tgt=ctr.slice();req()}

/* ---------- интерфейс: урезанная копия редактора (без рисования) ---------- */
const svg=p=>'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>';
const IC={
 menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/>',
 pose:'<circle cx="12" cy="4.5" r="2"/><path d="M12 7v7M5 10l7-1.5 7 1.5M12 14l-3.5 7M12 14l3.5 7"/>',
 fit:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/><rect x="9" y="9" width="6" height="6" rx="1"/>',
 cam:'<path d="M4 8h3l1.5-2h7L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
 pal:'<path d="M12 3a9 9 0 1 0 0 18c1.2 0 2-.8 2-1.8 0-.6-.3-1-.6-1.4-.3-.4-.4-.8-.4-1.2 0-1 .8-1.6 1.8-1.6H17a4 4 0 0 0 4-4c0-4-4-8-9-8z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7" r="1"/>',
 set:'<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>'
};
function ico(sel,fb){const e=document.querySelector(sel),g=e&&e.querySelector('svg');return g?g.outerHTML:svg(fb)}
function btn(h,t,f,c){const b=mk('button','b'+(c?' '+c:''),h);b.type='button';b.title=t;b.setAttribute('aria-label',t);b.onclick=f;return b}
function syncSeg(){if(ws)ws.textContent=kind==='slim'?'Slim':'Wide'}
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
 try{if(typeof setc==='function')setc(k,val);else CF()[k]=val}catch(e){}
 applyLight();bg();syncSet();
}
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
 ws=btn('Wide','Модель: Wide ⇄ Slim',()=>{kind=kind==='wide'?'slim':'wide';layout();syncSeg();if(!own)loadDefault()});
 top.append(
  btn(svg(IC.menu),'Выйти из режима «Фото»',close,'ic px'),
  ws,mk('i','sp'),
  btn('Загрузить скин','Загрузить скин',()=>fin.click()),
  btn('Из редактора','Скин из редактора',()=>{try{const s=flat();if(s&&s.width){setSkin(s,false);T('Скин из редактора')}}catch(e){T('Редактор ещё не готов')}}),
  btn(ico('#st',IC.set),'Настройки',()=>{const b=document.getElementById('st');if(b)b.click()},'ic'),
  fin);
 shb=btn(ico('#sh',IC.sun),'Освещение и тени вкл/выкл',()=>{litP=!litP;shb.classList.toggle('on',litP);applyLight()},'on');
 psb=btn(ico('#zb',IC.pose),'Поза из модели / прямая стойка',()=>{posed=!posed;psb.classList.toggle('on',posed);applyPose();T(posed?'Поза из модели':'Прямая стойка')},'on');
 sp=mk('div','pps');
 tb.append(shb,psb,
  btn(ico('#zr',IC.fit),'Вернуть вид по центру',reset),
  btn(svg(IC.cam),'Снимок',()=>{try{place();render(1);cv.toBlob(b=>{if(!b)return;const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='skin-photo.png';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)},'image/png')}catch(e){T('Не удалось сделать снимок')}}),
  btn(svg(IC.pal),'Свет и фон',()=>sp.classList.toggle('on')));
 /* шторка «Свет и фон» (общие cfg с редактором) */
 sp.append(mk('b',null,'Свет и фон'),mk('div','hn','Те же настройки, что в редакторе'));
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
 if(ov&&ov.classList.contains('on'))return;
 try{
  if(!ov)ui();
  theme();ov.classList.add('on');document.documentElement.classList.add('phon');
  try{if(typeof lit!=='undefined')litP=!!lit}catch(e){}
  if(shb)shb.classList.toggle('on',litP);
  const e0=ov.querySelector('.pe');if(e0)e0.style.display='none';
  go();bg();syncSet();
 }catch(e){console.error('photo-mode open',e);SP.err=String(e&&e.message||e);showErr('Ошибка: '+SP.err)}
}
function go(){
 ctx=cv.getContext('2d');
 if(!ctx)throw new Error('Canvas недоступен на этом устройстве');
 layout();applyLight();syncSeg();
 if(!own)loadDefault();
 addEventListener('resize',onSize);
 reset();
}
function onSize(){req()}
function close(){
 if(!ov)return;ov.classList.remove('on');document.documentElement.classList.remove('phon');
 removeEventListener('resize',onSize);
 if(raf){cancelAnimationFrame(raf);raf=0}
 clearTimeout(idleT);
 ctx=null;img=buf=zb=null;cv.width=cv.height=1;ptr.clear();
}
const SP={open,close,err:''};window.spPhoto=SP;
})()}catch(e){console.error('photo-mode.js',e)}
