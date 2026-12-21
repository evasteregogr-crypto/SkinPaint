/* 05-wideslim-import — состояние, данные и код, выполняемый при загрузке (в исходном порядке). Функции зоны — в app/fn/05-wideslim-import.fn.js */
$('wsb').onclick=()=>{if(curM!=='c'&&curM!=='s')return;if(TW%64||TH!==TW){toast('Нужна текстура 64×64 (или кратная)');return}
 const toSlim=curM!=='s',k=TW/64;comp();const dd=XC.getImageData(54*k,20*k,2*k,12*k).data;let texSlim=true;for(let q=3;q<dd.length;q+=4)if(dd[q]){texSlim=false;break}
 /* конвертируем только если раскладка рук в самой текстуре не совпадает с целевой (так не портится скин, у которого модель и текстура уже разошлись) */
 if(texSlim!==toSlim)convArms(toSlim);else if(toSlim){/* база уже в Slim-раскладке, но рукав (слой 2) мог остаться в Wide: ищем данные в лишних колонках и сужаем только такие руки */const ex=(u,v)=>{const q=XC.getImageData((u+14)*k,(v+4)*k,2*k,12*k).data;for(let i=3;i<q.length;i+=4)if(q[i])return true;return false},w=[[40,16],[40,32],[32,48],[48,48]].filter(([u,v])=>ex(u,v));if(w.length)convArms(true,w)}useModel(toSlim?'s':'c');hist=[];hp=0;snap=null;updHist();wsSync();req();
 toast(toSlim?'Slim: руки в текстуре сужены до 3 px':'Wide: руки в текстуре расширены до 4 px')};
wsSync();setInterval(wsSync,700);
$('parts2d').onclick=()=>{bodyParts2D=!bodyParts2D;$('parts2d').classList.toggle('on',bodyParts2D);$('parts2d').setAttribute('aria-pressed',String(bodyParts2D));try{localStorage.setItem('sp_bodyparts2d',bodyParts2D?'1':'0')}catch(e){}req()};
try{bodyParts2D=localStorage.getItem('sp_bodyparts2d')==='1';$('parts2d').classList.toggle('on',bodyParts2D);$('parts2d').setAttribute('aria-pressed',String(bodyParts2D))}catch(e){}
const px=e=>{const r=D.getBoundingClientRect(),k=dpr(),c=Math.max(1,Math.round(sc));return [Math.floor(((e.clientX-r.left)*k-ox)/c),Math.floor(((e.clientY-r.top)*k-oy)/c)]};
const inb=p=>p[0]>=0&&p[1]>=0&&p[0]<TW&&p[1]<TH;
const pdist=()=>{const a=[...P2.values()];return Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)||1};
v2.addEventListener('pointerdown',e=>{if(e.isPrimary)P2.clear();v2.setPointerCapture(e.pointerId);P2.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(P2.size===1&&tool!=='rot'&&tool!=='shape'&&tool!=='sel'){pushU();lp=px(e);if(inb(lp))act(lp[0],lp[1],true)}else if(P2.size===2){lp=null;pd2=pdist()}});
v2.addEventListener('pointermove',e=>{const p=P2.get(e.pointerId);if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;const k=dpr();
 if(P2.size===2){const d=pdist(),a=[...P2.values()],r=D.getBoundingClientRect(),mx=((a[0].x+a[1].x)/2-r.left)*k,my=((a[0].y+a[1].y)/2-r.top)*k,c0=Math.max(1,Math.round(sc));
  sc=Math.max(2,Math.min(80,sc*d/pd2));pd2=d;const c1=Math.max(1,Math.round(sc)),u=(mx-ox)/c0,v=(my-oy)/c0;ox=Math.round(mx-u*c1+dx*k/2);oy=Math.round(my-v*c1+dy*k/2);req()}
 else if(tool==='rot'){ox+=Math.round(dx*k);oy+=Math.round(dy*k);req()}
 else if(lp){const n=px(e);line(lp,n);lp=n}});
const up2=e=>{if(P2.size===1&&lp){recent();commit()}P2.delete(e.pointerId);lp=null};
v2.addEventListener('pointerup',up2);v2.addEventListener('pointercancel',up2);
$('t3').onclick=()=>setView('3d');$('t2').onclick=()=>setView('2d');
$('un').onclick=()=>{commit();if(hp>0){hp--;applyH(hist[hp],'o')}};$('rd').onclick=()=>{commit();if(hp<hist.length){applyH(hist[hp],'n');hp++;updHist()}};
document.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{tool=b.dataset.t;document.querySelectorAll('[data-t]').forEach(x=>x.classList.toggle('on',x===b));syncTS()});

