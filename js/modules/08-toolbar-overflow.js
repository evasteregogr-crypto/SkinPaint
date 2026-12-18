
(function init8(){
try{tool;$('tb');$('mnb');$('ly')}catch(e){return setTimeout(init8,250)}
const tb=$('tb');if(!tb.querySelector('.hq')||!tb.querySelector('.gb'))return setTimeout(init8,250);
const S1=(n)=>'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+n+'</svg>';
const DOTS=S1('<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>'),UP=S1('<path d="M6 15l6-6 6 6"/>');
// 1. Редкие инструменты прячутся за кнопкой «⋯» (активный всегда виден)
['shape','sel','bevel','blur','wand','stamp','noise','light'].forEach(t=>{const b=tb.querySelector('[data-t='+t+']');if(b)(b.closest('.tw,.hqw')||b).classList.add('sec')});
let cm=true;try{cm=localStorage.getItem('sp_more')!=='0'}catch(e){}
const mb=document.createElement('button');mb.className='b';mb.id='tmore';
const ap=()=>{tb.classList.toggle('cm',cm);mb.classList.toggle('open',!cm);mb.innerHTML=cm?DOTS:UP;mb.title=mb.ariaLabel=cm?'Больше инструментов':'Свернуть инструменты'};
mb.onclick=()=>{cm=!cm;try{localStorage.setItem('sp_more',cm?'1':'0')}catch(e){}ap()};
const sh=$('sh');sh?sh.after(mb):tb.appendChild(mb);ap();
// 2. Верхняя строка: редкие кнопки переехали в меню «⋯» (функции и обработчики те же)
const pm=document.createElement('div');pm.id='vpm';document.body.appendChild(pm);
['zb','olb','rfb','im'].forEach(id=>{const b=$(id);if(!b)return;const l=document.createElement('span');l.className='lbl';l.textContent=b.title;b.appendChild(l);pm.appendChild(b.closest('.hqw')||b)});
const vb=document.createElement('button');vb.className='b ic';vb.id='vmb';vb.title=vb.ariaLabel='Ещё';vb.innerHTML=DOTS;const ly=$('ly');(ly.closest('.hqw')||ly).after(vb);
vb.onclick=()=>{if(pm.classList.toggle('on')){const r=vb.getBoundingClientRect(),ph=pm.offsetHeight||240;pm.style.top=(r.bottom+6+ph>innerHeight-8?Math.max(8,r.top-ph-6):r.bottom+6)+'px';pm.style.left=Math.max(8,Math.min(r.left,innerWidth-pm.offsetWidth-8))+'px'}};
pm.addEventListener('click',()=>setTimeout(()=>pm.classList.remove('on'),0));
document.addEventListener('pointerdown',e=>{if(pm.classList.contains('on')&&!e.target.closest('#vpm,#vmb'))pm.classList.remove('on')},true);
// 3. Подсказка «?» по долгому нажатию на любую кнопку инструмента
let lt=0,lh=0,sx=0,sy=0;
document.addEventListener('pointerdown',e=>{const b=e.target.closest('.tw>.b:not(.gb),.hqw>.b');if(!b||e.target.closest('#vpm'))return;const q=b.parentElement.querySelector('.hq');if(!q)return;sx=e.clientX;sy=e.clientY;lt=setTimeout(()=>{q.click();lh=1},550)},true);
document.addEventListener('pointermove',e=>{if(lt&&Math.hypot(e.clientX-sx,e.clientY-sy)>10){clearTimeout(lt);lt=0}},true);
['pointerup','pointercancel'].forEach(ev=>document.addEventListener(ev,()=>{clearTimeout(lt);lt=0;setTimeout(()=>{lh=0},400)},true));
document.addEventListener('click',e=>{if(lh){lh=0;e.stopImmediatePropagation();e.preventDefault()}},true);
})();
