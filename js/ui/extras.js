/* Настройки жестов, кольцо курсора, пол, время суток, градиентный фон
   Секции "== from NN-имя ==" = бывшие файлы; порядок сохранён (заплатки оборачивают функции друг друга). */

/* == from 39-gest-ui == */
try{
(function gu(n){
 const g=id=>document.getElementById(id),a=g('b3Set')||g('uiSet');
 if(!a&&n<40)return setTimeout(()=>gu(n+1),250);if(g('gsSet'))return;
 const sec=document.createElement('div');sec.id='gsSet';sec.innerHTML='<b>Жесты</b>';
 const bs={},save=()=>{try{localStorage.setItem('sp_gest',JSON.stringify(GEST))}catch(e){}},
 upd=()=>Object.keys(GEST_DEF).forEach(k=>{bs[k].innerHTML='<span>'+GEST_DEF[k][0]+'</span><i>'+(gOn(k)?'вкл':'выкл')+'</i>';bs[k].classList.toggle('on',gOn(k))});
 Object.keys(GEST_DEF).forEach(k=>{const b=document.createElement('button');b.className='b tg';b.type='button';b.onclick=()=>{GEST[k]=!gOn(k);save();upd()};bs[k]=b;sec.appendChild(b)});
 {const l=document.createElement('label'),t=document.createElement('span'),i=document.createElement('input');l.style.cssText='display:flex;flex-direction:column;gap:6px;width:100%';
  i.type='range';i.min=25;i.max=200;i.step=5;i.style.width='100%';let v=100;try{v=+localStorage.getItem('sp_sens')||100}catch(e){}
  const set=n=>{window.__sens=n/100;t.textContent='Чувствительность поворота: '+n+'%'};i.value=v;set(v);i.oninput=()=>{set(+i.value);try{localStorage.setItem('sp_sens',i.value)}catch(e){}};l.append(t,i);sec.appendChild(l)}
 const r=document.createElement('div');r.className='r';
 [['Все вкл',true],['Все выкл',false]].forEach(([t,v])=>{const b=document.createElement('button');b.className='b';b.textContent=t;b.onclick=()=>{Object.keys(GEST_DEF).forEach(k=>GEST[k]=v);save();upd()};r.appendChild(b)});
 sec.appendChild(r);(a?a.after(sec):document.querySelector('#sm .pc').prepend(sec));upd();
})(0);
}catch(e){console.error("39-gest-ui.js",e)}

/* == from 40-cur-ring-js == */
try{
(function cr(){
 try{color;$('vs');$('cols');$('pmir').id;$('bsh').id}catch(e){return setTimeout(cr,300)}
 const hex=v=>{const m=(v||'').match(/\d+/g);return m&&m.length>=3?'#'+m.slice(0,3).map(n=>(+n).toString(16).padStart(2,'0')).join(''):String(v).toLowerCase()};
 let raf=0,scroll=true;
 const reveal=box=>{const e=box.querySelector('.on');if(!e||!box.clientHeight)return;const b=box.getBoundingClientRect(),r=e.getBoundingClientRect();
  if(r.top<b.top)box.scrollTop-=b.top-r.top+3;else if(r.bottom>b.bottom)box.scrollTop+=r.bottom-b.bottom+3;
  if(r.left<b.left)box.scrollLeft-=b.left-r.left+3;else if(r.right>b.right)box.scrollLeft+=r.right-b.right+3};
 const run=()=>{raf=0;const c=String(color).toLowerCase();
  document.querySelectorAll('#vs i,#bsh i,#cols>.sw:not(.pl),#pmir .sw:not(.pl)').forEach(e=>e.classList.toggle('on',hex(e.style.backgroundColor)===c));
  if(scroll){scroll=false;['vs','pmir','bsh'].forEach(i=>reveal($(i)))}};
 const q=s=>{if(s)scroll=true;if(!raf)raf=requestAnimationFrame(run)};
 ['vs','cols','pmir'].forEach(i=>new MutationObserver(m=>q(m.some(x=>x.type==='childList'))).observe($(i),{childList:true,subtree:true,attributes:true,attributeFilter:['class','style']}));
 addEventListener('spcolorchange',()=>q(true));q(true);
})();
}catch(e){console.error("40-cur-ring-js.js",e)}

