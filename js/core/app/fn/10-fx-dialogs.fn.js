/* 10-fx-dialogs.fn — ФУНКЦИИ зоны (объявления). Грузятся ДО остальных файлов ядра (замена hoisting монолита). */
function dlg(t,inp,d){return new Promise(res=>{const o=document.createElement('div');o.className='md';o.style.cssText='display:flex;z-index:40';o.innerHTML='<div class="pc"><b></b>'+(inp?'<input type="text" class="fi" maxlength="30">':'')+'<div class="r"><button class="b" data-v="0">Отмена</button><button class="b on" data-v="1">'+(inp?'ОК':'Да')+'</button></div></div>';o.querySelector('b').textContent=t;const i=o.querySelector('input');if(i){i.value=d||'';setTimeout(()=>i.focus(),50)}
 const end=v=>{o.remove();res(v?(i?i.value.trim():true):(i?null:false))};o.onclick=e=>{const b=e.target.closest('[data-v]');if(b)end(b.dataset.v==='1')};if(i)i.onkeydown=e=>{if(e.key==='Enter')end(true)};document.body.appendChild(o)})}

function addSaved(n,c){if(!c.length){toast('Нет цветов для сохранения');return}savedP.unshift({n,c});saveSP();csi=0;renderCols();toast('Сохранено во вкладку «Сохранённые»')}
function hslMix(a,b,f){const A=rgb2hsl(...a),B=rgb2hsl(...b);let dh=B[0]-A[0];if(dh>180)dh-=360;if(dh<-180)dh+=360;return r2h(...hsl2rgb((A[0]+dh*f+360)%360,A[1]+(B[1]-A[1])*f,A[2]+(B[2]-A[2])*f))}
function gradCols(){const n=+$('gn').value,st=[$('g1').value].concat(GG.mid?[$('g3').value]:[],[$('g2').value]).map(h2r),o=[];
 for(let i=0;i<n;i++){const t=i/(n-1)*(st.length-1),k=Math.min(st.length-2,Math.floor(t)),f=t-k,a=st[k],b=st[k+1];o.push(GG.m==='rgb'?r2h(...a.map((v,j)=>Math.round(v+(b[j]-v)*f))):hslMix(a,b,f))}return o}
function gUp(){$('gnv').textContent=$('gn').value;$('g3').style.display=GG.mid?'':'none';$('g3t').textContent='Средний цвет: '+(GG.mid?'вкл':'выкл');$('gmd').textContent='Смешивание: '+(GG.m==='rgb'?'RGB':'HSL');
 $('gp').innerHTML=gradCols().map(h=>'<i data-h="'+h+'" style="background:'+h+'"></i>').join('')}
function renderSP(){$('spl').innerHTML=savedP.length?savedP.map((p,i)=>'<div class="it'+(ctab&&i===csi?' on':'')+'" data-i="'+i+'"><div class="ps">'+p.c.slice(0,32).map(h=>'<u style="background:'+h+'"></u>').join('')+'</div><span>'+E(p.n)+'</span><i data-x="d">✕</i></div>').join(''):'<div class="fh">Пока пусто. Сохраните палитру или градиент.</div>'}
function openSP(){renderSP();$('sp').style.display='flex'}

/* Палитра из фото */
function extractPhotoColors(img,n){const k=Math.min(1,96/Math.max(img.naturalWidth,img.naturalHeight)),w=Math.max(1,Math.round(img.naturalWidth*k)),h=Math.max(1,Math.round(img.naturalHeight*k)),cv=document.createElement('canvas');cv.width=w;cv.height=h;const x=cv.getContext('2d',{willReadFrequently:true});x.drawImage(img,0,0,w,h);const d=x.getImageData(0,0,w,h).data,m=new Map();
 for(let i=0;i<d.length;i+=4){if(d[i+3]<128)continue;const key=(d[i]>>4)<<8|(d[i+1]>>4)<<4|(d[i+2]>>4),o=m.get(key)||[0,0,0,0];o[0]+=d[i];o[1]+=d[i+1];o[2]+=d[i+2];o[3]++;m.set(key,o)}
 const s=[...m.values()].sort((a,b)=>b[3]-a[3]).map(o=>[Math.round(o[0]/o[3]),Math.round(o[1]/o[3]),Math.round(o[2]/o[3])]),out=[];
 for(const t of [48,32,22]){for(const c of s){if(out.length>=n)break;if(!out.includes(c)&&out.every(p=>Math.hypot(p[0]-c[0],p[1]-c[1],p[2]-c[2])>=t))out.push(c)}if(out.length>=n)break}
 return [...new Set(out.map(c=>r2h(...c)))]}
function renderPF(){$('pfg').innerHTML=PF.c.map((h,i)=>'<div data-i="'+i+'" style="width:64px;cursor:pointer"><div style="height:44px;border-radius:8px;background:'+h+';box-shadow:inset 0 0 0 1px var(--bd)'+(i===PF.s?',0 0 0 2px var(--card),0 0 0 4px var(--ac)':'')+'"></div><small style="font-size:10px">'+h+'</small></div>').join('');
 $('pfh').textContent=PF.c.length?'Цветов: '+PF.c.length+'. Нажми на цвет, чтобы выбрать: ◀ ▶ двигают, «Удалить» убирает.':'Все цвета удалены.'}
function pfHsl(h){const r=parseInt(h.slice(1,3),16)/255,g=parseInt(h.slice(3,5),16)/255,b=parseInt(h.slice(5,7),16)/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,d=mx-mn;let s=d?d/(1-Math.abs(2*l-1)):0,hh=0;if(d){hh=mx===r?((g-b)/d+6)%6:mx===g?(b-r)/d+2:(r-g)/d+4;hh*=60}return[hh,s,l]}
/* Умная сортировка: цвета делятся на семейства по тону (главное по частоте идёт первым), внутри семейства — от тёмного к светлому; белые/серые/чёрные в конце */
function smartSortPF(rev){const o=PF.c.map((h,i)=>({h,i,v:pfHsl(h)})),ch=o.filter(e=>e.v[1]>=.15&&e.v[2]>.08&&e.v[2]<.95),ne=o.filter(e=>ch.indexOf(e)<0),gr=new Map();
 ch.forEach(e=>{const k=Math.round(e.v[0]/30)%12;if(!gr.has(k))gr.set(k,[]);gr.get(k).push(e)});
 const G=[...gr.values()].sort((a,b)=>Math.min(...a.map(e=>e.i))-Math.min(...b.map(e=>e.i)));
 G.forEach(g=>g.sort((a,b)=>a.v[2]-b.v[2]));ne.sort((a,b)=>a.v[2]-b.v[2]);
 let r=[].concat(...G,ne).map(e=>e.h);if(rev)r.reverse();PF.c=r;PF.s=-1}
function closePF(){$('pf').style.display='none'}
