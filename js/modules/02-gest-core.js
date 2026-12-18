
window.GEST_DEF={undo2:['Тап двумя пальцами — отмена'],redo3:['Тап тремя пальцами — повтор'],dbl:['Двойной тап по пустому месту — подогнать/приблизить'],lpick:['Долгое нажатие — взять цвет'],inertia:['Инерция при вращении модели'],qerase:['Удержание ✎ — ластик на один штрих']};
window.GEST={};try{Object.assign(window.GEST,JSON.parse(localStorage.getItem('sp_gest')||'{}'))}catch(e){}
window.gOn=k=>window.GEST[k]!==false;
