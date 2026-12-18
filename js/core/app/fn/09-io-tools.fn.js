/* 09-io-tools.fn — ФУНКЦИИ зоны (объявления). Грузятся ДО остальных файлов ядра (замена hoisting монолита). */
function idb(){return new Promise((res,rej)=>{const r=indexedDB.open('skinpaint',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
function kvGet(k){return idb().then(d=>new Promise(r=>{const q=d.transaction('kv').objectStore('kv').get(k);q.onsuccess=()=>r(q.result);q.onerror=()=>r()})).catch(()=>undefined)}
function kvSet(k,v){return idb().then(d=>new Promise((res,rej)=>{const t=d.transaction('kv','readwrite');t.objectStore('kv').put(v,k);t.oncomplete=res;t.onerror=()=>rej(t.error)}))}function toast(t){const e=$('ts');e.textContent=t;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),2400)}
function openSave(){const c=lib.find(x=>x.id===curId);$('sdn').value=c?c.n:'';$('sdf').value=c?c.f||'':'';$('sdl').innerHTML=[...new Set(lib.map(s=>s.f).filter(Boolean))].map(f=>'<option value="'+E(f)+'">').join('');$('sdu').style.display=c?'':'none';$('sd').style.display='flex';setTimeout(()=>$('sdn').focus(),60)}
function doSave(upd){const n=($('sdn').value.trim()||'Скин').slice(0,30),f=$('sdf').value.trim().slice(0,30),d=flat().toDataURL(),tl=window.FX2&&FX2.exportTimeline?FX2.exportTimeline():undefined;
 if(upd&&lib.some(x=>x.id===curId)){const s=lib.find(x=>x.id===curId);s.n=n;s.f=f;s.d=d;s.m=curM;s.L=layers.length>1?layerData():undefined;if(tl&&tl.length)s.tl=tl}else{const id=Date.now().toString(36);lib.unshift({id,n,f,m:curM,d,L:layers.length>1?layerData():undefined,tl});curId=id}
 $('sd').style.display='none';try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}saveAll().then(ok=>{toast(ok?'Сохранено в библиотеку':'Не удалось сохранить: нет места');renderMenu()})}
async function nickSkin(n){for(const u of ['https://mc-heads.net/skin/'+n,'https://minotar.net/skin/'+n]){try{return await loadImg(u)}catch(e){}}
 try{const j=await(await fetch('https://playerdb.co/api/player/minecraft/'+n)).json(),pl=j.data.player;return await loadImg('https://crafatar.com/skins/'+(pl.raw_id||String(pl.id).replace(/-/g,'')))}catch(e){}throw 0}
function useArms(id){selM=curM=id;buildSkin(id==='s');skinTree();setPose(pose);hl=null;renderOl();req();autoSave()}

function wandAt(x,y){const w=sel||{x:0,y:0,w:TW,h:TH},im=X.getImageData(0,0,TW,TH),d=im.data,i0=(y*TW+x)*4,t=[d[i0],d[i0+1],d[i0+2],d[i0+3]],c=h2r(color),er=!!TS.wand.em;
 if(er&&!t[3])return;
 for(let yy=w.y;yy<w.y+w.h&&yy<TH;yy++)for(let xx=w.x;xx<w.x+w.w&&xx<TW;xx++){const i=(yy*TW+xx)*4;if(d[i]===t[0]&&d[i+1]===t[1]&&d[i+2]===t[2]&&d[i+3]===t[3]){
  if(er){d[i]=d[i+1]=d[i+2]=d[i+3]=0}else{d[i]=c[0];d[i+1]=c[1];d[i+2]=c[2];d[i+3]=255}}}
 X.putImageData(im,0,0)}
function bevelAt(x,y){const im=X.getImageData(0,0,TW,TH),d=im.data,i0=(y*TW+x)*4,t=[d[i0],d[i0+1],d[i0+2],d[i0+3]];if(!t[3])return;
 const same=(u,v)=>{const i=(v*TW+u)*4;return d[i]===t[0]&&d[i+1]===t[1]&&d[i+2]===t[2]&&d[i+3]===t[3]},reg=new Uint8Array(TW*TH),st=[[x,y]];reg[y*TW+x]=1;
 while(st.length){const [u0,v0]=st.pop();for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const u=u0+dx,v=v0+dy;if(u>=0&&v>=0&&u<TW&&v<TH&&!reg[v*TW+u]&&same(u,v)){reg[v*TW+u]=1;st.push([u,v])}}}
 const k=TS.bevel.amt/100,sh=(i,f,u,v)=>{const c=shade(d[i],d[i+1],d[i+2],f>0,Math.min(1,Math.abs(f)*1.4),1,matAt(u,v,d[i],d[i+1],d[i+2]));d[i]=c[0];d[i+1]=c[1];d[i+2]=c[2]},G=(u,v)=>u>=0&&v>=0&&u<TW&&v<TH&&reg[v*TW+u];
 for(let v=0;v<TH;v++)for(let u=0;u<TW;u++)if(reg[v*TW+u]){const i=(v*TW+u)*4;if(!G(u,v-1)||!G(u-1,v))sh(i,k,u,v);else if(!G(u,v+1)||!G(u+1,v))sh(i,-k,u,v)}
 X.putImageData(im,0,0)}
