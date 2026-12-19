/* == from 25-themes-js == */
try{
(function th(){
 const pc=document.querySelector('#sm .pc');if(!pc)return setTimeout(th,200);
 const LS=window.spLS;
 const hx=h=>{h=h.replace('#','');return[0,2,4].map(i=>parseInt(h.substr(i,2),16))};
 const rg=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
 const mix=(a,b,t)=>{const A=hx(a),B=hx(b);return rg(A.map((v,i)=>v+(B[i]-v)*t))};
 const T=(id,name,bg,panel,acc,fg,light)=>({id,name,bg,panel,acc,fg,light:!!light});
 const THEMES=[
  T('bb','Blockbench','#12151a','#1b1f27','#3b8bff','#d3d7de'),
  T('amoled','AMOLED','#000000','#101012','#4da3ff','#eeeeee'),
  T('midnight','Полночь','#0e1220','#171d33','#6b8cff','#e6eaff'),
  T('forest','Лес','#0f1a14','#1a2b21','#4cc47a','#e3f3e8'),
  T('ocean','Океан','#0a1a24','#12303f','#2bb3d6','#e0f4fa'),
  T('sunset','Закат','#1c1218','#2e1c26','#ff7a59','#ffe9e2'),
  T('sakura','Сакура','#20141a','#33202b','#ff7eb6','#ffe6f1'),
  T('lavender','Лаванда','#17142a','#251f42','#a98bff','#ece6ff'),
  T('nether','Незер','#1a0a0a','#2c1212','#ff4b3a','#ffe4e0'),
  T('gold','Золото','#1a160c','#2b2410','#f0b429','#fff4d6'),
  T('mint','Мята','#0c1b1a','#153230','#3de0c4','#ddfaf5'),
  T('cyber','Киберпанк','#0d0b1a','#1b1636','#ff2bd6','#f5e8ff'),
  T('mocha','Мокко','#1b1512','#2d231d','#d49a6a','#f3e9e0'),
  T('term','Терминал','#050a05','#0d160d','#33ff66','#c8ffd2'),
  T('dusk','Сумерки','#1b1a22','#2a2833','#c084fc','#eeeaf7'),
  T('slate','Сланец','#15191e','#222a33','#5ea1ff','#e4ecf5'),
  T('crimson','Бордо','#180c10','#2a1219','#e6395f','#ffe3ea'),
  T('light','Светлая','#e9ecf1','#ffffff','#2f7cf6','#1c2430',1),
  T('paper','Бумага','#efe9dc','#faf6ec','#b5651d','#2a2218',1),
  T('snow','Снег','#e8f0f7','#f6fafd','#1f7acc','#15202b',1)
 ];
 const CK='sp_cthemes',HX=/^#[0-9a-f]{6}$/i;
 const lum=h=>{const a=hx(h);return(.299*a[0]+.587*a[1]+.114*a[2])/255};
 const mkCustom=(id,name,c1,c2,ol)=>{const lt=lum(c1)>.6,t=T(id,name,lt?mix(c1,'#000000',.06):mix(c1,'#000000',.35),lt?mix(c1,'#ffffff',.5):c1,c2,lt?'#1c2430':'#e8ecf2',lt);t.c1=c1;t.ol=ol;t.custom=1;return t};
 let CUS=[];try{CUS=(JSON.parse(LS(CK)||'[]')||[]).filter(o=>o&&HX.test(o.c1)&&HX.test(o.c2)&&HX.test(o.ol))}catch(e){CUS=[]}
 CUS.forEach(o=>THEMES.push(mkCustom(o.id,o.n,o.c1,o.c2,o.ol)));
 const BGS=[
  ['theme','По теме',''],
  ['blockbench','Блокбенч','conic-gradient(var(--bb-a,#111418) 25%,var(--bb-b,#161a1f) 0 50%,var(--bb-a,#111418) 0 75%,var(--bb-b,#161a1f) 0) 0 0/32px 32px'],
  ['black','Чёрный','#000'],
  ['graphite','Графит','#121316'],
  ['grid','Сетка','linear-gradient(rgba(255,255,255,.06) 1px,transparent 1px) 0 0/24px 24px,linear-gradient(90deg,rgba(255,255,255,.06) 1px,transparent 1px) 0 0/24px 24px,#17191c'],
  ['dots','Точки','radial-gradient(rgba(255,255,255,.14) 1px,transparent 1.6px) 0 0/18px 18px,#15171a'],
  ['checker','Шахматка','conic-gradient(#22252a 25%,#1a1c20 0 50%,#22252a 0 75%,#1a1c20 0) 0 0/32px 32px'],
  ['stars','Звёзды','radial-gradient(1px 1px at 20% 30%,#fff,transparent),radial-gradient(1px 1px at 70% 20%,#fff,transparent),radial-gradient(1.5px 1.5px at 40% 70%,#fff,transparent),radial-gradient(1px 1px at 85% 60%,#fff,transparent),radial-gradient(1px 1px at 10% 80%,#fff,transparent),radial-gradient(1px 1px at 55% 45%,#cfe,transparent),linear-gradient(#050816,#101a3a)'],
  ['sunset','Закат','linear-gradient(#2b1b3d,#c0475a 55%,#f2a65a)'],
  ['ocean','Океан','linear-gradient(#06202f,#0b4a6f 60%,#1b8aa6)'],
  ['forest','Лес','linear-gradient(#0c1f14,#1d4a2a 70%,#2f6b3a)'],
  ['nether','Незер','linear-gradient(#2a0707,#6b1111 60%,#a62a1a)'],
  ['end','Энд','radial-gradient(ellipse at 50% 40%,#3b2a57,#0c0a14 70%)'],
  ['day','Небо','linear-gradient(#6fb6ff,#cfe9ff)'],
  ['desert','Пустыня','linear-gradient(#e7c27d,#b98a46)'],
  ['snow','Снег','linear-gradient(#cfe0ee,#f4f8fb)'],
  ['neon','Неон','linear-gradient(135deg,#1a0b2e,#3a0b57 50%,#0b3a57)'],
  ['mint','Мята','linear-gradient(#0f2a26,#1d5a50)'],
  ['paper','Бумага','#e9e4d8'],
  ['warm','Тёплый свет','radial-gradient(ellipse at 50% 35%,#4a3a2a,#17110c 75%)'],
  ['aurora','Северное сияние','linear-gradient(160deg,#04121c,#0c4a4a 40%,#3a1f6b 75%,#04121c)'],
  ['studio','Студия','radial-gradient(ellipse at 50% 30%,#4a4f58,#1b1d21 80%)']
 ];
 const CB='sp_cbgs',mkBgC=(id,n,m,c1,c2)=>[id,n,m==='c'?'conic-gradient('+c1+' 25%,'+c2+' 0 50%,'+c1+' 0 75%,'+c2+' 0) 0 0/32px 32px':c1,{m,c1,c2}];
 let CBG=[];try{CBG=(JSON.parse(LS(CB)||'[]')||[]).filter(o=>o&&HX.test(o.c1)&&HX.test(o.c2)&&(o.m==='c'||o.m==='s'))}catch(e){CBG=[]}
 CBG.forEach(o=>BGS.push(mkBgC(o.id,o.n,o.m,o.c1,o.c2)));
 const root=document.documentElement;
 const setBB=t=>{const a=mix(t.bg,'#000000',.08),b=mix(t.bg,'#ffffff',.02);root.style.setProperty('--bb-a',a);root.style.setProperty('--bb-b',b);window.spBB={a,b,mid:t.bg};try{dispatchEvent(new Event('sp-bbcols'))}catch(e){}};
 const VARS=['--t-bg','--t-panel','--t-panel2','--t-panel3','--t-line','--t-line2','--t-hover','--t-sel','--t-acc','--t-fg','--t-fg2','--t-mu','--t-input','--t-tab','--t-strip','--t-stage','--t-tint','--bg','--card','--bd','--fg','--mu','--ac','--tint'];
 const applyTheme=t=>{
  if(t.id==='bb'){VARS.forEach(v=>root.style.removeProperty(v));root.style.removeProperty('color-scheme');root.removeAttribute('data-skin');return}
  const d=!t.light,v={};
  v['--t-bg']=t.bg;v['--t-panel']=t.panel;v['--t-acc']=t.acc;v['--t-fg']=t.fg;
  v['--t-panel2']=mix(t.panel,t.fg,.05);v['--t-panel3']=mix(t.panel,t.fg,.09);
  v['--t-line']=mix(t.panel,t.fg,d?.14:.16);v['--t-line2']=mix(t.panel,t.fg,d?.25:.28);v['--t-hover']=mix(t.panel,t.fg,.1);
  v['--t-sel']=mix(t.acc,'#000000',.35);v['--t-fg2']=mix(t.panel,t.fg,.9);v['--t-mu']=mix(t.panel,t.fg,.58);
  v['--t-input']=d?mix(t.bg,'#000000',.25):mix(t.bg,t.panel,.5);v['--t-tab']=mix(t.bg,t.panel,.35);v['--t-strip']=mix(t.bg,t.panel,.2);
  v['--t-stage']=d?mix(t.bg,'#000000',.2):t.bg;
  if(t.ol){v['--t-line']=mix(t.panel,t.ol,.6);v['--t-line2']=t.ol}
 const a=hx(t.acc);v['--t-tint']='rgba('+a.join(',')+',.22)';
  v['--bg']=t.bg;v['--card']=t.panel;v['--bd']=v['--t-line'];v['--fg']=t.fg;v['--mu']=v['--t-mu'];v['--ac']=t.acc;v['--tint']=v['--t-tint'];
  Object.keys(v).forEach(k=>root.style.setProperty(k,v[k]));
  root.style.setProperty('color-scheme',d?'dark':'light');root.setAttribute('data-skin',t.id)};
 const applyBg=b=>{if(!b||b[0]==='theme'){root.removeAttribute('data-bg');root.style.removeProperty('--bgimg');return}
  root.style.setProperty('--bgimg',b[2]);root.setAttribute('data-bg',b[0])};
 let tid=LS('sp_theme')||'bb',bid=LS('sp_bg')||'blockbench';
 const getT=()=>THEMES.find(x=>x.id===tid)||THEMES[0],getB=()=>BGS.find(x=>x[0]===bid)||BGS[0];
 const refit=()=>requestAnimationFrame(()=>{try{dispatchEvent(new Event('resize'))}catch(e){}});
 const mark=()=>{document.querySelectorAll('#thGrid .tc').forEach(e=>e.classList.toggle('on',e.dataset.id===tid));document.querySelectorAll('#bgGrid .tc').forEach(e=>e.classList.toggle('on',e.dataset.id===bid))};
 const setTheme=id=>{tid=id;LS('sp_theme',id);applyTheme(getT());setBB(getT());mark();refit()};
 const setBg=id=>{bid=id;LS('sp_bg',id);applyBg(getB());mark()};
 applyTheme(getT());setBB(getT());applyBg(getB());
 // встроенный выбор цвета в стиле сайта (без системной палитры)
 const h2r=(h,sa,v)=>{const g=n=>{const k=(n+h/60)%6;return v-v*sa*Math.max(0,Math.min(k,4-k,1))};return rg([g(5)*255,g(3)*255,g(1)*255])};
 const r2h=x=>{const c=hx(x).map(n=>n/255),M=Math.max(c[0],c[1],c[2]),m=Math.min(c[0],c[1],c[2]),d=M-m;let h=0;if(d){h=M===c[0]?((c[1]-c[2])/d)%6:M===c[1]?(c[2]-c[0])/d+2:(c[0]-c[1])/d+4;h*=60;if(h<0)h+=360}return{h,s:M?d/M:0,v:M}};
 const PRESETS=['#000000','#ffffff','#1b1f27','#3b8bff','#4cc47a','#e6395f','#ff7a59','#ff7eb6','#a98bff','#f0b429'];
 function mkPicker(fields,onChange){
  const el=document.createElement('div');el.style.cssText='display:flex;flex-direction:column;gap:8px';
  const st=fields.map(f=>({k:f.k,hex:f.v,hsv:r2h(f.v),on:true}));let cur=0;
  const chips=document.createElement('div');chips.className='r';
  const chipEls=fields.map((f,i)=>{const b=document.createElement('button');b.type='button';b.className='b';b.style.cssText='flex:1;display:flex;align-items:center;justify-content:center;gap:6px';
   b.innerHTML='<i style="width:14px;height:14px;border-radius:50%;border:1px solid rgba(128,128,128,.6);display:inline-block"></i>';b.append(f.l);b.onclick=()=>{cur=i;sync()};chips.appendChild(b);return b});
  const sv=document.createElement('div'),svh=document.createElement('i'),hu=document.createElement('div'),huh=document.createElement('i'),hxi=document.createElement('input'),pr=document.createElement('div');
  sv.style.cssText='position:relative;height:140px;border-radius:10px;touch-action:none;border:1px solid var(--bd);cursor:crosshair';
  svh.style.cssText='position:absolute;width:16px;height:16px;margin:-8px 0 0 -8px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1px rgba(0,0,0,.6);pointer-events:none';
  hu.style.cssText='position:relative;height:16px;border-radius:8px;touch-action:none;border:1px solid var(--bd);cursor:pointer;background:linear-gradient(to right,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00)';
  huh.style.cssText='position:absolute;top:-3px;width:8px;height:20px;margin-left:-4px;border-radius:4px;border:2px solid #fff;box-shadow:0 0 0 1px rgba(0,0,0,.6);pointer-events:none';
  sv.appendChild(svh);hu.appendChild(huh);
  hxi.type='text';hxi.maxLength=7;hxi.className='b';hxi.style.cssText='width:100%;text-align:center;font-family:monospace';hxi.setAttribute('aria-label','HEX');
  pr.style.cssText='display:flex;flex-wrap:wrap;gap:6px;justify-content:center';
  el.append(chips,sv,hu,hxi,pr);
  const vals=()=>{const o={};st.forEach(c=>o[c.k]=c.hex);return o};
  const sync=()=>{const c=st[cur],h=c.hsv;sv.style.background='linear-gradient(to top,#000,transparent),linear-gradient(to right,#fff,'+h2r(h.h,1,1)+')';svh.style.left=h.s*100+'%';svh.style.top=(1-h.v)*100+'%';huh.style.left=h.h/360*100+'%';if(document.activeElement!==hxi)hxi.value=c.hex;
   chipEls.forEach((e,i)=>{e.classList.toggle('on',i===cur);e.firstChild.style.background=st[i].hex})};
  const set=(hsv,hex)=>{const c=st[cur];c.hsv=hsv;c.hex=hex||h2r(hsv.h,hsv.s,hsv.v);sync();onChange(vals())};
  const drag=(n,fn)=>n.addEventListener('pointerdown',e=>{e.preventDefault();n.setPointerCapture(e.pointerId);fn(e);const up=()=>{n.removeEventListener('pointermove',fn);n.removeEventListener('pointerup',up);n.removeEventListener('pointercancel',up)};n.addEventListener('pointermove',fn);n.addEventListener('pointerup',up);n.addEventListener('pointercancel',up)});
  const cl=x=>Math.max(0,Math.min(1,x));
  drag(sv,e=>{const r=sv.getBoundingClientRect();set({h:st[cur].hsv.h,s:cl((e.clientX-r.left)/r.width),v:1-cl((e.clientY-r.top)/r.height)})});
  drag(hu,e=>{const r=hu.getBoundingClientRect(),c=st[cur].hsv;set({h:cl((e.clientX-r.left)/r.width)*359.99,s:c.s,v:c.v})});
  hxi.oninput=()=>{let t=hxi.value.trim();if(t[0]!=='#')t='#'+t;if(HX.test(t))set(r2h(t),t.toLowerCase())};
  hxi.onblur=()=>{hxi.value=st[cur].hex};
  PRESETS.forEach(p=>{const b=document.createElement('button');b.type='button';b.title=p;b.style.cssText='width:24px;height:24px;border-radius:50%;padding:0;border:1px solid rgba(128,128,128,.6);background:'+p;b.onclick=()=>set(r2h(p),p);pr.appendChild(b)});
  const show=keys=>{st.forEach((c,i)=>{c.on=keys.includes(c.k);chipEls[i].style.display=c.on?'flex':'none'});if(!st[cur].on)cur=st.findIndex(c=>c.on);sync()};
  sync();return{el,vals,show}}
 function dlgBase(title){const ov=document.createElement('div');ov.className='md';ov.style.cssText='display:flex;z-index:99999';const pc=document.createElement('div');pc.className='pc';pc.style.overflowY='auto';const h=document.createElement('b');h.textContent=title;pc.appendChild(h);ov.appendChild(pc);document.body.appendChild(ov);return{ov,pc}}
 const mkName=ph=>{const i=document.createElement('input');i.type='text';i.className='b';i.maxLength=20;i.placeholder=ph;return i};
 const mkBtns=(no,yes)=>{const r=document.createElement('div');r.className='r';const a=document.createElement('button'),b=document.createElement('button');a.type=b.type='button';a.className='b';b.className='b on';a.textContent='Отмена';b.textContent='Сохранить';a.onclick=no;b.onclick=yes;r.append(a,b);return r};
 // раздел настроек
 function build(tries){
  if(document.getElementById('themeSet'))return;
  const ui=document.getElementById('uiSet');if(!ui&&tries<40)return setTimeout(()=>build(tries+1),250);
  const sec=document.createElement('div');sec.id='themeSet';
  sec.innerHTML='<b>Тема</b><div class="tgrid" id="thGrid"></div><b>Фон рабочей области</b><div class="tgrid" id="bgGrid"></div><button class="b rnd" id="thRnd" type="button">🎲 Случайная тема и фон</button>';
  const first=pc.querySelector('b');(ui||first)?(ui||first).after(sec):pc.prepend(sec);
  const tg=sec.querySelector('#thGrid'),bg=sec.querySelector('#bgGrid');
  const mkTile=t=>{const b=document.createElement('button');b.type='button';b.className='tc';b.dataset.id=t.id;b.title=t.name;b.style.position='relative';
  const sw=document.createElement('span');sw.className='sw2';sw.style.background='linear-gradient(135deg,'+t.panel+' 50%,'+t.acc+' 50%)';const nm=document.createElement('span');nm.textContent=t.name;b.append(sw,nm);b.onclick=()=>setTheme(t.id);
  if(t.custom){const x=document.createElement('span');x.textContent='✕';x.title='Удалить тему';x.style.cssText='position:absolute;top:-7px;right:-7px;width:18px;height:18px;border-radius:50%;background:var(--card);border:1px solid var(--bd);font-size:10px;line-height:1;display:flex;align-items:center;justify-content:center';x.onclick=e=>{e.stopPropagation();delCustom(t.id)};b.appendChild(x)}return b};
  const saveCus=()=>LS(CK,JSON.stringify(CUS));
  const delCustom=id=>{const k=THEMES.findIndex(x=>x.id===id);if(k>=0)THEMES.splice(k,1);CUS=CUS.filter(o=>o.id!==id);saveCus();const e=tg.querySelector('[data-id="'+id+'"]');if(e)e.remove();if(tid===id)setTheme('bb')};
  const plus=document.createElement('button');plus.type='button';plus.className='tc';plus.dataset.id='__add';plus.title='Создать свою тему';
  plus.innerHTML='<span class="sw2" style="display:flex;align-items:center;justify-content:center;font-size:22px;line-height:1;border:2px dashed var(--fg)">+</span><span>Своя</span>';
  function openEd(){const prev=getT(),d=dlgBase('Новая тема'),nm=mkName('Название');
   const cur=()=>{const v=P.vals();return mkCustom('_tmp',nm.value.trim()||'Своя',v.c1,v.c2,v.ol)},pv=()=>{const t=cur();applyTheme(t);setBB(t)};
   const P=mkPicker([{k:'c1',l:'Цвет 1',v:'#1b1f27'},{k:'c2',l:'Цвет 2',v:'#3b8bff'},{k:'ol',l:'Контур',v:'#ffffff'}],pv);
   const close=keep=>{if(!keep){applyTheme(prev);setBB(prev)}d.ov.remove()};
   d.ov.onclick=e=>{if(e.target===d.ov)close(0)};
   d.pc.append(nm,P.el,mkBtns(()=>close(0),()=>{const v=P.vals(),id='c'+Date.now().toString(36),n=(nm.value.trim()||'Своя '+(CUS.length+1)).slice(0,20);CUS.push({id,n,c1:v.c1,c2:v.c2,ol:v.ol});saveCus();const t=mkCustom(id,n,v.c1,v.c2,v.ol);THEMES.push(t);tg.insertBefore(mkTile(t),plus);close(1);setTheme(id)}));pv()}
  plus.onclick=openEd;
  THEMES.forEach(t=>tg.appendChild(mkTile(t)));tg.appendChild(plus);
  const mkBgTile=x=>{const b=document.createElement('button');b.type='button';b.className='tc';b.dataset.id=x[0];b.title=x[1];b.style.position='relative';
  const sw=document.createElement('span');sw.className='sw2';sw.style.background=x[2]||'linear-gradient(135deg,#1a1c20,#3b3f46)';const nm=document.createElement('span');nm.textContent=x[1];b.append(sw,nm);b.onclick=()=>setBg(x[0]);
  if(x[3]){const d=document.createElement('span');d.textContent='✕';d.title='Удалить фон';d.style.cssText='position:absolute;top:-7px;right:-7px;width:18px;height:18px;border-radius:50%;background:var(--card);border:1px solid var(--bd);font-size:10px;line-height:1;display:flex;align-items:center;justify-content:center';d.onclick=e=>{e.stopPropagation();delBg(x[0])};b.appendChild(d)}return b};
  const delBg=id=>{const k=BGS.findIndex(x=>x[0]===id);if(k>=0)BGS.splice(k,1);CBG=CBG.filter(o=>o.id!==id);LS(CB,JSON.stringify(CBG));const e=bg.querySelector('[data-id="'+id+'"]');if(e)e.remove();if(bid===id)setBg('blockbench')};
  const plusB=document.createElement('button');plusB.type='button';plusB.className='tc';plusB.dataset.id='__add';plusB.title='Создать свой фон';
  plusB.innerHTML='<span class="sw2" style="display:flex;align-items:center;justify-content:center;font-size:22px;line-height:1;border:2px dashed var(--fg)">+</span><span>Свой</span>';
  plusB.onclick=()=>{const d=dlgBase('Новый фон'),nm=mkName('Название');let m='c';
   const cur=()=>{const v=P.vals();return mkBgC('_tmp',nm.value.trim()||'Свой',m,v.c1,v.c2)},pv=()=>applyBg(cur());
   const P=mkPicker([{k:'c1',l:'Цвет 1',v:'#22252a'},{k:'c2',l:'Цвет 2',v:'#1a1c20'}],pv);
   const modes=document.createElement('div');modes.className='r';
   const setM=k=>{m=k;modes.querySelectorAll('button').forEach(e=>e.classList.toggle('on',e.dataset.m===m));P.show(m==='c'?['c1','c2']:['c1']);pv()};
   [['c','Шахматка'],['s','Один цвет']].forEach(([k,l])=>{const e=document.createElement('button');e.type='button';e.className='b';e.style.flex='1';e.textContent=l;e.dataset.m=k;e.onclick=()=>setM(k);modes.appendChild(e)});
   const close=keep=>{if(!keep)applyBg(getB());d.ov.remove()};
   d.ov.onclick=e=>{if(e.target===d.ov)close(0)};
   d.pc.append(nm,modes,P.el,mkBtns(()=>close(0),()=>{const v=P.vals(),id='b'+Date.now().toString(36),n=(nm.value.trim()||'Свой '+(CBG.length+1)).slice(0,20);CBG.push({id,n,m,c1:v.c1,c2:v.c2});LS(CB,JSON.stringify(CBG));const x=mkBgC(id,n,m,v.c1,v.c2);BGS.push(x);bg.insertBefore(mkBgTile(x),plusB);close(1);setBg(id)}));setM('c')};
  BGS.forEach(x=>bg.appendChild(mkBgTile(x)));bg.appendChild(plusB);
  sec.querySelector('#thRnd').onclick=()=>{const t=THEMES[Math.floor(Math.random()*THEMES.length)],b=BGS[Math.floor(Math.random()*BGS.length)];setTheme(t.id);setBg(b[0])};
  mark()}
 build(0);
})();
}catch(e){console.error("25-themes-js.js",e)}
