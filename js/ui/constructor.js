/* Конструктор скинов, этап 1: модель, Wide/Slim, выбор кожи */
window.spCons=(()=>{
const TEX={c:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAERlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAAQKADAAQAAAABAAAAQAAAAABGUUKwAAACqElEQVR4Ae1avUoDQRC+SEAhnYIJRERR8RXSW9rZ+Aj2Poex0MoqWIiVVj5EsL5GUPzBQCK2Kaw0u/DB3mTvdjebuHvcHMje7Ox8s/ftZm7Wm1piuB7S99+iIb3uZZE6ueud1QoHBFbWbfx3dje0w/rPn7K/3Wxp9YPRUNsfU+dSTJMJMRcmIATrMfnkHRDTaoSYi9VbANE+b4JliPZ5c68fDLuF7/nbdC3PVvZf760W6m9eTgvxV3bOg+YJcgd0muvah+iPvmT/Vquh1b8Nx7K/sb2p1Y9fP2T/cntfq/8ZPGn7/7OTg6AN20ftJBF/uKiM/jK2ld8BVm+B+0F2bamc1ZZL4h0g1gvRPm/tEO3z9Ij2efoYon3e3KbewfT8T8/7pvM9taeOKR7Vu+JTPJM99aeNATj/IwPEed8244M9dUbxqN4Vn+LZ2qt+OQaobOAezEJ2ZZbaAwetKx7s0FJ8H7waPQu00hP4ke3V40VGrh9/Z+TDhpIhTTTUPjN4Ipjw6HgTvgnPdNbInAXwNkDuj+iPXB/RHrk9ojvOEtSePowJj4434ZvwYE9xVbnyMYAJULdDFe95B1Rx1dVn5h2gslHFe94BVVx19ZllJogMDgpkWJCRAUKmGZbJHnZoTXgYh9aE74oHXG6ZAWaAGWAGmAFmgBlgBpgBZoAZYAaYAWagmgxM1Qf40kDrA1y/3/vau85/If8TFPUBao2AqC9AjYHNBH3tbXxgzEIIAHgZWm2FiO/Efb/f+9q7zN+bAFpfQGuLaS0xrR2m3/9d7U3f/01kzOUnIOoDUCMgHIr6AtQYCFnUF6DGQMiivgA1BkL2tRcYs15zIWBW5zHYMQExrELIOfAOCMl+DL55B8SwCiHnwDsgJPsx+PZOhcVD+H6/97X3IfIPyigIxGlhpKAAAAAASUVORK5CYII=',s:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAERlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAAQKADAAQAAAABAAAAQAAAAABGUUKwAAACuklEQVR4Ae1avUoDQRBOJKCQTkEDEVFUfAV7SzsbH8He5zAWWlkFC7HSyocQ6zSC4g8GotimsFLn5IO9ydzuXu7ibrgJ6DozO9/OfbuZ23WnXnN8bnov37Yu3c6pzVy76h7VrR0CGxs+429vLIvdbh/eEn17qSXa++8DUR+TciamYELEogSEYD2mMXUFxDQbIWLxegsg22cFOA3ZPiv2xs6gY33PX/YWsnwT/fnmvNV+8XhoxZ9bPw66T0hWwPbSovgQt+8fiX611RTtz4Nhom+urYj24dNrop9tb4n2r/69qP9PpSZBH7b32rUa/eDDZeinsa38CvB6C1z303PL5bR1uiRdATRfyPZZc4dsn2VHts+yx5Dts2IbeQfz8z8/77vO99yfD8zxuD0Pvonl8uPjQBZzAM7/2AHivO+744M/BkHL8aBHmwffxPL1wzhmqznAZAN/g13IeRnm/sBBmxcPfmhN/KJYdX4WaPUOME7Snt2dpOTG/mdK3m0aO6RfC/dPdf4VXHi8vw3fhuV7xkidBfA2wN4f2R97fWR77O2R3XGW4P78YVx4vL8N34YFP44nyZXPAUqAtCyqpNMVUKXZlp5VV4DESpV0ugKqNNvSsyY7Qezg0AG7LMjYAULmOy2XP/zQuvDQD60NPy8WMLVVBpQBZUAZUAaUAWVAGVAGlAFlQBlQBpSB6jIwUh9QlApeH2De4RO26x7f9Dd9XX7jxj2R/wlSfYBZI0D1Bagx8AmU+/r4jNtnIgSMG0wIP7FCpGgg5v09YeW9wzf98/rmjb1wDphkfUEZ9/8uQkr5ClB9AGoEaECqL0CNAclUX4AaA5KpvgA1BiRL/qSnj+T7ZynndykElBNKGBQlIAzv8YyqKyCeuQgTia6AMLzHM6qugHjmIkwkpZwFbPf39FiuO3ybv8u3KG0/5AgF3/UrqPsAAAAASUVORK5CYII='};
let el,R,sc,cam,root,tex,slim=false,sel='base',color='#c98d6b',ry=0;
let paintVersion=0, rotationVelocity=0;
const cv=document.createElement('canvas');cv.width=cv.height=64;const g=cv.getContext('2d',{willReadFrequently:true});
const q=s=>el.querySelector(s);
const IM=new Map();
const load=src=>{let p=IM.get(src);if(!p){p=new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=e=>{IM.delete(src);no(e)};i.src=src});IM.set(src,p)}return p};
const own=()=>lib.filter(x=>x.sk&&x.d);
/* Свои варианты по разделам (PNG 64×64). Готовые добавляются позже */
const KEY={eyes:'sp_eyes',hair:'sp_hair',wear:'sp_wear',pants:'sp_pants',acc:'sp_acc'};
const items=t=>{try{return JSON.parse(localStorage.getItem(KEY[t]))||[]}catch(e){return[]}};
const LAYERS=[['Голова',[[32,0,32,16]]],['Торс',[[16,32,24,16]]],['Руки',[[40,32,16,16],[48,48,16,16]]],['Ноги',[[0,32,16,16],[0,48,16,16]]]];
let tab='skin',eye='none',hair='none',wear='none',sex='all',ey=4,inset=1,side=2;
const legs=['none','none'],acc=new Set(),off=new Set();
async function layer(t,id){const m=items(t).find(x=>x.id===id);return m?load(m.d):null}
async function paint(){
 const version=++paintVersion;
 const skin=own().find(x=>x.id===sel);
 const baseSrc=skin?skin.d:TEX[slim?'s':'c'];
 const selectedAcc=[...acc];
 const safeLayer=(t,id)=>layer(t,id).catch(()=>null);
 const [base,e,p0,p1,w,h,a]=await Promise.all([
  load(baseSrc).catch(()=>load(TEX[slim?'s':'c'])),safeLayer('eyes',eye),safeLayer('pants',legs[0]),safeLayer('pants',legs[1]),
  safeLayer('wear',wear),safeLayer('hair',hair),Promise.all(selectedAcc.map(id=>safeLayer('acc',id)))
 ]);
 if(version!==paintVersion||!tex)return;
 g.clearRect(0,0,64,64);g.drawImage(base,0,0,64,64);
 if(sel==='adapt'){
  const d=g.getImageData(0,0,64,64),p=d.data,c=[1,3,5].map(k=>parseInt(color.slice(k,k+2),16));
  for(let n=0;n<p.length;n+=4){const l=(p[n]*.3+p[n+1]*.59+p[n+2]*.11)/190;for(let k=0;k<3;k++)p[n+k]=Math.min(255,c[k]*l)}
  g.putImageData(d,0,0);
 }
 // Накладываем предметы поверх базовой кожи и дублируем их UV-области
 // на внешние грани модели. Так работают и обычные, и прозрачные PNG 64×64.
 const copyUV=(img,regions)=>{if(!img)return;g.drawImage(img,0,0,64,64);for(const [sx,sy,dx,dy,ww,hh] of regions)g.drawImage(img,sx,sy,ww,hh,dx,dy,ww,hh)};
 const headUV=[[0,0,32,0,32,16]];
 const bodyUV=[[16,16,16,32,24,16],[40,16,40,32,16,16],[32,48,48,48,16,16]];
 const legUV=[[0,16,0,32,16,16],[16,48,0,48,16,16]];
 if(e){const o=inset-1;g.save();g.beginPath();g.rect(8,8,8,8);g.clip();g.drawImage(e,8,8,4,8,8+o,ey+4,4,8);g.drawImage(e,12,8,4,8,12-o,ey+4,4,8);g.restore()}
 copyUV(p0,legUV);copyUV(p1,legUV);
 copyUV(w,bodyUV);copyUV(h,headUV);
 for(const img of a)copyUV(img,[[0,0,32,0,32,16],[16,16,16,32,24,16],[40,16,40,32,16,16],[32,48,48,48,16,16],[0,16,0,32,16,16],[16,48,0,48,16,16]]);
 off.forEach(n=>LAYERS[n][1].forEach(rect=>g.clearRect(...rect)));
 tex.needsUpdate=true;draw();
}
function box(w,h,d,u,v,grow){
 const G=new THREE.BoxGeometry(w+grow,h+grow,d+grow),a=G.attributes.uv;
 [[u+d+w,v+d,d,h],[u,v+d,d,h],[u+d,v,w,d],[u+d+w,v,w,d],[u+d,v+d,w,h],[u+2*d+w,v+d,w,h]].forEach(([x,y,fw,fh],f)=>{
  [[0,0],[1,0],[0,1],[1,1]].forEach(([s,t],k)=>a.setXY(f*4+k,(x+s*fw)/64,1-(y+t*fh)/64))});
 /* яркость граней: бока, верх, низ, перед, зад */
 const col=new Float32Array(72);[.82,.82,1,.6,1,.62].forEach((k,f)=>col.fill(k,f*12,f*12+12));G.setAttribute('color',new THREE.BufferAttribute(col,3));
 return G}
