
(function s3(){
 try{FT;TW;TH;ox;oy;sc;D;dpr;req;view;flat;toast;tool;TS;saveTS;ovr;DX}catch(e){return setTimeout(s3,300)}
 const g=id=>document.getElementById(id),st=g('stage'),menu=g('b5m'),qpe=g('qpe'),qd=g('qd');
 if(!st||!menu||!qpe||!qd||!g('s2E'))return setTimeout(s3,300);
 if(window.__s3)return;window.__s3=1;
 const LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
 const svg=p=>'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>';
 const mkItem=(id,ic,txt,fn)=>{const b=document.createElement('button');b.className='b';b.id=id;b.type='button';b.innerHTML=svg(ic)+'<span>'+txt+'</span>';b.onclick=fn;menu.appendChild(b);return b};
 const rr=f=>f.r.map(Math.round);

 /* ================= 1. Навигатор: текстура 1:1 + рамка видимой области ================= */
 let navOn=LS('sp_nav')==='1',ns=+LS('sp_navs')||1,raf=0;
 const nav=document.createElement('div');nav.id='s3n';
 const cvn=document.createElement('canvas'),zb=document.createElement('button');zb.className='b';zb.type='button';zb.title='Масштаб навигатора';
 nav.append(cvn,zb);st.appendChild(nav);const gx=cvn.getContext('2d');
 function drawNav(){
  raf=0;nav.classList.toggle('on',navOn);if(!navOn)return;
  const k=dpr(),w=Math.min(TW*ns,200),h=Math.round(w*TH/TW);
  if(cvn.style.width!==w+'px'){cvn.style.width=w+'px';cvn.style.height=h+'px'}
  const cw=Math.round(w*k),ch=Math.round(h*k);if(cvn.width!==cw||cvn.height!==ch){cvn.width=cw;cvn.height=ch}
  gx.imageSmoothingEnabled=false;gx.clearRect(0,0,cw,ch);gx.drawImage(flat(),0,0,cw,ch);
  zb.textContent='×'+ns;
  nav.style.bottom='calc(var(--pvh,0px) + '+(view==='3d'?80:8)+'px)';
  if(view==='2d'){
   const c=Math.max(1,Math.round(sc)),x0=Math.max(0,-ox/c),y0=Math.max(0,-oy/c),x1=Math.min(TW,(D.width-ox)/c),y1=Math.min(TH,(D.height-oy)/c),f=cw/TW;
   gx.lineWidth=Math.max(1,k);gx.strokeStyle='#000';gx.strokeRect(x0*f+.5,y0*f+.5,(x1-x0)*f-1,(y1-y0)*f-1);
   gx.strokeStyle='#ff5a5a';gx.strokeRect(x0*f+1.5,y0*f+1.5,(x1-x0)*f-3,(y1-y0)*f-3);
  }
 }
 const sched=()=>{if(navOn&&!raf)raf=requestAnimationFrame(drawNav)};
 const req0=window.req;window.req=function(){req0.apply(this,arguments);sched()};
 zb.onclick=e=>{e.stopPropagation();ns=ns%3+1;LS('sp_navs',ns);sched()};
 zb.addEventListener('pointerdown',e=>e.stopPropagation());
 let nd=false;
 const go=e=>{
  if(view!=='2d')return;const r=cvn.getBoundingClientRect(),k=dpr(),c=Math.max(1,Math.round(sc));
  const px=Math.max(0,Math.min(TW-1,(e.clientX-r.left)/r.width*TW)),py=Math.max(0,Math.min(TH-1,(e.clientY-r.top)/r.height*TH));
  ox=Math.round(D.width/2-(px+.5)*c);oy=Math.round(D.height/2-(py+.5)*c);req0();sched();
 };
 cvn.addEventListener('pointerdown',e=>{e.stopPropagation();cvn.setPointerCapture(e.pointerId);nd=true;go(e)});
 cvn.addEventListener('pointermove',e=>{if(nd)go(e)});
 ['pointerup','pointercancel'].forEach(n=>cvn.addEventListener(n,()=>{nd=false}));
 const navBtn=mkItem('s3N','<rect x="3" y="4" width="18" height="16" rx="2"/><rect x="8" y="9" width="8" height="6" rx="1"/>','Навигатор',()=>{navOn=!navOn;LS('sp_nav',navOn?'1':'0');navBtn.classList.toggle('on',navOn);sched();drawNav()});
 navBtn.classList.toggle('on',navOn);sched();setInterval(sched,1500);

 /* ================= 2. Быстрый ластик на один штрих (долгое нажатие на ✎) ================= */
 let hold=0,temp=null,sup=false,strokeOn=false;
 const clickT=t=>{const b=document.querySelector('[data-t='+t+']');if(b)b.click()};
 const curT=()=>{const c=document.querySelector('#tb [data-t].on');return c?c.dataset.t:'pen'};
 qpe.addEventListener('pointerdown',()=>{clearTimeout(hold);hold=setTimeout(()=>{if(!gOn('qerase'))return;
  if(temp){sup=true;return}
  const t=curT();if(t==='erase')return;temp=t;sup=true;clickT('erase');strokeOn=false;
  try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}toast('Ластик на один штрих · потом вернётся инструмент');
 },350)});
 ['pointerup','pointercancel','pointerleave'].forEach(n=>qpe.addEventListener(n,()=>clearTimeout(hold)));
 qd.addEventListener('click',e=>{if(sup&&e.target.closest('#qpe')){sup=false;e.stopPropagation();e.preventDefault()}},true);
 st.addEventListener('pointerdown',e=>{if(temp&&(e.target===D||e.target.tagName==='CANVAS'))strokeOn=true},true);
 addEventListener('pointerup',()=>{if(temp&&strokeOn){const t=temp;temp=null;strokeOn=false;setTimeout(()=>clickT(t),0)}},true);

 /* ================= 3. Направляющие на 2D + привязка к граням ================= */
 let GD={v:[],h:[],show:1,snap:1,edit:0};try{Object.assign(GD,JSON.parse(LS('sp_guides')||'{}'))}catch(e){}GD.edit=0;
 const saveG=()=>LS('sp_guides',JSON.stringify({v:GD.v,h:GD.h,show:GD.show,snap:GD.snap}));
 const ovr0=window.ovr;
 window.ovr=function(c){
  ovr0.apply(this,arguments);if(!GD.show||(!GD.v.length&&!GD.h.length))return;
  DX.save();DX.strokeStyle='#ff4fd8';DX.lineWidth=Math.max(1,Math.round(dpr()));DX.setLineDash([6,4]);
  GD.v.forEach(v=>{const x=Math.round(ox+v*c)+.5;DX.beginPath();DX.moveTo(x,oy-10);DX.lineTo(x,oy+TH*c+10);DX.stroke()});
  GD.h.forEach(v=>{const y=Math.round(oy+v*c)+.5;DX.beginPath();DX.moveTo(ox-10,y);DX.lineTo(ox+TW*c+10,y);DX.stroke()});
  DX.restore();
 };
 const edges=()=>{const A=new Set([0,TW]),B=new Set([0,TH]);FT.forEach(f=>{const R=rr(f);A.add(R[0]);A.add(R[2]);B.add(R[1]);B.add(R[3])});return[[...A],[...B]]};
 const snapV=(val,arr)=>{if(!GD.snap)return val;let b=val,d=2.01;arr.forEach(a=>{if(Math.abs(a-val)<d){d=Math.abs(a-val);b=a}});return b};
 const flt=e=>{const r=D.getBoundingClientRect(),k=dpr(),c=Math.max(1,Math.round(sc));return[((e.clientX-r.left)*k-ox)/c,((e.clientY-r.top)*k-oy)/c,c/k]};
 let dg=null;
 st.addEventListener('pointerdown',e=>{
  if(!GD.edit||view!=='2d'||!(e.target===D||e.target===g('v2')))return;
  const[fx,fy,cs]=flt(e);let best=null,bd=16;
  GD.v.forEach((v,i)=>{const d=Math.abs(fx-v)*cs;if(d<bd){bd=d;best={t:'v',i}}});
  GD.h.forEach((v,i)=>{const d=Math.abs(fy-v)*cs;if(d<bd){bd=d;best={t:'h',i}}});
  if(best){dg=Object.assign(best,{id:e.pointerId});e.stopPropagation();e.preventDefault()}
 },true);
 addEventListener('pointermove',e=>{
  if(!dg||e.pointerId!==dg.id)return;e.stopPropagation();
  const[fx,fy]=flt(e),E=edges(),arr=dg.t==='v'?GD.v:GD.h;
  arr[dg.i]=dg.t==='v'?snapV(Math.round(fx),E[0]):snapV(Math.round(fy),E[1]);req0();
 },true);
 const gEnd=e=>{
  if(!dg||e.pointerId!==dg.id)return;
  const arr=dg.t==='v'?GD.v:GD.h,lim=dg.t==='v'?TW:TH,v=arr[dg.i];
  if(v<-4||v>lim+4){arr.splice(dg.i,1);toast('Направляющая удалена')}
  dg=null;saveG();req0();
 };
 addEventListener('pointerup',gEnd,true);addEventListener('pointercancel',gEnd,true);
 let sheet=null;
 function addGuide(t){
  const c=Math.max(1,Math.round(sc)),E=edges();
  const v=view==='2d'?Math.round(((t==='v'?D.width/2-ox:D.height/2-oy))/c):(t==='v'?TW:TH)>>1,lim=t==='v'?TW:TH,val=snapV(Math.max(0,Math.min(lim,v)),E[t==='v'?0:1]);
  (t==='v'?GD.v:GD.h).push(val);saveG();req0();toast('Направляющая добавлена · потяни, чтобы сдвинуть; за край текстуры — удалить');
 }
 function syncS(){if(!sheet)return;sheet.querySelector('[data-a=show]').classList.toggle('on',!!GD.show);sheet.querySelector('[data-a=snap]').classList.toggle('on',!!GD.snap);sheet.querySelector('[data-a=edit]').classList.toggle('on',!!GD.edit)}
 function openGuides(){
  if(view!=='2d'){const b=g('t2');if(b)b.click()}
  if(!sheet){
   sheet=document.createElement('div');sheet.id='s3g';sheet.className='md';
   sheet.innerHTML='<div class="pc"><b>Направляющие</b><div class="r"><button class="b" data-a="av">+ Вертикальная</button><button class="b" data-a="ah">+ Горизонтальная</button></div>'+
   '<div class="r"><button class="b" data-a="edit">Двигать направляющие</button><button class="b" data-a="snap">Привязка к граням</button><button class="b" data-a="show">Показывать</button></div>'+
   '<div class="hn">Включи «Двигать», затем тяни линию пальцем. Привязка притягивает линию к краям UV-граней. Чтобы удалить — вынеси за границу текстуры.</div>'+
   '<div class="r"><button class="b" data-a="clr">Удалить все</button><button class="b on" data-a="x">Закрыть</button></div></div>';
   document.body.appendChild(sheet);
   sheet.addEventListener('click',e=>{
    const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;
    if(a==='x'){sheet.style.display='none';GD.edit=0}
    else if(a==='av')addGuide('v');else if(a==='ah')addGuide('h');
    else if(a==='clr'){GD.v=[];GD.h=[];saveG();req0()}
    else if(a==='edit'){GD.edit=GD.edit?0:1;if(GD.edit)clickT('rot')}
    else if(a==='snap'){GD.snap=GD.snap?0:1;saveG()}
    else if(a==='show'){GD.show=GD.show?0:1;saveG();req0()}
    syncS();
   });
  }
  GD.show=1;syncS();sheet.style.display='flex';
 }
 mkItem('s3G','<path d="M8 3v18M16 3v18M3 8h18M3 16h18"/>','Направляющие',openGuides);

 /* ================= 4. Горячие клавиши и подсказки ================= */
 const typing=t=>t&&(/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)||t.isContentEditable);
 let ePrev=null,eT=0;
 addEventListener('keydown',e=>{
  if(typing(e.target)||e.ctrlKey||e.metaKey||e.altKey||g('mn').style.display==='block')return;
  if(/^[1-9]$/.test(e.key)&&!e.shiftKey){
   e.stopImmediatePropagation();e.preventDefault();
   const T=TS[tool];
   if(T&&T.size!=null){T.size=+e.key;saveTS();toast('Размер: '+e.key+' px');if(g('tp').style.display==='flex'&&typeof openTS==='function')openTS(tool)}
   else toast('У этого инструмента нет размера');
   return;
  }
  if(e.key==='Tab'){e.preventDefault();const b=g(view==='3d'?'t2':'t3');if(b)b.click();return}
  if(e.code==='KeyE'&&!e.repeat){ePrev=tool;eT=Date.now()}
 },true);
 addEventListener('keyup',e=>{
  if(e.code==='KeyE'&&ePrev&&ePrev!=='erase'&&Date.now()-eT>350){const t=ePrev;ePrev=null;clickT(t);toast('Вернулся инструмент')}else if(e.code==='KeyE')ePrev=null;
 });
 const tip=(id,t)=>{const b=g(id);if(b&&!b.title.includes(t)){b.title=(b.title?b.title+' · ':'')+t;b.setAttribute('aria-label',b.title)}};
 tip('t3','Tab');tip('t2','Tab');tip('qsm','[');tip('qsp',']');tip('qpe','E · удерживай: ластик на один штрих');
 tip('mr','X');tip('un','Ctrl+Z');tip('rd','Ctrl+Shift+Z');tip('sv','Ctrl+S');
 tip('b2D','1–9 — размер кисти');
 document.querySelectorAll('#tb [data-t]').forEach(b=>{if(/^(pen|erase|fill|pick|rot|noise|light|shape|sel|wand|bevel|blur|stamp)$/.test(b.dataset.t)&&!b.title.includes('1–9')&&['pen','erase'].includes(b.dataset.t))b.title+=' · 1–9 размер'});
})();
