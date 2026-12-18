/* == from 34-s1-js == */
try{
(function s1(){
 try{layers;al;BM;LA;renderLayers;snap;X;TW;TH;commit;act;shade;rgb2hsl;hsl2rgb;cfg;setc;req;toast}catch(e){return setTimeout(s1,300)}
 const g=id=>document.getElementById(id);
 if(!g('lbm')||!g('layerTools')||!g('lb')||!g('lv'))return setTimeout(s1,300);
 if(window.__s1)return;window.__s1=1;

 /* ---------- 1. Режимы наложения: список вместо перебора ---------- */
 const sel=document.createElement('select');sel.className='b';sel.id='lbs';sel.title='Режим наложения слоя';sel.setAttribute('aria-label','Режим наложения слоя');
 BM.forEach(([v,n])=>sel.add(new Option(n,v)));
 sel.style.cssText='flex:1 1 130px;min-width:0';
 sel.onchange=()=>LA(()=>{layers[al].b=sel.value});
 g('lbm').style.display='none';g('lb').insertBefore(sel,g('lv'));

 /* ---------- 2. Lock Alpha ---------- */
 const bA=document.createElement('button');bA.className='b';bA.id='lla';bA.type='button';bA.textContent='α-замок';bA.title='Блокировка прозрачности: рисовать только по уже закрашенным пикселям';
 bA.onclick=()=>LA(()=>{layers[al].la=!layers[al].la;toast(layers[al].la?'Прозрачность слоя заблокирована':'Прозрачность слоя разблокирована')});
 g('layerTools').appendChild(bA);
 const r0=window.renderLayers;
 window.renderLayers=function(){
  r0.apply(this,arguments);
  const l=layers[al];if(!l)return;
  sel.value=l.b||'source-over';bA.classList.toggle('on',!!l.la);
  g('ll').querySelectorAll('.lr').forEach(r=>{const x=layers[+r.dataset.i];if(x&&x.la)r.insertAdjacentHTML('beforeend','<small title="Прозрачность заблокирована">α</small>')});
 };
 function enforce(){
  const l=layers[al];if(!l||!l.la||!snap)return;
  const a=snap.data;if(a.length!==TW*TH*4)return;
  const cur=X.getImageData(0,0,TW,TH),d=cur.data;let ch=false;
  for(let i=0;i<d.length;i+=4){
   const sa=a[i+3],da=d[i+3];
   if(sa===0){if(da){d[i]=d[i+1]=d[i+2]=d[i+3]=0;ch=true}}
   else if(da===0){d[i]=a[i];d[i+1]=a[i+1];d[i+2]=a[i+2];d[i+3]=sa;ch=true}
   else if(da!==sa){d[i+3]=sa;ch=true}
  }
  if(ch)X.putImageData(cur,0,0);
 }
 const act0=window.act,com0=window.commit,sh0=window.drawShape;
 window.act=function(){const r=act0.apply(this,arguments);if(TW*TH<=262144)enforce();return r};
 if(sh0)window.drawShape=function(){const r=sh0.apply(this,arguments);if(TW*TH<=262144)enforce();return r};
 window.commit=function(){enforce();return com0.apply(this,arguments)};

 /* ---------- 3. Живой оттенок (тени — холоднее, свет — теплее) ---------- */
 const sh1=window.shade;
 window.shade=function(r,gg,b,up,a,k,m){
  if(cfg.lh===false){
   const [h,s,l]=rgb2hsl(r,gg,b),kk=k==null?1:k;
   return hsl2rgb(h,s,up?Math.min(.97,l+(1-l)*a*.7*kk):Math.max(.03,l-Math.max(l*a*.65*kk,a*.05)));
  }
  const c=sh1.apply(this,arguments),[h,s,l]=rgb2hsl(c[0],c[1],c[2]),df=(((up?50:250)-h+540)%360)-180,w=Math.min(1,a*2)*.12;
  return hsl2rgb((h+df*w+360)%360,Math.min(1,s*(up?.98:1.06)),l);
 };
 window.__lh=(h,up,k)=>{const df=(((up?50:250)-h+540)%360)-180;return(h+df*.06*(k||1)+360)%360};
 const on=()=>cfg.lh!==false;
 const flip=()=>{const v=!on();setc('lh',v);setc('vc',v);syncLH();toast(v?'Живой оттенок: тени холоднее, свет теплее':'Живой оттенок выключен')};
 const mkBtn=cls=>{const b=document.createElement('button');b.className=cls;b.type='button';b.onclick=flip;return b};
 const bm=mkBtn('b'),menu=g('b5m');
 if(menu){menu.appendChild(bm)}
 let bs=null;
 const syncLH=()=>{
  bm.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16" fill="currentColor" opacity=".4"/></svg><span>Живой оттенок</span>';
  bm.classList.toggle('on',on());
  if(bs){bs.innerHTML='<span>Живой оттенок (тени холоднее, свет теплее)</span><i>'+(on()?'вкл':'выкл')+'</i>';bs.classList.toggle('on',on())}
 };
 (function mkSet(n){
  if(g('lhSet'))return;
  const anchor=g('b3Set')||g('themeSet')||g('uiSet');
  if(!anchor&&n<40)return setTimeout(()=>mkSet(n+1),250);
  const sec=document.createElement('div');sec.id='lhSet';sec.style.cssText='display:flex;flex-direction:column;gap:6px';
  sec.innerHTML='<b>Рисование</b><div class="r"><button class="b" id="lhBtn" type="button" style="flex:1 1 auto;display:flex;justify-content:space-between;gap:8px;text-align:left"></button></div>';
  const pc=document.querySelector('#sm .pc');anchor?anchor.after(sec):pc.prepend(sec);
  bs=g('lhBtn');bs.onclick=flip;syncLH();
 })(0);
 syncLH();
})();
}catch(e){console.error("34-s1-js.js",e)}
