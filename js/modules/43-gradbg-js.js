
(function gb(){
 try{gradCols;toast;req;applyCfg;$('gp');$('stage')}catch(e){return setTimeout(gb,300)}
 if(window.__gb)return;window.__gb=1;
 const st=$('stage'),LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){return null}};
 let D=null;try{D=JSON.parse(LS('sp_gbg')||'null')}catch(e){}
 const DIRS=[['b','Сверху вниз',180],['t','Снизу вверх',0],['r','Слева направо',90],['l','Справа налево',270],['d1','Диагональ ↘',135],['d2','Диагональ ↗',45],['d3','Диагональ ↙',225],['d4','Диагональ ↖',315],['rad','Круг от центра'],['radi','Круг к центру'],['con','Конус']];
 const getK=d=>DIRS.find(x=>x[0]===(d.dir||'b'))||DIRS[0];
 const stops=d=>{const c=d.c.slice();if(d.dir==='radi')c.reverse();const n=c.length,o=[];if(d.m==='step')c.forEach((h,i)=>o.push([h,i/n],[h,(i+1)/n]));else c.forEach((h,i)=>o.push([h,n>1?i/(n-1):0]));return o};
 const css=d=>{const s=stops(d).map(([h,p])=>h+' '+(p*100)+'%').join(','),k=getK(d)[0];if(k==='rad'||k==='radi')return 'radial-gradient(circle farthest-corner at 50% 50%,'+s+')';if(k==='con')return 'conic-gradient(from 0deg at 50% 50%,'+s+')';return 'linear-gradient('+getK(d)[2]+'deg,'+s+')'};
 const mkG=(g,w,h,d)=>{const k=getK(d);let l;
  if(k[0]==='rad'||k[0]==='radi')l=g.createRadialGradient(w/2,h/2,0,w/2,h/2,Math.hypot(w,h)/2);
  else if(k[0]==='con'&&g.createConicGradient)l=g.createConicGradient(-Math.PI/2,w/2,h/2);
  else{const a=(k[2]==null?180:k[2])*Math.PI/180,vx=Math.sin(a),vy=-Math.cos(a),L=Math.abs(w*vx)+Math.abs(h*vy);l=g.createLinearGradient(w/2-vx*L/2,h/2-vy*L/2,w/2+vx*L/2,h/2+vy*L/2)}
  stops(d).forEach(([c,p])=>l.addColorStop(Math.max(0,Math.min(1,p)),c));return l};
 const ap=()=>{if(D)st.style.setProperty('background',css(D),'important');$('gbgM').textContent=(D&&D.m==='step')?'Полосами':'Плавно';req()};
 const a0=window.applyCfg;window.applyCfg=function(){a0.apply(this,arguments);if(D)ap()};
 let mode=D&&D.m||'smooth',dir=D&&D.dir||'b';
 const set=()=>{D={c:gradCols(),m:mode,dir};LS('sp_gbg',JSON.stringify(D));ap()};
 $('gbgA').onclick=()=>{set();toast('Фон создан из градиента');const b=document.querySelector('#mn [data-a=close]');if(b)b.click()};
 {const r=document.createElement('div'),sl=document.createElement('select');r.className='r';sl.className='b';sl.id='gbgD';sl.title='Направление градиента';sl.style.cssText='flex:1;min-width:0;width:100%';
 DIRS.forEach(([v,n])=>sl.add(new Option(n,v)));sl.value=dir;sl.onchange=()=>{dir=sl.value;set()};r.appendChild(sl);$('gbgA').parentNode.before(r)}
 $('gbgM').onclick=()=>{mode=mode==='step'?'smooth':'step';$('gbgM').textContent=mode==='step'?'Полосами':'Плавно';if(D)set()};
 $('gbgX').onclick=()=>{D=null;LS('sp_gbg',null);st.style.removeProperty('background');applyCfg();toast('Фон убран')};
 (function dbg(n){const f=window.drawBG;if(!f){if(n<60)setTimeout(()=>dbg(n+1),300);return}
  window.drawBG=function(g,w,h){if(D){g.fillStyle=mkG(g,w,h,D);g.fillRect(0,0,w,h);return}return f.apply(this,arguments)}})(0);
 ap();
})();