/* == from 41-floor-js == */
try{
(function fl(){
 try{THREE;pivot;fg;cfg;setc;req;toast;kvGet;kvSet;rows;askYes;applyCfg;cam;R;$('kfg')}catch(e){return setTimeout(fl,300)}
 if(window.__fl)return;window.__fl=1;
 const GRASS="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAIAAACQkWg2AAACdklEQVR4nAXB2W7cNhQAUF6Ki0iJ2sazNLbbxECQDQgQBOhbf6Fv/YY+9W+LoECANHXj1vbII40WSlwk5hz49fcPYzenOV9cICz68WV196WRGcU4uv/njDFWpehOuqhECIHyiKxLOFzlQ2+G03T9ZvP3p8cQwBnPBLk4JOPgzk9apFHfzQiheKF4Gk0IgRD8/pcr3Zl1hRAQJtA3duitlCyr+OpXAMAYyYzjJONdawDQ7edGSJYopjI+j0u+EXZanh4HqVi+lVyQF2+3fTMToagbVyFp39nH/zpCIYoIYZE3XkgKETLzwjhWG/H1z1qPjsQx6Z+Grp64IkIQJpl3njHW1mOSs+FsifaEYc4J5iAow/X/ev9M7W5UCKF8pnRniotE5ZTGJN/IF+8282CM9jyhxUVqRge//fGxPZlyKyGE48NweVMcvw2q4CGEiMDYOS4jM63rssyTlwnDAaFXH/bneoIILm+qoXVSUT1YO7u2ntc1WL1c/pQdrrO8isu9IF0zL64RKhrOJgG0+iWKsDXr9jr1D6PKuCj43dfGO8QTGjwQVcQIIZkJO7liI410AKBHSznJK5FlcnZu8SAVsXrR2BCEAKFgRte3ttxBe9QBICtjWENz1H07EU5EStOCdYupdilWJY8ijCNU7WRzP6RlbLUv90lbT4liz9/sxpNNcnq86wOE+9sz5pRSEXWNoZIMvUFryAr+7+cnwMia9eH2nFW8q2dnw/agrPH4y1/Hrp6uXlW6NYsP3WlCAFwQO7lpcPPsVxRWFABA92Z7leHXH38ICL59OsUpcbMnjJyOmjG6+PD250NeCAAoLsRmLxBC5+PwHcC/YCC/GzUVAAAAAElFTkSuQmCC";
 let lib=[],tab=0,slot=0,mesh=null,key='',pane0,pane1,tb,tg,sl,sv,slots,gal0,gal1;
 const BI=(()=>{
 const R=s=>{let a=s;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
 const hx=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));
 const mk=(id,n,pal,seed,o)=>{o=o||{};const C=pal.map(hx),r=R(seed),G=[],m=C[0];
  for(let i=0;i<256;i++)G[i]=C[Math.floor(r()*C.length)];
  const st=(P,cnt,w,h)=>{for(let k=0;k<cnt;k++){const c=P[Math.floor(r()*P.length)],x0=Math.floor(r()*16),y0=Math.floor(r()*16),W=1+Math.floor(r()*w),H=1+Math.floor(r()*h);
   for(let y=y0;y<Math.min(16,y0+H);y++)for(let x=x0;x<Math.min(16,x0+W);x++)G[y*16+x]=c}};
  st(C,o.c||40,o.w||3,o.h||2);if(o.a)st(o.a.p.map(hx),o.a.c,o.a.w||2,o.a.h||2);
  const cv=document.createElement('canvas');cv.width=cv.height=16;const g=cv.getContext('2d');
  for(let y=0;y<16;y++)for(let x=0;x<16;x++){const p=(o.fn&&o.fn(x,y,G[y*16+x],r))||G[y*16+x];g.fillStyle='rgb('+p.join(',')+')';g.fillRect(x,y,1,1)}
  return{id:'b-'+id,n,d:cv.toDataURL('image/png')}};
 const joint=(x,y,s)=>((x+((y>>2)%2?s:0))%(s*2)===s*2-1);
 return[
  mk('cobble','Булыжник',['#6a6a6a','#5a5a5a','#7c7c7c','#8e8e8e','#4c4c4c'],3,{c:70,w:3,h:3}),
  mk('stone','Камень',['#7a7a7a','#6e6e6e','#868686','#626262'],2,{c:70,w:6,h:2}),
  mk('sand','Песок',['#dccf9c','#e4d9ae','#d3c58f','#efe8c8'],4,{c:50,w:2,h:2}),
  mk('gravel','Гравий',['#7d7774','#8e8884','#6a6462','#9d9794','#a8a09c'],5,{c:65,w:3,h:2}),
  mk('snow','Снег',['#ffffff','#f4fdfd','#dcecef','#e6f6f8','#cfe3ea'],6,{c:40,w:4,h:3}),
  mk('planks','Доски',['#b8935a','#a98450','#c4a06a','#9c7a48'],7,{c:50,w:5,h:1,fn:(x,y)=>y%4===3?[112,84,50]:((x===(((y>>2)*5+3)%16))?[132,102,60]:null)}),
  mk('bricks','Кирпич',['#9a4f3c','#8a4434','#a95c47','#7a3b2d'],8,{c:34,w:3,h:1,fn:(x,y)=>(y%4===3||joint(x,y,4))?[163,148,140]:null}),
  mk('nether','Незер-камень',['#6b2a2e','#7d3438','#5a2024','#8f4448','#4a1a1e'],9,{c:65,w:3,h:3}),
  mk('obsid','Обсидиан',['#0a0710','#140d22','#1c1330','#05030a'],11,{c:40,w:3,h:2,a:{p:['#3d2a66','#2d1f4d','#4a3380'],c:14,w:3,h:2}}),
  mk('ice','Лёд',['#8bb4f5','#9cc0f9','#7aa6ee','#acccfc'],12,{c:55,w:4,h:3,a:{p:['#c5dcff','#d8e8ff'],c:9,w:2,h:1}})
 ]})();
const all=()=>[{id:'grass',n:'Земля',d:GRASS}].concat(BI,lib);
 const ids=()=>{let f=cfg.fs;if(!Array.isArray(f)||f.length<3)f=(cfg.ft==='img'&&cfg.fi)?[cfg.fi,cfg.fi,cfg.fi]:['grass','grass','grass'];const A=all();return f.slice(0,3).map(i=>A.some(x=>x.id===i)?i:'grass')};
 const save=()=>kvSet('floorlib',lib).catch(()=>toast('Не хватило места для сохранения'));
 const IC={},loadImg=d=>IC[d]||(IC[d]=new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(i);i.src=d}));
 const rng=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 function build(I,m,k){
  const A=all(),ds=I.map(i=>A.find(x=>x.id===i).d);
  Promise.all(ds.map(loadImg)).then(ims=>{
   if(key!==k)return;
   const cells=m>0&&new Set(I).size>1?16:1,mw=Math.max(16,...ims.map(i=>i.naturalWidth||16)),cs=cells===1?Math.min(256,mw):Math.min(32,mw);
   const c=document.createElement('canvas');c.width=c.height=cells*cs;const g=c.getContext('2d');g.imageSmoothingEnabled=false;
   const Rn=rng(7),f=m/300;
   for(let y=0;y<cells;y++)for(let x=0;x<cells;x++){const r=Rn(),j=cells===1?0:(r<f?1:r<2*f?2:0);g.drawImage(ims[j],x*cs,y*cs,cs,cs)}
   const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.NearestFilter;t.minFilter=THREE.NearestMipmapLinearFilter;t.generateMipmaps=true;
   try{t.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy())}catch(e){}
   t.needsUpdate=true;const u=mesh.material.uniforms;if(u.map.value)u.map.value.dispose();u.map.value=t;u.uRep.value=500/cells;mesh.visible=true;req()});
 }
 function sync(){
  const t=cfg.ft||'grid',tex=t!=='grid',on=cfg.fg!==false;
  fg.visible=on&&!tex;
  if(!mesh){mesh=new THREE.Mesh(new THREE.PlaneGeometry(8000,8000),new THREE.ShaderMaterial({transparent:true,side:THREE.DoubleSide,uniforms:{map:{value:null},uRep:{value:500},uN:{value:180},uF:{value:1500},uB:{value:.92}},vertexShader:'varying vec2 vUv;varying vec3 vP;uniform float uRep;void main(){vUv=uv*uRep;vec4 m=modelViewMatrix*vec4(position,1.0);vP=m.xyz;gl_Position=projectionMatrix*m;}',fragmentShader:'uniform sampler2D map;uniform float uN;uniform float uF;uniform float uB;varying vec2 vUv;varying vec3 vP;void main(){vec4 t=texture2D(map,vUv);float a=1.0-smoothstep(uN,uF,length(vP));gl_FragColor=vec4(t.rgb*uB,a);}'}));mesh.rotation.x=-Math.PI/2;mesh.renderOrder=-1;mesh.position.y=-16.1;mesh.visible=false;pivot.add(mesh)}
  if(mesh.parent!==pivot)pivot.add(mesh);
  cam.far=20000;cam.updateProjectionMatrix();scene.fog=null;
  if(!tex||!on){mesh.visible=false;req();return}
  const I=ids(),m=Math.max(0,Math.min(100,+cfg.fm||0)),k=I.join()+'|'+m;
  if(k!==key){key=k;mesh.visible=!!mesh.material.uniforms.map.value;build(I,m,k)}else mesh.visible=!!mesh.material.uniforms.map.value;
  req();
 }
 const a0=window.applyCfg;window.applyCfg=function(){a0.apply(this,arguments);sync()};
 setInterval(()=>{if(mesh&&mesh.parent!==pivot)sync()},1000);
 function assign(id){const f=ids();f[slot]=id;setc('fs',f);setc('ft','tex')}
 function addFile(f,na){
  if(!f||!f.type.startsWith('image/')){toast('Выберите картинку');return}
  const u=URL.createObjectURL(f),im=new Image();
  im.onload=()=>{try{
   const w=im.naturalWidth,h=im.naturalHeight,m=Math.min(w,h),s=[16,32,64,128,256].reduce((a,b)=>Math.abs(b-m)<Math.abs(a-m)?b:a),c=document.createElement('canvas');c.width=c.height=s;
   const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(im,(w-m)/2,(h-m)/2,m,m,0,0,s,s);
   const d=c.toDataURL('image/png');let it=lib.find(x=>x.d===d);
   if(!it&&d===GRASS)it={id:'grass'};
   if(!it){it={id:'f'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),n:(f.name.replace(/\.[^.]+$/,'')||'Блок').slice(0,20),d};lib.push(it);save()}
   if(!na)assign(it.id);toast(na?'Добавлено в «Сохранённые»':(w===h?'Блок добавлен в слот '+(slot+1):'Обрезано до квадрата · слот '+(slot+1)));render()
  }catch(e){toast('Не удалось прочитать картинку')}finally{URL.revokeObjectURL(u)}};
  im.onerror=()=>{URL.revokeObjectURL(u);toast('Формат не поддерживается')};im.src=u;
 }
 const fi=document.createElement('input');fi.type='file';fi.accept='image/*';fi.hidden=true;fi.multiple=true;fi.onchange=()=>{const fs=[...fi.files];fi.value='';fs.forEach(f=>addFile(f,fs.length>1));if(fs.length>1)toast('Загружено файлов: '+fs.length+' · выбери их во вкладке «Сохранённые»')};
 const B=(t,fn)=>{const b=document.createElement('button');b.className='b';b.type='button';b.textContent=t;b.onclick=fn;return b};
 const tile=(it,on,del,fn)=>{const b=document.createElement('button');b.type='button';b.className='flc'+(on?' on':'');b.style.backgroundImage='url('+it.d+')';b.title=it.n;
  b.innerHTML='<span></span>'+(del?'<i title="Удалить">×</i>':'');b.querySelector('span').textContent=it.n;
  b.onclick=e=>{if(e.target.tagName==='I'){e.stopPropagation();askYes('Удалить «'+it.n+'» из сохранённых?').then(y=>{if(!y)return;lib=lib.filter(x=>x!==it);save();setc('fs',ids().map(i=>i===it.id?'grass':i));render()})}else fn()};return b};
 function render(){
  const t=cfg.ft||'grid',I=ids(),A=all(),m=+cfg.fm||0;
  tb.children[0].classList.toggle('on',tab===0);tb.children[1].classList.toggle('on',tab===1);
  pane0.style.display=tab===0?'flex':'none';pane1.style.display=tab===1?'flex':'none';
  tg.children[0].classList.toggle('on',t==='grid');tg.children[1].classList.toggle('on',t!=='grid');
  if(+sl.value!==m)sl.value=m;sv.textContent=m+'%';
  slots.innerHTML='';I.forEach((id,k)=>{const it=A.find(x=>x.id===id),b=tile(it,k===slot,false,()=>{slot=k;render()});b.insertAdjacentHTML('afterbegin','<u>'+(k+1)+'</u>');slots.appendChild(b)});
  gal0.innerHTML='';A.forEach(it=>gal0.appendChild(tile(it,I[slot]===it.id,false,()=>{assign(it.id);render()})));
  gal1.innerHTML='';if(!lib.length){gal1.className='hn';gal1.textContent='Пока пусто. Загрузите PNG блока.'}else{gal1.className='fg2';lib.forEach(it=>gal1.appendChild(tile(it,I[slot]===it.id,true,()=>{assign(it.id);render();toast('Слот '+(slot+1)+': '+it.n)})))}
 }
 const sec=document.createElement('div');sec.id='flSet';
 tb=document.createElement('div');tb.className='r';tb.append(B('Пол',()=>{tab=0;render()}),B('Сохранённые',()=>{tab=1;render()}));
 pane0=document.createElement('div');pane0.className='sl';
 tg=document.createElement('div');tg.className='r';tg.append(B('Сетка',()=>setc('ft','grid')),B('Блоки',()=>setc('ft','tex')));
 const row=document.createElement('label');row.className='flr';row.innerHTML='<em style="font-style:normal;flex:none">Комбинировать</em>';
 sl=document.createElement('input');sl.type='range';sl.min=0;sl.max=100;sl.value=0;sv=document.createElement('span');row.append(sl,sv);
 sl.oninput=()=>{sv.textContent=sl.value+'%';setc('fm',+sl.value)};
 const h1=document.createElement('div');h1.className='hn';h1.textContent='0% — только блок 1. Чем больше, тем чаще попадаются блоки 2 и 3 (на 100% — поровну). Выбери слот, потом блок.';
 slots=document.createElement('div');slots.className='fgs';gal0=document.createElement('div');gal0.className='fg2';
 pane0.append(tg,row,h1,slots,gal0,B('+ Добавить PNG',()=>fi.click()));
 pane1=document.createElement('div');pane1.className='sl';gal1=document.createElement('div');pane1.append(gal1,B('+ Добавить PNG',()=>fi.click()));
 const hint=document.createElement('div');hint.className='hn';hint.textContent='Пол уходит до горизонта. Каждая картинка — один блок без наложения; не квадратная обрезается по центру.';
 sec.append(tb,hint,pane0,pane1,fi);
 (function ins(n){const k=$('kfg');if(k.parentElement.classList.contains('dc')||n>30){k.after(sec);rows.push(render);render()}else setTimeout(()=>ins(n+1),250)})(0);
 kvGet('floorlib').then(a=>{if(Array.isArray(a))lib=a;sync();render()});
 sync();
})();
}catch(e){console.error("41-floor-js.js",e)}

