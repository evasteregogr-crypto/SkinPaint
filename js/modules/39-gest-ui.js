
(function gu(n){
 const g=id=>document.getElementById(id),a=g('b3Set')||g('uiSet');
 if(!a&&n<40)return setTimeout(()=>gu(n+1),250);if(g('gsSet'))return;
 const sec=document.createElement('div');sec.id='gsSet';sec.innerHTML='<b>Жесты</b>';
 const bs={},save=()=>{try{localStorage.setItem('sp_gest',JSON.stringify(GEST))}catch(e){}},
 upd=()=>Object.keys(GEST_DEF).forEach(k=>{bs[k].innerHTML='<span>'+GEST_DEF[k][0]+'</span><i>'+(gOn(k)?'вкл':'выкл')+'</i>';bs[k].classList.toggle('on',gOn(k))});
 Object.keys(GEST_DEF).forEach(k=>{const b=document.createElement('button');b.className='b tg';b.type='button';b.onclick=()=>{GEST[k]=!gOn(k);save();upd()};bs[k]=b;sec.appendChild(b)});
 const r=document.createElement('div');r.className='r';
 [['Все вкл',true],['Все выкл',false]].forEach(([t,v])=>{const b=document.createElement('button');b.className='b';b.textContent=t;b.onclick=()=>{Object.keys(GEST_DEF).forEach(k=>GEST[k]=v);save();upd()};r.appendChild(b)});
 sec.appendChild(r);(a?a.after(sec):document.querySelector('#sm .pc').prepend(sec));upd();
})(0);
