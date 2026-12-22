/* 08-loop-newskin.fn — ФУНКЦИИ зоны (объявления). Грузятся ДО остальных файлов ядра (замена hoisting монолита). */
function loop(){cancelAnimationFrame(af);const f=t=>{if(!anim||document.hidden||view!=='3d'){af=0;return}if(window.spCons&&window.spCons.on()){af=requestAnimationFrame(f);return}const s=Math.sin(t/1000*(anim==='run'?9:5.5)),A=(anim==='run'?55:32)*Math.PI/180;jt.forEach(g=>g.rotation.set(0,0,0));
 if(anim==='wave')jt[2].rotation.z=-165*Math.PI/180+s*.3;else{jt[2].rotation.x=A*s;jt[3].rotation.x=-A*s;jt[4].rotation.x=-A*s;jt[5].rotation.x=A*s}reqV();af=requestAnimationFrame(f)};if(!document.hidden&&view==='3d')af=requestAnimationFrame(f)}

function setInfo(x,y){try{if(x!=null){ix=x;iy=y}$('ib').textContent=(NM[tool]||(view==='2d'?'Сдвиг':'Вращение'))+(ix>=0?'  ·  '+ix+', '+iy:'')+'  ·  '+color+'  ·  '+layers[al].n}catch(e){}}
function drawGz(){const g=$('gz').getContext('2d');g.clearRect(0,0,64,64);const q=pivot.quaternion;
 [[1,0,0,'#e5484d','X'],[0,1,0,'#3fb950','Y'],[0,0,1,'#4c8dff','Z']].map(a=>{const v=new THREE.Vector3(a[0],a[1],a[2]).applyQuaternion(q);return{x:32+v.x*22,y:32-v.y*22,z:v.z,c:a[3],l:a[4]}}).sort((a,b)=>a.z-b.z).forEach(a=>{g.globalAlpha=a.z<0?.45:1;g.strokeStyle=a.c;g.lineWidth=2;g.beginPath();g.moveTo(32,32);g.lineTo(a.x,a.y);g.stroke();g.fillStyle=a.c;g.beginPath();g.arc(a.x,a.y,7,0,7);g.fill();g.fillStyle='#fff';g.font='bold 9px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(a.l,a.x,a.y+.5)});g.globalAlpha=1}
function grSync(){$('gr').classList.toggle('on',view==='3d'?!!cfg.g3:grid)}
 function nwBase(v){const src=v==='k'?KOZHA:v==='alex'?ALEX_SKIN:v==='steve'?STEVE_SKIN:v==='d'?(mods.some(m=>m.id===nw.a)&&curTex?curTex:STEVE_SKIN):v&&v[0]==='p'&&NWP[+v.slice(1)]?NWP[+v.slice(1)].d:null;if(!src)return Promise.resolve();return new Promise(resolve=>{const i=new Image();i.onload=()=>{X.clearRect(0,0,TW,TH);X.drawImage(i,0,0,TW,TH);req();resolve()};i.onerror=()=>resolve();i.src=src})}
 function nwSavePreset(){
 if(NWP.length>=24){toast('Достигнут лимит: 24 пресета');return}
 askText('Название пресета','Мой пресет '+(NWP.length+1)).then(n=>{
  if(n===null)return; n=n.trim().slice(0,30);if(!n){toast('Введите название пресета');return}
  const item={n,d:flat().toDataURL('image/png'),w:TW,h:TH};
  NWP.push(item);
  try{localStorage.setItem('sp_pre',JSON.stringify(NWP))}
  catch(e){NWP.pop();toast('Недостаточно места для сохранения пресета');return}
  nw.b='p'+(NWP.length-1);nwRebuild();nwSync();toast('Пресет «'+n+'» сохранён')
 });
}
function nwRebuild(){
 const row=$('nwb');row.innerHTML='';
 const sl=document.createElement('select');sl.className='b';sl.id='nwsel';sl.style.flex='1';sl.style.minWidth='0';
 [['b','Пустой'],['steve','Стив'],['alex','Алекс'],['d','Мой скин'],['k','Кожа']].concat(NWP.map((p,i)=>['p'+i,p.n])).forEach(([v,n])=>sl.add(new Option(n,v)));
 sl.onchange=()=>{nw.b=sl.value;nwSync()};
 const save=document.createElement('button');save.className='b';save.id='nwsv';save.textContent='+ Пресет';save.onclick=nwSavePreset;
 const rename=document.createElement('button');rename.className='b';rename.id='nwrename';rename.textContent='Переименовать';
 rename.onclick=()=>{
  if(!nw.b||nw.b[0]!=='p')return;
  const ix=+nw.b.slice(1),item=NWP[ix];if(!item)return;
  askText('Новое название пресета',item.n).then(n=>{
   if(n===null)return;n=n.trim().slice(0,30);if(!n)return;
   const prev=item.n;item.n=n;
   try{localStorage.setItem('sp_pre',JSON.stringify(NWP))}
   catch(e){item.n=prev;toast('Не удалось сохранить название');return}
   nwRebuild();nwSync();toast('Название обновлено')
  })
 };
 const del=document.createElement('button');del.className='b';del.id='nwdel';del.textContent='Удалить';
 del.onclick=()=>{
  if(!nw.b||nw.b[0]!=='p')return;
  const ix=+nw.b.slice(1),item=NWP[ix];if(!item)return;
  askYes('Удалить пресет «'+item.n+'»?').then(ok=>{
   if(!ok)return;NWP.splice(ix,1);
   try{localStorage.setItem('sp_pre',JSON.stringify(NWP))}
   catch(e){toast('Не удалось удалить пресет');return}
   nw.b='d';nwRebuild();nwSync();toast('Пресет удалён')
  })
 };
 const preview=document.createElement('img');preview.id='nwprev';preview.alt='Предпросмотр пресета';
 preview.style.cssText='display:none;width:42px;height:42px;object-fit:contain;image-rendering:pixelated;background:#202328;border:1px solid var(--bd);border-radius:6px;flex:none';
 row.append(preview,sl,save,rename,del);sl.value=nw.b;
}
function nwSync(){[['nwa','a'],['nwb','b']].forEach(([id,k])=>$(id).querySelectorAll('.b').forEach(b=>b.classList.toggle('on',b.dataset.v===nw[k])));$('nwv').textContent=nwN()+' × '+nwN();const sl=$('nwsel');if(sl)sl.value=nw.b;const isPreset=!!(nw.b&&nw.b[0]==='p'&&NWP[+nw.b.slice(1)]);const dl=$('nwdel'),rn=$('nwrename'),pv=$('nwprev');if(dl)dl.style.display=isPreset?'':'none';if(rn)rn.style.display=isPreset?'':'none';if(pv){pv.style.display=isPreset?'block':'none';if(isPreset)pv.src=NWP[+nw.b.slice(1)].d}}
function openNew(){
 $('nwt').value=64;
 nw.a=mods.some(m=>m.id===selM)?selM:(selM==='s'?'s':'c');nw.b=nw.a==='s'?'alex':'steve';
 const row=$('nwa');let custom=row.querySelector('[data-custom]');if(custom)custom.remove();
 if(mods.some(m=>m.id===selM)){const m=mods.find(m=>m.id===selM),b=document.createElement('button');b.className='b';b.textContent=m.n;b.dataset.v=selM;b.dataset.custom='1';b.onclick=()=>{nw.a=selM;nwSync()};row.appendChild(b)}
 nwRebuild();nwSync();$('nw').style.display='flex'
}
function setTexSize(w,h){KS=w/64;if(w===TW&&h===TH)return;TW=w;TH=h;S.width=w;S.height=h;layers.forEach(l=>{l.c.width=w;l.c.height=h;l.x.imageSmoothingEnabled=false});tex.dispose();tex.needsUpdate=true;G=null;hist=[];hp=0;snap=null;sel=null;if(view==='2d')fit2()}
function syncGrid(){if(tex.image!==S){tex.image=S;tex.needsUpdate=true}
 const all=base.concat(over);
 if(!cfg.g3){all.forEach(m=>{if(m.userData.gm)m.userData.gm.visible=false});return}
 const u=gMat.uniforms;u.uPR.value=Math.max(1,Math.round(R.getPixelRatio()*.75));u.uS.value.set(TW,TH);u.uStep.value=cfg.gs;u.uA.value=cfg.ga/100;u.tMap.value=tex;
 all.forEach(m=>{let o=m.userData.gm;if(!o){o=new THREE.Mesh(m.geometry,gMat);o.renderOrder=3;m.add(o);m.userData.gm=o}o.visible=over.includes(m)?layer===1:layer===0})}
function drawUV(){const g=$('uvm').getContext('2d'),kx=128/TW,ky=128/TH;g.imageSmoothingEnabled=false;g.clearRect(0,0,128,128);g.drawImage(S,0,0,128,128);g.strokeStyle='rgba(47,124,246,.85)';g.lineWidth=1;rects.forEach(r=>g.strokeRect(r[0]*kx+.5,r[1]*ky+.5,(r[2]-r[0])*kx-1,(r[3]-r[1])*ky-1));if(hl){g.fillStyle='rgba(255,200,0,.35)';g.fillRect(hl[0]*kx,hl[1]*ky,(hl[2]-hl[0])*kx,(hl[3]-hl[1])*ky)}}