/* == from 42-tod-js == */
try{
(function td(){
 try{cfg;setc;mkCh;rows;bgCol;applyCfg;req;$('kbp');$('stage')}catch(e){return setTimeout(td,300)}
 if(window.__td2)return;window.__td2=1;
 const root=document.documentElement,LS=window.spLS;
 const P={dawn:['#3a4a7a','#e58f7a','#ffd9a0'],day:['#3f86dc','#8cc7ff','#d6efff'],sunset:['#2b1b4a','#c0475a','#ffb15a'],dusk:['#0e1433','#4a3a7a','#d9779a'],night:['#03040d','#0b1030','#1d2a5e']};
 const ST='radial-gradient(1px 1px at 12% 14%,#fff,transparent),radial-gradient(1.5px 1.5px at 30% 28%,#fff,transparent),radial-gradient(1px 1px at 52% 10%,#fff,transparent),radial-gradient(1px 1px at 68% 30%,#dfe8ff,transparent),radial-gradient(1.5px 1.5px at 84% 16%,#fff,transparent),radial-gradient(1px 1px at 92% 38%,#fff,transparent),radial-gradient(1px 1px at 42% 40%,#fff,transparent),';
 const isA=()=>root.getAttribute('data-bg')==='adaptive';
 const key=()=>{if(!isA())return '';const t=cfg.tm;if(t&&t!=='auto'&&P[t])return t;const h=new Date().getHours();return h>=5&&h<7?'dawn':h>=7&&h<17?'day':h>=17&&h<19?'sunset':h>=19&&h<21?'dusk':'night'};
 let cur='';
 const b0=window.bgCol;window.bgCol=function(){return cur?P[cur][2]:b0.apply(this,arguments)};
 const a0=window.applyCfg;
 window.applyCfg=function(){cur=key();a0.apply(this,arguments);const s=$('stage');
  if(cur){const c=P[cur];s.style.setProperty('background',(cur==='night'||cur==='dusk'?ST:'')+'linear-gradient(180deg,'+c[0]+' 0%,'+c[1]+' 28%,'+c[2]+' 46%,'+c[2]+' 100%)','important')}
  else s.style.removeProperty('background')};
 setInterval(()=>{if(isA()&&(!cfg.tm||cfg.tm==='auto')&&key()!==cur)applyCfg()},60000);
 const hd=document.createElement('b');hd.textContent='Адаптивный фон: время суток';
 const row=document.createElement('div');row.className='r';row.id='ktm';$('kbp').after(hd,row);
 mkCh('ktm','tm',[['Авто (по часам)','auto'],['Рассвет','dawn'],['День','day'],['Закат','sunset'],['Сумерки','dusk'],['Ночь','night']]);
 rows[rows.length-1]();
 if(!P[cfg.tm]&&cfg.tm!=='auto')setc('tm','auto');
 (function btn(n){const g=document.getElementById('bgGrid');if(!g){if(n<80)setTimeout(()=>btn(n+1),300);return}
  const b=document.createElement('button');b.type='button';b.className='tc';b.dataset.id='adaptive';b.title='Адаптивный: фон по времени суток';
  b.innerHTML='<span class="sw2" style="background:linear-gradient(180deg,#3f86dc,#d6efff 55%,#ffb15a)"></span><span>Адаптивный</span>';
  b.onclick=()=>{LS('sp_bg','adaptive');g.querySelectorAll('.tc').forEach(x=>x.classList.remove('on'));root.setAttribute('data-bg','adaptive');root.style.setProperty('--bgimg','none')};
  g.insertBefore(b,g.children[1]||null);
  new MutationObserver(()=>{b.classList.toggle('on',isA());applyCfg()}).observe(root,{attributes:true,attributeFilter:['data-bg']});
  if(LS('sp_bg')==='adaptive'){root.setAttribute('data-bg','adaptive');root.style.setProperty('--bgimg','none')}
  b.classList.toggle('on',isA())})(0);
 applyCfg();
})();
}catch(e){console.error("42-tod-js.js",e)}

