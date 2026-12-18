
(()=>{
const st=document.getElementById('stage'),ib=document.getElementById('ib');if(!st||!ib)return;
const vis=e=>e&&e.offsetParent!==null||e&&getComputedStyle(e).position==='fixed';
// ставим плашку в свободный промежуток между левой и правой панелью
const fit=()=>{const R=st.getBoundingClientRect(),y0=ib.offsetTop,y1=y0+ib.offsetHeight;let lb=6,rb=R.width-6;
['tb','vr','tp','ol'].forEach(id=>{const e=document.getElementById(id);if(!e||getComputedStyle(e).display==='none')return;const r=e.getBoundingClientRect();
if(r.bottom-R.top<y0||r.top-R.top>y1)return;const l=r.left-R.left,rt=r.right-R.left;
if(l+rt<R.width)lb=Math.max(lb,rt+6);else rb=Math.min(rb,l-6)});
const w=Math.max(60,rb-lb);ib.style.transform='none';ib.style.left=lb+'px';ib.style.maxWidth=w+'px'};
const run=()=>requestAnimationFrame(fit);
addEventListener('resize',run);new ResizeObserver(run).observe(st);
const mo=new MutationObserver(run);['tb','vr','tp','ol'].forEach(id=>{const e=document.getElementById(id);if(e)mo.observe(e,{attributes:true,attributeFilter:['style','class']})});
mo.observe(ib,{childList:true,characterData:true,subtree:true});
run();
})();
