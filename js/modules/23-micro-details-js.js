
(function md(){
 try{D;ox;oy;sc;TW;TH;hist;hp;layers;tplAt;tplPart;tplFace;view;tool;curM;dpr;$('stage');$('un');$('rd');$('ly');$('c')}catch(e){return setTimeout(md,250)}
 if(document.getElementById('bbStat'))return;
 const stage=$('stage');
 // цвет вкладок/статус-бара браузера
 try{let m=document.querySelector('meta[name=theme-color]');if(!m){m=document.createElement('meta');m.name='theme-color';document.head.appendChild(m)}m.content='#292c31';
  let a=document.querySelector('meta[name=apple-mobile-web-app-status-bar-style]');if(!a){a=document.createElement('meta');a.name='apple-mobile-web-app-status-bar-style';a.content='black-translucent';document.head.appendChild(a)}}catch(e){}
 // строка состояния
 const st=document.createElement('div');st.id='bbStat';
 const t1=document.createElement('span'),t2=document.createElement('span'),sw=document.createElement('i'),sv=document.createElement('span');sv.className='sv';sv.textContent='✓ сохранено';
 st.append(sw,t1,t2,sv);stage.appendChild(st);
 let ptT=0;
 const toolName=()=>{const b=document.querySelector('#tb [data-t="'+tool+'"]');return b?(b.getAttribute('aria-label')||b.title||tool).replace(/\s*\(.*\)/,''):''};
 const idle=()=>{if(performance.now()-ptT<1500)return;const c=Math.max(1,Math.round(sc));t1.innerHTML='<b>'+toolName()+'</b>';t2.textContent=(curM==='s'?'Slim':'Wide')+' · '+TW+'×'+TH+(view==='2d'?' · ×'+c:'');try{sw.style.background=$('c').value}catch(e){}};
 const at=(x,y)=>{try{return tplAt(x,y)}catch(e){return null}};
 D.addEventListener('pointermove',e=>{const r=D.getBoundingClientRect(),k=dpr(),c=Math.max(1,Math.round(sc)),x=Math.floor(((e.clientX-r.left)*k-ox)/c),y=Math.floor(((e.clientY-r.top)*k-oy)/c);
  if(x<0||y<0||x>=TW||y>=TH){return}
  ptT=performance.now();const f=at(x,y);
  t1.innerHTML='x <b>'+x+'</b> y <b>'+y+'</b>';t2.textContent=(f?tplPart[f.p]+' · '+tplFace[f.f]+(f.l?' (2)':''):'—')+' · ×'+c;try{sw.style.background=$('c').value}catch(e){}});
 setInterval(idle,500);idle();
 // доступность undo/redo и бейдж слоёв
 const sync=()=>{try{$('un').classList.toggle('dim',!(hp>0));$('rd').classList.toggle('dim',!(hp<hist.length));const n=layers.length>1?String(layers.length):'';if($('ly').dataset.n!==n)$('ly').dataset.n=n}catch(e){}};
 setInterval(sync,300);sync();
 // индикатор автосохранения
 try{if(typeof autoSave==='function'){const o=autoSave;let tm=0;autoSave=function(){const r=o.apply(this,arguments);sv.classList.add('on');clearTimeout(tm);tm=setTimeout(()=>sv.classList.remove('on'),1400);return r}}}catch(e){}
 // лёгкая вибрация на тач-устройствах при нажатии на кнопки инструментов
 document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#tb .b,#viewStrip .b,#un,#rd,#mpModeMove,#mpModeRot');if(b&&navigator.vibrate)try{navigator.vibrate(6)}catch(_){}},true);
 // подсказки с hex-кодом на образцах цвета
 const hex=v=>{const m=(v||'').match(/\d+/g);return m&&m.length>=3?'#'+m.slice(0,3).map(n=>(+n).toString(16).padStart(2,'0')).join(''):''};
 const tag=root=>root.querySelectorAll('.sw,#vs i,#cols .sw').forEach(e=>{if(!e.title){const h=hex(e.style.background||e.style.backgroundColor);if(h)e.title=h}});
 try{const mo=new MutationObserver(()=>tag(document));['cols','vs'].forEach(id=>{const n=document.getElementById(id);if(n)mo.observe(n,{childList:true,subtree:true})});tag(document)}catch(e){}
})();