function blurPx(x,y,amt){const x0=Math.max(0,x-1),y0=Math.max(0,y-1),x1=Math.min(TW-1,x+1),y1=Math.min(TH-1,y+1),d=X.getImageData(x0,y0,x1-x0+1,y1-y0+1).data;let r=0,g=0,b=0,al=0,n=0;
 for(let i=0;i<d.length;i+=4){const q=d[i+3];r+=d[i]*q;g+=d[i+1]*q;b+=d[i+2]*q;al+=q;n++}if(!al)return;const o=X.getImageData(x,y,1,1).data,k=amt/100,pr=[r/al,g/al,b/al],a2=o[3]+(al/n-o[3])*k,out=[0,1,2].map(c=>Math.round(o[3]?o[c]+(pr[c]-o[c])*k:pr[c]));
 X.putImageData(new ImageData(new Uint8ClampedArray([out[0],out[1],out[2],Math.round(a2)]),1,1),x,y)}
function stampAt(x,y){const s=STAMPS[TS.stamp.st]||STAMPS['Глаз'];X.fillStyle=color;s.forEach((row,j)=>[...row].forEach((c,i)=>{if(c==='#'&&x+i<TW&&y+j<TH)X.fillRect(x+i,y+j,1,1)}))}
function gradRect(){const [x0,y0]=gs.a,[x1,y1]=gs.b,L=Math.min(x0,x1),R2=Math.max(x0,x1),T=Math.min(y0,y1),B=Math.max(y0,y1),dx=x1-x0,dy=y1-y0,dd=dx*dx+dy*dy||1,c=h2r(color),k=TS.shape.gs/100;
 for(let y=T;y<=B;y++)for(let x=L;x<=R2;x++){if(x<0||y<0||x>=TW||y>=TH)continue;const t=Math.max(0,Math.min(1,((x-x0)*dx+(y-y0)*dy)/dd)),f=k*t;X.fillStyle='rgb('+c.map(v=>Math.round(f>=0?v+(255-v)*f:v*(1+f)))+')';X.fillRect(x,y,1,1)}}
function legacy(img){const k=img.width/64,c=document.createElement('canvas');c.width=c.height=img.width;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(img,0,0);
 [[4,16,4,4,20,48],[8,16,4,4,24,48],[8,20,4,12,16,52],[4,20,4,12,20,52],[0,20,4,12,24,52],[12,20,4,12,28,52],[44,16,4,4,36,48],[48,16,4,4,40,48],[48,20,4,12,32,52],[44,20,4,12,36,52],[40,20,4,12,40,52],[52,20,4,12,44,52]].forEach(([sx,sy,w,h,dx,dy])=>{g.save();g.translate((dx+w)*k,dy*k);g.scale(-1,1);g.drawImage(img,sx*k,sy*k,w*k,h*k,0,0,w*k,h*k);g.restore()});return c}
function bgCol(){const b=cfg.bp;return b==='day'?'#bfe6ff':b==='night'?'#1d2a5e':b==='cave'?'#2a2a2e':(getComputedStyle(document.documentElement).getPropertyValue('--card').trim()||'#ffffff')}
function snapShot(){const d=R.domElement;cam.position.copy(cp);R.render(scene,cam);const c=document.createElement('canvas');c.width=d.width;c.height=d.height;const g=c.getContext('2d'),bp=cfg.bp;
 if(bp){const cs={day:['#7ec8ff','#cdeaff',.56,'#6aa84f','#4b8a3a'],night:['#0b1030','#1d2a5e',.58,'#2c3a1f','#1a2412'],cave:['#4a4a4f','#4a4a4f',.5,'#151517','#151517']}[bp],gr=g.createLinearGradient(0,0,0,c.height);gr.addColorStop(0,cs[0]);gr.addColorStop(cs[2],cs[1]);gr.addColorStop(cs[2],cs[3]);gr.addColorStop(1,cs[4]);g.fillStyle=gr;g.fillRect(0,0,c.width,c.height)}
 g.drawImage(d,0,0);dlf('skinpaint-render.png',c.toDataURL('image/png'))}
function lzw(px,o){const clear=256,eoi=257;let bits=0,nb=0,buf=[],size=9,next=258,dict=new Map();const emit=c=>{bits|=c<<nb;nb+=size;while(nb>=8){buf.push(bits&255);bits>>=8;nb-=8}};
 o.push(8);emit(clear);let w=px[0];for(let i=1;i<px.length;i++){const c=px[i],k=w*256+c;if(dict.has(k))w=dict.get(k);else{emit(w);if(next<4096){dict.set(k,next++);if(next>(1<<size)&&size<12)size++}else{emit(clear);dict.clear();next=258;size=9}w=c}}
 emit(w);emit(eoi);if(nb>0)buf.push(bits&255);for(let i=0;i<buf.length;i+=255){const ch=buf.slice(i,i+255);o.push(ch.length);for(const v of ch)o.push(v)}}