/* == from 43-gradbg-js == */
try{
(function gb(){
 try{gradCols;toast;req;applyCfg;$('gp');$('stage')}catch(e){return setTimeout(gb,300)}
 if(window.__gb)return;window.__gb=1;
 const st=$('stage'),LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){return null}};
 let D=null;try{D=JSON.parse(LS('sp_gbg')||'null')}catch(e){}
 const DIRS=[['b','Сверху вниз',180],['t','Снизу вверх',0],['r','Слева направо',90],['l','Справа налево',270],['d1','Диагональ ↘',135],['d2','Диагональ ↗',45],['d3','Диагональ ↙',225],['d4','Диагональ ↖',315],['rad','Круг от центра'],['radi','Круг к центру'],['con','Конус']];
 const getK=d=>DIRS.find(x=>x[0]===(d.dir||'b'))||DIRS[0];
 const stops=d=>{const c=d.c.slice();if(d.dir==='radi')c.reverse();const n=c.length,o=[];if(d.m==='step')c.forEach((h,i)=>o.push([h,i/n],[h,(i+1)/n]));else c.forEach((h,i)=>o.push([h,n>1?i/(n-1):0]));return o};
 const css=d=>{const s=stops(d).map(([h,p])=>h+' '+(p*100)+'%').join(','),k=getK(d)[0];if(k==='rad'||k==='radi')return 'radial-gradient(circle farthest-corner at 50% 50%,'+s+')';if(k==='con')return 'conic-gradient(from 0deg at 50% 50%,'+s+')';return 'linear-gradient('+getK(d)[2]+'deg,'+s+')'};
 const mkG=(g,w,h,d)=>{const k=getK(d);let l;
  if(k[0]==='rad'||k[0]==='radi')l=g.createRadialGradient(w/2,h/2,0,w/2,h/2,Math.hypot(w,h)/2);
  else if(k[0]==='con'&&g.createConicGradient)l=g.createConicGradient(-Math.PI/2,w/2,h/2);
  else{const a=(k[2]==null?180:k[2])*Math.PI/180,vx=Math.sin(a),vy=-Math.cos(a),L=Math.abs(w*vx)+Math.abs(h*vy);l=g.createLinearGradient(w/2-vx*L/2,h/2-vy*L/2,w/2+vx*L/2,h/2+vy*L/2)}
  stops(d).forEach(([c,p])=>l.addColorStop(Math.max(0,Math.min(1,p)),c));return l};
 const ap=()=>{if(D)st.style.setProperty('background',css(D),'important');$('gbgM').textContent=(D&&D.m==='step')?'Полосами':'Плавно';req()};
 const a0=window.applyCfg;window.applyCfg=function(){a0.apply(this,arguments);if(D)ap()};
 let mode=D&&D.m||'smooth',dir=D&&D.dir||'b';
 const set=()=>{D={c:gradCols(),m:mode,dir};LS('sp_gbg',JSON.stringify(D));ap()};
 window.SPGBG={css,cur:()=>({c:gradCols(),m:mode,dir}),apply:d=>{D={c:d.c.slice(),m:d.m||'smooth',dir:d.dir||'b'};mode=D.m;dir=D.dir;const s=$('gbgD');if(s)s.value=dir;LS('sp_gbg',JSON.stringify(D));ap()}};
 $('gbgA').onclick=()=>{set();try{window.spBgAdd&&spBgAdd(D)}catch(e){}toast('Фон создан из градиента');const b=document.querySelector('#mn [data-a=close]');if(b)b.click()};
 {const r=document.createElement('div'),sl=document.createElement('select');r.className='r';sl.className='b';sl.id='gbgD';sl.title='Направление градиента';sl.style.cssText='flex:1;min-width:0;width:100%';
 DIRS.forEach(([v,n])=>sl.add(new Option(n,v)));sl.value=dir;sl.onchange=()=>{dir=sl.value;set()};r.appendChild(sl);$('gbgA').parentNode.before(r)}
 $('gbgM').onclick=()=>{mode=mode==='step'?'smooth':'step';$('gbgM').textContent=mode==='step'?'Полосами':'Плавно';if(D)set()};
 $('gbgX').onclick=()=>{D=null;LS('sp_gbg',null);st.style.removeProperty('background');applyCfg();toast('Фон убран')};
 (function dbg(n){const f=window.drawBG;if(!f){if(n<60)setTimeout(()=>dbg(n+1),300);return}
  window.drawBG=function(g,w,h){if(D){g.fillStyle=mkG(g,w,h,D);g.fillRect(0,0,w,h);return}return f.apply(this,arguments)}})(0);
 ap();
})();
}catch(e){console.error("43-gradbg-js.js",e)}
