/* == from 22-move-secondary-buttons == */
try{
/* Перекладываем второстепенные кнопки из верхней панели в полосу над палитрой (обработчики остаются на тех же кнопках) */
(function(){const cols=document.getElementById('cols');if(!cols||document.getElementById('viewStrip'))return;
 const st=document.createElement('div');st.id='viewStrip';st.className='row bt';
 ['gr','parts2d','zr','zb','olb','rfb','ly','|','im','fxbtn'].forEach(id=>{
  if(id==='|'){const i=document.createElement('i');i.className='sp';st.appendChild(i);return}
  const b=document.getElementById(id);if(b)st.appendChild(b)});
 cols.parentNode.insertBefore(st,cols)})();
}catch(e){console.error("22-move-secondary-buttons.js",e)}

/* == from 23-micro-details-js == */
try{
(function md(){
 try{D;ox;oy;sc;TW;TH;hist;hp;layers;tplAt;tplPart;tplFace;view;tool;curM;dpr;$('stage');$('un');$('rd');$('ly');$('c')}catch(e){return setTimeout(md,250)}
 if(document.getElementById('bbStat'))return;
 const stage=$('stage');
 // цвет вкладок/статус-бара браузера
 try{let m=document.querySelector('meta[name=theme-color]');if(!m){m=document.createElement('meta');m.name='theme-color';document.head.appendChild(m)}m.content='#292c31';
  let a=document.querySelector('meta[name=apple-mobile-web-app-status-bar-style]');if(!a){a=document.createElement('meta');a.name='apple-mobile-web-app-status-bar-style';a.content='black-translucent';document.head.appendChild(a)}}catch(e){}
 // строка состояния
 const st=document.createElement('div');st.id='bbStat';
 const t1=document.createElement('span'),t2=document.createElement('span'),sw=document.createElement('i'),sv=document.createElement('span');sv.className='sv';sv.textContent='✓ сохранено';
 st.append(sw,t1,t2,sv);stage.appendChild(st);
 let ptT=0;
 const toolName=()=>{const b=document.querySelector('#tb [data-t="'+tool+'"]');return b?(b.getAttribute('aria-label')||b.title||tool).replace(/\s*\(.*\)/,''):''};
 const idle=()=>{if(performance.now()-ptT<1500)return;const c=Math.max(1,Math.round(sc));t1.innerHTML='<b>'+toolName()+'</b>';t2.textContent=(curM==='s'?'Slim':'Wide')+' · '+TW+'×'+TH+(view==='2d'?' · ×'+c:'');try{sw.style.background=$('c').value}catch(e){}};
 const at=(x,y)=>{try{return tplAt(x,y)}catch(e){return null}};
 D.addEventListener('pointermove',e=>{const r=D.getBoundingClientRect(),k=dpr(),c=Math.max(1,Math.round(sc)),x=Math.floor(((e.clientX-r.left)*k-ox)/c),y=Math.floor(((e.clientY-r.top)*k-oy)/c);
  if(x<0||y<0||x>=TW||y>=TH){return}
  ptT=performance.now();const f=at(x,y);
  t1.innerHTML='x <b>'+x+'</b> y <b>'+y+'</b>';t2.textContent=(f?tplPart[f.p]+' · '+tplFace[f.f]+(f.l?' (2)':''):'—')+' · ×'+c;try{sw.style.background=$('c').value}catch(e){}});
 setInterval(idle,500);idle();
 // доступность undo/redo и бейдж слоёв
 const sync=()=>{try{$('un').classList.toggle('dim',!(hp>0));$('rd').classList.toggle('dim',!(hp<hist.length));const n=layers.length>1?String(layers.length):'';if($('ly').dataset.n!==n)$('ly').dataset.n=n}catch(e){}};
 setInterval(sync,300);sync();
 // индикатор автосохранения
 try{if(typeof autoSave==='function'){const o=autoSave;let tm=0;autoSave=function(){const r=o.apply(this,arguments);sv.classList.add('on');clearTimeout(tm);tm=setTimeout(()=>sv.classList.remove('on'),1400);return r}}}catch(e){}
 // лёгкая вибрация на тач-устройствах при нажатии на кнопки инструментов
 document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#tb .b,#viewStrip .b,#un,#rd,#mpModeMove,#mpModeRot');if(b&&navigator.vibrate)try{navigator.vibrate(6)}catch(_){}},true);
 // подсказки с hex-кодом на образцах цвета
 const hex=v=>{const m=(v||'').match(/\d+/g);return m&&m.length>=3?'#'+m.slice(0,3).map(n=>(+n).toString(16).padStart(2,'0')).join(''):''};
 const tag=root=>root.querySelectorAll('.sw,#vs i,#cols .sw').forEach(e=>{if(!e.title){const h=hex(e.style.background||e.style.backgroundColor);if(h)e.title=h}});
 try{const mo=new MutationObserver(()=>tag(document));['cols','vs'].forEach(id=>{const n=document.getElementById(id);if(n)mo.observe(n,{childList:true,subtree:true})});tag(document)}catch(e){}
})();
}catch(e){console.error("23-micro-details-js.js",e)}