function gifEnc(fr,w,h,delay){const o=[],b=(...v)=>{for(const x of v)o.push(x)},w16=v=>b(v&255,(v>>8)&255);b(71,73,70,56,57,97);w16(w);w16(h);b(0xF7,0,0);
 for(let r=0;r<6;r++)for(let g=0;g<6;g++)for(let q=0;q<6;q++)b(r*51,g*51,q*51);for(let i=216;i<256;i++)b(0,0,0);
 b(0x21,0xFF,11,78,69,84,83,67,65,80,69,50,46,48,3,1,0,0,0);
 fr.forEach(f=>{b(0x21,0xF9,4,0,delay&255,(delay>>8)&255,0,0,0x2C);w16(0);w16(0);w16(w);w16(h);b(0);const px=new Uint8Array(w*h);for(let i=0;i<w*h;i++){const k=i*4;px[i]=Math.round(f[k]/51)*36+Math.round(f[k+1]/51)*6+Math.round(f[k+2]/51)}lzw(px,o);b(0)});b(0x3B);return new Uint8Array(o)}
async function recGif(kind){toast('Запись GIF…');const d=R.domElement,w=240,h=Math.round(d.height*240/d.width),N=24,fr=[],tc=document.createElement('canvas');tc.width=w;tc.height=h;const g=tc.getContext('2d'),oy=pivot.rotation.y;anim=null;cam.position.copy(cp);
 for(let i=0;i<N;i++){const ph=i/N*Math.PI*2;if(kind==='spin')pivot.rotation.y=oy+ph;else{jt.forEach(q=>q.rotation.set(0,0,0));const A=(kind==='run'?55:32)*Math.PI/180,s=Math.sin(ph);jt[2].rotation.x=A*s;jt[3].rotation.x=-A*s;jt[4].rotation.x=-A*s;jt[5].rotation.x=A*s}
  R.render(scene,cam);drawBG(g,w,h);g.drawImage(d,0,0,w,h);fr.push(g.getImageData(0,0,w,h).data);await new Promise(r=>setTimeout(r,0))}
 pivot.rotation.y=oy;setPose(pose);req();dlf('skinpaint-'+kind+'.gif',URL.createObjectURL(new Blob([gifEnc(fr,w,h,kind==='run'?3:4)],{type:'image/gif'})));toast('GIF готов')}
function emptyBase(cb){comp();const d=XC.getImageData(0,0,TW,TH).data;FT.forEach(f=>{if(f.l)return;const r=f.r;for(let y=Math.round(r[1]);y<Math.round(r[3]);y++)for(let x=Math.round(r[0]);x<Math.round(r[2]);x++)if(d[(y*TW+x)*4+3]<255)cb(f,x,y)})}
function checkSkin(){if(mods.some(m=>m.id===curM)){toast('Проверка только для скинов');return}const rp={};let tot=0;emptyBase((f)=>{rp[f.p]=(rp[f.p]||0)+1;tot++});
 $('ckt').innerHTML=tot?'<div>Пустые пиксели на основном слое станут чёрными в игре:</div>'+Object.keys(rp).map(p=>'<div>• '+PN[p]+': '+rp[p]+' px</div>').join(''):'Всё хорошо: основной слой закрашен полностью.';$('ckf').style.display=tot?'':'none';$('ck').style.display='flex'}
function heroFaces(){const mk=eye=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.fillStyle='#5bbcf4';g.fillRect(0,0,64,64);g.fillStyle='#7bd4ff';g.fillRect(8,8,48,48);if(eye){g.fillStyle='#cdefff';g.fillRect(8,24,16,16);g.fillRect(40,24,16,16)}return c.toDataURL()},F=mk(true),B=mk(false);['f1','f2','f3','f4','f5','f6'].forEach(c=>{const e=document.querySelector('.cube .'+c);if(e)e.style.backgroundImage='url('+(c==='f1'?F:B)+')'})}

function openLayers(){renderLayers();$('lm').style.display='flex'}
function renderLayers(){const l=layers[al];$('ll').innerHTML=layers.map((x,i)=>i).reverse().map(i=>'<div class="lr'+(i===al?' on':'')+'" data-i="'+i+'"><i data-x="v">'+(layers[i].v?'●':'○')+'</i><span>'+E(layers[i].n)+'</span><small>'+layers[i].o+'%</small></div>').join('');
 if(document.activeElement!==$('ln'))$('ln').value=l.n;$('lo').value=l.o;$('lov').textContent=l.o+'%';if($('lbm'))$('lbm').textContent='Режим: '+BN[l.b||'source-over'];$('lv').textContent='Рисовать в 3D: '+(layer?'внешний слой модели':'основа модели')}
function LA(f){commit();f();renderLayers();req();autoSave()}
