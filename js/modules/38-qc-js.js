
(function qc(){
 const g=id=>document.getElementById(id),qd=g('qd'),st=g('stage'),h=g('qh');
 if(!qd||!st||!h)return setTimeout(qc,300);
 if(window.__qc)return;window.__qc=1;
 /* один раз: убрать старую сохранённую позицию, панель встаёт по центру снизу */
 try{if(localStorage.getItem('sp_qdc1')!=='1'){localStorage.setItem('sp_qdc1','1');localStorage.removeItem('qdpos');qd.style.left=qd.style.top=qd.style.right=qd.style.bottom=''}}catch(e){}
 /* после перетаскивания: если отпустили у середины — встать ровно по центру (а не прыгать к краю) */
 let drag=false,near=false;
 h.addEventListener('pointerdown',()=>{drag=true});
 addEventListener('pointerup',()=>{
  if(!drag)return;drag=false;
  const R=st.getBoundingClientRect(),q=qd.getBoundingClientRect();
  near=Math.abs((q.left+q.width/2)-(R.left+R.width/2))<R.width*.22;
  setTimeout(()=>{
   if(!near)return;
   const Rn=st.getBoundingClientRect(),w=qd.offsetWidth,t=parseFloat(qd.style.top)||0,l=Math.round((Rn.width-w)/2);
   qd.style.left=l+'px';
   try{localStorage.setItem('qdpos',JSON.stringify({x:l/Rn.width,y:t/Rn.height}))}catch(e){}
  },30);
 },true);
})();
