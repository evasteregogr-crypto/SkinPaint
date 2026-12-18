/* == from 05-fx-init == */
try{
(function fxInit(){try{act;X;FT;mpx;pushU;commit;req;toast;matAt;shade;rgb2hsl;hsl2rgb;flat;pals;savePal;renderCols;h2r;r2h;mods}catch(e){return setTimeout(fxInit,300)}
let fx=null;const rc=(x,y)=>FT.find(t=>x>=t.r[0]&&x<t.r[2]&&y>=t.r[1]&&y<t.r[3]);
const ANB=['.dd..dd.','.ll..ll.','.ll..ll.','.l.dd.l.','.dddddd.','dl.dl..d','.ddddd..','dl.dl..d','.ddddd..','dl.dl..d','.d.d..d.','..d..d..'],
 ANK=['..d..d..','.ll.dll.','.ll.dll.','.dd.d.dd','.l..d.l.','d...d..d','.l..d.l.','d...d..d','....d...','....d...','..d.d.d.','........'],
 ANA=['ll..','lll.','..d.','.l.d','.l.d','.dd.','.l.d','.l.d','.l.d','..d.','....','....'],
 ANL=['.l.d','.l.d','.l.d','.l.d','.l..','.l.d','.l..','.dd.','.l.d','.l.d','..d.','.d..'];
function anat(f){if(f.l||f.f<4||f.p<1)return null;const b=f.f===5;
 if(f.p===1)return{r:b?ANK:ANB,w:8,m:false};return{r:f.p<4?ANA:ANL,w:4,m:b}}
function autoShade(x,y){const im=X.getImageData(0,0,TW,TH),d=im.data,i0=(y*TW+x)*4;if(!d[i0+3]){toast('Здесь пусто');return}
 const m0=matAt(x,y,d[i0],d[i0+1],d[i0+2]),h0=rgb2hsl(d[i0],d[i0+1],d[i0+2])[0],n0=m0==='n',mk=new Uint8Array(TW*TH),al=(u,v)=>u>=0&&v>=0&&u<TW&&v<TH&&d[(v*TW+u)*4+3]>0;
 FT.forEach(f=>{const r=f.r.map(Math.round);for(let v=r[1];v<r[3];v++)for(let u=r[0];u<r[2];u++){const i=(v*TW+u)*4;if(!d[i+3]||matAt(u,v,d[i],d[i+1],d[i+2])!==m0)continue;
  if(!n0){const dh=Math.abs(rgb2hsl(d[i],d[i+1],d[i+2])[0]-h0);if(Math.min(dh,360-dh)>40)continue}mk[v*TW+u]=1}});
 const px=[],an=[],cu=!mods.some(m=>m.id===curM);
 FT.forEach(f=>{const[x0,y0,x1,y1]=f.r.map(Math.round),w=x1-x0,h=y1-y0,o=FT.find(t=>t.p===f.p&&t.l===1&&t.f===f.f);
  for(let v=y0;v<y1;v++)for(let u=x0;u<x1;u++){if(!mk[v*TW+u])continue;const tx=(u-x0+.5)/w,ty=(v-y0+.5)/h;let l;
   if(f.f===2)l=1;else if(f.f===3)l=-2;else if(f.f===5)l=-1;else if(f.f===0)l=ty>=.8?-2:-1;else if(f.f===1)l=ty<.2?1:ty>=.8?-1:0;
   else{l=tx<.28?1:tx>=.72?-1:0;if(ty<.18&&tx<.72)l=1;if(ty>=.8)l=l<0?-2:-1}
   if(m0==='s'&&f.f===4&&f.l===0){let sh=v>y0&&!mk[(v-1)*TW+u]&&al(u,v-1)&&matAt(u,v-1,d[((v-1)*TW+u)*4],d[((v-1)*TW+u)*4+1],d[((v-1)*TW+u)*4+2])==='h';
    if(o&&!sh){const ox=Math.round(o.r[0])+u-x0,oy=Math.round(o.r[1])+v-y0;sh=al(ox,oy-1)&&!al(ox,oy)}
    if(sh)l=Math.min(l,-1)}
   const ix=(v*TW+u)*4;if(l)px.push([ix,l]);
   if(m0==='s'&&cu){const P=anat(f);if(P){const cc=Math.min(P.w-1,Math.floor(tx*P.w)),rr=Math.min(11,Math.floor(ty*12)),ch=P.r[rr][P.m?P.w-1-cc:cc];if(ch!=='.')an.push([ix,ch])}
    const hs=((u*73856093)^(v*19349663))>>>0;if(hs%7===0)an.push([ix,'n']);else if(hs%7===1)an.push([ix,'m'])}}});
 px.forEach(([i,l])=>{const c=shade(d[i],d[i+1],d[i+2],l>0,l>0?.12:l===-1?.14:.26,1,m0);d[i]=c[0];d[i+1]=c[1];d[i+2]=c[2]});
 an.forEach(([i,ch])=>{const up=ch==='l'||ch==='n',c=shade(d[i],d[i+1],d[i+2],up,ch==='l'?.07:ch==='d'?.1:.03,1,m0);d[i]=c[0];d[i+1]=c[1];d[i+2]=c[2]});
 X.putImageData(im,0,0);toast('Тени и свет наложены ('+px.length+' пикс.). Отмена — стрелка назад')}
function matFill(x,y){const im=X.getImageData(0,0,TW,TH),d=im.data,i0=(y*TW+x)*4;if(!d[i0+3]){toast('Здесь пусто');return}
 const m0=matAt(x,y,d[i0],d[i0+1],d[i0+2]),h0=rgb2hsl(d[i0],d[i0+1],d[i0+2])[0],n0=m0==='n',tc=rgb2hsl(...h2r(color)),idx=[];let sl=0;
 for(let v=0;v<TH;v++)for(let u=0;u<TW;u++){const i=(v*TW+u)*4;if(!d[i+3]||matAt(u,v,d[i],d[i+1],d[i+2])!==m0)continue;
  const hs=rgb2hsl(d[i],d[i+1],d[i+2]),dh=Math.abs(hs[0]-h0);if(!n0&&Math.min(dh,360-dh)>40)continue;idx.push([i,hs[2]]);sl+=hs[2]}
 if(!idx.length)return;const ml=sl/idx.length;
 idx.forEach(([i,l])=>{const c=hsl2rgb(tc[0],tc[1],Math.max(.03,Math.min(.97,tc[2]+(l-ml))));d[i]=c[0];d[i+1]=c[1];d[i+2]=c[2]});
 X.putImageData(im,0,0);toast('Перекрашено пикселей: '+idx.length)}
function mirrorCopy(src){if(mods.some(m=>m.id===curM)||!FT.length){toast('Только для обычных скинов');return}pushU();
 const im=X.getImageData(0,0,TW,TH),d=im.data;
 FT.forEach(f=>{if(!src.includes(f.p))return;const r=f.r.map(Math.round);for(let v=r[1];v<r[3];v++)for(let u=r[0];u<r[2];u++){const m=mpx(u,v);if(!m)continue;const a=(v*TW+u)*4,b=(m[1]*TW+m[0])*4;for(let k=0;k<4;k++)d[b+k]=d[a+k]}});
 X.putImageData(im,0,0);commit();req();toast('Скопировано с зеркалом')}
function ramp(){const c=h2r(color),m=matAt(-1,-1,...c),o=[shade(...c,false,.5,1,m),shade(...c,false,.25,1,m),c,shade(...c,true,.25,1,m),shade(...c,true,.5,1,m)].map(a=>r2h(...a)),arr=pals[pa].c;
 o.forEach(h=>{if(!arr.includes(h))arr.push(h)});savePal();renderCols();toast('Рампа из 5 цветов добавлена в палитру')}
function share(){flat().toBlob(async b=>{const f=new File([b],'skin.png',{type:'image/png'});try{if(navigator.canShare&&navigator.canShare({files:[f]}))await navigator.share({files:[f],title:'Мой скин'});else $('dl').click()}catch(e){}})}
const A0=act;window.act=function(x,y,first){if(fx){if(first){const k=fx;fx=null;mark();try{pushU();k==='shade'?autoShade(Math.floor(x),Math.floor(y)):matFill(Math.floor(x),Math.floor(y));commit();req()}catch(e){}}return}return A0.apply(this,arguments)};
const B=document.createElement('button');B.id='fxb';B.className='b ic';B.title='Фишки';B.setAttribute('aria-label','Фишки');B.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1.1 5.8L12 16.8 6.7 19.6l1.1-5.8-4.3-4.1 5.9-.8z"/></svg>';
const P=document.createElement('div');P.id='fxp';
const L=[['Автотени: тап по части модели',()=>arm('shade')],['Заливка материала: тап по цвету',()=>arm('mat')],['Рампа цвета → в палитру',ramp],['Копия: правая → левая',()=>mirrorCopy([2,4])],['Копия: левая → правая',()=>mirrorCopy([3,5])],['Поделиться скином',share],['Тайм-лапс (видео)',()=>FX2.tl2()],['До/после: запомнить «до»',()=>FX2.mem()],['До/после: сравнить',()=>FX2.ba()],['Подсказки по анатомии',()=>FX2.an()],['Автокопия на устройство',()=>FX2.bk()],['Восстановить из копии',()=>FX2.rs()],['Фон',()=>FX2.bg()],['Язык: русский / English',()=>FX2.lg()]],bt={};
L.forEach(([n,f],i)=>{const b=document.createElement('button');b.className='b';b.textContent=n;b.onclick=()=>{f();if(i>1||fx)P.style.display='none'};P.appendChild(b);bt[i]=b});
function mark(){bt[0].classList.toggle('on',fx==='shade');bt[1].classList.toggle('on',fx==='mat')}
function arm(k){fx=fx===k?null:k;mark();if(fx){const p=document.querySelector('[data-t=pen]');p&&p.click();toast(k==='shade'?'Тапни по части модели':'Тапни по цвету, который перекрасить');P.style.display='none'}}
B.onclick=()=>{P.style.display=P.style.display==='flex'?'none':'flex'};document.body.append(P);($('fxbtn')||$('st')).before(B)})();
}catch(e){console.error("05-fx-init.js",e)}
