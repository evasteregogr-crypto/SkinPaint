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
