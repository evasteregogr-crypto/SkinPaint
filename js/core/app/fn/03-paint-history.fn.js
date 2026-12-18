/* 03-paint-history.fn — ФУНКЦИИ зоны (объявления). Грузятся ДО остальных файлов ядра (замена hoisting монолита). */
function pushU(){commit();done.clear();snap=X.getImageData(0,0,TW,TH)}
function commit(){if(!snap)return;const a=new Uint32Array(snap.data.buffer),b=new Uint32Array(X.getImageData(0,0,TW,TH).data.buffer),I=[],O=[],N=[];
 for(let i=0;i<TW*TH;i++)if(a[i]!==b[i]){I.push(i);O.push(a[i]);N.push(b[i])}snap=null;if(!I.length)return;hist.length=hp;hist.push({i:I,o:O,n:N,l:layers[al]});hp=hist.length;updHist()}
function applyH(h,k){if(h.l&&!layers.includes(h.l)){updHist();return}const cx=h.l?h.l.x:X,im=cx.getImageData(0,0,TW,TH),u=new Uint32Array(im.data.buffer);for(let j=0;j<h.i.length;j++)u[h.i[j]]=h[k][j];cx.putImageData(im,0,0);updHist();req()}
function updHist(){autoSave();$('un').style.opacity=hp?1:.4;$('rd').style.opacity=hp<hist.length?1:.4}
function setColor(h){color=h;bc=h;setInfo();$('c').value=h;renderVar();dispatchEvent(new Event('spcolorchange'))}
function mk(h,cls){const b=document.createElement('div');b.className='sw '+cls;b.style.background=h;b.onclick=()=>setColor(h);$('cols').appendChild(b)}
function renderCols(){const c=$('cols');c.querySelectorAll('.sw').forEach(n=>n.remove());
 $('ct0').classList.toggle('on',!ctab);$('ct1').classList.toggle('on',!!ctab);$('cdel').style.display=ctab&&savedP.length?'':'none';$('ct1').textContent=ctab&&savedP.length?savedP[Math.max(0,Math.min(csi,savedP.length-1))].n:'Сохранённые';
 let list,arr;
 if(ctab){csi=Math.max(0,Math.min(csi,savedP.length-1));arr=savedP.length?savedP[csi].c:null}
 else{recents.forEach(h=>mk(h,'rc'));arr=pals[pa].c}
 if(arr)arr.forEach(h=>mk(h,''));
 if(arr){const pl=document.createElement('div');pl.className='sw pl';pl.textContent='+';pl.title='Добавить текущий цвет';pl.onclick=()=>{if(arr.includes(color)){toast('Этот цвет уже есть');return}arr.push(color);ctab?saveSP():savePal();renderCols()};c.appendChild(pl)}}
function recent(){if(recents[0]===color)return;recents=[color].concat(recents.filter(h=>h!==color)).slice(0,8);renderCols()}
function px1(x,y){if(x<0||y<0||x>=TW||y>=TH)return;const k=y*TW+x;if(done.has(k))return;done.add(k);const T=TS[tool];if(tool==='pen'&&T.pat&&T.pat!=='s'&&!(T.pat==='c'?(x+y)%2===0:T.pat==='l'?y%2===0:x%2===0&&y%2===0))return;
 if(tool==='blur'){blurPx(x,y,T.amt)}else if(tool==='erase'){X.save();X.globalCompositeOperation='destination-out';X.globalAlpha=T.op/100;X.fillStyle='#000';X.fillRect(x,y,1,1);X.restore()}
 else if(tool==='noise'){const dl=(Math.random()*2-1)*2.55*T.amt;X.fillStyle=r2h(...h2r(color).map(v=>Math.max(0,Math.min(255,Math.round(v+dl)))));X.fillRect(x,y,1,1)}
 else if(tool==='light'){const im=X.getImageData(x,y,1,1),d=im.data;if(!d[3])return;const a=T.amt/100;if(T.mode==='contrast'){for(let j=0;j<3;j++)d[j]=Math.max(0,Math.min(255,Math.round(128+(d[j]-128)*(1+a*2))))}else{const c=shade(d[0],d[1],d[2],T.mode==='light',a,1,matAt(x,y,d[0],d[1],d[2]));d[0]=c[0];d[1]=c[1];d[2]=c[2]}X.putImageData(im,x,y)}
 else{X.save();X.globalAlpha=T.op/100;X.fillStyle=color;X.fillRect(x,y,1,1);X.restore()}}
function matAt(x,y,r,g,b){
 const mx=Math.max(r,g,b),mn=Math.min(r,g,b),dl=mx-mn,l=(mx+mn)/510,s=dl?dl/(255*(1-Math.abs(2*l-1))||1):0;let h=0;
 if(dl)h=(mx===r?((g-b)/dl+(g<b?6:0)):mx===g?(b-r)/dl+2:(r-g)/dl+4)*60;
 const skin=s>=.12&&s<=.92&&l>=.34&&l<=.94&&(h<=50||h>=345)&&!(h>38&&s>.62);
 let p=-1,ly=0;
 if(!mods.some(m=>m.id===curM)){const f=FT.find(t=>x>=t.r[0]&&x<t.r[2]&&y>=t.r[1]&&y<t.r[3]);if(f){p=f.p;ly=f.l}}
 if(p===0){if(ly)return'h';if(skin)return's';return s<.1&&l>.8?'n':'h'}
 if(s<.1)return'n';
 if(p<0)return skin?'s':'c';
 if(ly)return'c';
 return skin?'s':'c'}
