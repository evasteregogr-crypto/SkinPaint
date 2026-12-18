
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
