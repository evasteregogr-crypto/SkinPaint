
/* Двойной тап — приближение всей страницы (по умолчанию выключено) */
(function pz(){
try{$('cln');$('sm')}catch(e){return setTimeout(pz,200)}
const M=document.querySelector('meta[name=viewport]'),OFF=M.content,ON='width=device-width, initial-scale=1, viewport-fit=cover';
const st=document.createElement('style');document.head.appendChild(st);
let on=false;try{on=localStorage.getItem('sp_pz')==='1'}catch(e){}
const apply=()=>{window.__pz=on;M.content=on?ON:OFF;
 st.textContent=on?'html,body,button,.b,.sw,#vs i,.it,.lr,.tr{touch-action:auto!important}':''};
apply();
const row=$('cln').parentNode,lab=document.createElement('b'),r=document.createElement('div');
lab.textContent='Двойной тап — приближение страницы';r.className='r';
const mk=(n,v)=>{const x=document.createElement('button');x.className='b'+(on===v?' on':'');x.textContent=n;
 x.onclick=()=>{on=v;try{localStorage.setItem('sp_pz',v?'1':'0')}catch(e){}apply();[...r.children].forEach(c=>c.classList.toggle('on',c===x))};r.appendChild(x)};
mk('Вкл',true);mk('Выкл',false);row.after(lab,r);
})();