function shade(r,g,b,up,a,k=1,m='n'){r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),dl=mx-mn;let l=(mx+mn)/2,h=0,s=0;
 if(dl){s=l>.5?dl/(2-mx-mn):dl/(mx+mn);h=(mx===r?((g-b)/dl+(g<b?6:0)):mx===g?(b-r)/dl+2:(r-g)/dl+4)*60}
 const P=MATP[m];
 if(!P||s<.06){const tg=up?55:250;h=tg;s=Math.min(.5,a*(up?.2:.3)*(m==='n'&&s<.06?1:0)+s);
  l=up?Math.min(.97,l+(1-l)*a*.7*k):Math.max(.03,l-Math.max(l*a*.65*k,a*.05))}
 else{const Q=up?P.u:P.d,w=Math.min(1,a*2),df=((Q.t-h+540)%360)-180;
  h=(h+df*Q.f*w+360)%360;
  s=Math.max(0,Math.min(1,up?s*(1+Q.s*a):s*(1+Q.s*a)+a*.04));
  l=up?Math.min(.97,l+Math.max((1-l)*a*Q.l*k,a*.03)):Math.max(.03,l-Math.max(l*a*Q.l*k,a*.05))}
 const q=l<.5?l*(1+s):l+s-l*s,p=2*l-q,hh=h/360,f=t=>{t=(t+1)%1;return t<1/6?p+(q-p)*6*t:t<.5?q:t<2/3?p+(q-p)*(2/3-t)*6:p};
 return [f(hh+1/3),f(hh),f(hh-1/3)].map(v=>Math.round(v*255))}
function brush(T){const s=T.size,o=(s-1)/2,ox=Math.floor(o),out=[];
 for(let i=0;i<s;i++)for(let j=0;j<s;j++){const dx=i-o,dy=j-o,h=Math.hypot(dx,dy);let ok=true;
  if(T.shape==='ci')ok=h<=s/2-.25;else if(T.shape==='di')ok=Math.abs(dx)+Math.abs(dy)<=s/2;else if(T.shape==='cr')ok=Math.abs(dx)<=.5||Math.abs(dy)<=.5;else if(T.shape==='sp')ok=h<=s/2&&(s<2||Math.random()<.4);
  if(ok)out.push([i-ox,j-ox])}return out}
function mpx(x,y){const e=FT.find(t=>x>=t.r[0]&&x<t.r[2]&&y>=t.r[1]&&y<t.r[3]);if(!e)return null;
 const f=e.f<2?1-e.f:e.f,t=FT.find(q=>q.p===PAIR[e.p]&&q.l===e.l&&q.f===f);return t?[t.r[0]+e.r[2]-1-x,t.r[1]+y-e.r[1]]:null}
function dot(x,y){brush(TS[tool]).forEach(([a,b])=>{const u=x+a,v=y+b;px1(u,v);if(mir){const m=mpx(u,v);if(m)px1(m[0],m[1])}})}
function fill(x,y){const r=rects.find(r=>x>=r[0]&&x<r[2]&&y>=r[1]&&y<r[3])||[0,0,TW,TH],im=X.getImageData(0,0,TW,TH),d=im.data,i0=(y*TW+x)*4,t=[d[i0],d[i0+1],d[i0+2],d[i0+3]],c=h2r(color),a=Math.max(.05,TS.fill.op/100),er=!!TS.fill.em,seen=new Uint8Array(TW*TH),st=[[x,y]];
 if(er&&!t[3])return;
 while(st.length){const [p,q]=st.pop();if(p<r[0]||q<r[1]||p>=r[2]||q>=r[3])continue;const k=q*TW+p;if(seen[k])continue;seen[k]=1;const i=k*4;
  if(d[i]!==t[0]||d[i+1]!==t[1]||d[i+2]!==t[2]||d[i+3]!==t[3])continue;
  if(er){d[i+3]=Math.round(d[i+3]*(1-a));if(!d[i+3]){d[i]=d[i+1]=d[i+2]=0}}
  else if(d[i+3]===0){d[i]=c[0];d[i+1]=c[1];d[i+2]=c[2];d[i+3]=Math.round(255*a)}else{for(let j=0;j<3;j++)d[i+j]=Math.round(d[i+j]*(1-a)+c[j]*a);d[i+3]=Math.round(d[i+3]+(255-d[i+3])*a)}
  st.push([p+1,q],[p-1,q],[p,q+1],[p,q-1])}
 X.putImageData(im,0,0)}
function act(x,y,first){x=Math.max(0,Math.min(TW-1,x));y=Math.max(0,Math.min(TH-1,y));hl=rects.find(r=>x>=r[0]&&x<r[2]&&y>=r[1]&&y<r[3])||null;setInfo(x,y);
 if(tool==='pen'||tool==='erase'||tool==='noise'||tool==='light'||tool==='blur')dot(x,y);
 else if(first&&tool==='fill'){fill(x,y);if(mir){const m=mpx(x,y);if(m)fill(m[0],m[1])}recent()}
 else if(first&&tool==='wand'){wandAt(x,y)}else if(first&&tool==='bevel'){bevelAt(x,y)}else if(first&&tool==='stamp'){stampAt(x,y)}else if(first&&tool==='pick'){const p=(comp(),XC.getImageData(x,y,1,1)).data;if(p[3]){setColor(r2h(p[0],p[1],p[2]));pickBackQ=true}}
 req()}
