
(()=>{
const mn=document.getElementById('mn'),ms=document.getElementById('ms');if(!mn||!ms)return;
const btn=document.createElement('button');btn.className='b';btn.id='svb';btn.textContent='Сохранённые скины';
ms.replaceWith(btn);
const bd=document.createElement('div');bd.id='skdb';
const sd=document.createElement('div');sd.id='skd';
sd.innerHTML='<div class="sh"><span>Сохранённые скины</span><button class="b" id="skdx" aria-label="Закрыть">✕</button></div>';
sd.appendChild(ms);mn.appendChild(bd);mn.appendChild(sd);
const set=on=>{sd.classList.toggle('on',on);bd.classList.toggle('on',on)};
btn.addEventListener('click',()=>set(true));bd.addEventListener('click',()=>set(false));
document.getElementById('skdx').addEventListener('click',()=>set(false));
const cnt=()=>{const n=ms.querySelectorAll('.it').length;btn.textContent='Сохранённые скины'+(n?' · '+n:'')};
new MutationObserver(cnt).observe(ms,{childList:true});cnt();
const mb=document.getElementById('mnb');if(mb)mb.addEventListener('click',()=>set(false));
addEventListener('keydown',e=>{if(e.key==='Escape'&&sd.classList.contains('on')){set(false);e.stopImmediatePropagation()}},true);
})();
