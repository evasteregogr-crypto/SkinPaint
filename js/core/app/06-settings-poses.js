/* 06-settings-poses — состояние, данные и код, выполняемый при загрузке (в исходном порядке). Функции зоны — в app/fn/06-settings-poses.fn.js */
let cfg={hq:true,hd:false,b3:'',c2:'checker',o2:'',ca:'#cfcfcf',cb:'#f0f0f0',ns:25,vc:true,vd:false,us:100,up:100,ub:18,ug:false,th:'',ac:'',lm:'bb',lb:100,ls:60,lf:true,ro:50,rs:100,uv:false,fg:true,g3:false,gs:1,ga:25,bp:'',vn:8,vk:60};const D0=Object.assign({},cfg);const rows=[];
try{Object.assign(cfg,JSON.parse(localStorage.getItem('sp_c')||'{}'))}catch(e){}
const BG=[['Тема',''],['Белый','#ffffff'],['Серый','#808080'],['Чёрный','#000000']];
mkRow('k3','b3',BG);mkRow('k2','c2',[['Шахматка','checker']].concat(BG.slice(1)));mkRow('ko','o2',BG);
$('ca').oninput=e=>{cfg.ca=e.target.value;setc('c2','checker')};$('cb').oninput=e=>{cfg.cb=e.target.value;setc('c2','checker')};
rows.push(()=>{$('ca').value=cfg.ca;$('cb').value=cfg.cb});
mkCh('kg','ug',[['Обычный',false],['Стеклянный',true]]);mkCh('kt','th',[['Авто',''],['Светлая','light'],['Тёмная','dark']]);
mkSl('ks','us','Размер интерфейса',80,150,'%');mkSl('ks','up','Прозрачность панелей',20,100,'%');mkSl('ks','ub','Размытие стекла',0,40,'px');
mkRow('ka','ac',[['Синий',''],['Зелёный','#2fa36b'],['Розовый','#e0507a'],['Оранж.','#ee8a2b']]);
mkCh('kl','lm',[['Blockbench','bb'],['Minecraft','mc'],['Плоский','flat']]);mkCh('kf','lf',[['Свет за камерой',true],['Свет за моделью',false]]);
mkSl('kz','lb','Яркость',40,160,'%');mkSl('kz','ls','Тени',0,100,'%');mkSl('kvn','vn','Количество шагов',2,24,'');mkSl('kvn','vk','Сила перехода',10,100,'%');
$('kr').onclick=()=>{Object.assign(cfg,D0);setc('us',D0.us)};
L1.position.set(-.5,1,.8);L2.position.set(.8,.15,.6);const SHC=[.6,.6,1,.5,.8,.8];
rows.forEach(f=>f());applyCfg();
$('st').onclick=()=>{$('sm').style.display='flex'};$('sx').onclick=()=>{$('sm').style.display='none'};
$('mr').onclick=()=>{mir=!mir;$('mr').classList.toggle('on',mir)};
const Z=o=>{const a=[0,1,2,3,4,5].map(()=>[0,0,0]);for(const k in o)a[k]=o[k];return a};
const PRE=[['Стоя',Z({})],['T-поза',Z({2:[0,0,-90],3:[0,0,90]})],['Ходьба',Z({2:[30,0,0],3:[-30,0,0],4:[-30,0,0],5:[30,0,0]})],['Бег',Z({2:[50,0,0],3:[-60,0,0],4:[-60,0,0],5:[40,0,0]})],['Сидя',Z({2:[-20,0,0],3:[-20,0,0],4:[-90,0,0],5:[-90,0,0]})],['Приветствие',Z({0:[0,20,0],2:[0,0,-165]})],['Руки вверх',Z({2:[0,0,-165],3:[0,0,165]})],['Зомби',Z({2:[-90,0,0],3:[-90,0,0]})],['Прыжок',Z({2:[0,0,-60],3:[0,0,60],4:[-20,0,-20],5:[-20,0,20]})]];
let pose=Z({}),cust=[];try{cust=JSON.parse(localStorage.getItem('sp_z')||'[]')}catch(e){}
const saveZ=()=>{try{localStorage.setItem('sp_z',JSON.stringify(cust))}catch(e){}};
['Голова','Правая рука','Левая рука','Правая нога','Левая нога'].forEach((n,k)=>$('zp').add(new Option(n,[0,2,3,4,5][k])));
$('zp').onchange=syncZ;
['x','y','z'].forEach((a,k)=>$('z'+a).oninput=e=>{pose[+$('zp').value][k]=+e.target.value;setPose(pose)});
$('zs').onclick=()=>{const n=$('zn').value.trim();if(!n)return;cust.push({n:n.slice(0,24),p:pose.map(a=>a.slice())});$('zn').value='';saveZ();listZ()};
$('zb').onclick=()=>{setView('3d');listZ();syncZ();$('zm').style.display='flex'};
$('zc').onclick=()=>{$('zm').style.display='none'};
let curTS='';
const NM={wand:'Замена цвета',bevel:'Оттенение',blur:'Размытие',stamp:'Детали',pick:'Пипетка',sel:'Выделение',shape:'Фигуры',pen:'Кисть',erase:'Ластик',noise:'Шум',light:'Свет и тень',fill:'Заливка'},SCH={bevel:['amt'],blur:['size','shape','amt'],stamp:['st'],shape:['fm','ff','gs'],pen:['size','shape','op','pat'],erase:['size','shape','op'],noise:['size','shape','amt'],light:['mode','size','shape','amt'],fill:['em','op'],wand:['em']};
const SHP=[['Квадрат','sq'],['Круг','ci'],['Ромб','di'],['Крест','cr'],['Разброс','sp']],MOD=[['Осветлить','light'],['Затемнить','dark'],['Контраст','contrast']];
const LB={gs:['Свет',-60,60,'%'],size:['Размер',1,16,'px'],op:['Непрозр.',5,100,'%'],amt:['Сила',1,100,'%']};
['pen','erase','noise','light','fill','wand','shape','bevel','blur','stamp'].forEach(t=>{const b=document.querySelector('[data-t='+t+']'),w=document.createElement('span');w.className='tw';b.replaceWith(w);w.appendChild(b);
 const g=document.createElement('button');g.className='b gb';g.innerHTML=ICON.cfg;g.onclick=()=>{if($('tp').style.display==='flex'&&curTS===t)closeTS();else openTS(t)};w.appendChild(g)});
