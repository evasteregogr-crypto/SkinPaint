/* 09-io-tools — состояние, данные и код, выполняемый при загрузке (в исходном порядке). Функции зоны — в app/fn/09-io-tools.fn.js */
var tt=0;
Promise.all([kvGet('lib'),kvGet('mods')]).then(([l,m])=>{if(Array.isArray(l))lib=l;if(Array.isArray(m))mods=m;if(!Array.isArray(l)&&lib.length)saveAll();ensureBuiltinSkins();if($('mn').style.display==='block')renderMenu()});
$('sdx').onclick=()=>{$('sd').style.display='none'};$('sdy').onclick=()=>doSave(false);$('sdu').onclick=()=>doSave(true);$('sdn').onkeydown=e=>{if(e.key==='Enter')doSave(false)};
$('sl').onclick=()=>{$('m').style.display='none';openSave()};
$('bf').onchange=async e=>{const f=e.target.files&&e.target.files[0];e.target.value='';if(!f)return;try{const j=JSON.parse(await f.text());if(j&&j.app==='skinpaint'&&j.kv){if(!confirm('Заменить текущие сохранения и настройки данными из копии?'))return;for(const k of Object.keys(j.kv))await kvSet(k,j.kv[k]);for(const k of Object.keys(j.ls||{}))localStorage.setItem(k,j.ls[k]);toast('Копия восстановлена — перезагрузка');setTimeout(()=>location.reload(),700);return}if(!j||!Array.isArray(j.lib)&&!Array.isArray(j.mods))throw 0;const a=new Set(lib.map(x=>x.id)),b=new Set(mods.map(x=>x.id));(j.lib||[]).forEach(x=>{if(x&&x.id&&x.d&&!a.has(x.id)){lib.push(x);a.add(x.id)}});(j.mods||[]).forEach(x=>{if(x&&x.id&&x.j&&!b.has(x.id)){mods.push(x);b.add(x.id)}});const ok=await saveAll();renderMenu();toast(ok?'Копия восстановлена':'Не удалось сохранить импортированную копию')}catch(er){toast('Файл копии повреждён или имеет неизвестный формат')}};
const loadImg=u=>new Promise((res,rej)=>{const i=new Image();i.crossOrigin='anonymous';i.onload=()=>res(i);i.onerror=()=>rej();i.src=u});
$('nkb').onclick=async()=>{const n=$('nkn').value.trim();if(!/^\w{1,16}$/.test(n)){toast('Ник: до 16 символов, латиница, цифры, _');return}toast('Загружаю скин…');
 try{let i=await nickSkin(n);if(i.width===2*i.height)i=legacy(i);if(i.width%64||i.height!==i.width){toast('Старый формат 64×32 не поддерживается');return}
  const c=document.createElement('canvas');c.width=c.height=i.width;const g=c.getContext('2d'),k=i.width/64;g.drawImage(i,0,0);const d=g.getImageData(54*k,20*k,2*k,12*k).data;let slim=true;for(let x=3;x<d.length;x+=4)if(d[x]){slim=false;break}
  setTexSize(i.width,i.height);useModel(slim?'s':'c');resetLayers();X.clearRect(0,0,TW,TH);X.drawImage(i,0,0,TW,TH);hist=[];hp=0;snap=null;updHist();curId=null;closeMenu();req();toast('Скин '+n+(slim?' · Slim':' · Классика'))}
 catch(e){toast('Не удалось загрузить скин. Проверьте ник и интернет')}};
$('nkn').onkeydown=e=>{if(e.key==='Enter')$('nkb').click()};
var dip=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();dip=e;$('ins').style.display=''});
addEventListener('appinstalled',()=>{$('ins').style.display='none'});
$('ins').onclick=async()=>{if(dip){dip.prompt();try{await dip.userChoice}catch(e){}dip=null;$('ins').style.display='none'}else toast('Поделиться → «На экран Домой»')};
{const ios=/iphone|ipad|ipod/i.test(navigator.userAgent),st=matchMedia('(display-mode: standalone)').matches||navigator.standalone;if(ios&&!st)$('ins').style.display=''}
mkCh('kbp','bp',[['Нет',''],['День','day'],['Ночь','night'],['Пещера','cave']]);
{let t0=0,t2=0,mx=0,mv=0,sx=[];const st=$('stage');
 st.addEventListener('touchstart',e=>{if(e.touches.length===1){t0=Date.now();mx=1;mv=0}mx=Math.max(mx,e.touches.length);if(e.touches.length===2)t2=Date.now();sx=[...e.touches].map(t=>[t.clientX,t.clientY]);if(e.touches.length>=2&&snap){if(Date.now()-t0<160){X.putImageData(snap,0,0);snap=null;req()}else{commit()}}},{passive:true});
 st.addEventListener('touchmove',e=>{[...e.touches].forEach((t,i)=>{if(sx[i]&&Math.hypot(t.clientX-sx[i][0],t.clientY-sx[i][1])>12)mv=1})},{passive:true});
 st.addEventListener('touchend',e=>{if(e.touches.length===0&&!mv&&Date.now()-t0<300){if(mx===2&&t2-t0<120&&gOn('undo2')){$('un').click();toast('Отмена')}else if(mx>=3&&gOn('redo3')){$('rd').click();toast('Возврат')}}},{passive:true})}