/* only: номера частей (0 голова, 1 торс, 2-3 руки, 4-5 ноги) */
function rig(map,only){const out=new THREE.Group(),aw=slim?3:4,M=[false,true].map(transparent=>new THREE.MeshBasicMaterial({map,vertexColors:true,transparent,alphaTest:.5}));
 /* w,h,d, uv, uv второго слоя, точка сустава, смещение, наклон */
 [[8,8,8,0,0,32,0,0,24,0,4,0],[8,12,4,16,16,16,32,0,24,0,-6,0],
  [aw,12,4,40,16,40,32,-4-aw/2,23,0,-5,0],[aw,12,4,32,48,48,48,4+aw/2,23,0,-5,0],
  [4,12,4,0,16,0,32,-2,12,0,-6,0],[4,12,4,16,48,0,48,2,12,0,-6,0]]
 .forEach(([w,h,d,u,v,ou,ov,x,y,z,off_,rz],n)=>{if(only&&!only.includes(n))return;const p=new THREE.Group();p.position.set(x,y,z);p.rotation.z=rz;
  p.userData.s=[[0,1.8,0],[0,0,0],[-1.5,0,-.11],[1.5,0,.11],[-1,-1,-.11],[1,-1,.11]][n];/* разлёт частей: dx, dy, наклон */
  [box(w,h,d,u,v,0),box(w,h,d,ou,ov,.5)].forEach((G,i)=>{const m=new THREE.Mesh(G,M[i]);m.position.y=off_;p.add(m)});out.add(p)});
 return out}
