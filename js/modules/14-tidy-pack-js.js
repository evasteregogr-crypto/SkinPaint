
(()=>{
const st=document.getElementById('stage'),qd=document.getElementById('qd');if(!st||!qd)return;
const t=document.createElement('button');t.className='b';t.id='qt';t.textContent='⚡';t.setAttribute('aria-label','Показать панель быстрых действий');st.appendChild(t);
const get=()=>{try{return localStorage.getItem('qdon')!=='0'}catch(e){return true}};
const set=on=>{st.classList.toggle('qon',on);try{localStorage.setItem('qdon',on?'1':'0')}catch(e){}if(on)requestAnimationFrame(()=>dispatchEvent(new Event('resize')))};
set(get());
t.addEventListener('click',()=>set(true));
const qx=document.getElementById('qx');if(qx)qx.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();set(false)});
addEventListener('keydown',e=>{const t=e.target;if(e.ctrlKey||e.metaKey||e.altKey||(t&&(/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)||t.isContentEditable||t.closest&&t.closest('[contenteditable="true"]'))))return;if(e.key.toLowerCase()==='q'){set(!st.classList.contains('qon'))}});
})();
