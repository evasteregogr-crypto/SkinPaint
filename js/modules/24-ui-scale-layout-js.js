
(function ul(){
 try{$('sm');$('stage');$('tb')}catch(e){return setTimeout(ul,250)}
 if(document.getElementById('uiSet'))return;
 const LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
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
