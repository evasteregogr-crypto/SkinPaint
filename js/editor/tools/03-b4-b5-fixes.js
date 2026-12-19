/* == from 29-b4-js == */
try{
(function b4(){
 try{layers;mkLayer;setAL;al;hist;hp;commit;updHist;req;toast;TW;TH;X;FT;XC;comp;tplPart;checkSkin;snap}catch(e){return setTimeout(b4,250)}
 const g=id=>document.getElementById(id),strip=g('viewStrip');
 if(!strip)return setTimeout(b4,250);
 if(window.__b4)return;window.__b4=1;
 const svg=window.spSvg;
 const mk=window.spMkBtn;

 /* ---------- 1. Проверка: одиночные пиксели на внешнем слое ---------- */
 const chk=window.checkSkin;
 window.checkSkin=function(){
  chk.apply(this,arguments);
  const dlg=g('ck'),box=g('ckt');if(!dlg||!box||dlg.style.display!=='flex')return;
  comp();const d=XC.getImageData(0,0,TW,TH).data,rep={};let tot=0;
  FT.forEach(f=>{
   if(!f.l)return;const r=f.r.map(Math.round);
   const A=(x,y)=>x>=r[0]&&x<r[2]&&y>=r[1]&&y<r[3]&&d[(y*TW+x)*4+3]>=128;
   for(let y=r[1];y<r[3];y++)for(let x=r[0];x<r[2];x++){
    if(!A(x,y))continue;
    let n=false;
    for(let j=-1;j<=1&&!n;j++)for(let i=-1;i<=1;i++)if((i||j)&&A(x+i,y+j)){n=true;break}
    if(!n){(rep[f.p]=rep[f.p]||[]).push(x+','+y);tot++}
   }
  });
  if(!tot)return;
  box.insertAdjacentHTML('beforeend','<div style="margin-top:10px">⚠ Одиночные пиксели (1 px) на внешнем слое: '+tot+'</div>'+
   Object.keys(rep).map(p=>'<div>• '+(tplPart[p]||'Часть')+': '+rep[p].length+' — '+rep[p].slice(0,4).join(' · ')+(rep[p].length>4?' …':'')+'</div>').join('')+
   '<div style="opacity:.7;font-size:12px;margin-top:4px">Такие точки часто выглядят как «пыль» на модели. Координаты — x,y на текстуре.</div>');
 };

 /* ---------- 2. Снимок состояния (1 слот) ---------- */
 let qs=null;
 const save=()=>{
  commit();
  qs={t:new Date(),w:TW,h:TH,al,L:layers.map(l=>({uid:l.uid,n:l.n,v:l.v,o:l.o,b:l.b,fx:l.fx||null,parentUid:l.parentUid||null,la:!!l.la,im:l.x.getImageData(0,0,TW,TH)}))};
  sync();toast('Снимок сохранён · '+qs.t.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}));
 };
 const restore=()=>{
  if(!qs){toast('Сначала сделайте снимок');return}
  if(qs.w!==TW||qs.h!==TH){toast('Размер текстуры изменился — откат невозможен');return}
  commit();
  const same=qs.L.length===layers.length&&qs.L.every((s,i)=>layers[i].uid===s.uid),tm=qs.t.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});
  if(same){
   const E=[];
   layers.forEach((l,i)=>{
    const s=qs.L[i],a=new Uint32Array(l.x.getImageData(0,0,TW,TH).data.buffer),b=new Uint32Array(s.im.data.buffer),I=[],O=[],N=[];
    for(let k=0;k<a.length;k++)if(a[k]!==b[k]){I.push(k);O.push(a[k]);N.push(b[k])}
    if(I.length)E.push({i:I,o:O,n:N,l});
    l.x.putImageData(s.im,0,0);l.n=s.n;l.v=s.v;l.o=s.o;l.b=s.b;l.fx=s.fx;l.parentUid=s.parentUid;l.la=!!s.la;
   });
   hist.length=hp;E.forEach(e=>hist.push(e));hp=hist.length;
   setAL(Math.min(qs.al,layers.length-1));
   toast(E.length?'Откат к снимку '+tm+(E.length>1?' · отмена: '+E.length+' шага':' · можно отменить'):'Изменений с момента снимка нет');
  }else{
   layers=qs.L.map(s=>{const y=mkLayer(s.n);y.uid=s.uid;y.v=s.v;y.o=s.o;y.b=s.b;y.fx=s.fx;y.parentUid=s.parentUid;y.la=!!s.la;y.x.putImageData(s.im,0,0);return y});
   setAL(Math.min(qs.al,layers.length-1));hist=[];hp=0;
   toast('Откат к снимку '+tm+' · набор слоёв менялся, история очищена');
  }
  updHist();req();
  try{if(g('lm').style.display==='flex')renderLayers()}catch(e){}
 };
 const bS=mk('b4S',svg('<path d="M4 8h3l1.5-2h7L17 8h3v11H4z"/><circle cx="12" cy="13.5" r="3.2"/>'),'Снимок состояния',save);
 const bB=mk('b4B',svg('<path d="M4 12a8 8 0 1 0 3-6.2"/><path d="M4 4v5h5"/><path d="M12 8v4l3 2"/>'),'Откатить к снимку',restore);
 const sync=()=>{bB.classList.toggle('dim',!qs);bB.classList.toggle('on',!!qs)};
 strip.append(bS,bB);sync();
})();
}catch(e){console.error("29-b4-js.js",e)}

