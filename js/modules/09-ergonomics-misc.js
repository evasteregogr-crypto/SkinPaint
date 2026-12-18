
(function init9(){
try{tool;$('tp');closeTS;kvSet;flat;layerData;layers;curM}catch(e){return setTimeout(init9,300)}
// :active на iPhone работает только при touch-слушателе
document.addEventListener('touchstart',()=>{},{passive:true});
// Esc закрывает меню «⋯» и панель настроек инструмента
addEventListener('keydown',e=>{if(e.key!=='Escape')return;const m=$('vpm');if(m)m.classList.remove('on');if($('tp').style.display==='flex')closeTS()});
// iOS может выгрузить приложение при сворачивании: сохраняем сразу, не ждём паузу автосохранения
const flush=()=>{try{clearTimeout(at);kvSet('auto',{m:curM,d:flat().toDataURL(),L:layers.length>1?layerData():undefined})}catch(e){}};
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')flush()});
addEventListener('pagehide',flush);
})();