const drop=o=>o.traverse(m=>{if(m.geometry){m.geometry.dispose();m.material.dispose()}});
function build(){if(root){sc.remove(root);drop(root)}root=rig(tex);sc.add(root);if(tex)tex.needsUpdate=true;if(el&&!el.hidden)requestAnimationFrame(()=>{fit();draw()})}
/* карточки: одна маленькая сцена рисует все превью по очереди */
const N=96,SHEETS=new Map();
let T,tsc,tcam,thumbs=[],loop=0,io=null;
const VIEW={skin:[null,16,58],eyes:[[0],29.5,19],hair:[[0,1],25,34],wear:[[1,2,3],18,36],pants:[[4,5],5,28],acc:[null,16,58]};
const release=t=>{if(t.map){t.map.dispose();drop(t.obj);t.map=t.obj=null}};
const free=()=>{if(io)io.disconnect();thumbs.forEach(t=>{t.dead=true;release(t)});thumbs=[]};
function sheet(key){let s=SHEETS.get(key);if(s)SHEETS.delete(key);else{const c=document.createElement('canvas');c.width=96*12;c.height=96*N/12;s={c,x:c.getContext('2d'),has:new Uint8Array(N),n:0}}
 SHEETS.set(key,s);for(const[k,v]of SHEETS){if(SHEETS.size<=8)break;if(v!==s&&!thumbs.some(t=>t.s===v)){v.c.width=0;SHEETS.delete(k)}}return s}