lightIcon();syncTS();
let bc=color;
$('vmn').onclick=()=>{setc('vn',Math.max(2,(cfg.vn||8)-1))};$('vpl').onclick=()=>{setc('vn',Math.min(24,(cfg.vn||8)+1))};
$('vm').onclick=()=>{if(cfg.vx==='sat')setc('vx','val');else if(cfg.vx==='val'){setc('vx','');setc('vc',true)}else if(cfg.vc!==false)setc('vc',false);else setc('vx','sat');renderVar()};
$('vd').onclick=()=>{if(cfg.vb){setc('vb',false)}else if(cfg.vd){setc('vd',false);setc('vb',true)}else setc('vd',true);renderVar()};
$('vp').onclick=()=>{const [r,g,b]=h2r(color);let [h,sa,l]=rgb2hsl(r,g,b);h=(h+160)%360;l=l<.5?Math.min(.85,l+.4):Math.max(.15,l-.4);sa=Math.max(.35,sa);setColor(r2h(...hsl2rgb(h,sa,l)));toast('Контрастный цвет. Кнопка ⇄ вернёт прежний')};
document.querySelectorAll('.pc').forEach(addHandle);addHandle($('tb'));addHandle($('vr'));
renderVar();rows.push(renderVar);
updHist();

const E=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
