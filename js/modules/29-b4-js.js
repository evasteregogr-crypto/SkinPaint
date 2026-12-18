
(function b4(){
 try{layers;mkLayer;setAL;al;hist;hp;commit;updHist;req;toast;TW;TH;X;FT;XC;comp;tplPart;checkSkin;snap}catch(e){return setTimeout(b4,250)}
 const g=id=>document.getElementById(id),strip=g('viewStrip');
 if(!strip)return setTimeout(b4,250);
 if(window.__b4)return;window.__b4=1;
 const svg=p=>'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>';
 const mk=(id,html,title,fn)=>{const b=document.createElement('button');b.className='b';b.id=id;b.type='button';b.title=title;b.setAttribute('aria-label',title);b.innerHTML=html;b.onclick=fn;return b};

 /* ---------- 1. Проверка: одиночные пиксели на внешнем слое ---------- */
 const chk=window.checkSkin;
 window.checkSkin=function(){
  chk.apply(this,arguments);
  const dlg=g('ck'),box=g('ckt');if(!dlg||!box||dlg.style.display!=='flex')return;
  comp();const d=XC.getImageData(0,0,TW,TH).data,rep={};let tot=0;
  FT.forEach(f=>{
   if(!f.l)return;const r=f.r.map(Math.round);
   const A=(x,y)=>x>=r[0]&&x<r[2]&&y>=r[1]&&y<r[3]&&d[(y*TW+x)*4+3]>=128;
   for(let y=r[1];y<r[3];y++)for(let x=r[0];x<r[2];x++){
    if(!A(x,y))continue;
    let n=false;
    for(let j=-1;j<=1&&!n;j++)for(let i=-1;i<=1;i++)if((i||j)&&A(x+i,y+j)){n=true;break}
    if(!n){(rep[f.p]=rep[f.p]||[]).push(x+','+y);tot++}
   }
  });
  if(!tot)return;
  box.insertAdjacentHTML('beforeend','<div style="margin-top:10px">⚠ Одиночные пиксели (1 px) на внешнем слое: '+tot+'</div>'+
   Object.keys(rep).map(p=>'<div>• '+(tplPart[p]||'Часть')+': '+rep[p].length+' — '+rep[p].slice(0,4).join(' · ')+(rep[p].length>4?' …':'')+'</div>').join('')+
   '<div style="opacity:.7;font-size:12px;margin-top:4px">Такие точки часто выглядят как «пыль» на модели. Координаты — x,y на текстуре.</div>');
 };

 /* ---------- 2. Снимок состояния (1 слот) ---------- */
 let qs=null;
 const save=()=>{
  commit();
  qs={t:new Date(),w:TW,h:TH,al,L:layers.map(l=>({uid:l.uid,n:l.n,v:l.v,o:l.o,b:l.b,fx:l.fx||null,parentUid:l.parentUid||null,la:!!l.la,im:l.x.getImageData(0,0,TW,TH)}))};
  sync();toast('Снимок сохранён · '+qs.t.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}));
 };
 const restore=()=>{
  if(!qs){toast('Сначала сделайте снимок');return}
  if(qs.w!==TW||qs.h!==TH){toast('Размер текстуры изменился — откат невозможен');return}
  commit();
  const same=qs.L.length===layers.length&&qs.L.every((s,i)=>layers[i].uid===s.uid),tm=qs.t.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});
  if(same){
   const E=[];
   layers.forEach((l,i)=>{
    const s=qs.L[i],a=new Uint32Array(l.x.getImageData(0,0,TW,TH).data.buffer),b=new Uint32Array(s.im.data.buffer),I=[],O=[],N=[];
    for(let k=0;k<a.length;k++)if(a[k]!==b[k]){I.push(k);O.push(a[k]);N.push(b[k])}
    if(I.length)E.push({i:I,o:O,n:N,l});
    l.x.putImageData(s.im,0,0);l.n=s.n;l.v=s.v;l.o=s.o;l.b=s.b;l.fx=s.fx;l.parentUid=s.parentUid;l.la=!!s.la;
   });
   hist.length=hp;E.forEach(e=>hist.push(e));hp=hist.length;
   setAL(Math.min(qs.al,layers.length-1));
   toast(E.length?'Откат к снимку '+tm+(E.length>1?' · отмена: '+E.length+' шага':' · можно отменить'):'Изменений с момента снимка нет');
  }else{
   layers=qs.L.map(s=>{const y=mkLayer(s.n);y.uid=s.uid;y.v=s.v;y.o=s.o;y.b=s.b;y.fx=s.fx;y.parentUid=s.parentUid;y.la=!!s.la;y.x.putImageData(s.im,0,0);return y});
   setAL(Math.min(qs.al,layers.length-1));hist=[];hp=0;
   toast('Откат к снимку '+tm+' · набор слоёв менялся, история очищена');
  }
  updHist();req();
  try{if(g('lm').style.display==='flex')renderLayers()}catch(e){}
 };
 const bS=mk('b4S',svg('<path d="M4 8h3l1.5-2h7L17 8h3v11H4z"/><circle cx="12" cy="13.5" r="3.2"/>'),'Снимок состояния',save);
 const bB=mk('b4B',svg('<path d="M4 12a8 8 0 1 0 3-6.2"/><path d="M4 4v5h5"/><path d="M12 8v4l3 2"/>'),'Откатить к снимку',restore);
 const sync=()=>{bB.classList.toggle('dim',!qs);bB.classList.toggle('on',!!qs)};
 strip.append(bS,bB);sync();
})();
