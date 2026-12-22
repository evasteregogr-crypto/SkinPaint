/* account.js — регистрация, вход и профиль (Supabase). Грузится после menu-tabs.js */
(()=>{
const tab=document.getElementById('acc');if(!tab)return;
const C=window.SE_CFG||{},SKIP='se_guest';
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const NAME=/^[\p{L}\p{N}_.]{6,20}$/u,RULE='Имя: 6–20 символов, буквы, цифры, _ и точка';
let sb,me=null,view='start',busy=false,gate=null,draft=null;

const loadLib=()=>new Promise((ok,no)=>{if(window.supabase)return ok();const s=document.createElement('script');
 s.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js';s.onload=ok;s.onerror=()=>{s.remove();no()};document.head.appendChild(s)});

/* картинка → квадрат 256×256 */
const square=file=>new Promise((ok,no)=>{const i=new Image(),u=URL.createObjectURL(file);
 i.onload=()=>{const c=document.createElement('canvas');c.width=c.height=256;const s=Math.min(i.width,i.height);
  c.getContext('2d').drawImage(i,(i.width-s)/2,(i.height-s)/2,s,s,0,0,256,256);URL.revokeObjectURL(u);c.toBlob(b=>b?ok(b):no(),'image/jpeg',.85)};
 i.onerror=()=>{URL.revokeObjectURL(u);no(new Error('Не получилось открыть картинку'))};i.src=u});

const ava=url=>'<label class="ac-ava"'+(url?' style="background-image:url(\''+esc(url)+'\')"':'')+'>'+(url?'':'<span>+</span>')+'<input type="file" accept="image/*" data-f="ava" hidden></label>';
const inp=(n,ph,t,v,ac)=>'<input class="ac-in" name="'+n+'" type="'+t+'" placeholder="'+ph+'" value="'+esc(v||'')+'" autocomplete="'+ac+'">';
const btn=(a,t,on)=>'<button type="button" class="b'+(on?' on':'')+'" data-a="'+a+'">'+t+'</button>';

function html(isGate){
 if(!C.url||!C.key)return '<div class="fh">Онлайн ещё не подключён: заполните js/online/config.js</div>';
 if(me){
  if(view==='edit')return ava(draft?draft.url:me.avatar_url)+inp('name','Имя','text',me.name,'off')
   +[0,1,2].map(i=>inp('l'+i,'Ссылка на соцсеть','url',(me.links||[])[i],'off')).join('')+btn('save','Сохранить',1)+btn('back','Назад');
  const links=(me.links||[]).filter(l=>/^https:\/\//i.test(l)).map(l=>'<a href="'+esc(l)+'" target="_blank" rel="noopener noreferrer">'+esc(l.replace(/^https:\/\/(www\.)?/i,''))+'</a>').join('');
  return '<div class="ac-ava"'+(me.avatar_url?' style="background-image:url(\''+esc(me.avatar_url)+'\')"':'')+'></div><b class="ac-name">'+esc(me.name)+'</b><div class="ac-links">'+links+'</div>'
   +'<div id="ac-works"></div>'+btn('edit','Изменить профиль',1)+btn('out','Выйти');
 }
 if(view==='reg')return ava(draft&&draft.url)+inp('name','Имя','text','','username')+inp('p1','Пароль','password','','new-password')+inp('p2','Подтвердите пароль','password','','new-password')
  +'<label class="ac-show"><input type="checkbox" data-f="show"> Показать пароль</label><div class="fh">Пароль пока нельзя восстановить, запишите его.</div>'+btn('doreg','Готово',1)+btn('start','Назад');
 if(view==='login')return inp('name','Имя','text','','username')+inp('p1','Пароль','password','','current-password')
  +'<label class="ac-show"><input type="checkbox" data-f="show"> Показать пароль</label>'+btn('dologin','Войти',1)+btn('start','Назад');
 return btn('reg','Зарегистрироваться',1)+btn('login','Войти')+(isGate?btn('guest','Без регистрации'):'');
}
function draw(){
 tab.innerHTML='<div class="ac"><h4>Профиль</h4>'+html(false)+'<div class="ac-msg"></div></div>';
 if(gate)gate.innerHTML='<div class="ac"><h4>Story E. Skin</h4>'+html(true)+'<div class="ac-msg"></div></div>';
 window.SE={sb,me};document.dispatchEvent(new Event('se'));
}
const go=v=>{view=v;draft=null;draw()};
const closeGate=()=>{if(gate){gate.remove();gate=null}};
const say=(box,t)=>{const m=box.querySelector('.ac-msg');if(m)m.textContent=t};

async function loadMe(){
 const {data:{session}}=await sb.auth.getSession();
 if(!session){me=null;return}
 const {data,error}=await sb.from('profiles').select('*').eq('id',session.user.id).single();
 if(error)throw error;me=data;
}
async function upload(blob){
 const path=me.id+'/avatar.jpg';
 const {error}=await sb.storage.from('avatars').upload(path,blob,{upsert:true,contentType:'image/jpeg'});
 if(error)throw error;
 const url=sb.storage.from('avatars').getPublicUrl(path).data.publicUrl+'?v='+Date.now();
 const r=await sb.from('profiles').update({avatar_url:url}).eq('id',me.id);if(r.error)throw r.error;
}
const taken=async n=>{const {data,error}=await sb.rpc('name_taken',{n});if(error)throw error;return data};

const ACT={
 async doreg(v){
  if(!NAME.test(v.name))throw new Error(RULE);
  if(v.p1.length<6)throw new Error('Пароль: минимум 6 символов');
  if(v.p1!==v.p2)throw new Error('Пароли не совпадают');
  if(await taken(v.name))throw new Error('Это имя уже занято');
  const email=Date.now().toString(36)+Math.random().toString(36).slice(2,12)+'@gmail.com';
  const {data,error}=await sb.auth.signUp({email,password:v.p1,options:{data:{name:v.name}}});
  if(error)throw error;
  if(!data.session)throw new Error('В Supabase нужно выключить «Confirm email»');
  const a=draft&&draft.blob;await loadMe();
  if(a){try{await upload(a);await loadMe()}catch(e){console.error('avatar',e)}}
  closeGate();go('me');
 },
 async dologin(v){
  const bad=new Error('Неверное имя или пароль');
  const {data:email,error}=await sb.rpc('login_email',{n:v.name});if(error)throw error;if(!email)throw bad;
  const r=await sb.auth.signInWithPassword({email,password:v.p1});if(r.error)throw r.error.status===400?bad:r.error;
  await loadMe();closeGate();go('me');
 },
 async save(v){
  if(!NAME.test(v.name))throw new Error(RULE);
  const links=[v.l0,v.l1,v.l2].filter(Boolean).map(l=>/^https?:\/\//i.test(l)?l.replace(/^http:/i,'https:'):'https://'+l);
  const {error}=await sb.from('profiles').update({name:v.name,links}).eq('id',me.id);
  if(error)throw error.code==='23505'?new Error('Это имя уже занято'):error;
  if(draft&&draft.blob)await upload(draft.blob);
  await loadMe();go('me');
 },
 async out(){await sb.auth.signOut();me=null;go('start')}
};

async function click(e){
 const b=e.target.closest('[data-a]');if(!b||busy)return;
 const box=e.currentTarget,a=b.dataset.a;
 if(a==='guest'){try{localStorage.setItem(SKIP,'1')}catch(x){}closeGate();return}
 if(a==='reg'||a==='login'||a==='start'||a==='edit')return go(a);
 if(a==='back')return go('me');
 const v={};box.querySelectorAll('.ac-in').forEach(i=>v[i.name]=i.name[0]==='p'?i.value:i.value.trim());
 busy=true;b.disabled=true;say(box,'Подождите…');
 try{await ACT[a](v)}catch(x){say(box,/database error/i.test(x.message)?'Это имя уже занято':x.message||'Ошибка сети');b.disabled=false}
 busy=false;
}
async function change(e){
 const f=e.target.dataset.f,box=e.currentTarget;
 if(f==='show')box.querySelectorAll('[name=p1],[name=p2]').forEach(i=>i.type=e.target.checked?'text':'password');
 if(f==='ava'&&e.target.files[0])try{
  const blob=await square(e.target.files[0]);draft={blob,url:URL.createObjectURL(blob)};
  const l=e.target.closest('.ac-ava');l.style.backgroundImage="url('"+draft.url+"')";const s=l.querySelector('span');if(s)s.remove();
 }catch(x){say(box,x.message||'Ошибка картинки')}
}
const wire=el=>{el.addEventListener('click',click);el.addEventListener('change',change);
 el.addEventListener('keydown',e=>e.stopPropagation())}; /* чтобы горячие клавиши редактора не мешали печатать */

async function init(){
 if(!C.url||!C.key){draw();return}
 try{await loadLib();sb=window.supabase.createClient(C.url,C.key);await loadMe()}
 catch(e){console.error('account.js',e);tab.innerHTML='<div class="ac"><div class="fh">Нет связи с сервером. Редактор работает как обычно.</div><button type="button" class="b">Повторить</button></div>';tab.querySelector('button').onclick=init;return}
 let guest=false;try{guest=!!localStorage.getItem(SKIP)}catch(e){}
 if(!me&&!guest&&!gate){gate=document.createElement('div');gate.id='acgate';document.body.appendChild(gate);wire(gate)}
 view=me?'me':'start';draw();
}
window.seRedraw=()=>{if(view==='me')draw()};
wire(tab);init();
const ms=document.createElement('script');ms.src='js/online/market.js';document.body.appendChild(ms);
})();
