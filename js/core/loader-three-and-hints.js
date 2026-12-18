
(function(){const CDN='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
function idb(){return new Promise((res,rej)=>{const r=indexedDB.open('skinpaint',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
const get=k=>idb().then(d=>new Promise(r=>{const q=d.transaction('kv').objectStore('kv').get(k);q.onsuccess=()=>r(q.result);q.onerror=()=>r()})).catch(()=>undefined);
const set=(k,v)=>idb().then(d=>new Promise(r=>{const t=d.transaction('kv','readwrite');t.objectStore('kv').put(v,k);t.oncomplete=r;t.onerror=r})).catch(()=>{});
function run(c){const e=document.createElement('script');e.textContent=c;document.head.appendChild(e)}
const start=()=>{const e=document.createElement('script');e.src='js/core/app.js';document.head.appendChild(e)};
const fail=()=>{document.body.innerHTML='<div style="padding:24px;font:16px sans-serif">Для первого запуска нужен интернет: приложение один раз скачает 3D-библиотеку и дальше будет работать без сети. Подключитесь и обновите страницу.</div>'};
(async()=>{let c=await get('lib_three');if(c&&c.length>100000){run(c);start();return}
 try{const r=await fetch(CDN);if(!r.ok)throw 0;c=await r.text();if(c.length<100000)throw 0;set('lib_three',c);run(c);start()}
 catch(e){const t=document.createElement('script');t.src=CDN;t.onload=start;t.onerror=fail;document.head.appendChild(t)}})()})();

(function init(){try{toast;tool;$('lt')}catch(e){return setTimeout(init,150)}const H=['shape','sel','bevel','blur','wand','stamp','noise','light'],b=$('lt');let v;try{v=localStorage.getItem('sp_lite')}catch(e){}
 const set=(on,save)=>{document.body.classList.toggle('lite',on);b.textContent=on?'Режим: простой':'Режим: полный';b.title=on?'Показать все инструменты':'Оставить только основное';
  if(on&&H.includes(tool)){const t=document.querySelector('[data-t=pen]');if(t)t.click()}if(save){try{localStorage.setItem('sp_lite',on?'1':'0')}catch(e){}}};
 b.onclick=()=>{const on=!document.body.classList.contains('lite');set(on,true);toast(on?'Простой режим: только основное':'Полный режим: все инструменты')};
 set(v===null?true:v==='1',false)})();

(function init2(){try{toast;setColor;color;$('cs')}catch(e){return setTimeout(init2,150)}
 let cur=color,prev=color;const trackColor=()=>{if(color!==cur){prev=cur;cur=color}};addEventListener('spcolorchange',trackColor);
 $('cs').onclick=()=>{trackColor();const t=color;setColor(prev);prev=t;cur=color};
})();

(function init3(){try{toast;tool;document.querySelector('.tw');$('ly')}catch(e){return setTimeout(init3,150)}
 const H={shape:['Фигуры','Рисует ровные линии, рамки, овалы и градиенты. Работает в режиме 2D.'],sel:['Выделение','Обведи область: её можно двигать, копировать, отражать или удалить. Режим 2D.'],bevel:['Оттенение','Делает выбранные пиксели светлее или темнее, чтобы появился объём.'],blur:['Размытие','Смягчает резкие переходы между соседними цветами.'],wand:['Замена цвета','Меняет один выбранный цвет на другой по всему скину.'],stamp:['Детали','Ставит готовые узоры: например глаза, швы, заплатки.'],noise:['Шум','Добавляет случайные оттенки цвета. Так получается текстура ткани, камня или кожи.'],light:['Свет и тень','Плавно осветляет или затемняет область рисунка.'],zb:['Позы и анимация','Ставит персонажа в позу или запускает движение, чтобы оценить скин.'],olb:['Части модели','Скрывает или показывает шапку, куртку, руки и ноги, чтобы рисовать то, что под ними.'],ly:['Слои','Рисуй на отдельных прозрачных слоях. Их можно скрывать, переименовывать и менять прозрачность.']};
 let bub=null;const hide=()=>{if(bub){bub.remove();bub=null}};
 const q=k=>{const e=document.createElement('button');e.className='hq';e.textContent='?';e.title=H[k][0];e.setAttribute('aria-label','Что делает: '+H[k][0]);
  e.onclick=ev=>{ev.stopPropagation();const same=bub&&bub.dataset.k===k;hide();if(same)return;const r=e.getBoundingClientRect();bub=document.createElement('div');bub.id='hqb';bub.dataset.k=k;bub.innerHTML='<b></b><span></span>';bub.firstChild.textContent=H[k][0];bub.lastChild.textContent=H[k][1];document.body.appendChild(bub);
   const w=bub.offsetWidth,h=bub.offsetHeight;bub.style.left=Math.max(6,Math.min(innerWidth-w-6,r.right+6))+'px';bub.style.top=Math.max(6,Math.min(innerHeight-h-6,r.top-6))+'px'};return e};
 Object.keys(H).forEach(k=>{const b=document.querySelector('[data-t='+k+']')||$(k);if(!b)return;const w=b.closest('.tw');
  if(w)w.appendChild(q(k));else if(b.dataset.t){const x=document.createElement('span');x.className='hqw';b.replaceWith(x);x.appendChild(b);x.appendChild(q(k))}else{const x=document.createElement('span');x.className='hqw';b.replaceWith(x);x.appendChild(b);x.appendChild(q(k))}});
 document.addEventListener('pointerdown',e=>{if(bub&&!e.target.closest('.hq'))hide()},true);
 mkCh('khq','hq',[['Показывать',true],['Скрыть',false]]);
 const syncHQ=()=>{const on=cfg.hq===false;if(document.body.classList.contains('nohq')!==on){document.body.classList.toggle('nohq',on);if(on)hide()}};syncHQ();addEventListener('spcfgchange',syncHQ)})();

(function init4(){let pc;try{pc=$('sm').firstElementChild;$('sx');$('khq').children.length||(()=>{throw 0})()}catch(e){return setTimeout(init4,150)}
 const MAP={'Подсказки «?» у кнопок':'Интерфейс','Оттенки цвета':'Рисование','Освещение':'3D-вид','Окружение':'3D-вид','Пол в 3D':'3D-вид','Сетка на модели':'3D-вид','Фон 3D':'3D-вид','Референс (2D)':'2D-холст','UV-развёртка':'2D-холст','Прозрачные пиксели в 2D':'2D-холст','Вокруг холста в 2D':'2D-холст'},secs={};let cur=null;
 [...pc.children].forEach(k=>{if(k.querySelector&&k.querySelector('#sx')){cur=null;return}
  if(k.tagName==='B'){const t=k.textContent,n=MAP[t]||t;if(!secs[n]){const d=document.createElement('details'),m=document.createElement('summary'),c=document.createElement('div');m.textContent=n;c.className='dc';d.append(m,c);pc.insertBefore(d,k);secs[n]=c}cur=secs[n];if(t===n)k.remove();else cur.appendChild(k)}
  else if(cur)cur.appendChild(k)});
 const f=pc.querySelector('details');if(f)f.open=true})();

(function init5(){try{toast;setColor;color;$('cln')}catch(e){return setTimeout(init5,150)}
 try{localStorage.removeItem('sp_fav')}catch(e){}
 const x=document.createElement('button');x.className='b on';x.id='cxit';x.textContent='Выйти из просмотра';document.body.appendChild(x);let hid=[];
 const ids=()=>[$('mnb').parentElement,$('tb'),$('cols'),$('hint'),$('gz'),$('vr'),$('ol')];
 $('cln').onclick=()=>{$('sx').click();hid=ids().filter(e=>e).map(e=>[e,e.style.visibility]);hid.forEach(([e])=>e.style.visibility='hidden');x.style.display='block'};
 x.onclick=()=>{hid.forEach(([e,v])=>e.style.visibility=v);hid=[];x.style.display='none'}})();
