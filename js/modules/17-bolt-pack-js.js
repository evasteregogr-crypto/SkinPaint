
(()=>{
const $=id=>document.getElementById(id),st=$('stage'),qt=$('qt'),qx=$('qx'),ly=$('ly'),un=$('un');if(!st||!qt||!qx||!(ly||un))return;
const b=document.createElement('button');b.className='b ic';b.id='qbt';b.title='Быстрые действия';b.setAttribute('aria-label','Быстрые действия');
b.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 4.5 13.5H11L10 22l8.5-11.5H12L13 2z"/></svg>';
($('st')?$('st').before(b):(ly||un.previousElementSibling).after(b));
const sync=()=>b.classList.toggle('on',st.classList.contains('qon'));
b.addEventListener('click',()=>{st.classList.contains('qon')?qx.click():qt.click()});
new MutationObserver(sync).observe(st,{attributes:true,attributeFilter:['class']});sync();
})();
