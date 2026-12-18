
(()=>{
if(window.__skinpaintErgoPack)return;window.__skinpaintErgoPack=true;
const $=id=>document.getElementById(id),st=$('stage');if(!st)return;
const clk=sel=>{const b=typeof sel==='string'?document.querySelector(sel):sel;if(b&&!b.disabled)b.click()};
const toast=m=>{const t=$('ts');if(!t)return;t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),1100)};
const key=k=>document.dispatchEvent(new KeyboardEvent('keydown',{key:k,bubbles:true}));
// панель быстрых действий в зоне большого пальца
const d=document.createElement('div');d.id='qd';
d.innerHTML='<span id="qh" title="Перетащи (двойной тап — на место)">⠿</span><button class="b q2" id="qsm" aria-label="Кисть меньше">−</button><button class="b q2" id="qsp" aria-label="Кисть больше">+</button><i></i><button class="b" id="qpe" aria-label="Кисть или ластик">✎</button><i></i><button class="b q2" id="qx" aria-label="Скрыть панель">✕</button><i></i><button class="b" id="qun" aria-label="Отменить">↶</button><button class="b" id="qrd" aria-label="Повторить">↷</button>';
st.appendChild(d);
const n=document.createElement('div');n.id='qn';n.setAttribute('aria-live','polite');n.setAttribute('aria-label','Текущий инструмент');st.appendChild(n);
const on=(id,f)=>$(id).addEventListener('click',f);
const hold=(id,f)=>{const b=$(id);let t,iv;const stop=()=>{clearTimeout(t);clearInterval(iv)};b.addEventListener('pointerdown',e=>{e.preventDefault();f();stop();t=setTimeout(()=>{iv=setInterval(f,90)},380)});['pointerup','pointercancel','pointerleave'].forEach(n=>b.addEventListener(n,stop))};
hold('qsm',()=>key('['));hold('qsp',()=>key(']'));hold('qun',()=>clk('#un'));hold('qrd',()=>clk('#rd'));
on('qpe',()=>{const cur=document.querySelector('#tb [data-t].on');clk(cur&&cur.dataset.t==='pen'?'[data-t=erase]':'[data-t=pen]')});
// состояние: имя инструмента, значок, доступность undo/redo
const sync=()=>{const c=document.querySelector('#tb [data-t].on');n.textContent=c?(c.getAttribute('aria-label')||c.title||'').replace(/\s*\(.\)$/,''):'';
$('qpe').textContent=c&&c.dataset.t==='erase'?'⌫':'✎';
$('qun').disabled=!!($('un')&&$('un').disabled);$('qrd').disabled=!!($('rd')&&$('rd').disabled)};
const mo=new MutationObserver(sync);
['tb','un','rd'].forEach(i=>{const e=$(i);if(e)mo.observe(e,{attributes:true,subtree:true,attributeFilter:['class','disabled']})});sync();

// Горячие клавиши обрабатываются основным редактором: здесь намеренно нет второго обработчика.
})();