/* == from 30-b5-js == */
try{
(function b5(){
 const g=id=>document.getElementById(id),strip=g('viewStrip'),ids=['b4S','b4B','b2F','b2T','b1S','b3H'];
 if(!strip||ids.some(i=>!g(i)))return setTimeout(b5,300);
 if(window.__b5)return;window.__b5=1;
 const m=document.createElement('div');m.id='b5m';document.body.appendChild(m);
 const T=document.createElement('button');T.className='b';T.id='b5T';T.type='button';T.title=T.ariaLabel='Ещё инструменты';
 T.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/></svg>';
 strip.appendChild(T);
 ids.forEach(i=>{const b=g(i),l=document.createElement('span');l.textContent=b.title;b.appendChild(l);m.appendChild(b)});
 const open=on=>{m.classList.toggle('on',on);T.classList.toggle('on',on);if(on){const r=strip.getBoundingClientRect();m.style.bottom=(innerHeight-r.top+8)+'px'}};
 T.onclick=()=>open(!m.classList.contains('on'));
 m.addEventListener('click',e=>{if(e.target.closest('.b'))setTimeout(()=>open(false),0)});
 document.addEventListener('pointerdown',e=>{if(m.classList.contains('on')&&!e.target.closest('#b5m,#b5T'))open(false)},true);
 addEventListener('resize',()=>open(false));
})();
}catch(e){console.error("30-b5-js.js",e)}

/* == from 31-fix1-js == */
try{
(function f1(){
 const st=document.getElementById('stage'),box=document.getElementById('pv2');
 if(!st||!box)return setTimeout(f1,300);
 const upd=()=>{const on=box.style.display==='block'&&box.offsetHeight>0;st.classList.toggle('pv',on);st.style.setProperty('--pvh',on?box.offsetHeight+'px':'0px')};
 new MutationObserver(upd).observe(box,{attributes:true,attributeFilter:['style']});
 new ResizeObserver(upd).observe(box);upd();
})();
}catch(e){console.error("31-fix1-js.js",e)}

