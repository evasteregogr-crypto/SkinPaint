/* market.js — рынок скинов и деталей конструктора + работы автора в профиле. Загружается из account.js */
(()=>{
if(window.seMarket)return;window.seMarket=1;
const tab=document.getElementById('mkt');if(!tab)return;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const CATS={skin:'Кожа',eyes:'Глаза',hair:'Волосы',wear:'Одежда',pants:'Штаны',acc:'Аксессуары'};
const PAGE=30,SEL='*,profiles!items_author_fkey(name),saves(count)';
let kind='skin',cat='',list=[],more=false,job=0,uid=null,modal=null;

const st=document.createElement('style');st.textContent=
'#mnt{overflow-x:auto;scrollbar-width:none}#mnt .mt{flex:1 0 auto;padding:0 8px}'
+'.mk{display:flex;flex-direction:column;gap:10px}.mk .b{min-height:44px}.mk-row{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none}.mk-row .b{flex:1 0 auto}'
+'.mk-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px}'
+'.mk-card{display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px;border-radius:12px;border:1px solid var(--mn-line,var(--bd));background:var(--mn-panel2,var(--card));color:var(--mn-text,var(--fg));overflow:hidden;cursor:pointer}'
+'.mk-card img,.mk-card canvas{width:100%;height:130px;object-fit:contain}.mk-card span{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.mk canvas,#mkmodal canvas{image-rendering:pixelated}'
+'#mkmodal{position:fixed;inset:0;z-index:110;overflow:auto;padding:calc(env(safe-area-inset-top) + 12px) 16px 30px;background:var(--mn-bg,var(--bg));color:var(--mn-text,var(--fg))}'
+'#mkmodal .mk{max-width:420px;margin:0 auto;text-align:center}#mkmodal .big{width:100%;max-height:320px;object-fit:contain}#mkmodal textarea.ac-in{padding:10px 12px;min-height:80px}#mkmodal label{display:flex;flex-direction:column;gap:4px;text-align:left}';
document.head.appendChild(st);

const S=()=>window.SE||{};
const url=p=>S().sb.storage.from('market').getPublicUrl(p).data.publicUrl;
const img=src=>new Promise((ok,no)=>{const i=new Image();i.crossOrigin='anonymous';i.onload=()=>ok(i);i.onerror=()=>no(new Error('Не удалось открыть картинку'));i.src=src});
/* вид спереди из развёртки 64×64 */
function dress(part,cat){
 const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.fillStyle='#b9a89a';
 [[0,0,32,16],[16,16,24,16],[40,16,16,16],[0,16,16,16],[16,48,16,16],[32,48,16,16]].forEach(r=>g.fillRect(...r));
 if(cat==='eyes')g.drawImage(part,8,8,8,8,8,8,8,8);
 else if(cat==='pants')[[0,16],[0,32],[16,48],[0,48]].forEach(([x,y])=>g.drawImage(part,x,y,16,16,x,y,16,16));
 else g.drawImage(part,0,0);
 return c;
}
async function front(cv,it){
 const raw=await img(url(it.file_path)),i=it.kind==='part'?dress(raw,it.cat):raw,a=it.model==='s'?3:4;cv.width=16;cv.height=32;const g=cv.getContext('2d');g.imageSmoothingEnabled=false;
 const d=(sx,sy,w,h,x,y)=>g.drawImage(i,sx,sy,w,h,x,y,w,h);
 d(8,8,8,8,4,0);d(20,20,8,12,4,8);d(44,20,a,12,4-a,8);d(36,52,a,12,12,8);d(4,20,4,12,4,20);d(20,52,4,12,8,20);
 d(40,8,8,8,4,0);d(20,36,8,12,4,8);d(44,36,a,12,4-a,8);d(52,52,a,12,12,8);d(4,36,4,12,4,20);d(4,52,4,12,8,20);
}
const paint=(root,items)=>root.querySelectorAll('canvas[data-id]').forEach(c=>{const it=items.find(x=>x.id===c.dataset.id);if(it)front(c,it).catch(()=>{})});
const covers=it=>[it.cover1,it.cover2].filter(Boolean);
const card=it=>'<button type="button" class="mk-card" data-open="'+esc(it.id)+'">'+(covers(it)[0]?'<img loading="lazy" alt="" src="'+esc(url(covers(it)[0]))+'">':'<canvas data-id="'+esc(it.id)+'"></canvas>')+'<span>'+esc(it.title)+'</span></button>';
const chip=(a,v,t,on)=>'<button type="button" class="b'+(on?' on':'')+'" data-'+a+'="'+v+'">'+t+'</button>';

function draw(msg){
 tab.innerHTML='<div class="mk"><h4>Рынок</h4><div class="mk-row">'+chip('kind','skin','Скины',kind==='skin')+chip('kind','part','Конструктор',kind==='part')+'</div>'
  +(kind==='part'?'<div class="mk-row">'+chip('cat','','Все',!cat)+Object.keys(CATS).map(k=>chip('cat',k,CATS[k],cat===k)).join('')+'</div>':'')
  +(S().me?'<button type="button" class="b on" data-add="1">＋ Выложить</button>':'<div class="fh">Чтобы выкладывать работы, войдите во вкладке «Профиль».</div>')
  +(msg?'<div class="fh">'+esc(msg)+'</div>':list.length?'<div class="mk-grid">'+list.map(card).join('')+'</div>':'<div class="fh">Пока пусто</div>')
  +(more?'<button type="button" class="b" data-more="1">Показать ещё</button>':'')+'<button type="button" class="b" data-reload="1">Обновить</button></div>';
 if(!msg)paint(tab,list);
}
async function load(add){
 if(!S().sb){draw('Нет связи с сервером');return}
 const n=++job;if(!add){list=[];more=false;draw('Загрузка…')}
 let q=S().sb.from('items').select(SEL).eq('kind',kind).order('created_at',{ascending:false}).range(list.length,list.length+PAGE-1);
 if(kind==='part'&&cat)q=q.eq('cat',cat);
 const {data,error}=await q;if(n!==job)return;
 if(error){draw('Ошибка: '+error.message);return}
 list=list.concat(data);more=data.length===PAGE;draw();
}

const close=()=>{if(modal){modal.remove();modal=null}};
function open(html){close();modal=document.createElement('div');modal.id='mkmodal';
 modal.innerHTML='<div class="mk"><button type="button" class="b" data-close="1">‹ Назад</button>'+html+'<div class="ac-msg"></div></div>';
 modal.addEventListener('keydown',e=>e.stopPropagation());document.body.appendChild(modal);return modal}
const say=t=>{const m=modal&&modal.querySelector('.ac-msg');if(m)m.textContent=t};

const blobOf=async p=>{const r=await fetch(url(p));if(!r.ok)throw new Error('Файл не загрузился');return r.blob()};
const dataUrl=b=>new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(b)});
/* отметка «сохранили» — одна от человека, свои работы не считаются */
async function mark(it){const {sb,me}=S();if(me&&me.id!==it.author)await sb.from('saves').upsert({user_id:me.id,item_id:it.id},{ignoreDuplicates:true})}
async function download(it){
 const u=URL.createObjectURL(await blobOf(it.file_path)),a=document.createElement('a');a.href=u;a.download='skin.png';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),5000);
 await mark(it);say('Готово');
}
async function toCons(it){
 const d=await dataUrl(await blobOf(it.file_path)),id='mk'+it.id;
 if(it.cat==='skin'){
  if(!lib.some(x=>x.id===id)){lib.unshift({id,n:it.title,d,f:'',m:it.model,sk:1});if(!await saveAll())throw new Error('Не удалось сохранить');renderMenu()}
 }else{
  const k='sp_'+it.cat,a=JSON.parse(localStorage.getItem(k)||'[]');
  if(!a.some(x=>x.id===id)){a.push({id,n:it.title,d,g:it.gender||undefined});localStorage.setItem(k,JSON.stringify(a))}
 }
 await mark(it);say('Добавлено в конструктор: '+CATS[it.cat]);
}
async function remove(it){
 const {sb}=S();const r=await sb.from('items').delete().eq('id',it.id);if(r.error)throw r.error;
 await sb.storage.from('market').remove([it.file_path,it.cover1,it.cover2].filter(Boolean));
 close();load();if(window.seRedraw)window.seRedraw();
}
function show(it){
 const mine=S().me&&S().me.id===it.author,part=it.kind==='part';
 const m=open((covers(it).length?covers(it).map(p=>'<img class="big" alt="" src="'+esc(url(p))+'">').join(''):'<canvas class="big" data-id="'+esc(it.id)+'"></canvas>')
  +'<b>'+esc(it.title)+'</b><div class="fh">'+esc(it.profiles&&it.profiles.name)+(part?' · '+CATS[it.cat]:'')+' · сохранили: '+((it.saves&&it.saves[0]&&it.saves[0].count)||0)+'</div><div>'+esc(it.descr)+'</div>'
  +'<button type="button" class="b on" data-do="png">Скачать PNG</button>'+(part?'<button type="button" class="b" data-do="cons">Сохранить в конструктор</button>':'')
  +(mine?'<button type="button" class="b" data-do="del">Удалить мою работу</button>':''));
 paint(m,[it]);let sure=false,busy=false;
 m.onclick=async e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.close)return close();
  const a=b.dataset.do;if(!a||busy)return;
  if(a==='del'&&!sure){sure=true;b.textContent='Точно удалить? Нажмите ещё раз';return}
  busy=true;say('Подождите…');
  try{await {png:download,cons:toCons,del:remove}[a](it)}catch(x){say(x.message||'Ошибка')}
  busy=false};
}

