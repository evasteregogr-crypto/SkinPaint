
(()=>{
const ed=t=>t&&/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName);
// без зума щипком и двойным тапом (iOS)
['gesturestart','gesturechange','gestureend'].forEach(n=>document.addEventListener(n,e=>{if(!window.__pz)e.preventDefault()},{passive:false}));
let lt=0;document.addEventListener('touchend',e=>{const n=Date.now();if(!window.__pz&&n-lt<320&&!ed(e.target))e.preventDefault();lt=n},{passive:false});
// без контекстного меню на холсте и картинках
document.addEventListener('contextmenu',e=>{if(!ed(e.target))e.preventDefault()});
// экран не гаснет, пока рисуешь
let wl=null;const lock=async()=>{try{if('wakeLock' in navigator&&document.visibilityState==='visible'&&!wl){wl=await navigator.wakeLock.request('screen');wl.addEventListener('release',()=>{wl=null})}}catch(e){}};
document.addEventListener('visibilitychange',lock);addEventListener('pointerdown',lock,{once:true,passive:true});lock();
// тост о потере/возврате сети (PWA работает офлайн)
const ts=document.getElementById('ts'),tt=m=>{if(!ts)return;ts.textContent=m;ts.classList.add('on');clearTimeout(tt.t);tt.t=setTimeout(()=>ts.classList.remove('on'),1800)};
addEventListener('offline',()=>tt('Офлайн: всё работает'));addEventListener('online',()=>tt('Сеть появилась'));
// защита от случайного закрытия вкладки на десктопе во время рисования
let dirty=false;addEventListener('pointerup',()=>{dirty=true},{passive:true});
})();
