/* 07-library-export — состояние, данные и код, выполняемый при загрузке (в исходном порядке). Функции зоны — в app/fn/07-library-export.fn.js */
let tree,nodes=[],selN=null,selM='c',lib=[],mods=[],fo={},curTex='';
try{lib=JSON.parse(localStorage.getItem('sp_lib')||'[]');mods=JSON.parse(localStorage.getItem('sp_mod')||'[]')}catch(e){}
const saveAll=()=>Promise.all([kvSet('lib',lib),kvSet('mods',mods)]).then(()=>true).catch(()=>{try{localStorage.setItem('sp_lib',JSON.stringify(lib));localStorage.setItem('sp_mod',JSON.stringify(mods));return true}catch(e){return false}});

const leaf=(n,ms)=>({n,ms,h:false}),fold=(n,ch)=>({n,ch,o:true});
const setH=(n,h)=>{if(n.ms){n.h=h;n.ms.forEach(m=>m.visible=!h)}else n.ch.forEach(c=>setH(c,h))},allH=n=>n.ms?n.h:n.ch.length>0&&n.ch.every(allH);
const rmN=(p,n)=>{const i=p.ch.indexOf(n);if(i>=0){p.ch.splice(i,1);return true}return p.ch.some(c=>c.ch&&rmN(c,n))},has=(a,b)=>a===b||(a.ch&&a.ch.some(c=>has(c,b)));
$('olt').onclick=e=>{const t=e.target.closest('[data-x]');if(!t)return;const n=nodes[+t.closest('.tr').dataset.i],x=t.dataset.x;
 if(x==='c')n.o=!n.o;else if(x==='v'){setH(n,!allH(n));req()}else if(x==='s'&&n!==tree)selN=selN===n?null:n;else if(x==='m'&&selN&&!has(selN,n)){const m=selN;rmN(tree,m);n.ch.push(m);n.o=true;selN=null}renderOl()};
$('olb').onclick=()=>{const o=$('ol');o.style.display=o.style.display==='flex'?'none':'flex';renderOl()};$('olx').onclick=()=>{$('ol').style.display='none'};$('ola').onclick=()=>{setH(tree,false);req();renderOl()};$('olh').onclick=()=>{setH(tree,true);req();renderOl()};
$('olf').onclick=()=>{askText('Название папки','').then(n=>{if(n){tree.ch.push(fold(n.slice(0,30),[]));renderOl()}})};
const pv=s=>mods.some(m=>m.id===s.m)?'<img src="'+s.d+'">':'<canvas class="pv" width="96" height="128" data-id="'+s.id+'"></canvas>';
const openMenu=()=>{renderMenu();heroFaces();$('mn').style.display='block'},closeMenu=()=>{$('mn').style.display='none'};$('mnb').onclick=openMenu;
$('mn').addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t)return;const a=t.dataset.a,id=t.dataset.id,s=lib.find(x=>x.id===id);
 if(a==='m')selM=id;else if(a==='dm'){askYes('Удалить модель?').then(y=>{if(y){mods=mods.filter(m=>m.id!==id);if(selM===id)selM='c';saveAll();renderMenu()}});return}
 else if(a==='json')$('jf').click();else if(a==='new'){if(mods.some(m=>m.id===selM)){useModel(selM);newSkin();closeMenu()}else openNew();return}else if(a==='close'){closeMenu();return}
 else if(a==='save'){openSave();return}
 else if(a==='o'&&s){openSaved(s).then(()=>{curId=s.id;closeMenu()}).catch(er=>toast('Не удалось открыть сохранённый скин: '+(er&&er.message||'ошибка')));return}else if(a==='ds'){if(s&&s.builtin)return;askYes('Удалить скин?').then(y=>{if(y){lib=lib.filter(x=>x.id!==id);saveAll();renderMenu()}});return}
 else if(a==='mf'&&s){askText('Папка',s.f||'').then(f=>{if(f!==null){s.f=f.slice(0,30);saveAll();renderMenu()}});return}else if(a==='tf')fo[id]=!fo[id];else if(a==='bk'){dlf('skinpaint-backup.json',URL.createObjectURL(new Blob([JSON.stringify({lib,mods})],{type:'application/json'})));return}else if(a==='rs'){$('bf').click();return}saveAll();renderMenu()});
$('jf').onchange=async e=>{const f=e.target.files&&e.target.files[0];e.target.value='';if(!f)return;try{const tx=await f.text(),j=JSON.parse(tx),els=Array.isArray(j.elements)?j.elements:[];if(!els.some(x=>x&&Array.isArray(x.from)&&Array.isArray(x.to)))throw new Error('Файл не похож на модель Blockbench (.json/.bbmodel)');const id='j'+Date.now().toString(36);mods.push({id,n:j.name||f.name.replace(/\.\w+$/,''),j:tx,x:1});selM=id;await saveAll();renderMenu();toast('Модель импортирована')}catch(er){toast(er&&er.message&&er.message.includes('не похож')?er.message:'Не удалось импортировать модель JSON')}};
skinTree();renderOl();openMenu();

