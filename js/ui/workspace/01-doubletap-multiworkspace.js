/* == from 19-double-tap-zoom == */
try{
/* Двойной тап — приближение всей страницы (по умолчанию выключено) */
(function pz(){
try{$('cln');$('sm')}catch(e){return setTimeout(pz,200)}
const M=document.querySelector('meta[name=viewport]'),OFF=M.content,ON='width=device-width, initial-scale=1, viewport-fit=cover';
const st=document.createElement('style');document.head.appendChild(st);
let on=false;try{on=localStorage.getItem('sp_pz')==='1'}catch(e){}
const apply=()=>{window.__pz=on;M.content=on?ON:OFF;
 st.textContent=on?'html,body,button,.b,.sw,#vs i,.it,.lr,.tr{touch-action:auto!important}':''};
apply();
const row=$('cln').parentNode,lab=document.createElement('b'),r=document.createElement('div');
lab.textContent='Двойной тап — приближение страницы';r.className='r';
const mk=(n,v)=>{const x=document.createElement('button');x.className='b'+(on===v?' on':'');x.textContent=n;
 x.onclick=()=>{on=v;try{localStorage.setItem('sp_pz',v?'1':'0')}catch(e){}apply();[...r.children].forEach(c=>c.classList.toggle('on',c===x))};r.appendChild(x)};
mk('Вкл',true);mk('Выкл',false);row.after(lab,r);
})();
}catch(e){console.error("19-double-tap-zoom.js",e)}