/* == from 32-fix2-js == */
try{
(function f2(){
 try{THREE;fg;req;cfg;bgCol}catch(e){return setTimeout(f2,300)}
 const g=id=>document.getElementById(id),st=g('stage'),qd=g('qd'),root=document.documentElement;
 if(!st||!qd)return setTimeout(f2,300);
 if(window.__f2)return;window.__f2=1;

 /* ---------- 1. Быстрая панель не уходит за экран ---------- */
 const keep=()=>{
  if(!qd.style.left&&!qd.style.top)return;
  if(getComputedStyle(qd).display==='none')return;
  const R=st.getBoundingClientRect(),w=qd.offsetWidth,h=qd.offsetHeight,l=parseFloat(qd.style.left)||0,t=parseFloat(qd.style.top)||0,
   nl=Math.max(6,Math.min(R.width-w-6,l)),nt=Math.max(6,Math.min(R.height-h-6-(parseFloat(st.style.getPropertyValue('--pvh'))||0),t));
  if(nl!==l)qd.style.left=nl+'px';if(nt!==t)qd.style.top=nt+'px';
 };
 new MutationObserver(()=>requestAnimationFrame(keep)).observe(st,{attributes:true,attributeFilter:['class']});
 new ResizeObserver(keep).observe(st);new ResizeObserver(keep).observe(qd);
 document.addEventListener('pointerup',()=>setTimeout(keep,60),true);
 keep();

 /* ---------- 2. Фон «Блокбенч»: плоский тёмный вьюпорт + пол с осями ---------- */
 const orig={g:fg.geometry,m:fg.material};let bb=null;
 function floor(){
  const h=32,pos=[],col=[],add=(x1,z1,x2,z2,c)=>{pos.push(x1,0,z1,x2,0,z2);col.push(...c,...c)};
  const fine=[.24,.27,.32],blk=[.36,.40,.48];
  for(let i=-h;i<=h;i++){if(!i)continue;const c=i%16===0?blk:fine;add(i,-h,i,h,c);add(-h,i,h,i,c)}
  add(-h,0,h,0,[.85,.28,.32]);add(0,-h,0,h,[.28,.48,.92]);
  const G=new THREE.BufferGeometry();
  G.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));G.setAttribute('color',new THREE.Float32BufferAttribute(col,3));
  return{g:G,m:new THREE.LineBasicMaterial({vertexColors:true,transparent:true,opacity:.95,depthWrite:false})};
 }
 const apply=()=>{
  const on=root.getAttribute('data-bg')==='blockbench';
  if(on){if(!bb)bb=floor();fg.geometry=bb.g;fg.material=bb.m}else{fg.geometry=orig.g;fg.material=orig.m}
  req();
 };
 new MutationObserver(apply).observe(root,{attributes:true,attributeFilter:['data-bg']});apply();
 /* GIF / видео / снимок получают тот же цвет фона */
 const b0=window.bgCol;window.bgCol=function(){return root.getAttribute('data-bg')==='blockbench'&&!cfg.bp?(window.spBB?window.spBB.mid:'#12151a'):b0.apply(this,arguments)};
})();
}catch(e){console.error("32-fix2-js.js",e)}

/* == from 33-bb2-js == */
try{
(function bb2(){
 try{cfg;req}catch(e){return setTimeout(bb2,300)}
 if(window.__bb2)return;window.__bb2=1;
 const root=document.documentElement;let saved=null;
 const apply=()=>{
  const on=root.getAttribute('data-bg')==='blockbench';
  if(on&&!saved){saved={c2:cfg.c2,ca:cfg.ca,cb:cfg.cb};cfg.c2='checker';const k=window.spBB;cfg.ca=k?k.b:'#161a1f';cfg.cb=k?k.a:'#111418'}
  else if(!on&&saved){cfg.c2=saved.c2;cfg.ca=saved.ca;cfg.cb=saved.cb;saved=null}
  const m=document.querySelector('meta[name=theme-color]');if(m)m.content=on?(window.spBB?window.spBB.mid:'#12151a'):m.content;
  req();
 };
 new MutationObserver(apply).observe(root,{attributes:true,attributeFilter:['data-bg']});apply();
 addEventListener('sp-bbcols',()=>{if(!saved)return;const k=window.spBB;if(k){cfg.ca=k.b;cfg.cb=k.a;const m=document.querySelector('meta[name=theme-color]');if(m)m.content=k.mid;req()}});
})();
}catch(e){console.error("33-bb2-js.js",e)}