const STAMPS={'Бровь':['####'],'Глаз':['.##.','####','.##.'],'Улыбка':['#....#','.####.'],'Усы':['##..##','.####.'],'Сердце':['.#.#.','#####','.###.','..#..'],'Звезда':['..#..','#####','.###.','##.##'],'Крест':['.#.','###','.#.'],'Полоса':['########'],'Крипер':['##..##','##..##','..##..','.####.','.#..#.']};
Object.assign(KEYS,{w:'wand',h:'bevel',k:'blur',t:'stamp'});
{const lp=document.createElement('canvas');lp.id='lp';lp.width=lp.height=104;document.body.appendChild(lp);const lg=lp.getContext('2d');
 const upd=e=>{if(e.pointerType!=='touch'||view!=='2d'||tool==='rot'||tool==='sel'){lp.style.display='none';return}const p=px(e);lg.imageSmoothingEnabled=false;lg.clearRect(0,0,104,104);lg.fillStyle='#8884';lg.fillRect(0,0,104,104);lg.drawImage(S,p[0]-6,p[1]-6,13,13,0,0,104,104);lg.strokeStyle='#fff';lg.lineWidth=2;lg.strokeRect(48,48,8,8);lg.strokeStyle='#000';lg.lineWidth=1;lg.strokeRect(47,47,10,10);lp.style.left=Math.max(4,Math.min(innerWidth-108,e.clientX-52))+'px';lp.style.top=(e.clientY>170?e.clientY-150:e.clientY+60)+'px';lp.style.display='block'};
 v2.addEventListener('pointerdown',upd);v2.addEventListener('pointermove',e=>{if(lp.style.display==='block'||e.buttons)upd(e)});const hide=()=>{lp.style.display='none'};v2.addEventListener('pointerup',hide);v2.addEventListener('pointercancel',hide)}
$('ss').onclick=()=>{$('m').style.display='none';snapShot()};
[['Вращение','spin'],['Ходьба','walk'],['Бег','run']].forEach(([n,v])=>{const b=document.createElement('button');b.className='b';b.textContent=n;b.onclick=()=>{if(v!=='spin'&&jt.length<6){toast('Ходьба и бег только для скинов');return}recGif(v)};$('gf').appendChild(b)});
const PN=['Голова','Тело','Правая рука','Левая рука','Правая нога','Левая нога'];
$('ckb').onclick=()=>{$('m').style.display='none';checkSkin()};$('ckx').onclick=()=>{$('ck').style.display='none'};
$('ckf').onclick=()=>{pushU();X.fillStyle=color;emptyBase((f,x,y)=>X.fillRect(x,y,1,1));commit();req();checkSkin()};
rows.forEach(f=>f());
setView('3d');req();
$('stage').addEventListener('pointerdown',()=>{$('hint').style.opacity=0},{once:true});
$('ll').onclick=e=>{const r=e.target.closest('.lr');if(!r)return;const i=+r.dataset.i;LA(()=>{if(e.target.closest('[data-x=v]'))layers[i].v=!layers[i].v;else setAL(i)})};
$('lo').oninput=e=>{layers[al].o=+e.target.value;$('lov').textContent=e.target.value+'%';req()};$('lo').onchange=renderLayers;
$('ln').oninput=e=>{layers[al].n=e.target.value.slice(0,24)||'Слой';const r=$('ll').querySelector('.lr.on span');if(r)r.textContent=layers[al].n;setInfo()};$('lv').onclick=()=>LA(()=>{layer^=1});$('lc').onclick=()=>{$('lm').style.display='none'};
[['layerTools','+ Слой',()=>{layers.splice(al+1,0,mkLayer('Слой '+(++lcnt)));setAL(al+1)}],
 ['layerTools','Дубликат',()=>{const s=layers[al],n=mkLayer(s.n+' копия');n.x.drawImage(s.c,0,0);n.o=s.o;n.b=s.b;n.la=s.la;layers.splice(al+1,0,n);setAL(al+1)}],
 ['layerTools','Удалить',()=>{if(layers.length<2){toast('Нельзя удалить единственный слой');return}askYes('Удалить слой «'+layers[al].n+'»?').then(y=>{if(y){commit();layers.splice(al,1);setAL(Math.min(al,layers.length-1));renderLayers();req()}})}],
 ['lb','Выше',()=>{if(al<layers.length-1){[layers[al],layers[al+1]]=[layers[al+1],layers[al]];setAL(al+1)}}],
 ['lb','Ниже',()=>{if(al>0){[layers[al],layers[al-1]]=[layers[al-1],layers[al]];setAL(al-1)}}],
 ['lb','Слить вниз',()=>{if(al<1){toast('Ниже нет слоя');return}const s=layers[al],d=layers[al-1];if(s.v){d.x.globalAlpha=s.o/100;d.x.globalCompositeOperation=s.b||'source-over';d.x.drawImage(s.c,0,0);d.x.globalAlpha=1;d.x.globalCompositeOperation='source-over'}layers.splice(al,1);setAL(al-1)}]
].forEach(([r,n,f])=>{const b=document.createElement('button');b.className='b';b.textContent=n;b.onclick=()=>LA(f);$(r).insertBefore(b,r==='lb'?$('lv'):null)});
{const b=document.createElement('button');b.className='b';b.id='lbm';b.onclick=()=>LA(()=>{const l=layers[al],i=BM.findIndex(m=>m[0]===(l.b||'source-over'));l.b=BM[(i+1)%BM.length][0]});$('lb').insertBefore(b,$('lv'))}

