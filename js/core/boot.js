/* boot.js — заставка + настройки жестов (GEST) */
setTimeout(function(){var e=document.getElementById("splashScreen");if(e){e.style.opacity=0;setTimeout(function(){e.remove()},500)}},8000);

window.GEST_DEF={undo2:['Тап двумя пальцами — отмена'],redo3:['Тап тремя пальцами — повтор'],dbl:['Двойной тап по пустому месту — подогнать/приблизить'],lpick:['Долгое нажатие — взять цвет'],inertia:['Инерция при вращении модели'],qerase:['Удержание ✎ — ластик на один штрих']};
window.GEST={};try{Object.assign(window.GEST,JSON.parse(localStorage.getItem('sp_gest')||'{}'))}catch(e){}
window.gOn=k=>window.GEST[k]!==false;
