/* 10-fx-dialogs — состояние, данные и код, выполняемый при загрузке (в исходном порядке). Функции зоны — в app/fn/10-fx-dialogs.fn.js */
// Эффекты слоя в стиле ibis Paint: нижняя панель с категориями и миниатюрами, живой предпросмотр на модели,
// применение «к этому слою» или «новым слоем». Все эффекты считаются попиксельно (работает и на iPhone без ctx.filter).
//FXLIB-START
const FXLIB=(function(){
 const clamp=(v,a,b)=>v<a?a:v>b?b:v,lum=(r,g,b)=>.2126*r+.7152*g+.0722*b;
 const hx=h=>/^#[0-9a-f]{6}$/i.test(h||'')?[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]:[75,140,255];
 const each=(im,f)=>{const d=im.data;for(let i=0;i<d.length;i+=4){if(!d[i+3])continue;const o=f(d[i],d[i+1],d[i+2],i);d[i]=o[0];d[i+1]=o[1];d[i+2]=o[2]}return im};
 const blurP=(im,r)=>{const w=im.width,h=im.height,n=w*h,d=im.data;let P=new Float32Array(n*4),T=new Float32Array(n*4);
  for(let i=0;i<n;i++){const a=d[i*4+3]/255;P[i*4]=d[i*4]*a;P[i*4+1]=d[i*4+1]*a;P[i*4+2]=d[i*4+2]*a;P[i*4+3]=d[i*4+3]}
  const k=2*r+1;
  for(let pass=0;pass<2;pass++){
   for(let y=0;y<h;y++)for(let c=0;c<4;c++){let s=0;for(let x=-r;x<=r;x++)s+=P[(y*w+clamp(x,0,w-1))*4+c];for(let x=0;x<w;x++){T[(y*w+x)*4+c]=s/k;s+=P[(y*w+clamp(x+r+1,0,w-1))*4+c]-P[(y*w+clamp(x-r,0,w-1))*4+c]}}
   for(let x=0;x<w;x++)for(let c=0;c<4;c++){let s=0;for(let y=-r;y<=r;y++)s+=T[(clamp(y,0,h-1)*w+x)*4+c];for(let y=0;y<h;y++){P[(y*w+x)*4+c]=s/k;s+=T[(clamp(y+r+1,0,h-1)*w+x)*4+c]-T[(clamp(y-r,0,h-1)*w+x)*4+c]}}
  }
  return P};
 const fromP=(im,P)=>{const d=im.data,n=im.width*im.height;for(let i=0;i<n;i++){const a=clamp(P[i*4+3],0,255);if(a<.5){d[i*4]=d[i*4+1]=d[i*4+2]=d[i*4+3]=0;continue}const k=255/a;d[i*4]=clamp(P[i*4]*k,0,255);d[i*4+1]=clamp(P[i*4+1]*k,0,255);d[i*4+2]=clamp(P[i*4+2]*k,0,255);d[i*4+3]=Math.round(a)}return im};
 const rng=seed=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 const E=[
  {id:'mono',n:'Моноцвет',cat:'c',lbl:'Сила',min:0,max:100,def:100,u:'%',tint:1,fn:(im,v,t)=>{const a=v/100,T=hx(t);return each(im,(r,g,b)=>{const k=lum(r,g,b)/255;return[r*(1-a)+T[0]*k*a,g*(1-a)+T[1]*k*a,b*(1-a)+T[2]*k*a]})}},
  {id:'gray',n:'Ч/б',cat:'c',lbl:'Сила',min:0,max:100,def:100,u:'%',fn:(im,v)=>{const a=v/100;return each(im,(r,g,b)=>{const l=lum(r,g,b);return[r+(l-r)*a,g+(l-g)*a,b+(l-b)*a]})}},
  {id:'saturate',n:'Насыщенность',cat:'c',lbl:'Насыщ.',min:-100,max:100,def:60,u:'s',fn:(im,v)=>{const a=v/100,k=1+a*(a<0?1:2);return each(im,(r,g,b)=>{const l=lum(r,g,b);return[l+(r-l)*k,l+(g-l)*k,l+(b-l)*k]})}},
  {id:'brightness',n:'Яркость',cat:'c',lbl:'Яркость',min:-100,max:100,def:30,u:'s',fn:(im,v)=>{const k=1+v/100;return each(im,(r,g,b)=>[r*k,g*k,b*k])}},
  {id:'contrast',n:'Контраст',cat:'c',lbl:'Контраст',min:-100,max:100,def:40,u:'s',fn:(im,v)=>{const k=1+v/100;return each(im,(r,g,b)=>[(r-128)*k+128,(g-128)*k+128,(b-128)*k+128])}},
  {id:'hue',n:'Оттенок',cat:'c',lbl:'Сдвиг',min:-180,max:180,def:90,u:'°',fn:(im,v)=>{const c=Math.cos(v*Math.PI/180),s=Math.sin(v*Math.PI/180),m=[.213+c*.787-s*.213,.715-c*.715-s*.715,.072-c*.072+s*.928,.213-c*.213+s*.143,.715+c*.285+s*.14,.072-c*.072-s*.283,.213-c*.213-s*.787,.715-c*.715+s*.715,.072+c*.928+s*.072];return each(im,(r,g,b)=>[r*m[0]+g*m[1]+b*m[2],r*m[3]+g*m[4]+b*m[5],r*m[6]+g*m[7]+b*m[8]])}},
  {id:'temp',n:'Температура',cat:'c',lbl:'Тепло',min:-100,max:100,def:40,u:'s',fn:(im,v)=>{const a=v/100;return each(im,(r,g,b)=>[r+a*40,g+a*6,b-a*40])}},
  {id:'sepia',n:'Сепия',cat:'c',lbl:'Сила',min:0,max:100,def:100,u:'%',fn:(im,v)=>{const a=v/100;return each(im,(r,g,b)=>[r+(r*.393+g*.769+b*.189-r)*a,g+(r*.349+g*.686+b*.168-g)*a,b+(r*.272+g*.534+b*.131-b)*a])}},
  {id:'invert',n:'Инверсия',cat:'c',lbl:'Сила',min:0,max:100,def:100,u:'%',fn:(im,v)=>{const a=v/100;return each(im,(r,g,b)=>[r*(1-a)+(255-r)*a,g*(1-a)+(255-g)*a,b*(1-a)+(255-b)*a])}},
  {id:'poster',n:'Постеризация',cat:'c',lbl:'Уровни',min:2,max:12,def:4,u:'',fn:(im,v)=>{const st=255/(Math.max(2,Math.round(v))-1);return each(im,(r,g,b)=>[Math.round(r/st)*st,Math.round(g/st)*st,Math.round(b/st)*st])}},
  {id:'blur',n:'Размытие',cat:'b',lbl:'Радиус',min:0,max:4,def:1,u:'px',fn:(im,v)=>{const r=Math.round(v);return r>0?fromP(im,blurP(im,r)):im}},
  {id:'glow',n:'Свечение',cat:'b',lbl:'Сила',min:0,max:100,def:60,u:'%',fn:(im,v)=>{const a=v/100,d=im.data,n=im.width*im.height,B=blurP(im,2),P=new Float32Array(n*4);
    for(let i=0;i<n;i++){const al=d[i*4+3]/255;P[i*4]=Math.min(255,d[i*4]*al+B[i*4]*a);P[i*4+1]=Math.min(255,d[i*4+1]*al+B[i*4+1]*a);P[i*4+2]=Math.min(255,d[i*4+2]*al+B[i*4+2]*a);P[i*4+3]=Math.min(255,d[i*4+3]+B[i*4+3]*a)}
    return fromP(im,P)}},
  {id:'grain',n:'Зерно',cat:'s',lbl:'Сила',min:0,max:100,def:40,u:'%',fn:(im,v)=>{const a=v/100*70,R=rng(1234);return each(im,(r,g,b)=>{const n=(R()-.5)*2*a;return[r+n,g+n,b+n]})}},
  {id:'outline',n:'Обводка',cat:'s',lbl:'Сила',min:0,max:100,def:70,u:'%',fn:(im,v)=>{const a=v/100*.65,w=im.width,h=im.height,d=im.data,A=new Uint8Array(w*h);for(let i=0;i<w*h;i++)A[i]=d[i*4+3]?1:0;
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(!A[i])continue;if(x===0||y===0||x===w-1||y===h-1||!A[i-1]||!A[i+1]||!A[i-w]||!A[i+w]){const k=1-a;d[i*4]*=k;d[i*4+1]*=k;d[i*4+2]*=k}}
    return im}}
 ];
 const run=(e,src,v,t)=>{const im=typeof ImageData==='function'?new ImageData(new Uint8ClampedArray(src.data),src.width,src.height):{data:new Uint8ClampedArray(src.data),width:src.width,height:src.height};return e.fn(im,v,t)};
 return{E,run,CATS:[['c','Цвет'],['b','Размытие'],['s','Стиль']]};
})();
//FXLIB-END
(function initEffects(){
 const dlg=$('fxdlg'),btn=$('fxbtn');if(!dlg||!btn)return;
 const tabs=$('fxtabs'),grid=$('fxgrid'),hint=$('fxhint'),params=$('fxparams'),amt=$('fxamount'),val=$('fxval'),lbl=$('fxlbl'),sw=$('fxsw'),apply=$('fxapply'),title=$('fxtitle');
 const st={cat:'c',eff:null,v:0,tint:'#4b8cff',mode:'new',pv:null,src:null,im:null,thumbs:{},raf:0};
 const fmt=(e,v)=>e.u==='%'?v+'%':e.u==='s'?(v>0?'+':'')+v:e.u==='°'?(v>0?'+':'')+v+'°':e.u==='px'?v+' px':String(v);
 const sync=()=>{const R=/^#[0-9a-f]{6}$/i,c=typeof color==='string'&&R.test(color)?color:'#4b8cff';return c};
 function thumb(e){let c=st.thumbs[e.id];if(!c){c=st.thumbs[e.id]=document.createElement('canvas');c.width=st.im.width;c.height=st.im.height}
  c.getContext('2d').putImageData(FXLIB.run(e,st.im,e.def,st.tint),0,0);return c}
 function buildTabs(){tabs.innerHTML='';FXLIB.CATS.forEach(([k,n])=>{const b=document.createElement('button');b.className='b'+(k===st.cat?' on':'');b.textContent=n;b.onclick=()=>{st.cat=k;buildTabs();buildGrid()};tabs.appendChild(b)})}
 function buildGrid(){grid.innerHTML='';FXLIB.E.filter(e=>e.cat===st.cat).forEach(e=>{const t=document.createElement('button');t.className='fx-t'+(st.eff===e?' on':'');const c=thumb(e),n=document.createElement('span');n.textContent=e.n;t.append(c,n);t.onclick=()=>choose(e);grid.appendChild(t)});grid.scrollLeft=0}
 function buildSw(){const cols=[sync()].concat((typeof pals!=='undefined'&&pals[pa]&&pals[pa].c)||[]).filter((h,i,a)=>/^#[0-9a-f]{6}$/i.test(h)&&a.indexOf(h)===i).slice(0,18);sw.innerHTML='';cols.forEach(h=>{const i=document.createElement('i');i.style.background=h;if(h.toLowerCase()===st.tint.toLowerCase())i.className='on';i.onclick=()=>{st.tint=h;buildSw();const m=FXLIB.E[0];const c=thumb(m);preview();grid.querySelectorAll('.fx-t').forEach(t=>{if(t.querySelector('span').textContent===m.n)t.replaceChild(c,t.firstChild)})};sw.appendChild(i)})}
 function removePv(){if(st.pv){const i=layers.indexOf(st.pv);if(i>=0)layers.splice(i,1);st.pv=null;setAL(Math.min(al,layers.length-1));if(typeof renderLayers==='function')renderLayers();req()}}
 function preview(){const e=st.eff;if(!e)return;if(!st.pv){st.pv=mkLayer('Эффект: '+e.n);const i=layers.indexOf(st.src);layers.splice(i+1,0,st.pv)}
  st.pv.n='Эффект: '+e.n;st.pv.x.putImageData(FXLIB.run(e,st.im,st.v,st.tint),0,0);if(typeof renderLayers==='function')renderLayers();req()}
 function choose(e){st.eff=e;st.v=e.def;amt.min=e.min;amt.max=e.max;amt.step=1;amt.value=e.def;lbl.textContent=e.lbl;val.textContent=fmt(e,e.def);
  hint.style.display='none';params.style.display='flex';apply.disabled=false;sw.style.display=e.tint?'flex':'none';if(e.tint)buildSw();
  grid.querySelectorAll('.fx-t').forEach(t=>t.classList.toggle('on',t.querySelector('span').textContent===e.n));preview()}
 amt.oninput=()=>{const e=st.eff;if(!e)return;st.v=+amt.value;val.textContent=fmt(e,st.v);if(!st.raf)st.raf=requestAnimationFrame(()=>{st.raf=0;preview()})};
 $('fxmode').onclick=ev=>{const b=ev.target.closest('[data-m]');if(!b)return;st.mode=b.dataset.m;$('fxmode').querySelectorAll('.b').forEach(x=>x.classList.toggle('on',x===b))};
 function close(){removePv();st.eff=null;st.src=null;st.im=null;st.thumbs={};dlg.style.display='none'}
 btn.onclick=()=>{const src=layers[al];if(!src){toast('Сначала выберите слой');return}
  commit();st.src=src;st.im=src.x.getImageData(0,0,src.c.width,src.c.height);st.eff=null;st.thumbs={};st.tint=sync();st.cat='c';
  title.textContent='Эффекты · '+(src.n||'слой');params.style.display='none';hint.style.display='';apply.disabled=true;
  buildTabs();buildGrid();dlg.style.display='flex'};
 $('fxcancel').onclick=close;
 apply.onclick=()=>{const e=st.eff,src=st.src;if(!e||!src)return;
  if(st.mode==='layer'){const res=FXLIB.run(e,st.im,st.v,st.tint);removePv();pushU();src.x.putImageData(res,0,0);commit();toast('Эффект применён к слою')}
  else{const pv=st.pv;if(!pv){preview()}const out=st.pv;out.parentUid=src.uid;out.fx={kind:e.id,power:st.v,tint:st.tint};st.pv=null;commit();setAL(layers.indexOf(out));toast('Создан отдельный слой эффекта')}
  st.eff=null;st.src=null;st.im=null;st.thumbs={};dlg.style.display='none';if(typeof renderLayers==='function')renderLayers();req();autoSave()};
})();
const askText=(t,d)=>dlg(t,1,d),askYes=t=>dlg(t,0);
$('pss').onclick=()=>{const c=parse($('pt').value);addSaved(pals[pa].n,c)};
const GG={m:'rgb',mid:false};
['g1','g2','g3','gn'].forEach(i=>$(i).oninput=gUp);
$('g3t').onclick=()=>{GG.mid=!GG.mid;gUp()};$('gmd').onclick=()=>{GG.m=GG.m==='rgb'?'hsl':'rgb';gUp()};
$('grn').onclick=()=>{const r=()=>r2h(...hsl2rgb(Math.random()*360,.45+Math.random()*.45,.3+Math.random()*.4));$('g1').value=r();$('g2').value=r();$('g3').value=r();gUp()};
$('gp').onclick=e=>{const t=e.target.closest('[data-h]');if(t){setColor(t.dataset.h);toast('Цвет выбран: '+t.dataset.h)}};
$('gsv').onclick=()=>{const n=$('gname').value.trim()||'Градиент '+(savedP.filter(p=>/^Градиент/.test(p.n)).length+1);addSaved(n,gradCols());$('gname').value=''};
gUp();

/* Палитра из фото */
const PF={c:[],u:'',s:-1,r:false};
if($('pfo')&&$('pff')&&$('pf')&&$('pfk')&&$('pfl')){
$('pfo').onclick=()=>$('pff').click();
$('pff').onchange=e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const u=URL.createObjectURL(f),im=new Image();
 im.onload=()=>{PF.c=extractPhotoColors(im,16);PF.s=-1;PF.r=false;if(PF.u)URL.revokeObjectURL(PF.u);PF.u=u;$('pfi').src=u;$('pfnm').value='';renderPF();$('pf').style.display='flex'};
 im.onerror=()=>{URL.revokeObjectURL(u);toast('Не удалось открыть фото')};im.src=u};
$('pfg').onclick=e=>{const t=e.target.closest('[data-i]');if(!t)return;const i=+t.dataset.i;PF.s=PF.s===i?-1:i;renderPF()};
const pfMv=d=>{const i=PF.s,j=i+d;if(i<0){toast('Выбери цвет');return}if(j<0||j>=PF.c.length)return;const x=PF.c[i];PF.c[i]=PF.c[j];PF.c[j]=x;PF.s=j;renderPF()};
$('pfl').onclick=()=>pfMv(-1);$('pfr').onclick=()=>pfMv(1);
$('pfd').onclick=()=>{if(PF.s<0){toast('Выбери цвет');return}PF.c.splice(PF.s,1);PF.s=-1;renderPF()};
$('pfk').onclick=()=>{if(PF.c.length<2)return;smartSortPF(PF.r);PF.r=!PF.r;renderPF()};
$('pfc').onclick=()=>{if(!PF.c.length){toast('Нет цветов');return}const t=PF.c.join(', '),ok=()=>toast('Цвета скопированы'),fb=()=>{const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();try{document.execCommand('copy');ok()}catch(_){toast('Не удалось скопировать')}a.remove()};
 navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(t).then(ok,fb):fb()};
$('pfx').onclick=closePF;
$('pfs').onclick=()=>{if(!PF.c.length){toast('Нет цветов для сохранения');return}const n=$('pfnm').value.trim()||'Фото '+(savedP.filter(p=>/^Фото/.test(p.n)).length+1);addSaved(n,PF.c.slice());closePF()};
}

$('ct0').onclick=()=>{ctab=0;renderCols()};$('ct1').onclick=()=>{ctab=1;renderCols();openSP()};
$('cdel').onclick=()=>{const p=savedP[csi];if(!p)return;askYes('Удалить «'+p.n+'» из сохранённых?').then(y=>{if(y){savedP.splice(csi,1);saveSP();renderCols()}})};
$('spx').onclick=()=>{$('sp').style.display='none'};
$('spl').onclick=e=>{const r=e.target.closest('.it');if(!r)return;const i=+r.dataset.i,p=savedP[i];if(!p)return;
 if(e.target.closest('[data-x=d]')){askYes('Удалить «'+p.n+'» из сохранённых?').then(y=>{if(y){savedP.splice(i,1);saveSP();if(csi>=savedP.length)csi=Math.max(0,savedP.length-1);renderSP();renderCols()}});return}
 csi=i;ctab=1;renderCols();$('sp').style.display='none'};
renderCols();
