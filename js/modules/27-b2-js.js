
(function b2(){
 try{mat;FT;tplPart;tplFace;pushU;commit;req;toast;color;setColor;rgb2hsl;hsl2rgb;h2r;r2h;X;mods;curM}catch(e){return setTimeout(b2,250)}
 const g=id=>document.getElementById(id),strip=g('viewStrip'),vq=g('vq');
 if(!strip||!vq)return setTimeout(b2,250);
 if(window.__b2)return;window.__b2=1;
 const LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
 const svg=p=>'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>';
 const mk=(id,html,title,fn)=>{const b=document.createElement('button');b.className='b';b.id=id;b.type='button';b.title=title;b.setAttribute('aria-label',title);b.innerHTML=html;b.onclick=fn;return b};

 /* ---------- 1. Прозрачность: жёсткий край / мягкая ---------- */
 let soft=LS('sp_soft')==='1';
 const applyAlpha=()=>{mat.alphaTest=soft?.01:.5;mat.needsUpdate=true;const b=g('b2T');if(b)b.classList.toggle('on',soft);req()};
 const bT=mk('b2T',svg('<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 12h16M12 4v16" opacity=".5"/><circle cx="16" cy="16" r="3" fill="currentColor" stroke="none" opacity=".45"/>'),'Прозрачность: жёсткий край / мягкая',()=>{
  soft=!soft;LS('sp_soft',soft?'1':'0');applyAlpha();
  toast(soft?'Мягкая прозрачность (полупрозрачные пиксели видны)':'Жёсткий край (как в Minecraft)');
 });

 /* ---------- 2. Быстро светлее / темнее ---------- */
 const step=d=>{
  const [h,s,l]=rgb2hsl(...h2r(color)),n=Math.max(0,Math.min(1,l+d));
  if(Math.abs(n-l)<.001){toast(d>0?'Уже самый светлый':'Уже самый тёмный');return}
  setColor(r2h(...hsl2rgb(cfg.lh===false||!window.__lh?h:window.__lh(h,d>0,.5),s,n)));
 };
 const q=document.createElement('div');q.id='b2q';
 const bD=mk('b2D','☾','Темнее на 5%',()=>step(-.05)),bU=mk('b2U','☀','Светлее на 5%',()=>step(.05));
 q.append(bD,bU);vq.after(q);

 /* ---------- 3. Копирование грани UV ---------- */
 const nm=f=>(tplPart[f.p]||'Часть')+(f.l?' (2)':'')+' · '+tplFace[f.f];
 const sz=f=>{const r=f.r.map(Math.round);return[r[2]-r[0],r[3]-r[1]]};
 function openCopy(){
  if(!FT.length||mods.some(m=>m.id===curM)){toast('Копирование граней — только для обычных скинов');return}
  const o=document.createElement('div');o.className='md';o.id='b2d';o.style.cssText='display:flex;z-index:40';
  o.innerHTML='<div class="pc"><b>Копировать грань</b><label>Откуда<select class="b" id="b2a"></select></label><label>Куда<select class="b" id="b2b"></select></label><label><input type="checkbox" id="b2x"> Отразить по горизонтали</label><div class="r"><button class="b" data-a="x">Отмена</button><button class="b on" data-a="go">Копировать</button></div></div>';
  document.body.appendChild(o);
  const A=o.querySelector('#b2a'),B=o.querySelector('#b2b');
  FT.forEach((f,i)=>A.add(new Option(nm(f),i)));
  const fillB=()=>{B.innerHTML='';const a=FT[+A.value],[w,h]=sz(a);FT.forEach((f,i)=>{if(i===+A.value)return;const s=sz(f);if(s[0]===w&&s[1]===h)B.add(new Option(nm(f),i))})};
  A.onchange=fillB;fillB();
  o.onclick=e=>{
   if(e.target===o){o.remove();return}
   const a=e.target.closest('[data-a]');if(!a)return;
   if(a.dataset.a==='x'){o.remove();return}
   if(!B.value){toast('Нет грани такого же размера');return}
   const s=FT[+A.value].r.map(Math.round),d=FT[+B.value].r.map(Math.round),w=s[2]-s[0],h=s[3]-s[1];
   pushU();
   const im=X.getImageData(s[0],s[1],w,h);
   if(o.querySelector('#b2x').checked){const u=new Uint32Array(im.data.buffer);for(let j=0;j<h;j++)u.subarray(j*w,j*w+w).reverse()}
   X.putImageData(im,d[0],d[1]);commit();req();o.remove();
   toast('Скопировано: '+nm(FT[+A.value])+' → '+nm(FT[+B.value]));
  };
 }
 const bF=mk('b2F',svg('<rect x="3.5" y="3.5" width="11" height="11" rx="1.5"/><rect x="9.5" y="9.5" width="11" height="11" rx="1.5"/>'),'Копировать грань UV',openCopy);
 strip.append(bF,bT);
 applyAlpha();
})();
