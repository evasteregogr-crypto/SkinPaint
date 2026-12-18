
(function cr(){
 try{color;$('vs');$('cols');$('pmir').id;$('bsh').id}catch(e){return setTimeout(cr,300)}
 const hex=v=>{const m=(v||'').match(/\d+/g);return m&&m.length>=3?'#'+m.slice(0,3).map(n=>(+n).toString(16).padStart(2,'0')).join(''):String(v).toLowerCase()};
 let raf=0,scroll=true;
 const reveal=box=>{const e=box.querySelector('.on');if(!e||!box.clientHeight)return;const b=box.getBoundingClientRect(),r=e.getBoundingClientRect();
  if(r.top<b.top)box.scrollTop-=b.top-r.top+3;else if(r.bottom>b.bottom)box.scrollTop+=r.bottom-b.bottom+3;
  if(r.left<b.left)box.scrollLeft-=b.left-r.left+3;else if(r.right>b.right)box.scrollLeft+=r.right-b.right+3};
 const run=()=>{raf=0;const c=String(color).toLowerCase();
  document.querySelectorAll('#vs i,#bsh i,#cols>.sw:not(.pl),#pmir .sw:not(.pl)').forEach(e=>e.classList.toggle('on',hex(e.style.backgroundColor)===c));
  if(scroll){scroll=false;['vs','pmir','bsh'].forEach(i=>reveal($(i)))}};
 const q=s=>{if(s)scroll=true;if(!raf)raf=requestAnimationFrame(run)};
 ['vs','cols','pmir'].forEach(i=>new MutationObserver(m=>q(m.some(x=>x.type==='childList'))).observe($(i),{childList:true,subtree:true,attributes:true,attributeFilter:['class','style']}));
 addEventListener('spcolorchange',()=>q(true));q(true);
})();
