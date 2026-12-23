/* market.js — рынок скинов и деталей конструктора + работы автора в профиле. Загружается из account.js */
(()=>{
if(window.seMarket)return;window.seMarket=1;
const tab=document.getElementById('mkt');if(!tab)return;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const CATS={skin:'Кожа',eyes:'Глаза',hair:'Волосы',wear:'Одежда',pants:'Штаны',acc:'Аксессуары'};
const PAGE=30,SEL='*,profiles!items_author_fkey(name,avatar_url),saves(count),likes(count)';
let kind='skin',cat='',list=[],more=false,job=0,uid=null,modal=null;

const st=document.createElement('style');st.textContent=
'#mnt{overflow-x:auto;scrollbar-width:none}#mnt .mt{flex:1 0 auto;padding:0 8px}'
+'.mk{display:flex;flex-direction:column;gap:10px}.mk .b{min-height:44px}.mk-row{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none}.mk-row .b{flex:1 0 auto}'
+'.mk-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}'
+'.mk-card{display:flex;flex-direction:column;gap:6px;padding:8px;min-width:0;border-radius:16px;border:1px solid var(--mn-line,var(--bd));background:var(--mn-panel2,var(--card));color:var(--mn-text,var(--fg));cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.22);transition:transform .12s}.mk-card:active{transform:scale(.97)}'
+'.mk-pic{height:150px;border-radius:12px;background:radial-gradient(circle at 50% 35%,rgba(255,255,255,.12),rgba(0,0,0,.18));overflow:hidden}.mk-pic img,.mk-pic canvas{width:100%;height:100%;object-fit:contain}'
+'.mk-title{font-weight:600;text-align:left;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
+'.mk-foot{display:flex;align-items:center;justify-content:space-between;gap:6px}'
+'.mk-who{display:flex;align-items:center;gap:6px;min-width:0;font-size:12px;opacity:.85}.mk-who img,.mk-who i{width:22px;height:22px;flex:none;border-radius:50%;object-fit:cover}.mk-who i{display:flex;align-items:center;justify-content:center;font-style:normal;background:var(--mn-blue,var(--ac));color:#fff}.mk-who em{font-style:normal;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
+'.mk-like{flex:none;min-height:32px;padding:0 10px;border-radius:999px;border:1px solid var(--mn-line,var(--bd));background:transparent;color:var(--mn-text,var(--fg));font:600 13px system-ui,sans-serif}.mk-like.on{color:#ff5a72;border-color:#ff5a72}.mk-like b{font-weight:600}'
+'#mkmodal .mk-foot .mk-who{font-size:15px}#mkmodal .mk-who img,#mkmodal .mk-who i{width:36px;height:36px}#mkmodal .big{border-radius:16px;background:rgba(0,0,0,.18)}'
+'.mk-who{cursor:pointer}.mk-stats{display:flex;justify-content:center;gap:4px}.mk-stat{flex:1;display:flex;flex-direction:column;align-items:center;padding:6px 0;border:0;background:transparent;color:var(--mn-text,var(--fg));font:12px system-ui,sans-serif}.mk-stat b{font-size:19px}.mk-stat span{opacity:.65}'
+'.mk-head{display:flex;flex-direction:column;align-items:center;gap:8px;font-size:20px}.mk-head img,.mk-head i{width:96px;height:96px;border-radius:50%;object-fit:cover}.mk-head i{display:flex;align-items:center;justify-content:center;font-style:normal;background:var(--mn-blue,var(--ac));color:#fff;font-size:36px}'
+'#mkmodal .mk-person{font-size:16px;padding:8px;opacity:1}#mkmodal .mk-person img,#mkmodal .mk-person i{width:44px;height:44px}'
+'#mkmodal{position:fixed;inset:0;z-index:110;overflow:auto;padding:calc(env(safe-area-inset-top) + 12px) 16px 30px;background:var(--mn-bg,var(--bg));color:var(--mn-text,var(--fg))}'
+'#mkmodal .mk{max-width:420px;margin:0 auto;text-align:center}#mkmodal .big{width:100%;max-height:320px;object-fit:contain}#mkmodal textarea.ac-in{padding:10px 12px;min-height:80px}#mkmodal label{display:flex;flex-direction:column;gap:4px;text-align:left}';
document.head.appendChild(st);

const S=()=>window.SE||{};
const url=p=>S().sb.storage.from('market').getPublicUrl(p).data.publicUrl;
const img=src=>new Promise((ok,no)=>{const i=new Image();i.crossOrigin='anonymous';i.onload=()=>ok(i);i.onerror=()=>no(new Error('Не удалось открыть картинку'));i.src=src});
/* манекены конструктора: Wide и Slim */
const MAN={c:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAERlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAAQKADAAQAAAABAAAAQAAAAABGUUKwAAACqElEQVR4Ae1avUoDQRC+SEAhnYIJRERR8RXSW9rZ+Aj2Poex0MoqWIiVVj5EsL5GUPzBQCK2Kaw0u/DB3mTvdjebuHvcHMje7Ox8s/ftZm7Wm1piuB7S99+iIb3uZZE6ueud1QoHBFbWbfx3dje0w/rPn7K/3Wxp9YPRUNsfU+dSTJMJMRcmIATrMfnkHRDTaoSYi9VbANE+b4JliPZ5c68fDLuF7/nbdC3PVvZf760W6m9eTgvxV3bOg+YJcgd0muvah+iPvmT/Vquh1b8Nx7K/sb2p1Y9fP2T/cntfq/8ZPGn7/7OTg6AN20ftJBF/uKiM/jK2ld8BVm+B+0F2bamc1ZZL4h0g1gvRPm/tEO3z9Ij2efoYon3e3KbewfT8T8/7pvM9taeOKR7Vu+JTPJM99aeNATj/IwPEed8244M9dUbxqN4Vn+LZ2qt+OQaobOAezEJ2ZZbaAwetKx7s0FJ8H7waPQu00hP4ke3V40VGrh9/Z+TDhpIhTTTUPjN4Ipjw6HgTvgnPdNbInAXwNkDuj+iPXB/RHrk9ojvOEtSePowJj4434ZvwYE9xVbnyMYAJULdDFe95B1Rx1dVn5h2gslHFe94BVVx19ZllJogMDgpkWJCRAUKmGZbJHnZoTXgYh9aE74oHXG6ZAWaAGWAGmAFmgBlgBpgBZoAZYAaYAWagmgxM1Qf40kDrA1y/3/vau85/If8TFPUBao2AqC9AjYHNBH3tbXxgzEIIAHgZWm2FiO/Efb/f+9q7zN+bAFpfQGuLaS0xrR2m3/9d7U3f/01kzOUnIOoDUCMgHIr6AtQYCFnUF6DGQMiivgA1BkL2tRcYs15zIWBW5zHYMQExrELIOfAOCMl+DL55B8SwCiHnwDsgJPsx+PZOhcVD+H6/97X3IfIPyigIxGlhpKAAAAAASUVORK5CYII=',s:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAERlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAAQKADAAQAAAABAAAAQAAAAABGUUKwAAACuklEQVR4Ae1avUoDQRBOJKCQTkEDEVFUfAV7SzsbH8He5zAWWlkFC7HSyocQ6zSC4g8GotimsFLn5IO9ydzuXu7ibrgJ6DozO9/OfbuZ23WnXnN8bnov37Yu3c6pzVy76h7VrR0CGxs+429vLIvdbh/eEn17qSXa++8DUR+TciamYELEogSEYD2mMXUFxDQbIWLxegsg22cFOA3ZPiv2xs6gY33PX/YWsnwT/fnmvNV+8XhoxZ9bPw66T0hWwPbSovgQt+8fiX611RTtz4Nhom+urYj24dNrop9tb4n2r/69qP9PpSZBH7b32rUa/eDDZeinsa38CvB6C1z303PL5bR1uiRdATRfyPZZc4dsn2VHts+yx5Dts2IbeQfz8z8/77vO99yfD8zxuD0Pvonl8uPjQBZzAM7/2AHivO+744M/BkHL8aBHmwffxPL1wzhmqznAZAN/g13IeRnm/sBBmxcPfmhN/KJYdX4WaPUOME7Snt2dpOTG/mdK3m0aO6RfC/dPdf4VXHi8vw3fhuV7xkidBfA2wN4f2R97fWR77O2R3XGW4P78YVx4vL8N34YFP44nyZXPAUqAtCyqpNMVUKXZlp5VV4DESpV0ugKqNNvSsyY7Qezg0AG7LMjYAULmOy2XP/zQuvDQD60NPy8WMLVVBpQBZUAZUAaUAWVAGVAGlAFlQBlQBpSB6jIwUh9QlApeH2De4RO26x7f9Dd9XX7jxj2R/wlSfYBZI0D1Bagx8AmU+/r4jNtnIgSMG0wIP7FCpGgg5v09YeW9wzf98/rmjb1wDphkfUEZ9/8uQkr5ClB9AGoEaECqL0CNAclUX4AaA5KpvgA1BiRL/qSnj+T7ZynndykElBNKGBQlIAzv8YyqKyCeuQgTia6AMLzHM6qugHjmIkwkpZwFbPf39FiuO3ybv8u3KG0/5AgF3/UrqPsAAAAASUVORK5CYII='};
function dress(man,part,cat){
 const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.drawImage(man,0,0);
 if(cat==='eyes'){g.drawImage(c,11,12,1,1,9,12,1,1);g.drawImage(c,11,12,1,1,14,12,1,1);[8,40].forEach(x=>g.drawImage(part,x,8,8,8,x,8,8,8))}
 else if(cat==='pants')[[0,16],[0,32],[16,48],[0,48]].forEach(([x,y])=>g.drawImage(part,x,y,16,16,x,y,16,16));
 else g.drawImage(part,0,0);
 return c;
}
/* 3D-превью: одна сцена на все карточки, второй слой чуть крупнее первого */
const need3d=()=>new Promise((ok,no)=>{let n=0;(function w(){if(window.THREE)return ok();if(++n>100)return no();setTimeout(w,100)})()});
let gl,cam;
function box(w,h,d,u,v,grow,map){
 const G=new THREE.BoxGeometry(w+grow,h+grow,d+grow),uv=G.attributes.uv;
 [[u+d+w,v+d,d,h],[u,v+d,d,h],[u+d,v,w,d],[u+d+w,v,w,d],[u+d,v+d,w,h],[u+2*d+w,v+d,w,h]].forEach(([x,y,fw,fh],f)=>
  [[0,0],[1,0],[0,1],[1,1]].forEach(([s,t],k)=>uv.setXY(f*4+k,(x+s*fw)/64,1-(y+t*fh)/64)));
 const col=new Float32Array(72);[.82,.82,1,.6,1,.62].forEach((k,f)=>col.fill(k,f*12,f*12+12));G.setAttribute('color',new THREE.BufferAttribute(col,3));
 return new THREE.Mesh(G,new THREE.MeshBasicMaterial({map,vertexColors:true,transparent:!!grow,alphaTest:.5}));
}
/* как в конструкторе: высота центра, видимые высота и ширина */
const CAM={eyes:[26,19,15],hair:[25,22,18],wear:[18,21,21],pants:[6.5,18,14]};
function render(cv,tex,slim,focus){
 const v=CAM[focus],W=v?320:200,H=320;
 if(!gl){gl=new THREE.WebGLRenderer({antialias:true,alpha:true});cam=new THREE.PerspectiveCamera(35,1,1,400)}
 gl.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();
 if(v){cam.position.set(0,v[0]+2,Math.max(v[1]*1.59,v[2]*1.59/cam.aspect)+4);cam.lookAt(0,v[0],0)}else{cam.position.set(0,22,66);cam.lookAt(0,16,0)}
 const map=new THREE.CanvasTexture(tex);map.magFilter=map.minFilter=THREE.NearestFilter;
 const sc=new THREE.Scene(),man=new THREE.Group(),a=slim?3:4;
 [[8,8,8,0,0,32,0,0,28],[8,12,4,16,16,16,32,0,18],[a,12,4,40,16,40,32,-4-a/2,18],[a,12,4,32,48,48,48,4+a/2,18],[4,12,4,0,16,0,32,-2,6],[4,12,4,16,48,0,48,2,6]]
 .forEach(([w,h,d,u,v,ou,ov,x,y])=>[box(w,h,d,u,v,0,map),box(w,h,d,ou,ov,.5,map)].forEach(m=>{m.position.set(x,y,0);man.add(m)}));
 man.rotation.y=.5;sc.add(man);gl.render(sc,cam);
 cv.width=W;cv.height=H;cv.getContext('2d').drawImage(gl.domElement,0,0,W,H);
 man.children.forEach(m=>{m.geometry.dispose();m.material.dispose()});map.dispose();
}
async function front(cv,it){
 const raw=await img(url(it.file_path));await need3d();
 render(cv,dress(it.kind==='part'?await img(MAN[it.model]):raw,raw,it.kind==='part'?it.cat:'skin'),it.model==='s',it.kind==='part'?it.cat:'');
}
const paint=(root,items)=>root.querySelectorAll('canvas[data-id]').forEach(c=>{const it=items.find(x=>x.id===c.dataset.id);if(it)front(c,it).catch(()=>{})});
const liked=new Set(),seen=new Map();
const num=(it,k)=>(it[k]&&it[k][0]&&it[k][0].count)||0;
const who=it=>{const p=it.profiles||{};return '<span class="mk-who" role="button" data-user="'+esc(it.author)+'">'+(p.avatar_url?'<img alt="" loading="lazy" src="'+esc(p.avatar_url)+'">':'<i>'+esc((p.name||'?')[0].toUpperCase())+'</i>')+'<em>'+esc(p.name)+'</em></span>'};
const like=it=>'<button type="button" class="mk-like'+(liked.has(it.id)?' on':'')+'" data-like="'+esc(it.id)+'" aria-label="Лайк">'+(liked.has(it.id)?'♥':'♡')+' <b>'+num(it,'likes')+'</b></button>';
/* какие из этих работ я уже лайкнул */
async function myLikes(items){
 items.forEach(x=>seen.set(x.id,x));const {sb,me}=S();if(!me||!items.length)return;
 const {data}=await sb.from('likes').select('item_id').eq('user_id',me.id).in('item_id',items.map(x=>x.id));
 (data||[]).forEach(x=>liked.add(x.item_id));
}
const busyLikes=new Set();
async function toggle(id){
 const {sb,me}=S(),it=seen.get(id);if(!it)return;
 if(!me){const t='Чтобы ставить лайки, войдите в аккаунт';if(modal)say(t);else try{toast(t)}catch(e){}return}
 if(busyLikes.has(id))return;busyLikes.add(id);
 const on=liked.has(id);
 const set=v=>{v?liked.add(id):liked.delete(id);it.likes=[{count:Math.max(0,num(it,'likes')+(v?1:-1))}];
  [...list,...works].forEach(x=>{if(x.id===id)x.likes=it.likes});
  document.querySelectorAll('[data-like="'+id+'"]').forEach(b=>{b.outerHTML=like(it)})};
 set(!on);
 const r=on?await sb.from('likes').delete().eq('user_id',me.id).eq('item_id',id):await sb.from('likes').upsert({user_id:me.id,item_id:id},{ignoreDuplicates:true});
 if(r.error)set(on);busyLikes.delete(id);
}
const covers=it=>[it.cover1,it.cover2].filter(Boolean);
const card=it=>'<div class="mk-card" data-open="'+esc(it.id)+'" role="button" tabindex="0"><div class="mk-pic">'+(covers(it)[0]?'<img loading="lazy" alt="" src="'+esc(url(covers(it)[0]))+'">':'<canvas data-id="'+esc(it.id)+'"></canvas>')+'</div><span class="mk-title">'+esc(it.title)+'</span><div class="mk-foot">'+who(it)+like(it)+'</div></div>';
const chip=(a,v,t,on)=>'<button type="button" class="b'+(on?' on':'')+'" data-'+a+'="'+v+'">'+t+'</button>';

function draw(msg){
 tab.innerHTML='<div class="mk"><h4>Рынок</h4><div class="mk-row">'+chip('kind','skin','Скины',kind==='skin')+chip('kind','part','Конструктор',kind==='part')+'</div>'
  +(kind==='part'?'<div class="mk-row">'+chip('cat','','Все',!cat)+Object.keys(CATS).map(k=>chip('cat',k,CATS[k],cat===k)).join('')+'</div>':'')
  +(S().me?'<button type="button" class="b on" data-add="1">＋ Выложить</button>':'<div class="fh">Чтобы выкладывать работы, войдите во вкладке «Профиль».</div>')
  +(msg?'<div class="fh">'+esc(msg)+'</div>':list.length?'<div class="mk-grid">'+list.map(card).join('')+'</div>':'<div class="fh">Пока пусто</div>')
  +(more?'<button type="button" class="b" data-more="1">Показать ещё</button>':'')+'<button type="button" class="b" data-reload="1">Обновить</button></div>';
 if(!msg)paint(tab,list);
}
let offset=0;
const query=()=>{let q=S().sb.from('items').select(SEL).eq('kind',kind).order('created_at',{ascending:false});if(kind==='part'&&cat)q=q.eq('cat',cat);return q};
async function load(add){
 if(!S().sb){draw('Нет связи с сервером');return}
 const n=++job,{sb,me}=S();if(!add){list=[];offset=0;more=false;draw('Загрузка…')}
 const {data,error}=await query().range(offset,offset+PAGE-1);if(n!==job)return;
 if(error){draw('Ошибка: '+error.message);return}
 let fav=[];
 if(!add&&me){const f=await sb.from('follows').select('author').eq('follower',me.id);
  if(f.data&&f.data.length){const r=await query().in('author',f.data.map(x=>x.author)).limit(PAGE);fav=r.data||[]}}
 if(n!==job)return;
 offset+=data.length;more=data.length===PAGE;
 /* две работы из подписок на одну остальную */
 const ids=new Set([...list,...fav].map(x=>x.id)),rest=data.filter(x=>!ids.has(x.id)),mix=[];
 while(fav.length||rest.length)mix.push(...fav.splice(0,2),...rest.splice(0,1));
 await myLikes(mix);if(n!==job)return;
 const have=new Set(list.map(x=>x.id));list=list.concat(mix.filter(x=>!have.has(x.id)));draw();
}

/* окна: стек, чтобы «Назад» возвращал к предыдущему */
let stack=[],vjob=0;
const drop=()=>{if(modal){modal.remove();modal=null}};
const close=()=>{vjob++;stack=[];drop()};
const go=fn=>{stack.push(fn);fn()};
const back=()=>{vjob++;stack.pop();if(stack.length)stack[stack.length-1]();else drop()};
/* общие нажатия: лайк, автор, работа */
function common(t){
 const h=t.closest('[data-like]');if(h){toggle(h.dataset.like);return true}
 const u=t.closest('[data-user]');if(u){const id=u.dataset.user;go(()=>channel(id));return true}
 const c=t.closest('[data-open]');if(c){const it=seen.get(c.dataset.open);if(it)go(()=>show(it));return true}
 return false;
}
function open(html,handler){drop();modal=document.createElement('div');modal.id='mkmodal';
 modal.innerHTML='<div class="mk"><button type="button" class="b" data-close="1">‹ Назад</button>'+html+'<div class="ac-msg"></div></div>';
 modal.addEventListener('keydown',e=>e.stopPropagation());
 modal.onclick=e=>{if(e.target.closest('[data-close]'))return back();if(common(e.target))return;const b=e.target.closest('button');if(b&&handler)handler(b)};
 document.body.appendChild(modal);return modal}
const say=t=>{const m=modal&&modal.querySelector('.ac-msg');if(m)m.textContent=t};

const face=p=>p.avatar_url?'<img alt="" src="'+esc(p.avatar_url)+'">':'<i>'+esc((p.name||'?')[0].toUpperCase())+'</i>';
const count=async(col,id)=>{const r=await S().sb.from('follows').select('*',{count:'exact',head:true}).eq(col,id);return r.count||0};
async function stats(id,items){
 const [subs,fans]=await Promise.all([count('follower',id),count('author',id)]);
 const st=(n,t,d)=>'<button type="button" class="mk-stat"'+d+'><b>'+n+'</b><span>'+t+'</span></button>';
 return '<div class="mk-stats">'+st(subs,'Подписки',' data-list="follows" data-id="'+esc(id)+'"')+st(fans,'Подписчики',' data-list="fans" data-id="'+esc(id)+'"')
  +st(items.reduce((a,x)=>a+num(x,'likes'),0),'Лайки','')+'</div>';
}
const openList=b=>{const {list:t,id}=b.dataset;if(t)go(()=>people(id,t))};
async function people(id,type){
 open('<div class="fh">Загрузка…</div>');const n=++vjob;
 const [mineCol,otherCol]=type==='follows'?['follower','author']:['author','follower'];
 const {data,error}=await S().sb.from('follows').select('who:profiles!follows_'+otherCol+'_fkey(id,name,avatar_url)').eq(mineCol,id);
 if(n!==vjob)return;if(error){say(error.message);return}
 open('<h4>'+(type==='follows'?'Подписки':'Подписчики')+'</h4>'+(data.length?data.map(x=>'<div class="mk-person mk-who" role="button" data-user="'+esc(x.who.id)+'">'+face(x.who)+'<em>'+esc(x.who.name)+'</em></div>').join(''):'<div class="fh">Пока никого</div>'));
}
async function channel(id){
 open('<div class="fh">Загрузка…</div>');const n=++vjob,{sb,me}=S();
 const [p,w,f]=await Promise.all([sb.from('profiles').select('*').eq('id',id).single(),
  sb.from('items').select(SEL).eq('author',id).order('created_at',{ascending:false}),
  me?sb.from('follows').select('author').eq('follower',me.id).eq('author',id):{data:[]}]);
 if(n!==vjob)return;if(p.error||w.error){say((p.error||w.error).message);return}
 await myLikes(w.data);const st=await stats(id,w.data);if(n!==vjob)return;
 const u=p.data,on=!!(f.data&&f.data.length),links=(u.links||[]).filter(l=>/^https:\/\//i.test(l));
 let busy=false;
 const m=open('<div class="mk-head">'+face(u)+'<b>'+esc(u.name)+'</b></div>'+st
  +(me&&me.id===id?'':'<button type="button" class="b'+(on?'':' on')+'" data-follow="1">'+(on?'Вы подписаны':'Подписаться')+'</button>')
  +'<div class="ac-links">'+links.map(l=>'<a href="'+esc(l)+'" target="_blank" rel="noopener noreferrer">'+esc(l.replace(/^https:\/\/(www\.)?/i,''))+'</a>').join('')+'</div>'
  +(w.data.length?'<div class="mk-grid">'+w.data.map(card).join('')+'</div>':'<div class="fh">Работ пока нет</div>'),
  async b=>{if(b.dataset.list)return openList(b);if(!b.dataset.follow||busy)return;
   if(!me)return say('Чтобы подписаться, войдите в аккаунт');busy=true;
   const r=on?await sb.from('follows').delete().eq('follower',me.id).eq('author',id):await sb.from('follows').upsert({follower:me.id,author:id},{ignoreDuplicates:true});
   if(r.error){say(r.error.message);busy=false;return}
   channel(id);if(window.seRedraw)window.seRedraw()});
 paint(m,w.data);
}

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
async function edit(it){
 const d=await dataUrl(await blobOf(it.file_path));
 await openSaved({d,m:it.model});curId=null;close();closeMenu();mark(it);
}
async function remove(it){
 const {sb}=S();const r=await sb.from('items').delete().eq('id',it.id);if(r.error)throw r.error;
 await sb.storage.from('market').remove([it.file_path,it.cover1,it.cover2].filter(Boolean));
 close();load();if(window.seRedraw)window.seRedraw();
}
function show(it){
 const mine=S().me&&S().me.id===it.author,part=it.kind==='part';
 let sure=false,busy=false;
 const m=open((covers(it).length?covers(it).map(p=>'<img class="big" alt="" src="'+esc(url(p))+'">').join(''):'<canvas class="big" data-id="'+esc(it.id)+'"></canvas>')
  +'<div class="mk-foot">'+who(it)+like(it)+'</div><b>'+esc(it.title)+'</b><div class="fh">'+(part?CATS[it.cat]+' · ':'')+'сохранили: '+num(it,'saves')+'</div><div>'+esc(it.descr)+'</div>'
  +'<button type="button" class="b on" data-do="png">Скачать PNG</button>'+(part?'<button type="button" class="b" data-do="cons">Сохранить в конструктор</button>':'<button type="button" class="b" data-do="edit">Редактировать</button>')
  +(mine?'<button type="button" class="b" data-do="del">Удалить мою работу</button>':''),async b=>{
  const a=b.dataset.do;if(!a||busy)return;
  if(a==='del'&&!sure){sure=true;b.textContent='Точно удалить? Нажмите ещё раз';return}
  busy=true;say('Подождите…');
  try{await {png:download,cons:toCons,edit,del:remove}[a](it)}catch(x){say(x.message||'Ошибка')}
  busy=false});
 paint(m,[it]);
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
 const part=k==='part';let busy=false;
 const m=open('<div class="mk-row">'+chip('form','skin','Скин',!part)+chip('form','part','Конструктор',part)+'</div>'
  +(part?field('Категория','<select class="ac-in" name="cat"><option value="">Выберите категорию</option>'+opt(CATS)+'</select>'):'')
  +field('Название','<input class="ac-in" name="title" maxlength="40">')+field('Описание','<textarea class="ac-in" name="descr" maxlength="300"></textarea>')
  +field('Модель','<select class="ac-in" name="model">'+opt({c:'Wide (обычная)',s:'Slim (тонкая)'})+'</select>')
  +(part?field('Для волос: пол','<select class="ac-in" name="gender">'+opt({f:'Женские',m:'Мужские'})+'</select>'):'')
  +field(part?'1. Файл детали (PNG 64×64)':'Файл скина (PNG 64×64)',file('png','image/png'))
  +(part?field('2. Обложка (не обязательно)',file('c1','image/*'))+field('3. Вторая обложка (не обязательно)',file('c2','image/*')):'')
  +'<button type="button" class="b on" data-do="pub">Выложить</button>',publish);
 if(part&&cat)m.querySelector('[name=cat]').value=cat;
 async function publish(b){
  const m=modal;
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
  busy=false}
}

tab.addEventListener('click',e=>{if(common(e.target))return;
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.kind){kind=d.kind;cat='';load()}else if(d.cat!==undefined){cat=d.cat;load()}else if(d.more)load(true);else if(d.reload)load();else if(d.add)go(()=>form(kind))});

/* работы автора в профиле */
let works=[],wjob=0;
async function mine(){
 const box=document.getElementById('ac-works'),{sb,me}=S();if(!box||!sb||!me)return;
 const n=++wjob,{data,error}=await sb.from('items').select(SEL).eq('author',me.id).order('created_at',{ascending:false});if(n!==wjob)return;
 if(error){box.textContent='Ошибка: '+error.message;return}
 await myLikes(data);const st=await stats(me.id,data);if(n!==wjob)return;
 works=data;const total=data.reduce((s,x)=>s+((x.saves&&x.saves[0]&&x.saves[0].count)||0),0);
 box.innerHTML='<div class="mk">'+st+'<div class="fh">Сохранили: '+total+'</div>'+(data.length?'<div class="mk-grid">'+data.map(card).join('')+'</div>':'<div class="fh">Работ пока нет. Выложите первую на вкладке «Рынок».</div>')+'</div>';
 paint(box,data);box.onclick=e=>{if(common(e.target))return;const x=e.target.closest('[data-list]');if(x)openList(x)};
}
function sync(){const id=S().me?S().me.id:'';if(id!==uid){uid=id;liked.clear();load()}mine()}
document.addEventListener('se',sync);
if(window.SE)sync();
})();