$('ly').onclick=openLayers;$('sh').onclick=()=>{lit=!lit;$('sh').classList.toggle('on',lit);applyLight()};
$('c').oninput=e=>{color=bc=e.target.value;renderVar();dispatchEvent(new Event('spcolorchange'))};
let skinImportMode='replace';
const skinImportDlg=document.createElement('div');
skinImportDlg.id='skinImportMode';skinImportDlg.className='md';
skinImportDlg.innerHTML='<div class="pc"><b>Импорт скина</b><div class="skin-import-choice"><button class="b on" id="skinImportFull">Полностью заменить</button><small>Импортированная текстура станет новым видимым скином. Старые слои будут сохранены скрытыми.</small><button class="b" id="skinImportOverlay">Наложить поверх</button><small>Импорт добавится отдельным слоем поверх текущего скина. Прозрачные пиксели сохранят исходный рисунок.</small></div><div class="r"><button class="b" id="skinImportCancel">Отмена</button></div></div>';
document.body.appendChild(skinImportDlg);
$('im').onclick=()=>{skinImportDlg.style.display='flex'};
$('skinImportFull').onclick=()=>{skinImportMode='replace';skinImportDlg.style.display='none';$('fi').click()};
$('skinImportOverlay').onclick=()=>{skinImportMode='overlay';skinImportDlg.style.display='none';$('fi').click()};
$('skinImportCancel').onclick=()=>{skinImportDlg.style.display='none'};
$('fi').onchange=e=>{
 const f=e.target.files&&e.target.files[0];e.target.value='';if(!f)return;
 const u=URL.createObjectURL(f),i=new Image();
 i.onload=()=>{
  try{
   if(!i.naturalWidth||!i.naturalHeight)throw 0;
   const source=i.width===2*i.height?legacy(i):i;
   commit();
   let target;
   if(skinImportMode==='replace'){
    hist=[];hp=0;snap=null;
    layers.forEach(l=>l.v=false);
    target=mkLayer('Импорт — полный скин');
    layers.push(target);setAL(layers.length-1);
   }else{
    target=mkLayer('Наложение — '+f.name.replace(/\.[^.]+$/,'').slice(0,18));
    layers.splice(al+1,0,target);setAL(al+1);
   }
   snap=X.getImageData(0,0,TW,TH);
   X.imageSmoothingEnabled=false;
   X.drawImage(source,0,0,TW,Math.max(1,Math.round(source.height*TW/source.width)));
   commit();req();autoSave();
   if($('lm').style.display==='flex')renderLayers();
   toast(skinImportMode==='replace'?'Скин импортирован':'Текстура добавлена отдельным слоем');
  }catch(err){toast('Не удалось прочитать изображение')}
  finally{URL.revokeObjectURL(u)}
 };
 i.onerror=()=>{URL.revokeObjectURL(u);toast('Формат изображения не поддерживается')};
 i.src=u;
};
$('sv').onclick=()=>{$('mi').src=flat().toDataURL('image/png');$('m').style.display='flex'};
$('mx').onclick=()=>{$('m').style.display='none'};
const fromImg=im=>{const o=[],d=im.data;for(let i=0;i<d.length;i+=4)if(d[i+3]){const h=r2h(d[i],d[i+1],d[i+2]);if(!o.includes(h))o.push(h)}return o.slice(0,64)};
$('pb').onclick=()=>{fillSel();$('pm').style.display='flex'};
$('ps').onchange=e=>{pa=+e.target.value;$('pt').value=pals[pa].c.join('\n');savePal();renderCols()};
$('pn').onclick=()=>{askText('Название палитры','').then(n=>{if(!n)return;pals.push({n:n.slice(0,30),c:[]});pa=pals.length-1;fillSel();savePal();renderCols()})};
$('pd').onclick=()=>{if(pals.length<2)return;askYes('Удалить палитру «'+pals[pa].n+'»?').then(y=>{if(!y)return;pals.splice(pa,1);pa=0;fillSel();savePal();renderCols()})};
$('pa').onclick=()=>{$('pt').value=($('pt').value.trim()+'\n'+color).trim()};
$('pk').onclick=()=>{$('pt').value=fromImg((comp(),XC.getImageData(0,0,TW,TH))).join('\n')};
$('pf').onclick=()=>$('pfi').click();
$('pfi').onchange=e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
 if(f.type.startsWith('image/')){const u=URL.createObjectURL(f),i=new Image();i.onload=()=>{try{const c=document.createElement('canvas');c.width=Math.min(i.naturalWidth,256);c.height=Math.min(i.naturalHeight,256);const g=c.getContext('2d');g.drawImage(i,0,0,c.width,c.height);$('pt').value=fromImg(g.getImageData(0,0,c.width,c.height)).join('\n');toast('Цвета извлечены из изображения')}catch(err){toast('Не удалось извлечь цвета из файла')}finally{URL.revokeObjectURL(u)}};i.onerror=()=>{URL.revokeObjectURL(u);toast('Изображение не удалось открыть')};i.src=u}
 else f.text().then(t=>{const a=parse(t);if(!a.length)throw 0;$('pt').value=a.join('\n');toast('Палитра импортирована')}).catch(()=>toast('В файле не найдены HEX или RGB цвета'))};
$('po').onclick=()=>{pals[pa].c=parse($('pt').value);savePal();renderCols();$('pm').style.display='none'};
$('pc2').onclick=()=>{$('pm').style.display='none'};
$('gr').onclick=()=>{if(view==='3d')setc('g3',!cfg.g3);else{grid=!grid;req()}grSync()};
$('zr').onclick=()=>{if(view==='2d')fit2();else{cp.set(0,0,95);pivot.rotation.set(.15,-.6,0)}req()};
