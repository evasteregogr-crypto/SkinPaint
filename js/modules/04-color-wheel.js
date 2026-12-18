
(function(){
const hsv2rgb=(h,s,v)=>{const f=n=>{const k=(n+h/60)%6;return v-v*s*Math.max(0,Math.min(k,4-k,1))};return[f(5),f(3),f(1)].map(x=>Math.round(x*255))};
const rgb2hsv=(r,g,b)=>{r/=255;g/=255;b/=255;const m=Math.max(r,g,b),n=Math.min(r,g,b),d=m-n;let h=0;if(d)h=(m===r?((g-b)/d+(g<b?6:0)):m===g?(b-r)/d+2:(r-g)/d+4)*60;return[h,m?d/m:0,m]};
const hex=(r,g,b)=>'#'+[r,g,b].map(v=>v.toString(16).padStart(2,'0')).join('');
const p2r=v=>[1,3,5].map(i=>parseInt(v.substr(i,2),16));
const mix=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t));
const SZ=260,C=130,R=125,R0=98,HF=62;
const SLD=[['h','Оттенок',360],['s','Насыщенность',100],['v','Яркость',100],['r','Красный',255],['g','Зелёный',255],['b','Синий',255]];
const HUE='linear-gradient(90deg,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00)';
let RC=[];try{RC=JSON.parse(localStorage.getItem('sp_cwr')||'[]')}catch(e){}
let ov,cv,cx,ring,hi,pn,po,hv,tg=null,H=0,S=1,V=1,mode=null,dpr=1,tab='w';const sd={},ss={},tb={},sc={};
function build(){
 ov=document.createElement('div');ov.id='cwo';ov.className='md';
 ov.innerHTML='<div class="pc"><b>Цвет</b><div class="cwt"><button class="b on" type="button" data-t="w">Колесо</button><button class="b" type="button" data-t="s">Ползунки</button><button class="b" type="button" data-t="h">Гармонии</button></div>'+
 '<div class="cwb"><div data-s="w"><canvas></canvas></div><div data-s="s">'+SLD.map(([k,n,m])=>'<div class="cwr"><em>'+n+'</em><input type="range" min="0" max="'+m+'" step="1" data-k="'+k+'"><span></span></div>').join('')+'</div><div data-s="h" class="cwg"></div></div>'+
 '<div class="cr"><div class="pv"><i></i><i></i></div><input class="fi" type="text" maxlength="7" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="b on" type="button" data-x="1">Готово</button></div></div>';
 document.body.appendChild(ov);
 cv=ov.querySelector('canvas');hi=ov.querySelector('.fi');[po,pn]=ov.querySelectorAll('.pv i');hv=ov.querySelector('[data-s=h]');
 ov.querySelectorAll('.cwt .b').forEach(b=>{tb[b.dataset.t]=b;b.onclick=()=>showTab(b.dataset.t)});
 ov.querySelectorAll('.cwb>div').forEach(d=>sc[d.dataset.s]=d);
 ov.querySelectorAll('input[type=range]').forEach(i=>{sd[i.dataset.k]=i;ss[i.dataset.k]=i.nextElementSibling;
  i.addEventListener('input',()=>{const k=i.dataset.k,v=+i.value;
   if(k==='h')H=v;else if(k==='s')S=v/100;else if(k==='v')V=v/100;
   else{const c=hsv2rgb(H,S,V);c['rgb'.indexOf(k)]=v;setRgb(c,false)}
   commit(false,k)})});
 hv.addEventListener('click',e=>{const b=e.target.closest('.cws');if(b){setRgb(p2r(b.dataset.c),false);commit()}});
 dpr=Math.min(3,window.devicePixelRatio||1);cv.width=cv.height=Math.round(SZ*dpr);cx=cv.getContext('2d');
 ring=document.createElement('canvas');ring.width=ring.height=cv.width;
 {const g=ring.getContext('2d'),D=ring.width,k=D/SZ,im=g.createImageData(D,D),p=im.data;
  for(let y=0;y<D;y++)for(let x=0;x<D;x++){const dx=(x+.5)/k-C,dy=(y+.5)/k-C,d=Math.hypot(dx,dy),a=Math.max(0,Math.min(1,d-(R0-.5),R+.5-d));if(!a)continue;
   const c=hsv2rgb((Math.atan2(dy,dx)*180/Math.PI+360)%360,1,1),i=(y*D+x)*4;p[i]=c[0];p[i+1]=c[1];p[i+2]=c[2];p[i+3]=Math.round(a*255)}
  g.putImageData(im,0,0)}
 const pt=e=>{const r=cv.getBoundingClientRect(),k=SZ/r.width;return[(e.clientX-r.left)*k-C,(e.clientY-r.top)*k-C]};
 const upd=e=>{const[dx,dy]=pt(e);if(mode==='h')H=(Math.atan2(dy,dx)*180/Math.PI+360)%360;else{S=Math.max(0,Math.min(1,(dx+HF)/(2*HF)));V=1-Math.max(0,Math.min(1,(dy+HF)/(2*HF)))}commit()};
 cv.addEventListener('pointerdown',e=>{const[dx,dy]=pt(e),d=Math.hypot(dx,dy);
  if(d>=R0-8&&d<=R+12)mode='h';else if(Math.abs(dx)<=HF+12&&Math.abs(dy)<=HF+12)mode='sv';else return;
  cv.setPointerCapture(e.pointerId);e.preventDefault();upd(e)});
 cv.addEventListener('pointermove',e=>{if(mode)upd(e)});
 const end=()=>{mode=null};cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
 hi.addEventListener('input',()=>{let v=hi.value.trim();if(v[0]!=='#')v='#'+v;if(/^#[0-9a-f]{6}$/i.test(v)){setRgb(p2r(v),false);commit(true)}});
 ov.querySelector('[data-x]').onclick=close;
}
function setRgb(c,x){const[h,s,v]=rgb2hsv(...c);if(s>.001&&v>.001)H=h;S=s;V=v}
function showTab(t){tab=t;for(const k in sc){sc[k].style.display=k===t?(k==='s'?'flex':k==='w'?'flex':'flex'):'none';tb[k].classList.toggle('on',k===t)}render()}
function draw(){
 const D=cv.width,k=D/SZ;cx.clearRect(0,0,D,D);cx.drawImage(ring,0,0);
 const x0=Math.round((C-HF)*k),n=Math.round(2*HF*k),im=cx.createImageData(n,n),p=im.data;
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const c=hsv2rgb(H,x/(n-1),1-y/(n-1)),i=(y*n+x)*4;p[i]=c[0];p[i+1]=c[1];p[i+2]=c[2];p[i+3]=255}
 cx.putImageData(im,x0,x0);
 cx.save();cx.scale(k,k);
 const mk=(x,y,c)=>{cx.beginPath();cx.arc(x,y,9,0,7);cx.fillStyle=hex(...c);cx.fill();cx.lineWidth=3;cx.strokeStyle='#fff';cx.stroke();cx.beginPath();cx.arc(x,y,10.5,0,7);cx.lineWidth=1;cx.strokeStyle='rgba(0,0,0,.55)';cx.stroke()};
 const a=H*Math.PI/180,m=(R0+R)/2;mk(C+Math.cos(a)*m,C+Math.sin(a)*m,hsv2rgb(H,1,1));
 mk(C-HF+S*2*HF,C-HF+(1-V)*2*HF,hsv2rgb(H,S,V));cx.restore()}
function sliders(skip){
 const c=hsv2rgb(H,S,V),val={h:Math.round(H)%361,s:Math.round(S*100),v:Math.round(V*100),r:c[0],g:c[1],b:c[2]},rgb=(a)=>'rgb('+a.join(',')+')',g2=(a,b)=>'linear-gradient(90deg,'+rgb(a)+','+rgb(b)+')';
 for(const k in val){if(k!==skip)sd[k].value=val[k];ss[k].textContent=val[k]}
 sd.h.style.background=HUE;sd.s.style.background=g2(hsv2rgb(H,0,V),hsv2rgb(H,1,V));sd.v.style.background=g2([0,0,0],hsv2rgb(H,S,1));
 sd.r.style.background=g2([0,c[1],c[2]],[255,c[1],c[2]]);sd.g.style.background=g2([c[0],0,c[2]],[c[0],255,c[2]]);sd.b.style.background=g2([c[0],c[1],0],[c[0],c[1],255])}
function harm(){
 const c=hsv2rgb(H,S,V),cur=hex(...c),rot=d=>hsv2rgb((H+d+360)%360,S,V),W=[255,255,255],K=[0,0,0],G=[128,128,128];
 const rows=[...(RC.length?[['Недавние',RC.map(p2r)]]:[]),['Дополнительный',[c,rot(180)]],['Аналогичные',[rot(-30),c,rot(30)]],['Триада',[c,rot(120),rot(240)]],['Разделённый дополнительный',[c,rot(150),rot(210)]],['Квадрат',[c,rot(90),rot(180),rot(270)]],
  ['Светлее и темнее',[mix(c,W,.6),mix(c,W,.4),mix(c,W,.2),c,mix(c,K,.2),mix(c,K,.4),mix(c,K,.6)]],['Приглушённые',[c,mix(c,G,.25),mix(c,G,.5),mix(c,G,.75)]]];
 hv.innerHTML=rows.map(([n,a])=>'<div><div class="cwl">'+n+'</div><div class="cwk">'+a.map(x=>{const h=hex(...x);return'<button type="button" class="cws'+(h===cur?' cur':'')+'" data-c="'+h+'" style="background:'+h+'" aria-label="'+h+'"></button>'}).join('')+'</div></div>').join('')}
function render(skip){if(tab==='w')draw();else if(tab==='s')sliders(skip);else harm()}
function commit(fromHex,skip){
 const h=hex(...hsv2rgb(H,S,V));pn.style.background=h;if(!fromHex)hi.value=h;render(skip);
 if(tg){tg.value=h;tg.dispatchEvent(new Event('input',{bubbles:true}))}}
function open(t){
 if(!ov)build();tg=t;const v=/^#[0-9a-f]{6}$/i.test(t.value)?t.value:'#000000';
 setRgb(p2r(v),false);po.style.background=pn.style.background=v;hi.value=v;ov.style.display='flex';showTab(tab)}
function close(){if(tg){const h=hex(...hsv2rgb(H,S,V));RC=[h].concat(RC.filter(x=>x!==h)).slice(0,10);try{localStorage.setItem('sp_cwr',JSON.stringify(RC))}catch(e){}}if(tg)tg.dispatchEvent(new Event('change',{bubbles:true}));tg=null;ov.style.display='none'}
document.addEventListener('click',e=>{if(ov&&ov.style.display==='flex')return;
 const el=document.elementFromPoint(e.clientX,e.clientY);if(!el)return;
 for(const t of document.querySelectorAll('input[type=color]')){if(!t.getClientRects().length)continue;const r=t.getBoundingClientRect();
  if(e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom&&t.parentElement&&t.parentElement.contains(el)){e.preventDefault();e.stopPropagation();if(window.__cpOpen)window.__cpOpen(t);else open(t);return}}},true);
})();
