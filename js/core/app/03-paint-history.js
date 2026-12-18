/* 03-paint-history — состояние, данные и код, выполняемый при загрузке (в исходном порядке). Функции зоны — в app/fn/03-paint-history.fn.js */
// helpers
const h2r=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));
const r2h=(r,g,b)=>'#'+[r,g,b].map(v=>v.toString(16).padStart(2,'0')).join('');
const DEF=['#000000','#ffffff','#7f7f7f','#c0392b','#e67e22','#f1c40f','#27ae60','#16a085','#2980b9','#8e44ad','#e0ac82','#8d5a3b','#4a2f1b','#f5cba7'];
let pals=[{n:'Базовая',c:DEF}],pa=0,recents=[];
try{const z=JSON.parse(localStorage.getItem('sp_p')||'null');if(z&&z.l&&z.l.length){pals=z.l;pa=Math.min(z.a||0,pals.length-1)}}catch(e){}
const savePal=()=>{try{localStorage.setItem('sp_p',JSON.stringify({l:pals,a:pa}))}catch(e){}};
renderCols();
const MATP={
 s:{u:{t:42,f:.30,s:-.08,l:.55},d:{t:352,f:.35,s:.22,l:.45}},
 h:{u:{t:46,f:.18,s:-.15,l:.8},d:{t:268,f:.22,s:.12,l:.55}},
 c:{u:{t:56,f:.12,s:-.06,l:.65},d:{t:250,f:.18,s:.28,l:.6}}};