const dlf=async(n,h)=>{let u=h,bl=null;try{bl=await(await fetch(h)).blob();u=URL.createObjectURL(bl)}catch(e){}
if(bl&&navigator.maxTouchPoints>0&&navigator.canShare){const f=new File([bl],n,{type:bl.type||'application/octet-stream'});if(navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});return}catch(e){if(e&&e.name==='AbortError')return}}}
const a=document.createElement('a');a.download=n;a.href=u;a.rel='noopener';a.style.display='none';document.body.appendChild(a);a.click();setTimeout(()=>{a.remove();if(bl)URL.revokeObjectURL(u)},4000)};
$('dl').onclick=()=>dlf('skin.png',flat().toDataURL());
$('dj').onclick=()=>{const m=mods.find(x=>x.id===selM);if(!m){toast('Сначала откройте JSON-модель');return}const j=JSON.parse(m.j);j.textures=[{name:'texture',source:flat().toDataURL()}];dlf((m.n||'model')+'.json',URL.createObjectURL(new Blob([JSON.stringify(j)],{type:'application/json'})))};
const layerData=()=>layers.map(l=>({n:l.n,v:l.v,o:l.o,b:l.b,d:l.c.toDataURL(),fx:l.fx||null,parentUid:l.parentUid||null,uid:l.uid,la:!!l.la}));
const reg=()=>sel?[sel.x,sel.y,sel.w,sel.h]:[0,0,TW,TH],cl6=v=>Math.max(0,Math.min(Math.max(TW,TH)-1,v));
let gs=null,mv=null,fl=null,b2=null,cpy=false;
v2.addEventListener('pointerdown',e=>{if(e.isPrimary){gs=null;mv=null}
 if(tool!=='shape'&&tool!=='sel')return;
 if(gs){/* второй палец: отменяем начатое первым, дальше щипок */if((tool==='shape'||mv)&&snap){X.putImageData(snap,0,0);snap=null}if(mv){sel.x=mv.o[0];sel.y=mv.o[1];mv=null}else if(tool==='sel')sel=gs.prev;gs=null;req();return}
 if(!e.isPrimary&&e.pointerType==='touch')return;
 v2.setPointerCapture(e.pointerId);const p=px(e);gs={id:e.pointerId,a:p,prev:sel};
 if(tool==='shape'){pushU();gs.b=p;drawShape()}
 else if(sel&&p[0]>=sel.x&&p[0]<sel.x+sel.w&&p[1]>=sel.y&&p[1]<sel.y+sel.h){pushU();fl=X.getImageData(sel.x,sel.y,sel.w,sel.h);if(!cpy)X.clearRect(sel.x,sel.y,sel.w,sel.h);b2=X.getImageData(0,0,TW,TH);mv={a:p,o:[sel.x,sel.y]}}
 else{mv=null;sel={x:cl6(p[0]),y:cl6(p[1]),w:1,h:1}}req()});
v2.addEventListener('pointermove',e=>{if(!gs||e.pointerId!==gs.id)return;const p=px(e);
 if(tool==='shape'){gs.b=p;drawShape()}
 else if(mv){X.putImageData(b2,0,0);const nx=mv.o[0]+p[0]-mv.a[0],ny=mv.o[1]+p[1]-mv.a[1];stamp(nx,ny);sel.x=nx;sel.y=ny;req()}
 else{const x0=cl6(Math.min(gs.a[0],p[0])),y0=cl6(Math.min(gs.a[1],p[1]));sel={x:x0,y:y0,w:cl6(Math.max(gs.a[0],p[0]))-x0+1,h:cl6(Math.max(gs.a[1],p[1]))-y0+1};req()}});
const gend=e=>{if(!gs||e.pointerId!==gs.id)return;if(tool==='shape'){recent();commit()}else if(mv){commit();mv=null}gs=null;req()};
v2.addEventListener('pointerup',gend);v2.addEventListener('pointercancel',gend);
$('sb').onclick=e=>{const t=e.target.closest('[data-s]');if(!t)return;const s=t.dataset.s;
 if(s==='off')sel=null;else if(s==='cpy'){cpy=!cpy;t.textContent='Копировать: '+(cpy?'вкл':'выкл')}
 else if(s==='del'){const [x,y,w,h]=reg();pushU();X.clearRect(x,y,w,h);commit()}
 else if(s==='flip'){const [x,y,w,h]=reg();pushU();const im=X.getImageData(x,y,w,h),u=new Uint32Array(im.data.buffer);for(let j=0;j<h;j++)u.subarray(j*w,j*w+w).reverse();X.putImageData(im,x,y);commit()}
 else if(s==='col'){pushU();ab0=X.getImageData(0,0,TW,TH);['ah','as','ab'].forEach(i=>$(i).value=0);$('ad').style.display='flex'}req()};
let ab0=null;
['ah','as','ab'].forEach(i=>$(i).oninput=adj);
$('ay').onclick=()=>{commit();ab0=null;$('ad').style.display='none'};
$('aa').onclick=()=>{if(ab0)X.putImageData(ab0,0,0);snap=null;ab0=null;$('ad').style.display='none';req()};
let refObjectURL=null;
$('rf').onclick=()=>$('rfi2').click();
$('rx').onclick=()=>{refImg=null;if(refObjectURL){URL.revokeObjectURL(refObjectURL);refObjectURL=null}req();toast('Референс 2D убран')};
$('rfi2').onchange=e=>{const f=e.target.files&&e.target.files[0];e.target.value='';loadOldRef(f)};
$('rfb').onclick=()=>{$('rm').style.display='flex';renderRefList();if(activeRef>=0)syncRefControls()};
$('rmx').onclick=()=>{$('rm').style.display='none'};
mkSl('kr2','ro','Прозрачность референса',5,100,'%');mkSl('kr3','rs','Масштаб референса',25,200,'%');
mkCh('kv','uv',[['Скрыть',false],['Показать',true]]);
[['Ходьба','walk'],['Бег','run'],['Махать','wave'],['Стоп','']].forEach(([n,v])=>{const b=document.createElement('button');b.className='b';b.textContent=n;b.onclick=()=>{if(!v){setPose(pose);return}if(jt.length<6)return;anim=v;loop()};$('an').appendChild(b)});