/* обложка: уменьшить до 512 px, JPEG */
async function cover(file){const u=URL.createObjectURL(file);try{const i=await img(u),k=Math.min(1,512/Math.max(i.width,i.height)),c=document.createElement('canvas');
 c.width=Math.round(i.width*k);c.height=Math.round(i.height*k);const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(i,0,0,c.width,c.height);
 return await new Promise((ok,no)=>c.toBlob(b=>b?ok(b):no(new Error('Не удалось обработать обложку')),'image/jpeg',.85))}finally{URL.revokeObjectURL(u)}}
async function checkSkin(file){const u=URL.createObjectURL(file);try{const i=await img(u);if(file.type!=='image/png'||i.width!==64||i.height!==64)throw new Error('Нужен файл PNG размером 64×64')}finally{URL.revokeObjectURL(u)}}

const opt=o=>Object.keys(o).map(k=>'<option value="'+k+'">'+o[k]+'</option>').join('');
const field=(t,h)=>'<label>'+t+h+'</label>';
const file=(n,accept)=>'<input class="ac-in" style="padding-top:10px" type="file" name="'+n+'" accept="'+accept+'">';
function form(k){
 const part=k==='part';
 const m=open('<div class="mk-row">'+chip('form','skin','Скин',!part)+chip('form','part','Конструктор',part)+'</div>'
  +(part?field('Категория','<select class="ac-in" name="cat"><option value="">Выберите категорию</option>'+opt(CATS)+'</select>'):'')
  +field('Название','<input class="ac-in" name="title" maxlength="40">')+field('Описание','<textarea class="ac-in" name="descr" maxlength="300"></textarea>')
  +field('Модель','<select class="ac-in" name="model">'+opt({c:'Wide (обычная)',s:'Slim (тонкая)'})+'</select>')
  +(part?field('Для волос: пол','<select class="ac-in" name="gender">'+opt({f:'Женские',m:'Мужские'})+'</select>'):'')
  +field(part?'1. Файл детали (PNG 64×64)':'Файл скина (PNG 64×64)',file('png','image/png'))
  +(part?field('2. Обложка (не обязательно)',file('c1','image/*'))+field('3. Вторая обложка (не обязательно)',file('c2','image/*')):'')
  +'<button type="button" class="b on" data-do="pub">Выложить</button>');
 let busy=false;
 if(part&&cat)m.querySelector('[name=cat]').value=cat;
 m.onclick=async e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.close)return close();
  if(b.dataset.form)return form(b.dataset.form);
  if(b.dataset.do!=='pub'||busy)return;
  const v=n=>{const x=m.querySelector('[name='+n+']');return x?x.type==='file'?x.files[0]:x.value.trim():''};
  const {sb,me}=S(),done=[];busy=true;b.disabled=true;
  try{
   if(!me)throw new Error('Сначала войдите в аккаунт');
   if(part&&!v('cat'))throw new Error('Выберите категорию');
   if(!v('title'))throw new Error('Напишите название');
   if(!v('png'))throw new Error('Выберите файл PNG');
   say('Загружаю…');await checkSkin(v('png'));
   const files=[[v('png'),'png']];if(part)for(const n of ['c1','c2'])if(v(n))files.push([await cover(v(n)),'jpg']);
   for(const [body,ext] of files){const p=me.id+'/'+Date.now().toString(36)+Math.random().toString(36).slice(2,8)+'.'+ext;
    const r=await sb.storage.from('market').upload(p,body,{contentType:ext==='png'?'image/png':'image/jpeg'});if(r.error)throw r.error;done.push(p)}
   const c=part?v('cat'):'skin';
   const r=await sb.from('items').insert({author:me.id,kind:k,cat:c,title:v('title'),descr:v('descr'),model:v('model'),gender:c==='hair'?v('gender'):null,file_path:done[0],cover1:done[1]||null,cover2:done[2]||null});
   if(r.error)throw r.error;
   close();kind=k;cat='';load();if(window.seRedraw)window.seRedraw();
  }catch(x){if(done.length)await sb.storage.from('market').remove(done);say(x.message||'Ошибка');b.disabled=false}
  busy=false};
}