async function cardTex(t,id){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');
 const s=t==='skin'&&own().find(o=>o.id===id);x.drawImage(await load(s?s.d:TEX[slim?'s':'c']),0,0);
 if(t==='skin'&&id==='adapt'){const d=x.getImageData(0,0,64,64),p=d.data,k=[1,3,5].map(n=>parseInt(color.substr(n,2),16));for(let n=0;n<p.length;n+=4){const l=(p[n]*.3+p[n+1]*.59+p[n+2]*.11)/190;for(let j=0;j<3;j++)p[n+j]=Math.min(255,k[j]*l)}x.putImageData(d,0,0)}
 const m=t!=='skin'&&await layer(t,id);if(m){if(t==='eyes')x.drawImage(m,8,8,8,8,8,8,8,8);else if(t==='pants')[[0,16,16,16],[0,32,16,16],[16,48,16,16],[0,48,16,16]].forEach(a=>x.drawImage(m,...a,...a));else x.drawImage(m,0,0)}
 const map=new THREE.CanvasTexture(c);map.magFilter=map.minFilter=THREE.NearestFilter;return map}
function preview(){free();const t=tab,list=q('.cslist');
 io=new IntersectionObserver(es=>es.forEach(e=>{e.target.th.vis=e.isIntersecting}),{root:list});
 for(const b of list.querySelectorAll('[data-k]')){const id=b.dataset.k,c=b.querySelector('canvas');
  const th={t,id,x:c.getContext('2d'),s:sheet([t,id,slim,id==='adapt'?color:''].join('|')),i:-1,vis:true};c.th=th;thumbs.push(th);io.observe(c)}
 if(!loop)loop=requestAnimationFrame(tick)}
function shot(th,i){if(shots>1||drag())return false;const s=th.s,[only,y,z]=VIEW[th.t];
 if(!th.obj){if(!th.wait)th.wait=cardTex(th.t,th.id).then(map=>{if(th.dead)return map.dispose();th.map=map;th.obj=rig(map,only)}).catch(()=>{});return false}
 if(T.getContext().isContextLost())return false;
 shots++;
 th.obj.rotation.y=i/N*Math.PI*2;tsc.add(th.obj);tcam.position.set(0,y,z);tcam.lookAt(0,y,0);T.render(tsc,tcam);tsc.remove(th.obj);
 s.x.drawImage(T.domElement,i%12*96,(i/12|0)*96,96,96);s.has[i]=1;if(++s.n===N)release(th);return true}
function tick(now){if(el.hidden||!thumbs.length){loop=0;return}
 loop=requestAnimationFrame(tick);shots=0;// Ускоряем вращение 3D-превью в нижней ленте: полный оборот примерно за 1.4 секунды.
 const i=(now*.0045/(Math.PI*2)*N|0)%N;
 for(const th of thumbs){if(!th.vis||th.i===i||(!th.s.has[i]&&!shot(th,i)))continue;
  th.i=i;th.x.clearRect(0,0,96,96);th.x.drawImage(th.s.c,i%12*96,(i/12|0)*96,96,96,0,0,96,96)}}
