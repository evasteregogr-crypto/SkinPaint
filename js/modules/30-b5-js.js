
(function b5(){
 const g=id=>document.getElementById(id),strip=g('viewStrip'),ids=['b4S','b4B','b2F','b2T','b1S','b3H'];
 if(!strip||ids.some(i=>!g(i)))return setTimeout(b5,300);
 if(window.__b5)return;window.__b5=1;
 const m=document.createElement('div');m.id='b5m';document.body.appendChild(m);
 const T=document.createElement('button');T.className='b';T.id='b5T';T.type='button';T.title=T.ariaLabel='Ещё инструменты';
 T.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/></svg>';
 strip.appendChild(T);
 ids.forEach(i=>{const b=g(i),l=document.createElement('span');l.textContent=b.title;b.appendChild(l);m.appendChild(b)});
 const open=on=>{m.classList.toggle('on',on);T.classList.toggle('on',on);if(on){const r=strip.getBoundingClientRect();m.style.bottom=(innerHeight-r.top+8)+'px'}};
 T.onclick=()=>open(!m.classList.contains('on'));
 m.addEventListener('click',e=>{if(e.target.closest('.b'))setTimeout(()=>open(false),0)});
 document.addEventListener('pointerdown',e=>{if(m.classList.contains('on')&&!e.target.closest('#b5m,#b5T'))open(false)},true);
 addEventListener('resize',()=>open(false));
})();
