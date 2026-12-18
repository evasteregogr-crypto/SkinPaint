
(()=>{
const $=id=>document.getElementById(id),vr=$('vr'),vs=$('vs'),cols=$('cols'),vq=$('vq');if(!vr||!vs||!cols||!vq)return;
const btn=document.createElement('button');btn.className='b';btn.id='vsw';btn.textContent='⇅';
btn.title='Поменять местами палитру и оттенки';btn.setAttribute('aria-label','Поменять местами палитру и оттенки');vq.after(btn);
const pm=document.createElement('div');pm.id='pmir';vs.after(pm);
const bs=document.createElement('div');bs.id='bsh';cols.appendChild(bs);
let raf=0;
const sync=()=>{raf=0;
const sw=[...cols.children].filter(n=>n.classList.contains('sw')),sh=[...vs.children];
pm.textContent='';sw.forEach((o,k)=>{const e=document.createElement('div');e.className=o.className+' mir';e.style.cssText=o.style.cssText;e.textContent=o.textContent;
e.addEventListener('click',()=>{const l=[...cols.children].filter(n=>n.classList.contains('sw'));if(l[k])l[k].click()});pm.appendChild(e)});
bs.textContent='';sh.forEach((o,k)=>{const e=document.createElement('i');e.className=o.className;e.style.cssText=o.style.cssText;
e.addEventListener('click',()=>{if(vs.children[k])vs.children[k].click()});bs.appendChild(e)})};
const q=()=>{if(!raf)raf=requestAnimationFrame(sync)};
new MutationObserver(m=>{if(m.some(x=>!(x.target.closest&&x.target.closest('#bsh'))))q()}).observe(cols,{childList:true,attributes:true,subtree:true,attributeFilter:['class','style']});
new MutationObserver(q).observe(vs,{childList:true,attributes:true,subtree:true,attributeFilter:['class','style']});
const set=on=>{document.body.classList.toggle('vsw',on);try{localStorage.setItem('vswap',on?'1':'0')}catch(e){}};
btn.addEventListener('click',()=>set(!document.body.classList.contains('vsw')));
let v=null;try{v=localStorage.getItem('vswap')}catch(e){}set(v==='1');sync();
})();