/* живые анимации: дыхание, оглядывание и случайные действия */
const ACT={wave:1.8,jump:.8,spin:1.1,walk:2.4,nod:1.1,dance:2.8,look:2.2};
let act=null,at=0,next=60,look=[0,0],lookAt_=0,anim=0,was=0,clock=0,extra=0,sw=0,sh=0,hold=false,spr=0,timer=0,dirty=false,drag=()=>false;
const ease=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)};
const play=n=>{const k=Object.keys(ACT);act=n||k[Math.random()*k.length|0];at=0};
function step(now){
 if(el.hidden){anim=0;return}
 anim=requestAnimationFrame(step);
 if(!root)return;
 const dt=(now-was)/1000;
 if(dt<1/60)return;
 was=now;const d=Math.min(dt,.05);clock+=d;dirty=false;
 // Инерция после отпускания мыши/пальца делает поворот плавным.
 if(!drag()&&Math.abs(rotationVelocity)>.0005){ry+=rotationVelocity;rotationVelocity*=Math.exp(-d*7)}
 else if(!drag())rotationVelocity=0;
 if(clock>lookAt_){lookAt_=clock+1.2+Math.random()*2.5;look=[(Math.random()-.5)*1.1,(Math.random()-.5)*.35]}
 if(!act&&!hold&&(next-=d)<0){next=60;play()}
 const p=root.children,[head,body,ar,al,lr,ll]=p;
 p.forEach(m=>{const u=m.userData;if(!u.p){u.p=m.position.clone();u.z=m.rotation.z}m.position.copy(u.p);m.rotation.x=0;m.rotation.z=u.z});
 const b=Math.sin(clock*2.2),smooth=1-Math.exp(-d*5);
 head.rotation.y+=(look[0]-head.rotation.y)*smooth;
 head.rotation.x=head.userData.x=(head.userData.x||0)+(look[1]-(head.userData.x||0))*smooth;
 spr+=((hold?1:0)-spr)*(1-Math.exp(-d*8));
 p.forEach(m=>{const[x,y,z]=m.userData.s;m.position.x+=x*spr;m.position.y+=y*spr;m.rotation.z+=z*spr});
 [head,ar,al].forEach(m=>m.position.y+=b*.06);ar.rotation.z-=.04+b*.04;al.rotation.z+=.04+b*.04;
 root.position.y=0;root.rotation.z=0;extra=0;
 if(act){at+=d;const k=Math.min(1,at/ACT[act]),e=Math.sin(Math.PI*k),w=Math.sin(at*11);
  if(act==='wave'){const up=ease(e*3);ar.rotation.z+=(-2.6+w*.35-ar.rotation.z)*up}
  if(act==='jump'){root.position.y=e*6;ar.rotation.z-=e*1.2;al.rotation.z+=e*1.2;lr.rotation.z-=e*.2;ll.rotation.z+=e*.2}
  if(act==='spin'){extra=(1-Math.cos(Math.PI*k))*Math.PI;root.position.y=e*2}
  if(act==='walk'){const v=Math.sin(at*7)*.7*ease(e*3);lr.rotation.x=v;ll.rotation.x=-v;ar.rotation.x=-v;al.rotation.x=v}
  if(act==='nod')head.rotation.x+=Math.sin(k*Math.PI*4)*.3;
  if(act==='dance'){const v=Math.sin(at*7)*ease(e*3);root.rotation.z=v*.08;ar.rotation.z-=Math.max(0,v)*2.2;al.rotation.z+=Math.max(0,-v)*2.2;head.rotation.z=-v*.15}
  if(act==='look')head.rotation.y+=(Math.sin(k*Math.PI*2)*1.1-head.rotation.y)*ease(e*3);
  if(k>=1)act=null
 }
 ask();
}
const ask=()=>{if(!rq)rq=requestAnimationFrame(()=>{rq=0;draw()})};
function fit(){const b=q('.cs3d'),w=b.clientWidth,h=b.clientHeight;if(!w||!h)return;
 if(w!==sw||h!==sh){sw=w;sh=h;R.setSize(w,h,false);cam.aspect=w/h;cam.position.set(0,16,Math.max(58,34/cam.aspect));cam.lookAt(0,16,0);cam.updateProjectionMatrix()}draw()}