/* == from 24-ui-scale-layout-js == */
try{
(function ul(){
 try{$('sm');$('stage');$('tb')}catch(e){return setTimeout(ul,250)}
 if(document.getElementById('uiSet'))return;
 const LS=window.spLS;
 const STEPS=[.85,.92,1,1.1,1.2,1.3];
 let ui=+LS('sp_ui')||1;if(!STEPS.includes(ui))ui=1;
 let vr=LS('sp_vr')!=='0',stt=LS('sp_stat')!=='0';
 const root=document.documentElement,body=document.body;
 const refit=()=>requestAnimationFrame(()=>{try{dispatchEvent(new Event('resize'))}catch(e){}});
 const apply=()=>{root.style.setProperty('--ui',String(ui));body.classList.toggle('no-vr',!vr);body.classList.toggle('no-stat',!stt);
  const v=$('uiVal');if(v)v.textContent=Math.round(ui*100)+'%';
  const a=$('uiTones');if(a)a.innerHTML='<span>Оттенки (Тоны · Тень · Пара)</span><i>'+(vr?'вкл':'выкл')+'</i>';
  const b=$('uiStat');if(b)b.innerHTML='<span>Строка состояния</span><i>'+(stt?'вкл':'выкл')+'</i>';
  const m=$('uiMinus'),p=$('uiPlus');if(m)m.disabled=STEPS.indexOf(ui)<=0;if(p)p.disabled=STEPS.indexOf(ui)>=STEPS.length-1;
  refit()};
 // раздел в настройках
 const pc=document.querySelector('#sm .pc'),first=pc&&pc.querySelector('b');
 if(pc){const sec=document.createElement('div');sec.id='uiSet';
  sec.innerHTML='<b>Интерфейс</b><div class="r"><span class="uil">Масштаб интерфейса</span><button class="b" id="uiMinus" type="button" aria-label="Меньше">−</button><button class="b" id="uiVal" type="button" title="Сбросить на 100%">100%</button><button class="b" id="uiPlus" type="button" aria-label="Больше">+</button></div><div class="r"><button class="b tg" id="uiTones" type="button"></button></div><div class="r"><button class="b tg" id="uiStat" type="button"></button></div>';
  first?first.after(sec):pc.prepend(sec);
  $('uiMinus').onclick=()=>{const i=STEPS.indexOf(ui);if(i>0){ui=STEPS[i-1];LS('sp_ui',String(ui));apply()}};
  $('uiPlus').onclick=()=>{const i=STEPS.indexOf(ui);if(i<STEPS.length-1){ui=STEPS[i+1];LS('sp_ui',String(ui));apply()}};
  $('uiVal').onclick=()=>{ui=1;LS('sp_ui','1');apply()};
  $('uiTones').onclick=()=>{vr=!vr;LS('sp_vr',vr?'1':'0');apply()};
  $('uiStat').onclick=()=>{stt=!stt;LS('sp_stat',stt?'1':'0');apply()}}
 apply();
 // ===== Менеджер конфликтов: плавающие подсказки сами уходят от кнопок и панелей, а если места нет — скрываются =====
 const g=id=>document.getElementById(id);
 const R=e=>e.getBoundingClientRect();
 const shown=e=>{if(!e)return false;const cs=getComputedStyle(e);if(cs.display==='none'||cs.visibility==='hidden'||+cs.opacity===0)return false;const r=R(e);return r.width>2&&r.height>2};
 const hit=(a,b,m)=>a.left<b.right+m&&a.right>b.left-m&&a.top<b.bottom+m&&a.bottom>b.top-m;
 const OBS=['tb','vr','tp','ol','sb','qd','movePartsPanel','ib','pv2','qt','uvm','gz','hv3','vpm','qn'];
 const obstacles=ex=>OBS.map(g).concat(ex).filter(e=>e&&shown(e));
 const put=(el,cands,ex)=>{if(!el)return;
  const obs=obstacles(ex);el.style.visibility='';
  for(const c of cands){['left','right','top','bottom','transform'].forEach(k=>el.style[k]='');Object.assign(el.style,c);
   const r=R(el);if(r.width<2)return;if(!obs.some(o=>o!==el&&hit(r,R(o),3)))return}
  el.style.visibility='hidden'};
 const resolve=()=>{const chip=g('bbStat'),hint=g('hint');
  if(chip&&getComputedStyle(chip).display!=='none'){const C=[];[8,52,96].forEach(b=>{C.push({left:'8px',bottom:b+'px'});C.push({right:'52px',bottom:b+'px'})});put(chip,C,[hint])}
  if(hint&&getComputedStyle(hint).display!=='none'){const C=[10,54,98].map(b=>({left:'50%',transform:'translateX(-50%)',bottom:b+'px'}));put(hint,C,[chip&&chip.style.visibility!=='hidden'?chip:null])}};
 let rt=0;const soon=()=>{clearTimeout(rt);rt=setTimeout(resolve,60)};
 setInterval(resolve,700);addEventListener('resize',soon);document.addEventListener('pointerup',soon,true);document.addEventListener('click',soon,true);
 try{new ResizeObserver(soon).observe(g('stage'))}catch(e){}
 resolve();
})();
}catch(e){console.error("24-ui-scale-layout-js.js",e)}
