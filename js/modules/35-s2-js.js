
(function s2(){
 try{parts;FT;tplPart;tplFace;X;TW;TH;layers;al;pushU;commit;req;toast;tool;px1;fill;act;ovr;DX;dpr;view}catch(e){return setTimeout(s2,300)}
 const g=id=>document.getElementById(id),menu=g('b5m');
 if(!menu||!window.__lockOK)return setTimeout(s2,300);
 if(window.__s2)return;window.__s2=1;
 const LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
 const svg=p=>'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>';
 let lastPix=null;

 /* ================= 1. 3D-симметрия по осям X / Y / Z (центр части) ================= */
 let SYM={x:0,y:0,z:0};try{Object.assign(SYM,JSON.parse(LS('sp_symax')||'{}'))}catch(e){}
 const axes=()=>[0,1,2].filter(i=>SYM['xyz'[i]]);
 const rr=f=>f.r.map(Math.round);
 function to3(f,i,j){
  const P=parts[f.p],w=P[2],h=P[3],d=P[4],R=rr(f),s=(i+.5)/(R[2]-R[0])-.5,t=(j+.5)/(R[3]-R[1])-.5;
  switch(f.f){case 0:return[w/2,-t*h,-s*d];case 1:return[-w/2,-t*h,s*d];case 2:return[s*w,h/2,t*d];case 3:return[s*w,-h/2,-t*d];case 4:return[s*w,-t*h,d/2];default:return[-s*w,-t*h,-d/2]}
 }
 function from3(p,l,fi,v){
  const P=parts[p],w=P[2],h=P[3],d=P[4],x=v[0],y=v[1],z=v[2];let s,t;
  switch(fi){case 0:s=-z/d;t=-y/h;break;case 1:s=z/d;t=-y/h;break;case 2:s=x/w;t=z/d;break;case 3:s=x/w;t=-z/d;break;case 4:s=x/w;t=-y/h;break;default:s=-x/w;t=-y/h}
  const T=FT.find(q=>q.p===p&&q.l===l&&q.f===fi);if(!T)return null;
  const R=rr(T),W=R[2]-R[0],H=R[3]-R[1];
  return[R[0]+Math.max(0,Math.min(W-1,Math.floor((s+.5)*W+1e-6))),R[1]+Math.max(0,Math.min(H-1,Math.floor((t+.5)*H+1e-6)))];
 }
 function symList(x,y){
  const f=FT.find(t=>{const R=rr(t);return x>=R[0]&&x<R[2]&&y>=R[1]&&y<R[3]});if(!f)return[];
  const R=rr(f),v=to3(f,x-R[0],y-R[1]),ax=axes(),out=[],af=f.f<2?0:f.f<4?1:2;
  for(let m=1;m<(1<<ax.length);m++){
   const set=ax.filter((_,k)=>m>>k&1),w3=v.slice();set.forEach(a=>{w3[a]=-w3[a]});
   const q=from3(f.p,f.l,set.includes(af)?f.f^1:f.f,w3);
   if(q&&!(q[0]===x&&q[1]===y))out.push(q);
  }
  return out;
 }
 const px1b=window.px1;
 window.px1=function(x,y){
  px1b.apply(this,arguments);
  if(window.__symB||!axes().length||!FT.length||!window.__lockOK(x,y))return;
  window.__symB=1;try{symList(x,y).forEach(q=>px1b.call(this,q[0],q[1]))}finally{window.__symB=0}
 };
 const fill0=window.fill;
 window.fill=function(x,y){
  fill0.apply(this,arguments);
  if(window.__symB||!axes().length||!FT.length)return;
  window.__symB=1;try{symList(x,y).forEach(q=>fill0(q[0],q[1]))}finally{window.__symB=0}
 };

 /* ================= 2. Волшебная палочка / выделение ================= */
 let SEL=null,TOL=0,armed=null,swallow=false,restoreTool=null;
 const selOK=()=>SEL&&SEL.l===layers[al]&&SEL.w===TW&&SEL.h===TH;
 function setMask(m){
  let n=0,x0=TW,y0=TH,x1=-1,y1=-1;
  for(let k=0;k<m.length;k++)if(m[k]){n++;const x=k%TW,y=(k/TW)|0;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
  SEL=n?{m,n,l:layers[al],w:TW,h:TH,x0,y0,x1,y1}:null;
 }
 function wandSel(x,y,all){
  const d=X.getImageData(0,0,TW,TH).data,N=TW*TH,i0=(y*TW+x)*4,t0=d[i0],t1=d[i0+1],t2=d[i0+2],t3=d[i0+3],tol=TOL;
  const ok=i=>t3===0?d[i+3]===0:(d[i+3]!==0&&Math.abs(d[i]-t0)<=tol&&Math.abs(d[i+1]-t1)<=tol&&Math.abs(d[i+2]-t2)<=tol&&Math.abs(d[i+3]-t3)<=tol);
  const m=new Uint8Array(N);
  if(all){for(let k=0;k<N;k++)if(ok(k*4))m[k]=1}
  else{
   const st=[y*TW+x];m[st[0]]=1;
   while(st.length){const k=st.pop(),cx=k%TW,cy=(k/TW)|0;
    for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=cx+dx,ny=cy+dy;if(nx<0||ny<0||nx>=TW||ny>=TH)continue;const q=ny*TW+nx;if(m[q]||!ok(q*4))continue;m[q]=1;st.push(q)}}
  }
  setMask(m);sel=null;req();info();toast(SEL?'Выделено: '+SEL.n+' px':'Ничего не выделено');
 }
 const act0=window.act;
 window.act=function(x,y,first){
  lastPix=[x,y];
  if(armed||swallow){
   if(first&&armed){
    const k=armed;armed=null;swallow=true;
    wandSel(Math.max(0,Math.min(TW-1,x)),Math.max(0,Math.min(TH-1,y)),k==='all');
   }
   return;
  }
  return act0.apply(this,arguments);
 };
 const endP=()=>{if(swallow){swallow=false;if(restoreTool){const b=document.querySelector('[data-t='+restoreTool+']');restoreTool=null;if(b)b.click()}}};
 addEventListener('pointerup',endP,true);addEventListener('pointercancel',endP,true);
 function arm(k){
  armed=k;restoreTool=tool!=='pen'?tool:null;
  const p=document.querySelector('[data-t=pen]');if(p&&tool!=='pen')p.click();
  g('s2d').style.display='none';toast(k==='all'?'Тапни по цвету: выделю все пиксели такого цвета на слое':'Тапни по цвету: выделю смежную область');
 }
 const ovr0=window.ovr;
 window.ovr=function(c){
  ovr0.apply(this,arguments);
  if(!selOK())return;
  const S=SEL,lw=Math.max(1,Math.round(dpr()));DX.save();
  if(S.n>25000){DX.strokeStyle='#fff';DX.lineWidth=2;DX.strokeRect(ox+S.x0*c,oy+S.y0*c,(S.x1-S.x0+1)*c,(S.y1-S.y0+1)*c);DX.restore();return}
  const has=(x,y)=>x>=0&&y>=0&&x<TW&&y<TH&&S.m[y*TW+x]===1;
  DX.fillStyle='rgba(59,139,255,.35)';
  for(let y=S.y0;y<=S.y1;y++)for(let x=S.x0;x<=S.x1;x++)if(S.m[y*TW+x])DX.fillRect(ox+x*c,oy+y*c,c,c);
  DX.fillStyle='#fff';
  for(let y=S.y0;y<=S.y1;y++)for(let x=S.x0;x<=S.x1;x++){if(!S.m[y*TW+x])continue;
   if(!has(x,y-1))DX.fillRect(ox+x*c,oy+y*c,c,lw);if(!has(x,y+1))DX.fillRect(ox+x*c,oy+(y+1)*c-lw,c,lw);
   if(!has(x-1,y))DX.fillRect(ox+x*c,oy+y*c,lw,c);if(!has(x+1,y))DX.fillRect(ox+(x+1)*c-lw,oy+y*c,lw,c)}
  DX.restore();
 };

 /* ================= 3. Отражение / поворот 90° (выделение, рамка или весь слой) ================= */
 function xform(k){
  const l=layers[al];if(l.la){toast('α-замок слоя включён');return}
  let bx=0,by=0,bw=TW,bh=TH,inM=null,useSel=false;
  if(selOK()){bx=SEL.x0;by=SEL.y0;bw=SEL.x1-bx+1;bh=SEL.y1-by+1;inM=(x,y)=>SEL.m[y*TW+x]===1}
  else if(sel&&sel.w>0&&sel.h>0){bx=sel.x;by=sel.y;bw=sel.w;bh=sel.h;useSel=true}
  const rot=k==='rr'||k==='rl';let nx=bx,ny=by;
  if(rot){
   if(bh>TW||bw>TH){toast('Не помещается при повороте');return}
   nx=Math.max(0,Math.min(TW-bh,Math.round(bx+(bw-bh)/2)));ny=Math.max(0,Math.min(TH-bw,Math.round(by+(bh-bw)/2)));
  }
  const dst=(x,y)=>{const u=x-bx,v=y-by;
   if(k==='fh')return[bx+bw-1-u,y];if(k==='fv')return[x,by+bh-1-v];
   if(k==='rr')return[nx+bh-1-v,ny+u];return[nx+v,ny+bw-1-u]};
  pushU();
  const im=X.getImageData(0,0,TW,TH),u=new Uint32Array(im.data.buffer),cp=u.slice(),mv=[];
  for(let y=by;y<by+bh;y++)for(let x=bx;x<bx+bw;x++){if(inM&&!inM(x,y))continue;mv.push(y*TW+x)}
  mv.forEach(i=>{u[i]=0});
  const nm=inM?new Uint8Array(TW*TH):null;
  mv.forEach(i=>{const[dx,dy]=dst(i%TW,(i/TW)|0);if(dx<0||dy<0||dx>=TW||dy>=TH)return;u[dy*TW+dx]=cp[i];if(nm)nm[dy*TW+dx]=1});
  X.putImageData(im,0,0);commit();
  if(nm)setMask(nm);else if(useSel&&rot)sel={x:nx,y:ny,w:bh,h:bw};
  req();info();
 }
 function clearSel(){
  const l=layers[al];if(l.la){toast('α-замок слоя включён');return}
  if(!selOK()&&!(sel&&sel.w>0)){toast('Нет выделения');return}
  pushU();
  if(selOK()){const im=X.getImageData(0,0,TW,TH),u=new Uint32Array(im.data.buffer);for(let k=0;k<u.length;k++)if(SEL.m[k])u[k]=0;X.putImageData(im,0,0)}
  else X.clearRect(sel.x,sel.y,sel.w,sel.h);
  commit();req();
 }
 function invSel(){
  if(!selOK()){toast('Сначала выделите область палочкой');return}
  const m=new Uint8Array(TW*TH);for(let k=0;k<m.length;k++)m[k]=SEL.m[k]?0:1;setMask(m);req();info();
 }

 /* ================= 4. Копирование / вставка UV-грани ================= */
 const nm=f=>(tplPart[f.p]||'Часть')+(f.l?' (2)':'')+' · '+tplFace[f.f];
 let CLIP=null;
 function copyFace(i){const R=rr(FT[i]),w=R[2]-R[0],h=R[3]-R[1];CLIP={w,h,im:X.getImageData(R[0],R[1],w,h),t:nm(FT[i])};toast('Скопировано: '+CLIP.t+' ('+w+'×'+h+')')}
 function pasteFace(i,fh,fv){
  if(!CLIP){toast('Буфер пуст');return}
  const R=rr(FT[i]),w=R[2]-R[0],h=R[3]-R[1];
  if(w!==CLIP.w||h!==CLIP.h){toast('Размер грани '+w+'×'+h+', в буфере '+CLIP.w+'×'+CLIP.h);return}
  if(layers[al].la){toast('α-замок слоя включён');return}
  pushU();
  const im=new ImageData(new Uint8ClampedArray(CLIP.im.data),w,h),u=new Uint32Array(im.data.buffer);
  if(fh)for(let j=0;j<h;j++)u.subarray(j*w,j*w+w).reverse();
  if(fv){const row=new Uint32Array(w);for(let j=0;j<(h>>1);j++){const a=u.subarray(j*w,j*w+w),b=u.subarray((h-1-j)*w,(h-j)*w);row.set(a);a.set(b);b.set(row)}}
  X.putImageData(im,R[0],R[1]);commit();req();toast('Вставлено: '+CLIP.t+' → '+nm(FT[i]));
 }

 /* ================= Панель «Правка» (нижняя шторка) ================= */
 let sheet=null;
 function info(){
  if(!sheet)return;
  sheet.querySelector('#s2i').textContent=selOK()?'Выделено: '+SEL.n+' px · преобразования действуют на него':(sel&&sel.w>0)?'Рамка '+sel.w+'×'+sel.h+' · преобразования действуют на неё':'Выделения нет · преобразования действуют на весь слой «'+layers[al].n+'»';
  sheet.querySelector('#s2c').textContent=CLIP?'Буфер: '+CLIP.t+' ('+CLIP.w+'×'+CLIP.h+')':'Буфер пуст';
 }
 function fillFaces(){
  const A=sheet.querySelector('#s2a'),B=sheet.querySelector('#s2b'),ok=FT.length>0;
  sheet.querySelector('#s2f').style.display=ok?'':'none';
  if(!ok)return;
  const a0=A.value;A.innerHTML='';FT.forEach((f,i)=>A.add(new Option(nm(f),i)));
  let p=-1;if(lastPix)p=FT.findIndex(t=>{const R=rr(t);return lastPix[0]>=R[0]&&lastPix[0]<R[2]&&lastPix[1]>=R[1]&&lastPix[1]<R[3]});
  A.value=p>=0?p:(a0||0);
  const bv=B.value;B.innerHTML='';
  FT.forEach((f,i)=>{const R=rr(f);if(!CLIP||(R[2]-R[0]===CLIP.w&&R[3]-R[1]===CLIP.h))B.add(new Option(nm(f),i))});
  if(bv&&[...B.options].some(o=>o.value===bv))B.value=bv;
 }
 function openSheet(){
  armed=null;
  if(!sheet){
   sheet=document.createElement('div');sheet.id='s2d';sheet.className='md';
   sheet.innerHTML='<div class="pc"><b>Выделение</b><div class="r"><button class="b" data-a="wand">Палочка</button><button class="b" data-a="all">Все этого цвета</button></div>'+
   '<label>Допуск<input type="range" id="s2t" min="0" max="80" value="0"><span id="s2tv">0</span></label>'+
   '<div class="r"><button class="b" data-a="inv">Инвертировать</button><button class="b" data-a="clr">Очистить</button><button class="b" data-a="off">Снять</button></div><div class="hn" id="s2i"></div>'+
   '<b>Преобразование</b><div class="r"><button class="b" data-a="fh">↔ Отразить</button><button class="b" data-a="fv">↕ Отразить</button><button class="b" data-a="rr">↻ 90°</button><button class="b" data-a="rl">↺ 90°</button></div>'+
   '<div id="s2f" class="sl"><b>UV-грань</b><label>Из<select class="b" id="s2a"></select></label><div class="r"><button class="b" data-a="cp">Копировать грань</button></div><div class="hn" id="s2c"></div>'+
   '<label>В<select class="b" id="s2b"></select></label><div class="r"><label><input type="checkbox" id="s2x"> ↔</label><label><input type="checkbox" id="s2y"> ↕</label><button class="b on" data-a="ps">Вставить</button></div></div>'+
   '<div class="r"><button class="b" data-a="x">Закрыть</button></div></div>';
   document.body.appendChild(sheet);
   sheet.querySelector('#s2t').oninput=e=>{TOL=+e.target.value;sheet.querySelector('#s2tv').textContent=TOL};
   sheet.addEventListener('click',e=>{
    const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;
    if(a==='x')sheet.style.display='none';
    else if(a==='wand'||a==='all')arm(a);
    else if(a==='off'){SEL=null;sel=null;req();info()}
    else if(a==='clr')clearSel();else if(a==='inv')invSel();
    else if(a==='cp'){copyFace(+sheet.querySelector('#s2a').value);fillFaces()}
    else if(a==='ps')pasteFace(+sheet.querySelector('#s2b').value,sheet.querySelector('#s2x').checked,sheet.querySelector('#s2y').checked);
    else xform(a);
    info();
   });
  }
  fillFaces();info();sheet.style.display='flex';
 }
 const bE=document.createElement('button');bE.className='b';bE.id='s2E';bE.type='button';bE.title='Выделение, поворот, копирование граней';
 bE.innerHTML=svg('<rect x="4" y="4" width="16" height="16" rx="1" stroke-dasharray="3 3"/><path d="M9 12h6M12 9v6"/>')+'<span>Правка</span>';
 bE.onclick=openSheet;menu.appendChild(bE);

 /* ================= Кнопки осей симметрии в меню «⋯» ================= */
 const row=document.createElement('div');row.style.cssText='grid-column:1/-1;display:flex;align-items:center;gap:4px;padding:2px 4px';
 row.innerHTML='<span style="flex:1;font-size:12px;opacity:.8">Симметрия по центру части</span>';
 const sb={};
 ['x','y','z'].forEach(k=>{
  const b=document.createElement('button');b.className='b';b.type='button';b.textContent=k.toUpperCase();b.style.cssText='width:40px;height:34px;padding:0;justify-content:center';
  b.onclick=()=>{SYM[k]=SYM[k]?0:1;LS('sp_symax',JSON.stringify(SYM));sync();toast(axes().length?'Симметрия: '+['x','y','z'].filter(q=>SYM[q]).join(' + ').toUpperCase():'Осевая симметрия выключена')};
  sb[k]=b;row.appendChild(b);
 });
 row.onclick=e=>e.stopPropagation();menu.appendChild(row);
 const sync=()=>['x','y','z'].forEach(k=>sb[k].classList.toggle('on',!!SYM[k]));sync();
})();