function draw(){if(!el||el.hidden||!sw||!root||!R)return;root.rotation.y=ry+extra;R.render(sc,cam)}
const setLegs=(k,v)=>legs.forEach((l,n)=>{if(side===2||side===n)l[k]=v});
const btn=(id,n,on)=>'<button type="button" class="b'+(on?' on':'')+'" data-k="'+E(id)+'"><canvas width="96" height="96"></canvas><span>'+E(n)+'</span></button>';
const isOn=id=>tab==='skin'?id===sel:tab==='eyes'?id===eye:tab==='hair'?id===hair:tab==='wear'?id===wear:tab==='acc'?acc.has(id):(side===2?legs[0]===id&&legs[1]===id:legs[side]===id);
function cards(){
 const mark=(sel_,v)=>el.querySelectorAll(sel_).forEach(x=>x.classList.toggle('on',v(x.dataset)));
 mark('[data-tab]',d=>d.tab===tab);mark('[data-s]',d=>d.s===sex);mark('[data-l]',d=>+d.l===side);mark('[data-o]',d=>!off.has(+d.o));
 q('.cscol').hidden=!(tab==='skin'&&sel==='adapt');q('.cseye').hidden=tab!=='eyes';q('.cshair').hidden=tab!=='hair';q('.cspants').hidden=tab!=='pants';q('.cslayer').hidden=tab!=='layer';
 const list=q('.cslist');list.hidden=tab==='layer';if(tab==='layer')return;
 const base=tab==='skin'?[['base','Манекен'],['adapt','Адаптивная'],...own().map(x=>[x.id,x.n])]:[['none',tab==='acc'?'Снять всё':'Нет'],...items(tab).filter(x=>tab!=='hair'||sex==='all'||x.g===sex).map(x=>[x.id,x.n])];
 list.innerHTML=base.map(([id,n])=>btn(id,n,isOn(id))).join('')+'<button type="button" class="b" data-a="add" aria-label="Добавить своё">＋</button>';
 preview()}
function pick(k){
 if(tab==='skin'){sel=k;const s=own().find(x=>x.id===k);if(s&&(s.m==='s')!==slim)mode(s.m==='s')}
 else if(tab==='eyes')eye=k;else if(tab==='hair')hair=k;else if(tab==='wear')wear=k;
 else if(tab==='pants')legs.forEach((_,n)=>{if(side===2||side===n)legs[n]=k});
 else if(k==='none')acc.clear();else acc.has(k)?acc.delete(k):acc.add(k);
 cards();paint()}
async function upload(file){
 const url=await new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(file)});
 let i;try{i=await load(url)}catch(e){return toast('Не удалось прочитать файл')}
 if(i.width!==64||i.height!==64)return toast('Нужен PNG 64×64');
 const t=tab,row=q('.csname'),inp=row.querySelector('input'),sx=q('.cssex');row.hidden=false;sx.hidden=t!=='hair';sx.value=sex==='m'?'m':'f';inp.value=file.name.replace(/\.[^.]+$/,'').slice(0,30);
 row.querySelector('button').onclick=async()=>{const it={id:t+Date.now().toString(36),n:inp.value.trim()||'Без названия',d:url};
  if(t==='skin'){lib.unshift(Object.assign(it,{f:'',m:slim?'s':'c',sk:1}));if(!await saveAll())return toast('Не удалось сохранить');renderMenu()}
  else{if(t==='hair'){it.g=sx.value;sex=it.g}try{localStorage.setItem(KEY[t],JSON.stringify(items(t).concat(it)))}catch(e){return toast('Не удалось сохранить')}}
  row.hidden=true;tab=t;pick(it.id)}}
