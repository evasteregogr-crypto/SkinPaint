/* == from 37-fix3-js == */
try{
(function f3(){
 const g=id=>document.getElementById(id),m=g('b5m'),box=g('pv2'),o=g('pv2open'),c=g('pv2close');
 if(!m||!box||!o||!c||!g('s3G'))return setTimeout(f3,300);
 if(window.__f3)return;window.__f3=1;
 const b=document.createElement('button');b.className='b';b.type='button';b.id='s4P';b.title='3D-превью под 2D-холстом';
 b.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/></svg><span>3D-превью</span>';
 const on=()=>box.style.display==='block';
 b.onclick=()=>{if(on())c.click();else{o.click();if(g('t3')&&g('t3').classList.contains('on')&&window.toast)toast('3D-превью появится в режиме 2D')}};
 m.appendChild(b);setInterval(()=>b.classList.toggle('on',on()),500);
})();
}catch(e){console.error("37-fix3-js.js",e)}

/* == from 38-qc-js == */
try{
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
}catch(e){console.error("38-qc-js.js",e)}