/* Главное меню: большой вращающийся персонаж + показ при запуске */
(function(){const cv=$('hc'),hp=$('hp');if(!cv||!hp)return;
let R,sc,cam,o=null,af=0,ry=-.55,drag=0,lx=0;
const init=()=>{R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});sc=new THREE.Scene();sc.add(new THREE.AmbientLight(0xffffff,.8));const d=new THREE.DirectionalLight(0xffffff,.55);d.position.set(-.5,1,.8);sc.add(d);cam=new THREE.PerspectiveCamera(28,1,.1,500);cam.position.set(0,0,80)};
const size=()=>{const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;const p=Math.min(devicePixelRatio||1,2);if(cv.width!==Math.round(w*p)||cv.height!==Math.round(h*p)){R.setPixelRatio(p);R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}};
const build=()=>{if(o){o.t.dispose();o.g.traverse(m=>m.geometry&&m.geometry.dispose());o=null}const s=flat(),c=document.createElement('canvas');c.width=s.width;c.height=s.height;c.getContext('2d').drawImage(s,0,0);o=miniBuild(c,curM==='s')};
const loop=t=>{if($('mn').style.display!=='block'){af=0;return}af=requestAnimationFrame(loop);if(document.hidden||!o)return;size();if(!drag)ry+=.011;const s=Math.sin(t/1000*2)*.22;o.j[2].rotation.x=s;o.j[3].rotation.x=-s;o.j[4].rotation.x=-s;o.j[5].rotation.x=s;o.pv.rotation.set(.1,ry,0);sc.add(o.g);R.render(sc,cam);sc.remove(o.g)};
const start=()=>{if(af)return;if(!R)init();build();af=requestAnimationFrame(loop)};
new MutationObserver(()=>{if($('mn').style.display==='block')start()}).observe($('mn'),{attributes:true,attributeFilter:['style']});
hp.addEventListener('pointerdown',e=>{drag=1;lx=e.clientX;hp.setPointerCapture(e.pointerId)});
hp.addEventListener('pointermove',e=>{if(drag){ry+=(e.clientX-lx)*.014;lx=e.clientX}});
['pointerup','pointercancel'].forEach(n=>hp.addEventListener(n,()=>{drag=0}));
$('hnl').onclick=()=>$('ms').scrollIntoView({behavior:'smooth',block:'center'});
$('hni').onclick=()=>$('fi').click();
$('hns').onclick=()=>{closeMenu();$('st').click()};
$('hnh').onclick=()=>{$('hlpm').style.display='flex'};
$('hlx').onclick=()=>{$('hlpm').style.display='none'};
$('hlpm').addEventListener('click',e=>{if(e.target===$('hlpm'))$('hlpm').style.display='none'});
Promise.all([kvGet('lib'),kvGet('mods')]).then(()=>openMenu()).catch(()=>{});
})();
