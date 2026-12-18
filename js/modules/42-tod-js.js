
(function td(){
 try{cfg;setc;mkCh;rows;bgCol;applyCfg;req;$('kbp');$('stage')}catch(e){return setTimeout(td,300)}
 if(window.__td2)return;window.__td2=1;
 const root=document.documentElement,LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
 const P={dawn:['#3a4a7a','#e58f7a','#ffd9a0'],day:['#3f86dc','#8cc7ff','#d6efff'],sunset:['#2b1b4a','#c0475a','#ffb15a'],dusk:['#0e1433','#4a3a7a','#d9779a'],night:['#03040d','#0b1030','#1d2a5e']};
 const ST='radial-gradient(1px 1px at 12% 14%,#fff,transparent),radial-gradient(1.5px 1.5px at 30% 28%,#fff,transparent),radial-gradient(1px 1px at 52% 10%,#fff,transparent),radial-gradient(1px 1px at 68% 30%,#dfe8ff,transparent),radial-gradient(1.5px 1.5px at 84% 16%,#fff,transparent),radial-gradient(1px 1px at 92% 38%,#fff,transparent),radial-gradient(1px 1px at 42% 40%,#fff,transparent),';
 const isA=()=>root.getAttribute('data-bg')==='adaptive';
 const key=()=>{if(!isA())return '';const t=cfg.tm;if(t&&t!=='auto'&&P[t])return t;const h=new Date().getHours();return h>=5&&h<7?'dawn':h>=7&&h<17?'day':h>=17&&h<19?'sunset':h>=19&&h<21?'dusk':'night'};
 let cur='';
 const b0=window.bgCol;window.bgCol=function(){return cur?P[cur][2]:b0.apply(this,arguments)};
 const a0=window.applyCfg;
 window.applyCfg=function(){cur=key();a0.apply(this,arguments);const s=$('stage');
  if(cur){const c=P[cur];s.style.setProperty('background',(cur==='night'||cur==='dusk'?ST:'')+'linear-gradient(180deg,'+c[0]+' 0%,'+c[1]+' 28%,'+c[2]+' 46%,'+c[2]+' 100%)','important')}
  else s.style.removeProperty('background')};
 setInterval(()=>{if(isA()&&(!cfg.tm||cfg.tm==='auto')&&key()!==cur)applyCfg()},60000);
 const hd=document.createElement('b');hd.textContent='Адаптивный фон: время суток';
 const row=document.createElement('div');row.className='r';row.id='ktm';$('kbp').after(hd,row);
 mkCh('ktm','tm',[['Авто (по часам)','auto'],['Рассвет','dawn'],['День','day'],['Закат','sunset'],['Сумерки','dusk'],['Ночь','night']]);
 rows[rows.length-1]();
 if(!P[cfg.tm]&&cfg.tm!=='auto')setc('tm','auto');
 (function btn(n){const g=document.getElementById('bgGrid');if(!g){if(n<80)setTimeout(()=>btn(n+1),300);return}
  const b=document.createElement('button');b.type='button';b.className='tc';b.dataset.id='adaptive';b.title='Адаптивный: фон по времени суток';
  b.innerHTML='<span class="sw2" style="background:linear-gradient(180deg,#3f86dc,#d6efff 55%,#ffb15a)"></span><span>Адаптивный</span>';
  b.onclick=()=>{LS('sp_bg','adaptive');g.querySelectorAll('.tc').forEach(x=>x.classList.remove('on'));root.setAttribute('data-bg','adaptive');root.style.setProperty('--bgimg','none')};
  g.insertBefore(b,g.children[1]||null);
  new MutationObserver(()=>{b.classList.toggle('on',isA());applyCfg()}).observe(root,{attributes:true,attributeFilter:['data-bg']});
  if(LS('sp_bg')==='adaptive'){root.setAttribute('data-bg','adaptive');root.style.setProperty('--bgimg','none')}
  b.classList.toggle('on',isA())})(0);
 applyCfg();
})();
