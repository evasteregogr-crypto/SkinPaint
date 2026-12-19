/* 06-settings-poses.fn — ФУНКЦИИ зоны (объявления). Грузятся ДО остальных файлов ядра (замена hoisting монолита). */
function applyCfg(){const d=devicePixelRatio||1,p=cfg.hd?Math.min(3,Math.max(2,d*1.5)):Math.min(d,1.5);if(R.getPixelRatio()!==p){R.setPixelRatio(p);resize();req()}R.setClearColor(cfg.b3||'#000000',cfg.b3?1:0);applyUI();applyLight();if(fg)fg.visible=cfg.fg!==false;$('stage').dataset.bp=cfg.bp||''}
function setc(k,v){cfg[k]=v;try{localStorage.setItem('sp_c',JSON.stringify(cfg))}catch(e){}rows.forEach(f=>f());applyCfg();dispatchEvent(new Event('spcfgchange'))}
function mkRow(id,key,pre){const row=$(id),ci=document.createElement('input'),bs=[];ci.type='color';
 pre.forEach(([n,v])=>{const b=document.createElement('button');b.className='b';b.textContent=n;b.onclick=()=>setc(key,v);row.appendChild(b);bs.push([b,v])});
 ci.oninput=()=>setc(key,ci.value);row.appendChild(ci);
 rows.push(()=>{bs.forEach(([b,v])=>b.classList.toggle('on',cfg[key]===v));if(/^#/.test(cfg[key]))ci.value=cfg[key]})}

function mkSl(id,key,name,mn,mx,suf){const l=document.createElement('label'),n=document.createElement('em'),i=document.createElement('input'),v=document.createElement('span');n.textContent=name;i.type='range';i.min=mn;i.max=mx;l.append(n,i,v);$(id).appendChild(l);i.oninput=()=>setc(key,+i.value);rows.push(()=>{i.value=cfg[key];v.textContent=cfg[key]+suf})}
function mkCh(id,key,pre){const row=$(id),bs=[];pre.forEach(([n,v])=>{const b=document.createElement('button');b.className='b';b.textContent=n;b.onclick=()=>setc(key,v);row.appendChild(b);bs.push([b,v])});rows.push(()=>bs.forEach(([b,v])=>b.classList.toggle('on',cfg[key]===v)))}
function applyUI(){const d=document.documentElement,s=d.style;s.setProperty('--u',cfg.us/100);s.setProperty('--pa',cfg.up/100);s.setProperty('--bl',(cfg.ug?cfg.ub:0)+'px');d.classList.toggle('glass',!!cfg.ug);
 cfg.th?d.setAttribute('data-theme',cfg.th):d.removeAttribute('data-theme');
 if(/^#/.test(cfg.ac)){const [r,g,b]=h2r(cfg.ac);s.setProperty('--ac',cfg.ac);s.setProperty('--tint','rgba('+r+','+g+','+b+',.16)')}else{s.removeProperty('--ac');s.removeProperty('--tint')}
 req()}
function shadeCols(s){const f=s/.6;base.concat(over).forEach(m=>{const a=m.geometry.attributes.color;for(let i=0;i<24;i++){const v=Math.max(.2,1-(1-SHC[i>>2])*f);a.setXYZ(i,v,v,v)}a.needsUpdate=true})}
function applyLight(){const m=lit?cfg.lm:'flat',b=cfg.lb/100,s=cfg.ls/100,mc=m==='mc',k=.85*s;
 if(mat.vertexColors!==mc){mat.vertexColors=mc;mat.needsUpdate=true}
 (cfg.lf?scene:pivot).add(L1,L2);
 L1.intensity=k*b;L2.intensity=.4*s*b;amb.intensity=b*(1.05-k);L1.visible=L2.visible=true;
 if(m==='flat'){amb.intensity=b;L1.visible=L2.visible=false}
 else if(mc){amb.intensity=b;L1.visible=L2.visible=false;shadeCols(s)}
 req()}
function setPose(p){anim=null;pose=p.map(a=>a.slice());jt.forEach((g,i)=>g.rotation.set(pose[i][0]*Math.PI/180,pose[i][1]*Math.PI/180,pose[i][2]*Math.PI/180));syncZ();req()}
function syncZ(){const i=+$('zp').value;['x','y','z'].forEach((a,k)=>$('z'+a).value=pose[i][k])}
function zb(t,f){const b=document.createElement('button');b.className='b';b.textContent=t;b.onclick=f;$('zl').appendChild(b)}
function listZ(){$('zl').innerHTML='';PRE.forEach(([n,p])=>zb(n,()=>setPose(p)));
 cust.forEach((c,i)=>{zb('★ '+c.n,()=>setPose(c.p));zb('✕',()=>{askYes('Удалить позу «'+c.n+'»?').then(y=>{if(y){cust.splice(i,1);saveZ();listZ()}})})})}
function lightIcon(){const e=document.querySelector('[data-t=light]');if(e)e.innerHTML=ICON[TS.light.mode]||ICON.light}
function rg(P,T,k){const [n,mn,mx,sf]=LB[k],l=document.createElement('label'),i=document.createElement('input'),v=document.createElement('span');i.type='range';i.min=mn;i.max=mx;i.value=T[k];v.textContent=T[k]+sf;
 i.oninput=()=>{T[k]=+i.value;v.textContent=T[k]+sf;saveTS()};l.append(n,i,v);P.appendChild(l)}
function ch(P,T,k,opts,t){const r=document.createElement('div');r.className='r';opts.forEach(([n,v])=>{const b=document.createElement('button');b.className='b'+(T[k]===v?' on':'');b.textContent=n;
 b.onclick=()=>{T[k]=v;saveTS();lightIcon();openTS(t)};r.appendChild(b)});P.appendChild(r)}
function closeTS(){$('tp').style.display='none';curTS=''}
function openTS(t){curTS=t;const P=$('tp'),T=TS[t],sr=$('stage').getBoundingClientRect(),tr=$('tb').getBoundingClientRect(),wd=Math.max(180,Math.min(300,sr.width-(tr.right-sr.left)-76));let lf=tr.right-sr.left+12;if(lf+wd>sr.width)lf=Math.max(4,tr.left-sr.left-wd-12);P.innerHTML='';addHandle(P);P.style.left=lf+'px';P.style.width=wd+'px';P.style.display='flex';
 const h=document.createElement('b');h.textContent=NM[t];P.appendChild(h);
 SCH[t].forEach(k=>k==='st'?ch(P,T,k,Object.keys(STAMPS).map(n=>[n,n]),t):k==='pat'?ch(P,T,k,[['Сплошной','s'],['Шахматка','c'],['Линии','l'],['Точки','d']],t):k==='fm'?ch(P,T,k,[['Линия','line'],['Рамка','rect'],['Овал','ell'],['Градиент','grad']],t):k==='em'?ch(P,T,k,[['Цвет',0],['Стереть',1]],t):k==='ff'?ch(P,T,k,[['Контур',0],['Заливка',1]],t):k==='shape'?ch(P,T,k,SHP,t):k==='mode'?ch(P,T,k,MOD,t):rg(P,T,k));
 const x=document.createElement('button');x.className='b on';x.textContent='Готово';x.onclick=closeTS;P.appendChild(x)}
function syncTS(){setInfo();$('sb').style.display=tool==='sel'?'flex':'none';document.querySelectorAll('.tw').forEach(w=>w.classList.toggle('on',w.firstChild.dataset.t===tool));if($('tp').style.display==='flex'){TS[tool]?openTS(tool):closeTS()}}
function ramp(hex,t,up,con){const [r,g,b]=h2r(hex),k=t*(cfg.vk||60)/100;
 if(cfg.vx){const M=Math.max(r,g,b),S=M?(M-Math.min(r,g,b))/M:0;let c=[r,g,b];
  if(cfg.vx==='val'){const V=up?M+(255-M)*t:M*(1-t);c=c.map(v=>M?v*V/M:V)}
  else if(S){const n=up?S+(1-S)*t:S*(1-t);c=c.map(v=>M-(M-v)*n/S)}
  return r2h(...c.map(v=>Math.round(v)))}
 if(!con){const e=up?255:0;return r2h(...[r,g,b].map(v=>Math.round(v+(e-v)*k)))}
 let [h,sa,l]=rgb2hsl(r,g,b);const tg=up?55:250,df=((tg-h+540)%360)-180;h=(h+df*k*.12+360)%360;
 sa=Math.max(0,Math.min(1,up?sa*(1-k*.25):sa*(1+k*.12)));l=up?l+(1-l)*k*.9:l*(1-k*.8);
 return r2h(...hsl2rgb(h,sa,Math.max(0,Math.min(1,l))))}
function renderVar(){const vs=$('vs'),up=!cfg.vd,con=cfg.vc!==false,bo=cfg.vb===true;vs.innerHTML='';const x=cfg.vx,N=x==='sat'?['Насыщ.','Насыщенность: сочнее или бледнее','Сочнее','Бледнее','Оба']:x==='val'?['Яркость','Яркость: ярче или темнее','Ярче','Темнее','Оба']:[con?'Тоны':'Смесь',con?'Оттенки со сдвигом тона':'Простое смешивание с белым или чёрным','Свет','Тень','Свет+тень'];$('vm').textContent=N[0];$('vm').title=N[1];$('vd').textContent=N[bo?4:up?2:3];
 const n=Math.max(2,Math.min(16,cfg.vn||8));let L=[];
 if(bo){const m=Math.max(1,Math.floor((n-1)/2));for(let i=m;i>=1;i--)L.push(ramp(bc,i/m,false,con));L.push(bc);for(let i=1;i<=m;i++)L.push(ramp(bc,i/m,true,con))}
 else for(let i=0;i<n;i++)L.push(i?ramp(bc,i/(n-1),up,con):bc);
 L=L.filter((h,i)=>i===0||h!==L[i-1]);
 L.forEach(h=>{const e=document.createElement('i');e.style.background=h;if(String(h).toLowerCase()===String(color).toLowerCase())e.className='on';e.onclick=()=>{color=h;$('c').value=h;renderVar();dispatchEvent(new Event('spcolorchange'))};vs.appendChild(e)});if(!vs.querySelector('.on')&&/^#/.test(color)&&bc!==color){bc=color;renderVar()}}
function addHandle(el){const h=document.createElement('div');h.className='hd';h.textContent='';el.insertBefore(h,el.firstChild);
 let sx=0,sy=0,x0=0,y0=0,on=false;const put=()=>{el.style.transform='translate('+el._x+'px,'+el._y+'px)'};
 h.addEventListener('pointerdown',e=>{on=true;h.setPointerCapture(e.pointerId);sx=e.clientX;sy=e.clientY;x0=el._x||0;y0=el._y||0});
 h.addEventListener('pointermove',e=>{if(!on)return;el._x=x0+e.clientX-sx;el._y=y0+e.clientY-sy;put();const r=el.getBoundingClientRect();let ax=0,ay=0;
  if(r.right<48)ax=48-r.right;if(r.left>innerWidth-48)ax=innerWidth-48-r.left;if(r.top<0)ay=-r.top;if(r.top>innerHeight-48)ay=innerHeight-48-r.top;if(ax||ay){el._x+=ax;el._y+=ay;put()}});
 const end=()=>{if(on&&(el.id==='tb'||el.id==='vr'))snapDock(el);on=false};h.addEventListener('pointerup',end);h.addEventListener('pointercancel',end);
 h.addEventListener('dblclick',()=>{el._x=el._y=0;el.style.transform='';el.classList.remove('hz')})}
function snapDock(el){const s=$('stage').getBoundingClientRect(),r=el.getBoundingClientRect(),d=[r.left-s.left,s.right-r.right,r.top-s.top,s.bottom-r.bottom],e=d.indexOf(Math.min(...d));
 el.classList.toggle('hz',e>1);el.classList.add('sn');const w=el.offsetWidth,h=el.offsetHeight,r2=el.getBoundingClientRect(),cl=(v,a,b)=>Math.max(a,Math.min(b,v));
 const L=e===0?6:e===1?s.width-w-6:cl(r2.left-s.left,6,s.width-w-6),T=e===2?6:e===3?s.height-h-6:cl(r2.top-s.top,6,s.height-h-6);
 el._x=(el._x||0)+L-(r2.left-s.left);el._y=(el._y||0)+T-(r2.top-s.top);el.style.transform='translate('+el._x+'px,'+el._y+'px)';setTimeout(()=>el.classList.remove('sn'),260)}
