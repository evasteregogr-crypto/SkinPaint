
(function f2(){
 try{THREE;fg;req;cfg;bgCol}catch(e){return setTimeout(f2,300)}
 const g=id=>document.getElementById(id),st=g('stage'),qd=g('qd'),root=document.documentElement;
 if(!st||!qd)return setTimeout(f2,300);
 if(window.__f2)return;window.__f2=1;

 /* ---------- 1. Быстрая панель не уходит за экран ---------- */
 const keep=()=>{
  if(!qd.style.left&&!qd.style.top)return;
  if(getComputedStyle(qd).display==='none')return;
  const R=st.getBoundingClientRect(),w=qd.offsetWidth,h=qd.offsetHeight,l=parseFloat(qd.style.left)||0,t=parseFloat(qd.style.top)||0,
   nl=Math.max(6,Math.min(R.width-w-6,l)),nt=Math.max(6,Math.min(R.height-h-6-(parseFloat(st.style.getPropertyValue('--pvh'))||0),t));
  if(nl!==l)qd.style.left=nl+'px';if(nt!==t)qd.style.top=nt+'px';
 };
 new MutationObserver(()=>requestAnimationFrame(keep)).observe(st,{attributes:true,attributeFilter:['class']});
 new ResizeObserver(keep).observe(st);new ResizeObserver(keep).observe(qd);
 document.addEventListener('pointerup',()=>setTimeout(keep,60),true);
 keep();

 /* ---------- 2. Фон «Блокбенч»: плоский тёмный вьюпорт + пол с осями ---------- */
 const orig={g:fg.geometry,m:fg.material};let bb=null;
 function floor(){
  const h=32,pos=[],col=[],add=(x1,z1,x2,z2,c)=>{pos.push(x1,0,z1,x2,0,z2);col.push(...c,...c)};
  const fine=[.24,.27,.32],blk=[.36,.40,.48];
  for(let i=-h;i<=h;i++){if(!i)continue;const c=i%16===0?blk:fine;add(i,-h,i,h,c);add(-h,i,h,i,c)}
  add(-h,0,h,0,[.85,.28,.32]);add(0,-h,0,h,[.28,.48,.92]);
  const G=new THREE.BufferGeometry();
  G.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));G.setAttribute('color',new THREE.Float32BufferAttribute(col,3));
  return{g:G,m:new THREE.LineBasicMaterial({vertexColors:true,transparent:true,opacity:.95,depthWrite:false})};
 }
 const apply=()=>{
  const on=root.getAttribute('data-bg')==='blockbench';
  if(on){if(!bb)bb=floor();fg.geometry=bb.g;fg.material=bb.m}else{fg.geometry=orig.g;fg.material=orig.m}
  req();
 };
 new MutationObserver(apply).observe(root,{attributes:true,attributeFilter:['data-bg']});apply();
 /* GIF / видео / снимок получают тот же цвет фона */
 const b0=window.bgCol;window.bgCol=function(){return root.getAttribute('data-bg')==='blockbench'&&!cfg.bp?'#12151a':b0.apply(this,arguments)};
})();
