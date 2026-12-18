/* app.js — сборщик ядра. Модули лежат в js/core/app/ (+ app/fn/ — только объявления функций).
   Все файлы СНАЧАЛА скачиваются, потом вставляются подряд за один синхронный проход, каждый
   как отдельный скрипт со своим именем в DevTools (sourceURL). Благодаря этому:
   — заплатки (опрашивают глобалы по таймеру) не видят полуготовое ядро;
   — функции из app/fn/ уже объявлены к моменту любого кода при загрузке (как hoisting монолита);
   — если модуль упал при загрузке, следующие не запускаются (как раньше обрывался один app.js).
   Порядок в списке = порядок выполнения. Новый файл добавляй и в sw.js (PRE). */
(function(){
const M=[
  'js/core/app/fn/01-state.fn.js',
  'js/core/app/fn/02-scene3d.fn.js',
  'js/core/app/fn/03-paint-history.fn.js',
  'js/core/app/fn/04-view-input.fn.js',
  'js/core/app/fn/05-wideslim-import.fn.js',
  'js/core/app/fn/06-settings-poses.fn.js',
  'js/core/app/fn/07-library-export.fn.js',
  'js/core/app/fn/08-loop-newskin.fn.js',
  'js/core/app/fn/09-io-tools.fn.js',
  'js/core/app/fn/10-fx-dialogs.fn.js',
  'js/core/app/01-state.js',
  'js/core/app/02-scene3d.js',
  'js/core/app/03-paint-history.js',
  'js/core/app/04-view-input.js',
  'js/core/app/05-wideslim-import.js',
  'js/core/app/06-settings-poses.js',
  'js/core/app/07-library-export.js',
  'js/core/app/08-loop-newskin.js',
  'js/core/app/09-io-tools.js',
  'js/core/app/10-fx-dialogs.js',
  'js/core/app/11-move-parts.js'
];
Promise.all(M.map(u=>fetch(u).then(r=>{if(!r.ok)throw new Error(u);return r.text()})))
 .then(a=>{let bad=0;const h=()=>{bad=1};addEventListener('error',h);
  try{for(let i=0;i<a.length&&!bad;i++){const e=document.createElement('script');e.textContent=a[i]+'\n//# sourceURL='+M[i];document.head.appendChild(e)}}
  finally{removeEventListener('error',h)}})
 .catch(err=>{console.error('app: не загрузился модуль',err);
  document.body.innerHTML='<div style="padding:24px;font:16px sans-serif">Не удалось загрузить приложение. Проверьте соединение и обновите страницу.</div>'});
})();