const row=h=>'<div class="r">'+h+'</div>',bt=(a,n)=>'<button class="b" '+a+'>'+n+'</button>';
function make(){
 const st=document.createElement('style');st.textContent='#spcons .cstabs{overflow-x:auto}#spcons .cstabs>.b{flex:1 0 auto}#spcons{position:fixed;inset:0;z-index:10000;background:#14161a;color:#eee;display:flex;flex-direction:column;gap:8px;padding:calc(env(safe-area-inset-top) + 8px) 10px calc(env(safe-area-inset-bottom) + 10px)}#spcons[hidden],#spcons [hidden]{display:none!important}#spcons .r{display:flex;gap:8px;align-items:center}#spcons .r>.b{flex:1;min-height:44px}#spcons .csview i{position:absolute;bottom:0;width:5px;height:5px;background:#6ea8ff;opacity:0;animation:csfly linear infinite;pointer-events:none}@keyframes csfly{10%{opacity:.5}100%{transform:translateY(-45vh) rotate(180deg);opacity:0}}@media(prefers-reduced-motion:reduce){#spcons .csview i{display:none}}#spcons .csview{overflow:hidden;flex:1;min-height:220px;position:relative;contain:layout paint}#spcons .cs3d{position:absolute;inset:0;width:100%;height:100%;touch-action:none;display:block}#cwo,#cph{z-index:10001!important}#spcons .cslist{flex:none}#spcons .cslist .b{height:104px;padding:4px}#spcons .cslist canvas{width:72px;height:72px;pointer-events:none}#spcons .cslist .b{flex-direction:column;align-items:center;justify-content:center;display:flex}#spcons .cslist{display:flex;gap:8px;overflow-x:auto}#spcons .cslist .b{flex:0 0 auto;min-width:96px;min-height:56px}#spcons input[type=text]{flex:1;min-width:0;min-height:40px;font-size:16px}';
 document.head.appendChild(st);
 el=document.createElement('div');el.id='spcons';el.hidden=true;
 el.innerHTML=row(bt('data-a="x"','‹ Назад')+bt('data-m="c"','Wide')+bt('data-m="s"','Slim'))+'<div class="csview">'+Array.from({length:16},(_,n)=>'<i style="left:'+(n*37%97)+'%;animation-duration:'+(5+n%5)+'s;animation-delay:-'+(n*.9).toFixed(1)+'s"></i>').join('')+'<canvas class="cs3d"></canvas></div><div class="r cstabs">'+[['skin','Кожа'],['eyes','Глаза'],['hair','Волосы'],['wear','Одежда'],['pants','Штаны'],['acc','Аксессуары'],['layer','Второй слой']].map(([t,n])=>bt('data-tab="'+t+'"',n)).join('')+'</div><div class="cslist"></div><label class="r cscol">Цвет кожи <input type="color"></label><div class="cseye">'+row(bt('data-e="up"','Выше')+bt('data-e="down"','Ниже')+bt('data-e="near"','Ближе')+bt('data-e="far"','Шире'))+'</div><div class="cshair">'+row(bt('data-s="all"','Все')+bt('data-s="f"','Женские')+bt('data-s="m"','Мужские'))+'</div><div class="cspants">'+row(bt('data-l="2"','Обе')+bt('data-l="0"','Правая')+bt('data-l="1"','Левая'))+'</div><div class="cslayer">'+row(LAYERS.map((l,n)=>bt('data-o="'+n+'"',l[0])).join(''))+'</div><div class="r csname" hidden><input type="text" maxlength="30" placeholder="Название"><select class="cssex" hidden><option value="f">Женская</option><option value="m">Мужская</option></select><button class="b on">Сохранить</button></div>'+row('<button class="b on" data-a="edit">Редактировать</button>'+bt('data-a="png"','Скачать PNG'))+'<input type="file" accept="image/png" hidden>';
 document.body.appendChild(el);
 R=new THREE.WebGLRenderer({canvas:q('.cs3d'),antialias:true,alpha:true});R.setPixelRatio(Math.min(devicePixelRatio,1.5));
 sc=new THREE.Scene();cam=new THREE.PerspectiveCamera(35,1,1,400);sc.add(new THREE.AmbientLight(0xffffff,.8));const l=new THREE.DirectionalLight(0xffffff,.3);l.position.set(2,3,4);sc.add(l);
 tex=new THREE.CanvasTexture(cv);tex.magFilter=tex.minFilter=THREE.NearestFilter;
 const file=q('input[type=file]'),col=q('input[type=color]');col.value=color;let pq=0;col.oninput=()=>{color=col.value;if(!pq)pq=requestAnimationFrame(()=>{pq=0;paint()})};col.onchange=()=>cards();
 file.onchange=()=>{if(file.files[0])upload(file.files[0]);file.value=''};
 let px=null,py=null,moved=0;const c=q('.cs3d');c.style.touchAction='none';c.onpointerdown=e=>{if(e.pointerType==='mouse'&&e.button!==0)return;e.preventDefault();moved=0;clearTimeout(timer);px=e.clientX;py=e.clientY;try{c.setPointerCapture(e.pointerId)}catch(_){};};c.onpointermove=e=>{if(px===null)return;e.preventDefault();const dx=e.clientX-px,dy=e.clientY-py;moved+=Math.abs(dx)+Math.abs(dy);ry+=dx*.014;rotationVelocity=dx*.014;px=e.clientX;py=e.clientY;dirty=true;ask()};drag=()=>px!==null;const rel=e=>{clearTimeout(timer);hold=false;px=py=null;};c.onpointerup=rel;c.onpointercancel=rel;c.onlostpointercapture=rel;c.oncontextmenu=e=>e.preventDefault();
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.k!==undefined)pick(d.k);
  else if(d.tab){tab=d.tab;q('.csname').hidden=true;cards()}
  else if(d.m){mode(d.m==='s');paint()}
  else if(d.s){sex=d.s;cards()}
  else if(d.l){side=+d.l;cards()}
  else if(d.o){const n=+d.o;off.has(n)?off.delete(n):off.add(n);cards();paint()}
  else if(d.e){if(d.e==='up')ey=Math.max(0,ey-1);if(d.e==='down')ey=Math.min(7,ey+1);if(d.e==='near')inset=Math.min(2,inset+1);if(d.e==='far')inset=Math.max(0,inset-1);paint()}
  else if(d.a==='x')el.hidden=true;
  else if(d.a==='add')file.click();
  else if(d.a==='png'){const n=document.createElement('a');n.href=cv.toDataURL('image/png');n.download='skin.png';n.click()}
  else if(d.a==='edit')openSaved({d:cv.toDataURL('image/png'),m:slim?'s':'c'}).then(()=>{curId=null;el.hidden=true;closeMenu()}).catch(()=>toast('Не удалось открыть скин'))};
 c.addEventListener('webglcontextrestored',()=>setTimeout(()=>{tex.needsUpdate=true;sw=0;fit()}));
 new ResizeObserver(fit).observe(q('.csview'));
}
function mode(s){slim=s;el.querySelectorAll('[data-m]').forEach(x=>x.classList.toggle('on',(x.dataset.m==='s')===s));build()}
return{on:()=>!!el&&!el.hidden,open(){if(!el)make();el.hidden=false;if(!root)build();mode(slim);cards();paint().catch(()=>toast('Не удалось собрать скин'));sw=0;requestAnimationFrame(()=>{fit();draw()});if(!anim){was=0;anim=requestAnimationFrame(step)}}}
})();