tab.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.kind){kind=d.kind;cat='';load()}else if(d.cat!==undefined){cat=d.cat;load()}else if(d.more)load(true);else if(d.reload)load();
 else if(d.add)form(kind);else if(d.open){const it=list.find(x=>x.id===d.open);if(it)show(it)}});

/* работы автора в профиле */
let works=[],wjob=0;
async function mine(){
 const box=document.getElementById('ac-works'),{sb,me}=S();if(!box||!sb||!me)return;
 const n=++wjob,{data,error}=await sb.from('items').select(SEL).eq('author',me.id).order('created_at',{ascending:false});if(n!==wjob)return;
 if(error){box.textContent='Ошибка: '+error.message;return}
 works=data;const total=data.reduce((s,x)=>s+((x.saves&&x.saves[0]&&x.saves[0].count)||0),0);
 box.innerHTML='<div class="mk"><div class="fh">Сохранили: '+total+'</div>'+(data.length?'<div class="mk-grid">'+data.map(card).join('')+'</div>':'<div class="fh">Работ пока нет. Выложите первую на вкладке «Рынок».</div>')+'</div>';
 paint(box,data);box.onclick=e=>{const b=e.target.closest('[data-open]');if(b){const it=works.find(x=>x.id===b.dataset.open);if(it)show(it)}};
}
function sync(){const id=S().me?S().me.id:'';if(id!==uid){uid=id;load()}mine()}
document.addEventListener('se',sync);
if(window.SE)sync();
})();