/* == from 20-multi-workspace-js == */
try{
(()=>{
'use strict';
const $=id=>document.getElementById(id);
let ready=false;
const wait=()=>{
 try{if(typeof openSaved!=='function'||typeof flat!=='function'||typeof layerData!=='function'||typeof useModel!=='function'||typeof newSkin!=='function'||typeof kvGet!=='function'||typeof kvSet!=='function')throw 0;init()}
 catch(e){setTimeout(wait,250)}
};
let tabs=[],active=0,presets=[],stateLoaded=false,stateResolve,userTouched=false;
const stateReady=new Promise(resolve=>{stateResolve=resolve});
function finishState(){if(stateLoaded)return;stateLoaded=true;if(!tabs.length){tabs=[{id:Date.now(),name:'Скин 1',snap:snapshot()}];active=0}drawTabs();persist();stateResolve()}
const safe=(fn,fallback)=>{try{return fn()}catch(e){return fallback}};
function snapshot(){return {m:curM||'c',d:flat().toDataURL(),L:layers.length>1?layerData():undefined,tl:window.FX2&&FX2.exportTimeline?FX2.exportTimeline():undefined};}
function toast2(s){if(typeof toast==='function')toast(s);else{const t=$('ts');if(t){t.textContent=s;t.classList.add('on');setTimeout(()=>t.classList.remove('on'),1800)}}}
function persist(){try{kvSet('workspace_tabs_v1',{tabs,active,presets}).catch(()=>{});}catch(e){}}
function drawTabs(){const bar=$('workspaceTabs');if(!bar)return;bar.querySelectorAll('.wt').forEach(n=>n.remove());tabs.forEach((t,i)=>{const b=document.createElement('button');b.className='wt'+(i===active?' active':'');b.title=t.name;b.innerHTML='<span></span><i class="x" title="Закрыть вкладку">×</i>';b.querySelector('span').textContent=t.name;b.addEventListener('click',e=>{if(e.target.closest('.x')){e.stopPropagation();closeTab(i)}else switchTab(i)});bar.insertBefore(b,bar.querySelector('.wadd'))});}
function saveActive(){if(tabs[active]){try{tabs[active].snap=snapshot();persist()}catch(e){console.warn('Не удалось сохранить вкладку',e)}}}
function switchTab(i){if(i===active||!tabs[i])return;saveActive();active=i;openSaved(tabs[i].snap);curId=null;drawTabs();persist();}
function addTab(){if(!stateLoaded)return;saveActive();const model=tabs[active]?.snap?.m||curM||'c';try{useModel(model);newSkin(true);addCurrentAsTab()}catch(e){toast2('Не удалось создать вкладку')}}
function addCurrentAsTab(name){if(!stateLoaded){toast2('Редактор ещё загружается');return}const snap=snapshot();const tab={id:(Date.now()+Math.random()),name:name||('Скин '+(tabs.length+1)),snap};tabs.push(tab);active=tabs.length-1;drawTabs();persist();return tab;}
async function beginWizard(){userTouched=true;await stateReady;if(!tabs.length){tabs=[{id:Date.now(),name:'Скин 1',snap:snapshot()}];active=0}saveActive();pendingCreate=true;try{openNew()}catch(e){pendingCreate=false;toast2('Не удалось открыть создание скина')}}
let pendingCreate=false;
function showAddMenu(){const d=$('workspaceAddMenu');if(d)d.style.display='flex'}
function hideAddMenu(){const d=$('workspaceAddMenu');if(d)d.style.display='none'}
async function createFromMenu(){userTouched=true;await stateReady;saveActive();beginWizard()}
function importModelToTab(){saveActive();hideAddMenu();$('jf').click();}
function closeTab(i){if(tabs.length===1){toast2('Нельзя закрыть последнюю вкладку');return}const was=i===active;tabs.splice(i,1);if(i<active)active--;else if(was)active=Math.min(i,tabs.length-1);if(was){openSaved(tabs[active].snap);curId=null}drawTabs();persist()}
function init(){if(ready)return;
 const top=document.querySelector('body>.row');if(!top)return;ready=true;
 const bar=document.createElement('div');bar.id='workspaceTabs';bar.innerHTML='<button class="wadd" title="Новая вкладка">+</button><span class="wsp"></span><div class="wtools"><button id="wSave">Сохранить пресет</button><button id="wLoad">Пресеты</button></div>';
 top.after(bar);
 const add=document.createElement('div');add.id='workspaceAddMenu';add.innerHTML='<div class="wam-card"><b>Новая вкладка</b><button class="primary" data-create>Создать скин</button><button data-import>Импортировать JSON</button><button data-cancel>Отмена</button></div>';document.body.append(add);
 bar.querySelector('.wadd').addEventListener('click',async()=>{userTouched=true;await stateReady;showAddMenu()});
 add.addEventListener('click',e=>{if(e.target===add||e.target.closest('[data-cancel]'))hideAddMenu();else if(e.target.closest('[data-create]')){hideAddMenu();beginWizard()}else if(e.target.closest('[data-import]'))importModelToTab()});
 $('wSave').addEventListener('click',savePreset);$('wLoad').addEventListener('click',showPresets);
 const initSnap=snapshot();
 let restoreTimer=setTimeout(()=>{if(!stateLoaded){tabs=[{id:Date.now(),name:'Скин 1',snap:initSnap}];active=0;finishState()}},1200);
 kvGet('workspace_tabs_v1').then(async v=>{
  if(userTouched){finishState();return;}
  if(v&&Array.isArray(v.tabs)&&v.tabs.length){tabs=v.tabs;active=Math.max(0,Math.min(Number(v.active)||0,tabs.length-1));presets=Array.isArray(v.presets)?v.presets:[];if(tabs[active]&&tabs[active].snap){await openSaved(tabs[active].snap);curId=null}}
  else{tabs=[{id:Date.now(),name:'Скин 1',snap:initSnap}];active=0}
 }).catch(()=>{if(!tabs.length){tabs=[{id:Date.now(),name:'Скин 1',snap:initSnap}];active=0}}).finally(()=>{clearTimeout(restoreTimer);if(!userTouched)finishState()});
 // Перед уходом/перезагрузкой фиксируем активный документ.
 addEventListener('pagehide',saveActive);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')saveActive()});
 // Сохраняем изменения в активную вкладку с небольшой задержкой.
 let timer=0;const changed=()=>{clearTimeout(timer);timer=setTimeout(()=>{if(tabs[active]){tabs[active].snap=snapshot();persist()}},700)};
 document.addEventListener('pointerup',changed,{passive:true});document.addEventListener('keyup',e=>{if(!/INPUT|TEXTAREA/.test(e.target.tagName))changed()});
}
function savePreset(){try{const name=prompt('Название пресета:','Мой пресет');if(!name)return;const p={id:Date.now(),name:name.slice(0,50),snap:snapshot(),created:Date.now()};presets.unshift(p);persist();toast2('Пресет сохранён')}catch(e){toast2('Не удалось сохранить пресет')}}
function showPresets(){const old=$('workspacePresetDialog');if(old)old.remove();const d=document.createElement('div');d.id='workspacePresetDialog';d.className='md';d.style.display='flex';d.style.zIndex='80';const pc=document.createElement('div');pc.className='pc';pc.innerHTML='<b>Сохранённые пресеты</b><div class="wplist"></div><div class="r"><button class="b" data-close>Закрыть</button><button class="b" data-export>Экспорт</button><button class="b" data-import>Импорт</button></div><input type="file" accept="application/json,.json" hidden>';d.appendChild(pc);const list=pc.querySelector('.wplist');list.style.cssText='display:flex;flex-direction:column;gap:6px;overflow:auto;min-height:30px';
 const refresh=()=>{list.textContent='';if(!presets.length){list.textContent='Пока нет сохранённых пресетов';return}presets.forEach(p=>{const row=document.createElement('div');row.style.cssText='display:flex;gap:6px;align-items:center';const name=document.createElement('span');name.textContent=p.name;name.style.cssText='flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis';const load=document.createElement('button');load.className='b on';load.textContent='Загрузить';load.onclick=()=>{openSaved(p.snap);curId=null;tabs[active].snap=p.snap;d.remove();drawTabs();persist();toast2('Пресет загружен')};const del=document.createElement('button');del.className='b';del.textContent='×';del.title='Удалить';del.onclick=()=>{presets=presets.filter(x=>x.id!==p.id);persist();refresh()};row.append(name,load,del);list.append(row)})};refresh();
 pc.querySelector('[data-close]').onclick=()=>d.remove();pc.querySelector('[data-export]').onclick=()=>{const blob=new Blob([JSON.stringify({format:'skinpaint-presets-v1',presets},null,2)],{type:'application/json'});const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download='presets.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1500)};
 const fi=pc.querySelector('input[type=file]');pc.querySelector('[data-import]').onclick=()=>fi.click();fi.onchange=async()=>{const f=fi.files&&fi.files[0];if(!f)return;try{const x=JSON.parse(await f.text()),arr=Array.isArray(x)?x:x.presets;if(!Array.isArray(arr))throw 0;presets=[...arr.filter(p=>p&&p.snap&&p.snap.d),...presets];persist();refresh();toast2('Пресеты импортированы')}catch(e){toast2('Неверный файл пресетов')}};
 d.addEventListener('click',e=>{if(e.target===d)d.remove()});document.body.append(d);
}
// Подключаем создание из главного меню к системе вкладок.
let menu=document.getElementById('mn');if(menu)menu.addEventListener('click',e=>{const t=e.target.closest('[data-a="new"]');if(!t)return;e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();createFromMenu()},true);
// Обрабатываем кнопку мастера в capture-фазе: не зависим от onclick,
// который мог быть перезаписан другими расширениями интерфейса.
const wizardButton=document.getElementById('nwy');if(wizardButton){wizardButton.addEventListener('click',async function(e){e.preventDefault();e.stopImmediatePropagation();const wasPending=pendingCreate;if(wasPending)saveActive();try{$('nw').style.display='none';setTexSize(nwN(),nwN());useModel(nw.a);newSkin(true);await nwBase(nw.b);if(!mods.some(m=>m.id===nw.a))setPose(PRE[+$('nwp').value][1]);closeMenu();if(wasPending){pendingCreate=false;addCurrentAsTab('Скин '+(tabs.length+1));}}catch(err){pendingCreate=false;toast2('Не удалось создать скин: '+(err&&err.message||'ошибка'))}},true)}
const wizardCancel=document.getElementById('nwx');if(wizardCancel)wizardCancel.addEventListener('click',()=>{pendingCreate=false});
// Импорт модели из JSON также открывает новый рабочий таб после завершения импорта.
const jsonInput=document.getElementById('jf');if(jsonInput){const oldImport=jsonInput.onchange;jsonInput.onchange=async function(e){const before=mods.length;if(typeof oldImport==='function')await oldImport.call(this,e);if(mods.length>before){try{useModel(selM);newSkin();addCurrentAsTab('Импорт · '+((mods.find(m=>m.id===selM)||{}).n||'JSON'))}catch(err){toast2('Модель импортирована, но вкладку создать не удалось')}}}}
wait();
})();
}catch(e){console.error("20-multi-workspace-js.js",e)}
