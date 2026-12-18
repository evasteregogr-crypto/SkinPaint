
const $=id=>document.getElementById(id);var hl=null,sel=null,anim=null,refImg=null,at=0,ix=-1,iy=-1,fg,faceU="",TW=64,TH=64,KS=1,curId=null,curM="c";const ICON={"light": "<svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4\"/></svg>", "dark": "<svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M20 14.5A8 8 0 019.5 4 8 8 0 1020 14.5z\"/></svg>", "contrast": "<svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"8\"/><path d=\"M12 4a8 8 0 010 16z\" fill=\"currentColor\"/></svg>", "cfg": "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 7h10M18 7h2M4 17h2M10 17h10\"/><circle cx=\"16\" cy=\"7\" r=\"2\"/><circle cx=\"8\" cy=\"17\" r=\"2\"/></svg>"};
const S=Object.assign(document.createElement('canvas'),{width:64,height:64}),XC=S.getContext('2d');
let savedP=[],ctab=0,csi=0;try{savedP=JSON.parse(localStorage.getItem('sp_sp')||'[]')}catch(e){}
const saveSP=()=>{try{localStorage.setItem('sp_sp',JSON.stringify(savedP))}catch(e){}};
let layers=[],al=0,X,lcnt=1,layerUid=0;
function mkLayer(n){const c=Object.assign(document.createElement('canvas'),{width:S.width,height:S.height}),x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingEnabled=false;return{uid:++layerUid,n,v:true,o:100,b:'source-over',c,x}}
const BM=[['source-over','Обычный'],['multiply','Умножение'],['screen','Экран'],['overlay','Наложение'],['soft-light','Мягкий свет'],['darken','Темнее'],['lighten','Светлее'],['color-dodge','Осветление'],['lighter','Сложение']],BN=Object.fromEntries(BM);
function setAL(i){al=Math.max(0,Math.min(layers.length-1,i));X=layers[al].x}
function resetLayers(){lcnt=1;layers=[mkLayer('Слой 1')];setAL(0)}
function comp(){XC.clearRect(0,0,S.width,S.height);layers.forEach(l=>{if(!l.v)return;XC.globalAlpha=l.o/100;XC.globalCompositeOperation=l.b||'source-over';XC.drawImage(l.c,0,0)});XC.globalAlpha=1;XC.globalCompositeOperation='source-over'}
const flat=()=>{comp();return S};
resetLayers();
const mini={on:0,t:0,r:null,sc:null,cam:null,cache:new Map()};
function miniInit(){if(mini.r)return;const r=mini.r=new THREE.WebGLRenderer({antialias:true,alpha:true});r.setPixelRatio(1);r.setSize(96,128);mini.sc=new THREE.Scene();mini.sc.add(new THREE.AmbientLight(0xffffff,.8));const d=new THREE.DirectionalLight(0xffffff,.45);d.position.set(-.5,1,.8);mini.sc.add(d);mini.cam=new THREE.PerspectiveCamera(30,96/128,.1,500);mini.cam.position.set(0,0,72)}
function miniBuild(img,slim){const t=new THREE.CanvasTexture(img);t.magFilter=t.minFilter=THREE.NearestFilter;t.generateMipmaps=false;
 const m=new THREE.MeshLambertMaterial({map:t,transparent:true,alphaTest:.5}),g=new THREE.Group(),pv=new THREE.Group(),j=[],px=[0,0,slim?-5.5:-6,slim?5.5:6,-2,2];g.add(pv);
 parts.forEach((p0,i)=>{const p=p0.slice();if(i===2||i===3)p[2]=slim?3:4;const jg=new THREE.Group();jg.position.set(px[i],PY[i]-16,0);pv.add(jg);j.push(jg);
  const a=new THREE.Mesh(geo(p,p[0],p[1],0,i,1),m);a.position.set(0,p[8]-PY[i],0);jg.add(a);
  const b=new THREE.Mesh(geo(p,p[5],p[6],1,i,1),m);b.position.copy(a.position);b.renderOrder=1;jg.add(b)});
 return{g,pv,j,t}}
function miniGet(id){const s=lib.find(x=>x.id===id);if(!s)return null;let o=mini.cache.get(id);
 if(!o||o.d!==s.d||o.m!==s.m){if(o&&o.t)o.t.dispose();o={d:s.d,m:s.m};mini.cache.set(id,o);const i=new Image();i.onload=()=>Object.assign(o,miniBuild(i,s.m==='s'));i.src=s.d}
 return o.g?o:null}
function miniDraw(o,c,t){miniInit();const s=Math.sin(t/1000*2.2),A=.5;o.j[2].rotation.x=A*s;o.j[3].rotation.x=-A*s;o.j[4].rotation.x=-A*s;o.j[5].rotation.x=A*s;
 o.pv.rotation.set(.1,-.6+Math.sin(t/1000*.7)*.5,0);mini.sc.add(o.g);mini.r.render(mini.sc,mini.cam);mini.sc.remove(o.g);const g=c.getContext('2d');g.clearRect(0,0,96,128);g.drawImage(mini.r.domElement,0,0)}
function miniLoop(t){if($('mn').style.display!=='block'){mini.on=0;return}
 if(t-mini.t>=33){mini.t=t;document.querySelectorAll('#ms canvas.pv').forEach(c=>{const r=c.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const o=miniGet(c.dataset.id);if(o)miniDraw(o,c,t)})}
 requestAnimationFrame(miniLoop)}
let tool='rot',size=1,layer=0,color='#c0392b',mode3='rotate',view='3d',hist=[],hp=0,snap=null,mir=false,rects=[];
const done=new Set(),TS={pen:{size:1,shape:'sq',op:100,pat:'s'},erase:{size:1,shape:'sq',op:100},noise:{size:1,shape:'sq',amt:25},light:{mode:'light',size:1,shape:'sq',amt:30},fill:{op:100,em:0},shape:{fm:'rect',ff:0,gs:40},wand:{em:0},bevel:{amt:20},blur:{size:1,shape:'sq',amt:50},stamp:{st:'Глаз'}};
try{const z=JSON.parse(localStorage.getItem('sp_t')||'{}');for(const k in z)if(TS[k])Object.assign(TS[k],z[k])}catch(e){}
const saveTS=()=>{try{localStorage.setItem('sp_t',JSON.stringify(TS))}catch(e){}};
// [u,v,w,h,d, overlayU,overlayV, x,y]
const parts=[[0,0,8,8,8,32,0,0,28],[16,16,8,12,4,16,32,0,18],[40,16,4,12,4,40,32,-6,18],[32,48,4,12,4,48,48,6,18],[0,16,4,12,4,0,32,-2,6],[16,48,4,12,4,0,48,2,6]];
function cross(u,v,w,h,d){return [[u+d,v,u+d+2*w,v+d],[u,v+d,u+2*d+2*w,v+d+h]]}
function fillBox(p,col){X.fillStyle=col;cross(p[0],p[1],p[2],p[3],p[4]).forEach(r=>X.fillRect(r[0],r[1],r[2]-r[0],r[3]-r[1]))}
function initSkin(){X.clearRect(0,0,TW,TH);
 const c=['#e0ac82','#3a8fb7','#e0ac82','#e0ac82','#3b3f9e','#3b3f9e'];
 parts.forEach((p,i)=>fillBox(p,c[i]));
 X.fillStyle='#4a2f1b';X.fillRect(8,0,16,8);X.fillRect(0,8,32,3);
 X.fillStyle='#fff';X.fillRect(10,13,2,1);X.fillRect(12,13,0,0);X.fillRect(12+4,13,2,1);
 X.fillStyle='#3b3b8c';X.fillRect(11,13,1,1);X.fillRect(17,13,1,1)}
initSkin();
const DEFSKIN="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAERlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAAQKADAAQAAAABAAAAQAAAAABGUUKwAAACqElEQVR4Ae1avUoDQRC+SEAhnYIJRERR8RXSW9rZ+Aj2Poex0MoqWIiVVj5EsL5GUPzBQCK2Kaw0u/DB3mTvdjebuHvcHMje7Ox8s/ftZm7Wm1piuB7S99+iIb3uZZE6ueud1QoHBFbWbfx3dje0w/rPn7K/3Wxp9YPRUNsfU+dSTJMJMRcmIATrMfnkHRDTaoSYi9VbANE+b4JliPZ5c68fDLuF7/nbdC3PVvZf760W6m9eTgvxV3bOg+YJcgd0muvah+iPvmT/Vquh1b8Nx7K/sb2p1Y9fP2T/cntfq/8ZPGn7/7OTg6AN20ftJBF/uKiM/jK2ld8BVm+B+0F2bamc1ZZL4h0g1gvRPm/tEO3z9Ij2efoYon3e3KbewfT8T8/7pvM9taeOKR7Vu+JTPJM99aeNATj/IwPEed8244M9dUbxqN4Vn+LZ2qt+OQaobOAezEJ2ZZbaAwetKx7s0FJ8H7waPQu00hP4ke3V40VGrh9/Z+TDhpIhTTTUPjN4Ipjw6HgTvgnPdNbInAXwNkDuj+iPXB/RHrk9ojvOEtSePowJj4434ZvwYE9xVbnyMYAJULdDFe95B1Rx1dVn5h2gslHFe94BVVx19ZllJogMDgpkWJCRAUKmGZbJHnZoTXgYh9aE74oHXG6ZAWaAGWAGmAFmgBlgBpgBZoAZYAaYAWagmgxM1Qf40kDrA1y/3/vau85/If8TFPUBao2AqC9AjYHNBH3tbXxgzEIIAHgZWm2FiO/Efb/f+9q7zN+bAFpfQGuLaS0xrR2m3/9d7U3f/01kzOUnIOoDUCMgHIr6AtQYCFnUF6DGQMiivgA1BkL2tRcYs15zIWBW5zHYMQExrELIOfAOCMl+DL55B8SwCiHnwDsgJPsx+PZOhcVD+H6/97X3IfIPyigIxGlhpKAAAAAASUVORK5CYII=";
if(!(()=>{try{return localStorage.getItem('sp_auto')||localStorage.getItem('sp_hasauto')}catch(e){}})()){const i=new Image();i.onload=()=>{X.clearRect(0,0,TW,TH);X.drawImage(i,0,0,TW,TH);hist=[];hp=0;req()};i.src=DEFSKIN}
// three
const tex=new THREE.CanvasTexture(S);tex.magFilter=tex.minFilter=THREE.NearestFilter;tex.generateMipmaps=false;
const mat=new THREE.MeshLambertMaterial({map:tex,transparent:true,alphaTest:.5});
const scene=new THREE.Scene(),pivot=new THREE.Group();scene.add(pivot);
const refPlanes=[];let activeRef=-1;
const amb=new THREE.AmbientLight(0xffffff,.4),L1=new THREE.DirectionalLight(0xffffff,.6),L2=new THREE.DirectionalLight(0xffffff,.6);L1.position.set(.2,1,-.7);L2.position.set(-.2,1,.7);scene.add(amb,L1,L2);let lit=true;
const base=[],over=[],FT=[],PAIR=[0,1,3,2,5,4];
function geo(p,u,v,g,pi,mn){const kk=mn?1:KS,tw=mn?64:TW,th=mn?64:TH;const [,,w,h,d]=[0,0,p[2],p[3],p[4]];const gg=g?(pi===0?1:.5):0;const G=new THREE.BoxGeometry(w+gg,h+gg,d+gg);
 const f=[[u+d+w,v+d,u+2*d+w,v+d+h],[u,v+d,u+d,v+d+h],[u+d,v,u+d+w,v+d],[u+d+w,v,u+2*w+d,v+d],[u+d,v+d,u+d+w,v+d+h],[u+2*d+w,v+d,u+2*d+2*w,v+d+h]];
 const uv=G.attributes.uv;
 f.forEach((r0,i)=>{const r=r0.map(v=>v*kk);if(!mn){rects.push(r);FT.push({p:pi,l:g?1:0,f:i,r})}const a=r[0]/tw,b=r[2]/tw,c=1-r[1]/th,e=1-r[3]/th;
  uv.setXY(i*4,a,c);uv.setXY(i*4+1,b,c);uv.setXY(i*4+2,a,e);uv.setXY(i*4+3,b,e)});
 const col=new Float32Array(72),sh=[.6,.6,1,.5,.8,.8];for(let i=0;i<24;i++){const k=sh[i>>2];col[i*3]=col[i*3+1]=col[i*3+2]=k}G.setAttribute('color',new THREE.BufferAttribute(col,3));return G}
const PX=[0,0,-6,6,-2,2],PY=[24,18,24,24,12,12],jt=[];
function clearModel(){[...pivot.children].forEach(c=>{if(!c.isLight&&c!==fg)pivot.remove(c)});jt.length=base.length=over.length=FT.length=rects.length=0}
function buildSkin(slim){clearModel();parts[2][2]=parts[3][2]=slim?3:4;parts[2][7]=PX[2]=slim?-5.5:-6;parts[3][7]=PX[3]=slim?5.5:6;
parts.forEach((p,i)=>{const g=new THREE.Group();g.position.set(PX[i],PY[i]-16,0);pivot.add(g);jt.push(g);
 const m=new THREE.Mesh(geo(p,p[0],p[1],0,i),mat);m.position.set(p[7]-PX[i],p[8]-PY[i],0);g.add(m);base.push(m);
 const o=new THREE.Mesh(geo(p,p[5],p[6],1,i),mat);o.position.copy(m.position);o.renderOrder=1;g.add(o);over.push(o)})}buildSkin(false);
const R=new THREE.WebGLRenderer({antialias:false,alpha:true,powerPreference:'high-performance'});R.setPixelRatio(Math.min(devicePixelRatio||1,2));
$('v3').appendChild(R.domElement);const cv=R.domElement;
function refPlace(o){const a=o.axis||'front';o.mesh.rotation.set(0,0,(Number(o.rotation)||0)*Math.PI/180);if(a==='front'){o.mesh.position.set(o.x||0,o.y||0,-9+(o.z||0))}else if(a==='back'){o.mesh.rotation.y=Math.PI;o.mesh.position.set(o.x||0,o.y||0,9+(o.z||0))}else if(a==='left'){o.mesh.rotation.y=Math.PI/2;o.mesh.position.set(-9+(o.x||0),o.y||0,o.z||0)}else if(a==='right'){o.mesh.rotation.y=-Math.PI/2;o.mesh.position.set(9+(o.x||0),o.y||0,o.z||0)}else if(a==='top'){o.mesh.rotation.x=-Math.PI/2;o.mesh.position.set(o.x||0,25+(o.y||0),o.z||0)}else{o.mesh.rotation.x=Math.PI/2;o.mesh.position.set(o.x||0,-17+(o.y||0),o.z||0)}o.mesh.scale.set((o.scale||100)/100*(o.flipX?-1:1),(o.scale||100)/100*(o.flipY?-1:1),(o.scale||100)/100);o.mesh.material.opacity=(o.opacity||65)/100;o.mesh.visible=o.visible!==false}
function addRefPlane(img,name,data){const texr=new THREE.Texture(img);texr.needsUpdate=true;texr.magFilter=THREE.LinearFilter;texr.minFilter=THREE.LinearFilter;const h=32,w=h*(img.naturalWidth||img.width)/(img.naturalHeight||img.height);const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:texr,transparent:true,opacity:.65,side:THREE.DoubleSide,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1}));m.renderOrder=0;scene.add(m);const o={name:name||'Референс '+(refPlanes.length+1),img,data:data||null,mesh:m,axis:'front',x:0,y:0,z:0,scale:100,opacity:65,rotation:0,flipX:false,flipY:false,locked:false,visible:true};refPlanes.push(o);activeRef=refPlanes.length-1;refPlace(o);renderRefList();syncRefControls();saveRefPlanes();req();return o}
function saveRefPlanes(){try{localStorage.setItem('sp_refplanes',JSON.stringify(refPlanes.filter(r=>r.data).map(r=>({name:r.name,data:r.data,axis:r.axis,x:r.x,y:r.y,z:r.z,scale:r.scale,opacity:r.opacity,visible:r.visible,rotation:r.rotation||0,flipX:!!r.flipX,flipY:!!r.flipY,locked:!!r.locked}))))}catch(e){toast('Референсы слишком большие для автосохранения')}}
function renderRefList(){const e=$('refList');if(!e)return;e.innerHTML=refPlanes.map((r,i)=>'<div class="lr '+(i===activeRef?'on':'')+'" data-ref="'+i+'"><span>'+String(r.name).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))+'</span><small>'+(r.visible?'●':'○')+'</small></div>').join('')||'<div class="hn">Пока нет изображений. Нажми «Добавить изображение».</div>'}
function syncRefControls(){const o=refPlanes[activeRef];if(!o)return;[['refAxis','axis'],['refX','x'],['refY','y'],['refZ','z'],['refScale','scale'],['refOpacity','opacity'],['refRotation','rotation'],['refName','name']].forEach(([id,k])=>{const e=$(id);if(e)e.value=o[k]});$('refScaleVal').textContent=o.scale+'%';$('refOpacityVal').textContent=o.opacity+'%';$('refRotationVal').textContent=(o.rotation||0)+'°';['X','Y','Z'].forEach(k=>{const e=$('ref'+k+'Val');if(e)e.textContent=String(o[k]||0)});$('refVisible').textContent=o.visible?'Скрыть':'Показать';$('refLock').textContent=o.locked?'Открепить':'Закрепить';['refAxis','refX','refY','refZ','refScale','refOpacity','refRotation','refName','refFlipX','refFlipY','refDuplicate','refReset'].forEach(id=>{const e=$(id);if(e)e.disabled=!!o.locked});$('refLock').disabled=false}
function updateRef(k,v){const o=refPlanes[activeRef];if(!o)return;if(o.locked&&!['visible','locked'].includes(k))return;o[k]=(['x','y','z','scale','opacity','rotation'].includes(k)?Number(v):v);refPlace(o);syncRefControls();saveRefPlanes();req()}
$('refList').onclick=e=>{const r=e.target.closest('[data-ref]');if(!r)return;activeRef=+r.dataset.ref;renderRefList();syncRefControls()};
$('refAxis').onchange=e=>updateRef('axis',e.target.value);[['refX','x'],['refY','y'],['refZ','z'],['refScale','scale'],['refOpacity','opacity'],['refRotation','rotation']].forEach(([id,k])=>$(id).oninput=e=>updateRef(k,e.target.value));
$('refName').oninput=e=>{const o=refPlanes[activeRef];if(o&&!o.locked){o.name=e.target.value;renderRefList();saveRefPlanes()}};
$('refFlipX').onclick=()=>{const o=refPlanes[activeRef];if(o&&!o.locked){o.flipX=!o.flipX;refPlace(o);saveRefPlanes();req()}};
$('refFlipY').onclick=()=>{const o=refPlanes[activeRef];if(o&&!o.locked){o.flipY=!o.flipY;refPlace(o);saveRefPlanes();req()}};
$('refLock').onclick=()=>{const o=refPlanes[activeRef];if(o){o.locked=!o.locked;syncRefControls();saveRefPlanes()}};
$('refDuplicate').onclick=()=>{const o=refPlanes[activeRef];if(o&&!o.locked){const d={...o,x:o.x+3,y:o.y+3,z:o.z+1,name:o.name+' — копия'};addRefPlane(o.img,d.name,o.data);const n=refPlanes[activeRef];Object.assign(n,d,{mesh:n.mesh});refPlace(n);renderRefList();syncRefControls();saveRefPlanes();req()}};
$('refVisible').onclick=()=>{const o=refPlanes[activeRef];if(o){o.visible=!o.visible;refPlace(o);renderRefList();syncRefControls();saveRefPlanes();req()}};
$('refReset').onclick=()=>{const o=refPlanes[activeRef];if(o&&!o.locked){o.axis='front';o.x=0;o.y=0;o.z=0;o.scale=100;o.opacity=65;o.rotation=0;o.flipX=false;o.flipY=false;refPlace(o);syncRefControls();saveRefPlanes();req()}};
$('rx2').onclick=()=>{const o=refPlanes[activeRef];if(o){scene.remove(o.mesh);o.mesh.geometry.dispose();o.mesh.material.map.dispose();o.mesh.material.dispose();refPlanes.splice(activeRef,1);activeRef=Math.min(activeRef,refPlanes.length-1);renderRefList();if(activeRef>=0)syncRefControls();saveRefPlanes();req();toast('Референс удалён')}};
$('rf2').onclick=()=>$('rfi').click();
$('rfi').multiple=true;
$('rfi').onchange=e=>{const fs=[...(e.target.files||[])];e.target.value='';fs.forEach(f=>{if(!f.type.startsWith('image/'))return;const u=URL.createObjectURL(f),i=new Image(),fr=new FileReader();fr.onload=()=>{i.onload=()=>{addRefPlane(i,f.name,String(fr.result));URL.revokeObjectURL(u);toast('Референс добавлен в 3D')};i.onerror=()=>URL.revokeObjectURL(u);i.src=String(fr.result)};fr.onerror=()=>{i.onload=()=>{addRefPlane(i,f.name);URL.revokeObjectURL(u)};i.src=u};fr.readAsDataURL(f)})};
$('rfOld').onclick=()=>{$('rm').style.display='none';setView('2d');toast('Переключено в режим 2D')};
try{const saved=JSON.parse(localStorage.getItem('sp_refplanes')||'[]');saved.forEach(v=>{if(!v.data)return;const i=new Image();i.onload=()=>{const o=addRefPlane(i,v.name,v.data);Object.assign(o,{axis:v.axis||'front',x:Number(v.x)||0,y:Number(v.y)||0,z:Number(v.z)===-9?0:(Number(v.z)||0),scale:Number(v.scale)||100,opacity:Number(v.opacity)||65,visible:v.visible!==false,rotation:Number(v.rotation)||0,flipX:!!v.flipX,flipY:!!v.flipY,locked:!!v.locked});refPlace(o);renderRefList();syncRefControls();req()};i.src=v.data})}catch(e){}
const cam=new THREE.PerspectiveCamera(35,1,.05,2000),cp=new THREE.Vector3(0,0,95);pivot.rotation.set(.15,-.6,0);
let q=false;function req(){if(q)return;q=true;requestAnimationFrame(()=>{q=false;comp();cam.position.copy(cp);tex.needsUpdate=true;if(view==='2d')draw2();else{syncGrid();R.render(scene,cam)}{if(view==='3d')drawGz();$('gz').style.display=view==='3d'?'block':'none';const d=cfg.uv&&view==='3d';$('uvm').style.display=d?'block':'none';if(d)drawUV()}})}
function resize(){const s=$('stage'),w=s.clientWidth,h=s.clientHeight;if(!w||!h)return;R.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix();
 fit2();req()}
new ResizeObserver(resize).observe($('stage'));
// helpers
const h2r=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));
const r2h=(r,g,b)=>'#'+[r,g,b].map(v=>v.toString(16).padStart(2,'0')).join('');
function pushU(){commit();done.clear();snap=X.getImageData(0,0,TW,TH)}
function commit(){if(!snap)return;const a=new Uint32Array(snap.data.buffer),b=new Uint32Array(X.getImageData(0,0,TW,TH).data.buffer),I=[],O=[],N=[];
 for(let i=0;i<TW*TH;i++)if(a[i]!==b[i]){I.push(i);O.push(a[i]);N.push(b[i])}snap=null;if(!I.length)return;hist.length=hp;hist.push({i:I,o:O,n:N,l:layers[al]});hp=hist.length;updHist()}
function applyH(h,k){if(h.l&&!layers.includes(h.l)){updHist();return}const cx=h.l?h.l.x:X,im=cx.getImageData(0,0,TW,TH),u=new Uint32Array(im.data.buffer);for(let j=0;j<h.i.length;j++)u[h.i[j]]=h[k][j];cx.putImageData(im,0,0);updHist();req()}
function updHist(){autoSave();$('un').style.opacity=hp?1:.4;$('rd').style.opacity=hp<hist.length?1:.4}
function setColor(h){color=h;bc=h;setInfo();$('c').value=h;renderVar();dispatchEvent(new Event('spcolorchange'))}
const DEF=['#000000','#ffffff','#7f7f7f','#c0392b','#e67e22','#f1c40f','#27ae60','#16a085','#2980b9','#8e44ad','#e0ac82','#8d5a3b','#4a2f1b','#f5cba7'];
let pals=[{n:'Базовая',c:DEF}],pa=0,recents=[];
try{const z=JSON.parse(localStorage.getItem('sp_p')||'null');if(z&&z.l&&z.l.length){pals=z.l;pa=Math.min(z.a||0,pals.length-1)}}catch(e){}
const savePal=()=>{try{localStorage.setItem('sp_p',JSON.stringify({l:pals,a:pa}))}catch(e){}};
function mk(h,cls){const b=document.createElement('div');b.className='sw '+cls;b.style.background=h;b.onclick=()=>setColor(h);$('cols').appendChild(b)}
function renderCols(){const c=$('cols');c.querySelectorAll('.sw').forEach(n=>n.remove());
 $('ct0').classList.toggle('on',!ctab);$('ct1').classList.toggle('on',!!ctab);$('cdel').style.display=ctab&&savedP.length?'':'none';$('ct1').textContent=ctab&&savedP.length?savedP[Math.max(0,Math.min(csi,savedP.length-1))].n:'Сохранённые';
 let list,arr;
 if(ctab){csi=Math.max(0,Math.min(csi,savedP.length-1));arr=savedP.length?savedP[csi].c:null}
 else{recents.forEach(h=>mk(h,'rc'));arr=pals[pa].c}
 if(arr)arr.forEach(h=>mk(h,''));
 if(arr){const pl=document.createElement('div');pl.className='sw pl';pl.textContent='+';pl.title='Добавить текущий цвет';pl.onclick=()=>{if(arr.includes(color)){toast('Этот цвет уже есть');return}arr.push(color);ctab?saveSP():savePal();renderCols()};c.appendChild(pl)}}
function recent(){if(recents[0]===color)return;recents=[color].concat(recents.filter(h=>h!==color)).slice(0,8);renderCols()}
renderCols();
function px1(x,y){if(x<0||y<0||x>=TW||y>=TH)return;const k=y*TW+x;if(done.has(k))return;done.add(k);const T=TS[tool];if(tool==='pen'&&T.pat&&T.pat!=='s'&&!(T.pat==='c'?(x+y)%2===0:T.pat==='l'?y%2===0:x%2===0&&y%2===0))return;
 if(tool==='blur'){blurPx(x,y,T.amt)}else if(tool==='erase'){X.save();X.globalCompositeOperation='destination-out';X.globalAlpha=T.op/100;X.fillStyle='#000';X.fillRect(x,y,1,1);X.restore()}
 else if(tool==='noise'){const dl=(Math.random()*2-1)*2.55*T.amt;X.fillStyle=r2h(...h2r(color).map(v=>Math.max(0,Math.min(255,Math.round(v+dl)))));X.fillRect(x,y,1,1)}
 else if(tool==='light'){const im=X.getImageData(x,y,1,1),d=im.data;if(!d[3])return;const a=T.amt/100;if(T.mode==='contrast'){for(let j=0;j<3;j++)d[j]=Math.max(0,Math.min(255,Math.round(128+(d[j]-128)*(1+a*2))))}else{const c=shade(d[0],d[1],d[2],T.mode==='light',a,1,matAt(x,y,d[0],d[1],d[2]));d[0]=c[0];d[1]=c[1];d[2]=c[2]}X.putImageData(im,x,y)}
 else{X.save();X.globalAlpha=T.op/100;X.fillStyle=color;X.fillRect(x,y,1,1);X.restore()}}
const MATP={
 s:{u:{t:42,f:.30,s:-.08,l:.55},d:{t:352,f:.35,s:.22,l:.45}},
 h:{u:{t:46,f:.18,s:-.15,l:.8},d:{t:268,f:.22,s:.12,l:.55}},
 c:{u:{t:56,f:.12,s:-.06,l:.65},d:{t:250,f:.18,s:.28,l:.6}}};
function matAt(x,y,r,g,b){
 const mx=Math.max(r,g,b),mn=Math.min(r,g,b),dl=mx-mn,l=(mx+mn)/510,s=dl?dl/(255*(1-Math.abs(2*l-1))||1):0;let h=0;
 if(dl)h=(mx===r?((g-b)/dl+(g<b?6:0)):mx===g?(b-r)/dl+2:(r-g)/dl+4)*60;
 const skin=s>=.12&&s<=.92&&l>=.34&&l<=.94&&(h<=50||h>=345)&&!(h>38&&s>.62);
 let p=-1,ly=0;
 if(!mods.some(m=>m.id===curM)){const f=FT.find(t=>x>=t.r[0]&&x<t.r[2]&&y>=t.r[1]&&y<t.r[3]);if(f){p=f.p;ly=f.l}}
 if(p===0){if(ly)return'h';if(skin)return's';return s<.1&&l>.8?'n':'h'}
 if(s<.1)return'n';
 if(p<0)return skin?'s':'c';
 if(ly)return'c';
 return skin?'s':'c'}
function shade(r,g,b,up,a,k=1,m='n'){r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),dl=mx-mn;let l=(mx+mn)/2,h=0,s=0;
 if(dl){s=l>.5?dl/(2-mx-mn):dl/(mx+mn);h=(mx===r?((g-b)/dl+(g<b?6:0)):mx===g?(b-r)/dl+2:(r-g)/dl+4)*60}
 const P=MATP[m];
 if(!P||s<.06){const tg=up?55:250;h=tg;s=Math.min(.5,a*(up?.2:.3)*(m==='n'&&s<.06?1:0)+s);
  l=up?Math.min(.97,l+(1-l)*a*.7*k):Math.max(.03,l-Math.max(l*a*.65*k,a*.05))}
 else{const Q=up?P.u:P.d,w=Math.min(1,a*2),df=((Q.t-h+540)%360)-180;
  h=(h+df*Q.f*w+360)%360;
  s=Math.max(0,Math.min(1,up?s*(1+Q.s*a):s*(1+Q.s*a)+a*.04));
  l=up?Math.min(.97,l+Math.max((1-l)*a*Q.l*k,a*.03)):Math.max(.03,l-Math.max(l*a*Q.l*k,a*.05))}
 const q=l<.5?l*(1+s):l+s-l*s,p=2*l-q,hh=h/360,f=t=>{t=(t+1)%1;return t<1/6?p+(q-p)*6*t:t<.5?q:t<2/3?p+(q-p)*(2/3-t)*6:p};
 return [f(hh+1/3),f(hh),f(hh-1/3)].map(v=>Math.round(v*255))}
function brush(T){const s=T.size,o=(s-1)/2,ox=Math.floor(o),out=[];
 for(let i=0;i<s;i++)for(let j=0;j<s;j++){const dx=i-o,dy=j-o,h=Math.hypot(dx,dy);let ok=true;
  if(T.shape==='ci')ok=h<=s/2-.25;else if(T.shape==='di')ok=Math.abs(dx)+Math.abs(dy)<=s/2;else if(T.shape==='cr')ok=Math.abs(dx)<=.5||Math.abs(dy)<=.5;else if(T.shape==='sp')ok=h<=s/2&&(s<2||Math.random()<.4);
  if(ok)out.push([i-ox,j-ox])}return out}
function mpx(x,y){const e=FT.find(t=>x>=t.r[0]&&x<t.r[2]&&y>=t.r[1]&&y<t.r[3]);if(!e)return null;
 const f=e.f<2?1-e.f:e.f,t=FT.find(q=>q.p===PAIR[e.p]&&q.l===e.l&&q.f===f);return t?[t.r[0]+e.r[2]-1-x,t.r[1]+y-e.r[1]]:null}
function dot(x,y){brush(TS[tool]).forEach(([a,b])=>{const u=x+a,v=y+b;px1(u,v);if(mir){const m=mpx(u,v);if(m)px1(m[0],m[1])}})}
function fill(x,y){const r=rects.find(r=>x>=r[0]&&x<r[2]&&y>=r[1]&&y<r[3])||[0,0,TW,TH],im=X.getImageData(0,0,TW,TH),d=im.data,i0=(y*TW+x)*4,t=[d[i0],d[i0+1],d[i0+2],d[i0+3]],c=h2r(color),a=Math.max(.05,TS.fill.op/100),er=!!TS.fill.em,seen=new Uint8Array(TW*TH),st=[[x,y]];
 if(er&&!t[3])return;
 while(st.length){const [p,q]=st.pop();if(p<r[0]||q<r[1]||p>=r[2]||q>=r[3])continue;const k=q*TW+p;if(seen[k])continue;seen[k]=1;const i=k*4;
  if(d[i]!==t[0]||d[i+1]!==t[1]||d[i+2]!==t[2]||d[i+3]!==t[3])continue;
  if(er){d[i+3]=Math.round(d[i+3]*(1-a));if(!d[i+3]){d[i]=d[i+1]=d[i+2]=0}}
  else if(d[i+3]===0){d[i]=c[0];d[i+1]=c[1];d[i+2]=c[2];d[i+3]=Math.round(255*a)}else{for(let j=0;j<3;j++)d[i+j]=Math.round(d[i+j]*(1-a)+c[j]*a);d[i+3]=Math.round(d[i+3]+(255-d[i+3])*a)}
  st.push([p+1,q],[p-1,q],[p,q+1],[p,q-1])}
 X.putImageData(im,0,0)}
function act(x,y,first){x=Math.max(0,Math.min(TW-1,x));y=Math.max(0,Math.min(TH-1,y));hl=rects.find(r=>x>=r[0]&&x<r[2]&&y>=r[1]&&y<r[3])||null;setInfo(x,y);
 if(tool==='pen'||tool==='erase'||tool==='noise'||tool==='light'||tool==='blur')dot(x,y);
 else if(first&&tool==='fill'){fill(x,y);if(mir){const m=mpx(x,y);if(m)fill(m[0],m[1])}recent()}
 else if(first&&tool==='wand'){wandAt(x,y)}else if(first&&tool==='bevel'){bevelAt(x,y)}else if(first&&tool==='stamp'){stampAt(x,y)}else if(first&&tool==='pick'){const p=(comp(),XC.getImageData(x,y,1,1)).data;if(p[3]){setColor(r2h(p[0],p[1],p[2]));pickBackQ=true}}
 req()}
// 3D input
const P=new Map(),rc=new THREE.Raycaster(),ndc=new THREE.Vector2();let pd=0;
const dist=()=>{const a=[...P.values()];return Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)||1};
function rot(dx,dy){pivot.rotation.y+=dx*.01;pivot.rotation.x=Math.max(-1.5,Math.min(1.5,pivot.rotation.x+dy*.01));req()}
function pan(dx,dy){const u=2*Math.tan(cam.fov*Math.PI/360)*Math.max(Math.abs(cp.z),3)/cv.clientHeight;cp.x-=dx*u;cp.y+=dy*u;req()}
function zoomAt(cx,cy,f){const r=cv.getBoundingClientRect(),nx=(cx-r.left)/r.width*2-1,ny=-((cy-r.top)/r.height)*2+1,t=Math.tan(cam.fov*Math.PI/360),m0=(1-1/f)*Math.max(Math.abs(cp.z),1.5),m=cp.z-Math.max(3,Math.min(400,cp.z-m0));
 cp.x+=nx*t*cam.aspect*m;cp.y+=ny*t*m;cp.z-=m;req()}
cv.addEventListener('wheel',e=>{e.preventDefault();zoomAt(e.clientX,e.clientY,Math.exp(-e.deltaY*.002))},{passive:false});
function hit(e,first){const r=cv.getBoundingClientRect();ndc.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);
 cam.position.copy(cp);cam.updateMatrixWorld();scene.updateMatrixWorld(true);
 rc.setFromCamera(ndc,cam);const hs=rc.intersectObjects((tool==='pick'?base.concat(over):(layer?over:base)).filter(m=>m.visible),false);let h=hs[0];if(tool==='pick'&&hs.length){comp();h=hs.find(q=>{if(!q.uv)return false;const x=Math.max(0,Math.min(TW-1,Math.floor(q.uv.x*TW))),y=Math.max(0,Math.min(TH-1,Math.floor((1-q.uv.y)*TH)));return XC.getImageData(x,y,1,1).data[3]>0})||h}if(!h||!h.uv)return;
 act(Math.floor(h.uv.x*TW),Math.floor((1-h.uv.y)*TH),first)}
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);const q={x:e.clientX,y:e.clientY,bg:false};P.set(e.pointerId,q);
 if(P.size===1&&tool!=='rot'){if(tool==='shape'||tool==='sel')q.bg=true;else if(pick3(e)){pushU();hit(e,true)}else if(pickAny(e))q.idle=true;else q.bg=true}if(P.size===2){pd=dist();P.forEach(v=>{v.bg=true;v.idle=false;v.pz=true})}});
function pickAny(e){const r=cv.getBoundingClientRect();ndc.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);cam.position.copy(cp);cam.updateMatrixWorld();scene.updateMatrixWorld(true);rc.setFromCamera(ndc,cam);return rc.intersectObjects(base.concat(over).filter(m=>m.visible),false)[0]}
function pick3(e){const r=cv.getBoundingClientRect();ndc.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);cam.position.copy(cp);cam.updateMatrixWorld();scene.updateMatrixWorld(true);rc.setFromCamera(ndc,cam);return rc.intersectObjects((tool==='pick'?base.concat(over):(layer?over:base)).filter(m=>m.visible),false)[0]}
cv.addEventListener('pointermove',e=>{const p=P.get(e.pointerId);if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;
 if(P.size===2){const d=dist(),a=[...P.values()];zoomAt((a[0].x+a[1].x)/2,(a[0].y+a[1].y)/2,d/pd);pd=d;pan(dx/2,dy/2)}
 else if(p.idle)return;else if(tool==='rot'||p.bg){if(p.pz&&tool!=='rot'&&pickAny(e))return;rot(dx,dy)}else hit(e,false)});
const up=e=>{const q=P.get(e.pointerId);if(q&&P.size===1&&tool!=='rot'&&!q.bg){recent();commit()}P.delete(e.pointerId)};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
// 2D
const LW=()=>Math.max(1,Math.round(dpr()*.75));const v2=$('v2'),D=$('d2'),DX=D.getContext('2d'),P2=new Map(),dpr=()=>Math.min(devicePixelRatio||1,3);let sc=8,ox=0,oy=0,grid=true,lp=null,pd2=0;
function fit2(){const k=dpr(),w=$('stage').clientWidth,h=(v2.style.display!=='none'&&v2.clientHeight)||$('stage').clientHeight;D.width=Math.round(w*k);D.height=Math.round(h*k);D.style.width=w+'px';D.style.height=h+'px';
 sc=Math.max(2,Math.floor(Math.min(D.width/TW,(D.height-8*k)/TH)));const c=Math.round(sc);ox=Math.round((D.width-TW*c)/2);oy=Math.round((D.height-TH*c)/2)}
function draw2(){const c=Math.max(1,Math.round(sc)),n=TW*c,nh=TH*c;DX.imageSmoothingEnabled=false;DX.clearRect(0,0,D.width,D.height);if(cfg.o2){DX.fillStyle=cfg.o2;DX.fillRect(0,0,D.width,D.height)}
 if(cfg.c2==='checker'){DX.fillStyle=cfg.ca;DX.fillRect(ox,oy,n,nh);DX.fillStyle=cfg.cb;
 for(let y=0;y<TH;y++)for(let x=y&1;x<TW;x+=2)DX.fillRect(ox+x*c,oy+y*c,c,c)}else{DX.fillStyle=cfg.c2;DX.fillRect(ox,oy,n,nh)}
 drawReference(n,nh);
 DX.drawImage(S,ox,oy,n,nh);ovr(c,n,nh);
 drawGrid2D(c,n,nh);
 if(bodyParts2D)drawBodyTpl(c);drawHover2D(c);
}
const bodyPartNames=['Голова','Тело','Рука слева','Рука справа','Нога слева','Нога справа'];
const bodyPartColors=['#ffcc55','#52d6a5','#55b9ff','#ff7b9b','#b58cff','#ff9d55'];
let bodyParts2D=false;
function drawBodyParts2D(c){
 // Only the base UV islands are outlined; the overlay-layer islands are intentionally skipped.
 const faces=FT.filter(f=>f.l===0);
 DX.save();DX.lineWidth=Math.max(1.5,dpr()*1.25);DX.setLineDash([Math.max(2,c*.16),Math.max(1,c*.08)]);
 faces.forEach(f=>{const r=f.r,x=ox+r[0]*c,y=oy+r[1]*c,w=(r[2]-r[0])*c,h=(r[3]-r[1])*c;DX.strokeStyle=bodyPartColors[f.p]||'#fff';DX.strokeRect(x+.5,y+.5,Math.max(0,w-1),Math.max(0,h-1))});
 DX.setLineDash([]);DX.textBaseline='bottom';DX.font='600 '+Math.max(9,Math.min(12,c*.72))+'px system-ui,sans-serif';
 // Place one compact label over the front face of each UV island.
 faces.filter(f=>false).forEach(f=>{const r=f.r,x=ox+r[0]*c,y=oy+r[1]*c,w=(r[2]-r[0])*c;const label=bodyPartNames[f.p]||'Часть';const fs=Math.max(9,Math.min(12,c*.72));DX.font='600 '+fs+'px system-ui,sans-serif';const tw=DX.measureText(label).width,pad=3,bh=fs+4,bw=tw+pad*2;const bx=Math.max(ox,Math.min(ox+TW*c-bw,x));const by=Math.max(oy+bh, y-2);DX.fillStyle='rgba(12,16,24,.86)';DX.fillRect(bx,by-bh,bw,bh);DX.strokeStyle=bodyPartColors[f.p]||'#fff';DX.lineWidth=1.5;DX.strokeRect(bx+.5,by-bh+.5,bw-1,bh-1);DX.fillStyle='#fff';DX.fillText(label,bx+pad,by-2)});
 DX.restore();
}

/* ===== Шаблон частей тела в 2D (как в MCSkins 3D): заливка граней, подписи, слой 2, подсказка под курсором ===== */
const tplFace=['Право','Лево','Верх','Низ','Перед','Зад'],tplPart=['Голова','Тело','Правая рука','Левая рука','Правая нога','Левая нога'];
let tplHover=null;
function tplAt(x,y){const a=FT.filter(t=>x>=t.r[0]&&x<t.r[2]&&y>=t.r[1]&&y<t.r[3]);return a.find(t=>t.l===(layer?1:0))||a[0]||null}
function drawBodyTpl(c){
 DX.save();const lw=Math.max(1,Math.round(dpr())),k=dpr();
 FT.forEach(f=>{const r=f.r,x=ox+r[0]*c,y=oy+r[1]*c,w=(r[2]-r[0])*c,h=(r[3]-r[1])*c;
  DX.globalAlpha=f.l?.05:.10;DX.fillStyle=bodyPartColors[f.p]||'#fff';DX.fillRect(x,y,w,h);
  DX.globalAlpha=.95;DX.strokeStyle='#fff';DX.lineWidth=lw;DX.strokeRect(x+lw/2,y+lw/2,w-lw,h-lw)});
 DX.globalAlpha=1;DX.textAlign='left';DX.textBaseline='top';
 /* узкие грани (руки в Slim, ноги): подпись по вертикали, чтобы названия не пропадали */
 const rotLabel=(t,x,y,w,h)=>{if(h<w*1.5)return;let s=Math.min(11*k,w-2*k);if(s<4*k)return;const set=()=>{DX.font='700 '+s+'px ui-monospace,Menlo,Consolas,monospace'};set();while(s>4*k&&DX.measureText(t).width>h-4){s-=.5;set()}const tw=DX.measureText(t).width;if(tw>h-4)return;DX.save();DX.translate(x+w/2,y+2);DX.rotate(Math.PI/2);DX.fillStyle='rgba(0,0,0,.62)';DX.fillRect(0,-s*.65,tw+4,s*1.3);DX.fillStyle='#fff';DX.textAlign='left';DX.textBaseline='middle';DX.fillText(t,2,0);DX.restore()};
 FT.forEach(f=>{const r=f.r,x=ox+r[0]*c,y=oy+r[1]*c,w=(r[2]-r[0])*c-4,h=(r[3]-r[1])*c-2;
  const words=((tplPart[f.p]||'Часть')+(f.l?' (2)':'')+' '+tplFace[f.f]).toUpperCase().split(' ');
  let fs=Math.max(7*k,Math.min(11*k,c*.62));const ft=()=>DX.font='700 '+fs+'px ui-monospace,Menlo,Consolas,monospace';ft();
  const mw=()=>Math.max(...words.map(t=>DX.measureText(t).width));
  while(fs>5*k&&mw()>w){fs-=.5;ft()}if(mw()>w){rotLabel(words.join(' '),x,y,w+4,h+2);return}
  const lines=[];let cur='';words.forEach(t=>{const n=cur?cur+' '+t:t;if(cur&&DX.measureText(n).width>w){lines.push(cur);cur=t}else cur=n});if(cur)lines.push(cur);
  const lh=fs*1.2,mx=Math.floor(h/lh);if(mx<1)return;
  lines.slice(0,mx).forEach((t,n)=>{const yy=y+1+n*lh;DX.fillStyle='rgba(0,0,0,.62)';DX.fillRect(x+1,yy,DX.measureText(t).width+4,lh);DX.fillStyle='#fff';DX.fillText(t,x+3,yy+(lh-fs)/2)})});
 DX.restore()}
function drawBodyHover(c){
 if(!tplHover)return;const [x,y]=tplHover.p,t=tplHover.t;
 DX.save();DX.strokeStyle='#fff';DX.lineWidth=Math.max(1,dpr());DX.strokeRect(ox+x*c+.5,oy+y*c+.5,c-1,c-1);
 if(t){const r=t.r;DX.globalAlpha=.18;DX.fillStyle=bodyPartColors[t.p]||'#fff';DX.fillRect(ox+r[0]*c,oy+r[1]*c,(r[2]-r[0])*c,(r[3]-r[1])*c);DX.globalAlpha=1;
  DX.strokeStyle=bodyPartColors[t.p]||'#fff';DX.lineWidth=Math.max(2,dpr()*1.5);DX.strokeRect(ox+r[0]*c+1,oy+r[1]*c+1,(r[2]-r[0])*c-2,(r[3]-r[1])*c-2)}
 const txt=x+', '+y+(t?' · '+(tplPart[t.p]||'Часть')+' · '+tplFace[t.f]+(t.l?' (слой 2)':''):''),fs=Math.max(11,dpr()*11);
 DX.font='600 '+fs+'px system-ui,sans-serif';DX.textAlign='left';DX.textBaseline='middle';const w=DX.measureText(txt).width+14,h=fs+10,bx=8*dpr(),by=D.height-h-8*dpr();
 DX.fillStyle='rgba(12,16,24,.82)';DX.beginPath();DX.roundRect?DX.roundRect(bx,by,w,h,h/2):DX.rect(bx,by,w,h);DX.fill();DX.fillStyle='#fff';DX.fillText(txt,bx+7,by+h/2+.5);
 DX.restore()}
v2.addEventListener('pointermove',e=>{if(!bodyParts2D)return;const p=px(e);const n=inb(p)?{p,t:tplAt(p[0],p[1])}:null;if(!tplHover!==!n||(n&&(tplHover.p[0]!==p[0]||tplHover.p[1]!==p[1]))){tplHover=n;req()}});
v2.addEventListener('pointerleave',()=>{if(tplHover){tplHover=null;req()}});


/* ===== Сетка 2D v2, наведение, линейки, горячие клавиши, подсказка в 3D ===== */
let hv=null;
try{grid=localStorage.getItem('sp_grid2d')!=='0'}catch(e){}
function drawGrid2D(c,n,nh){
 if(!grid||c<2)return;const w=LW(),h=w>>1,half=TW>>1,fa=Math.min(1,Math.max(0,(c-3)/6));
 if(fa>0){DX.fillStyle='rgba(128,128,128,'+(.55*fa).toFixed(2)+')';
  for(let i=0;i<=TW;i++)if(i%8)DX.fillRect(ox+i*c-h,oy-h,w,nh+w);
  for(let i=0;i<=TH;i++)if(i%8)DX.fillRect(ox-h,oy+i*c-h,n+w,w)}
 DX.fillStyle=c>=4?'rgba(47,124,246,1)':'rgba(47,124,246,.75)';
 for(let i=0;i<=TW;i+=8)if(i%half)DX.fillRect(ox+i*c-h,oy-h,w,nh+w);
 for(let i=0;i<=TH;i+=8)if(i%(TH>>1))DX.fillRect(ox-h,oy+i*c-h,n+w,w);
 /* средние линии (32 px) — розовые, для ориентации */
 DX.fillStyle='rgba(255,112,150,.95)';const w2=w*2,h2=w2>>1;
 for(let i=0;i<=TW;i+=half)DX.fillRect(ox+i*c-h2,oy-h2,w2,nh+w2);
 for(let i=0;i<=TH;i+=TH>>1)DX.fillRect(ox-h2,oy+i*c-h2,n+w2,w2);
 /* линейки с номерами пикселей */
 if(c>=6){const k=dpr(),fs=Math.max(8*k,Math.min(11*k,c*.55));DX.font='600 '+fs+'px system-ui,sans-serif';DX.lineWidth=Math.max(2,k*2);DX.strokeStyle='rgba(8,12,20,.85)';DX.fillStyle='#9ec1ff';
  DX.textAlign='center';DX.textBaseline='bottom';const top=oy>fs+4;
  for(let i=0;i<=TW;i+=8){const x=ox+i*c,y=top?oy-3:oy+fs+2;DX.strokeText(i,x,y);DX.fillText(i,x,y)}
  DX.textAlign=ox>fs*2.2?'right':'left';DX.textBaseline='middle';const lft=ox>fs*2.2;
  for(let i=8;i<=TH;i+=8){const y=oy+i*c,x=lft?ox-4:ox+3;DX.strokeText(i,x,y);DX.fillText(i,x,y)}}
}
function drawHover2D(c){
 DX.save();const k=dpr(),fs=Math.max(11,k*11);DX.font='600 '+fs+'px system-ui,sans-serif';DX.textBaseline='middle';DX.textAlign='left';
 let txt='',sw=null;
 if(hv){const [x,y]=hv.p,t=bodyParts2D?hv.t:null;
  DX.fillStyle='rgba(255,255,255,.08)';DX.fillRect(ox,oy+y*c,TW*c,c);DX.fillRect(ox+x*c,oy,c,TH*c);
  if(t){const r=t.r;DX.globalAlpha=.18;DX.fillStyle=bodyPartColors[t.p]||'#fff';DX.fillRect(ox+r[0]*c,oy+r[1]*c,(r[2]-r[0])*c,(r[3]-r[1])*c);DX.globalAlpha=1;DX.strokeStyle=bodyPartColors[t.p]||'#fff';DX.lineWidth=Math.max(2,k*1.5);DX.strokeRect(ox+r[0]*c+1,oy+r[1]*c+1,(r[2]-r[0])*c-2,(r[3]-r[1])*c-2)}
  DX.lineWidth=Math.max(1,k);DX.strokeStyle='#000';DX.strokeRect(ox+x*c+.5,oy+y*c+.5,c-1,c-1);if(c>=5){DX.strokeStyle='#fff';DX.strokeRect(ox+x*c+1.5,oy+y*c+1.5,c-3,c-3)}
  const d=XC.getImageData(x,y,1,1).data;txt=x+', '+y+' · '+(d[3]?r2h(d[0],d[1],d[2]):'пусто');if(d[3])sw=r2h(d[0],d[1],d[2]);
  if(t)txt+=' · '+(tplPart[t.p]||'Часть')+' · '+tplFace[t.f]+(t.l?' (2)':'')}
 const pill=(tx,bx,by,sc)=>{const w=DX.measureText(tx).width+14+(sc?fs:0),h=fs+10;DX.fillStyle='rgba(12,16,24,.82)';DX.beginPath();DX.roundRect?DX.roundRect(bx,by,w,h,h/2):DX.rect(bx,by,w,h);DX.fill();let o=bx+7;if(sc){DX.fillStyle=sc;DX.fillRect(o,by+h/2-fs*.4,fs*.8,fs*.8);DX.strokeStyle='#fff';DX.lineWidth=1;DX.strokeRect(o+.5,by+h/2-fs*.4+.5,fs*.8,fs*.8);o+=fs}DX.fillStyle='#fff';DX.fillText(tx,o,by+h/2+.5);return w};
 const by=D.height-fs-18-8*k;if(txt)pill(txt,8*k,by,sw);
 const z='×'+Math.round(c/k),zw=DX.measureText(z).width+14;pill(z,D.width-zw-8*k,by,null);
 DX.restore()}
v2.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const p=px(e),n=inb(p)?{p,t:tplAt(p[0],p[1])}:null;if(!hv!==!n||(n&&(hv.p[0]!==p[0]||hv.p[1]!==p[1]))){hv=n;req()}});
v2.addEventListener('pointerleave',()=>{if(hv){hv=null;req()}});
$('gr').addEventListener('click',()=>setTimeout(()=>{if(view==='2d'){try{localStorage.setItem('sp_grid2d',grid?'1':'0')}catch(e){}toast(grid?'Сетка: вкл':'Сетка: выкл')}},0));
addEventListener('keydown',e=>{const t=e.target;if(e.ctrlKey||e.metaKey||e.altKey||(t&&(/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)||t.isContentEditable)))return;
 if(e.code==='KeyG'&&e.shiftKey){$('gr').click();e.preventDefault()}else if(e.code==='KeyT'&&e.shiftKey&&view==='2d'){$('parts2d').click();e.preventDefault()}});
const hv3=document.createElement('div');hv3.id='hv3';$('stage').appendChild(hv3);let hvT=0;
cv.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||e.buttons||view!=='3d')return;const now=performance.now();if(now-hvT<60)return;hvT=now;const h=pickAny(e);if(!h||!h.uv){hv3.style.display='none';return}
 const x=Math.floor(h.uv.x*TW),y=Math.floor((1-h.uv.y)*TH),l=over.includes(h.object)?1:0,f=FT.find(t=>t.l===l&&x>=t.r[0]&&x<t.r[2]&&y>=t.r[1]&&y<t.r[3]);
 hv3.textContent=x+', '+y+(f?' · '+(tplPart[f.p]||'Часть')+' · '+tplFace[f.f]+(f.l?' (2)':''):'');hv3.style.display='block'});
cv.addEventListener('pointerleave',()=>{hv3.style.display='none'});cv.addEventListener('pointerdown',()=>{hv3.style.display='none'});
$('parts2d').style.display=view==='2d'?'':'none';
/* ===== Пипетка: вернуть прошлый инструмент; кнопка Wide ⇄ Slim (только в полной версии) ===== */
let lastT='rot',pickBackQ=false;
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-t]');if(b&&b.dataset.t&&b.dataset.t!=='pick')lastT=b.dataset.t},true);
const pickBack=()=>{if(!pickBackQ)return;pickBackQ=false;if(tool!=='pick'||!lastT||lastT==='pick')return;const b=document.querySelector('[data-t='+lastT+']');if(b)setTimeout(()=>b.click(),0)};
addEventListener('pointerup',pickBack);addEventListener('pointercancel',()=>{pickBackQ=false});
function wsSync(){const b=$('wsb');if(!b)return;const ok=curM==='c'||curM==='s';b.style.display=ok?'':'none';b.textContent=curM==='s'?'Slim':'Wide';b.classList.toggle('on',curM==='s')}
/* Перекладывает руки в текстуре: Wide (4 px) ⇄ Slim (3 px), на всех слоях. Лишний столбец убирается, недостающий дублируется. */
function convArms(toSlim,regs){
 const k=TW/64,d=4,h=12,ow=toSlim?4:3,nw=toSlim?3:4,map=toSlim?[0,1,3]:[0,1,1,2];
 const F=[[d,d,1,0,d],[d+ow,d+nw,1,0,d],[0,0,0,d,h],[d+ow,d+nw,0,d,h],[d,d,1,d,h],[2*d+ow,2*d+nw,1,d,h]];
 layers.forEach(l=>{const src=document.createElement('canvas');src.width=l.c.width;src.height=l.c.height;src.getContext('2d').drawImage(l.c,0,0);const g=l.x;g.imageSmoothingEnabled=false;
  (regs||[[40,16],[40,32],[32,48],[48,48]]).forEach(([u,v])=>{g.clearRect(u*k,v*k,16*k,(d+h)*k);
   F.forEach(([ox,nx,wide,y,hh])=>{const n=wide?nw:d;for(let i=0;i<n;i++){const j=wide?map[i]:i;g.drawImage(src,(u+ox+j)*k,(v+y)*k,k,hh*k,(u+nx+i)*k,(v+y)*k,k,hh*k)}})})})}
$('wsb').onclick=()=>{if(curM!=='c'&&curM!=='s')return;if(TW%64||TH!==TW){toast('Нужна текстура 64×64 (или кратная)');return}
 const toSlim=curM!=='s',k=TW/64;comp();const dd=XC.getImageData(54*k,20*k,2*k,12*k).data;let texSlim=true;for(let q=3;q<dd.length;q+=4)if(dd[q]){texSlim=false;break}
 /* конвертируем только если раскладка рук в самой текстуре не совпадает с целевой (так не портится скин, у которого модель и текстура уже разошлись) */
 if(texSlim!==toSlim)convArms(toSlim);else if(toSlim){/* база уже в Slim-раскладке, но рукав (слой 2) мог остаться в Wide: ищем данные в лишних колонках и сужаем только такие руки */const ex=(u,v)=>{const q=XC.getImageData((u+14)*k,(v+4)*k,2*k,12*k).data;for(let i=3;i<q.length;i+=4)if(q[i])return true;return false},w=[[40,16],[40,32],[32,48],[48,48]].filter(([u,v])=>ex(u,v));if(w.length)convArms(true,w)}useModel(toSlim?'s':'c');hist=[];hp=0;snap=null;updHist();wsSync();req();
 toast(toSlim?'Slim: руки в текстуре сужены до 3 px':'Wide: руки в текстуре расширены до 4 px')};
wsSync();setInterval(wsSync,700);
$('parts2d').onclick=()=>{bodyParts2D=!bodyParts2D;$('parts2d').classList.toggle('on',bodyParts2D);$('parts2d').setAttribute('aria-pressed',String(bodyParts2D));try{localStorage.setItem('sp_bodyparts2d',bodyParts2D?'1':'0')}catch(e){}req()};
try{bodyParts2D=localStorage.getItem('sp_bodyparts2d')==='1';$('parts2d').classList.toggle('on',bodyParts2D);$('parts2d').setAttribute('aria-pressed',String(bodyParts2D))}catch(e){}
const px=e=>{const r=D.getBoundingClientRect(),k=dpr(),c=Math.max(1,Math.round(sc));return [Math.floor(((e.clientX-r.left)*k-ox)/c),Math.floor(((e.clientY-r.top)*k-oy)/c)]};
const inb=p=>p[0]>=0&&p[1]>=0&&p[0]<TW&&p[1]<TH;
const pdist=()=>{const a=[...P2.values()];return Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)||1};
function line(a,b){const n=Math.max(Math.abs(b[0]-a[0]),Math.abs(b[1]-a[1]),1);for(let i=1;i<=n;i++){const x=Math.round(a[0]+(b[0]-a[0])*i/n),y=Math.round(a[1]+(b[1]-a[1])*i/n);if(inb([x,y]))act(x,y,false)}}
v2.addEventListener('pointerdown',e=>{if(tool==='shape'||tool==='sel')return;v2.setPointerCapture(e.pointerId);P2.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(P2.size===1&&tool!=='rot'){pushU();lp=px(e);if(inb(lp))act(lp[0],lp[1],true)}else if(P2.size===2){lp=null;pd2=pdist()}});
v2.addEventListener('pointermove',e=>{const p=P2.get(e.pointerId);if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;const k=dpr();
 if(P2.size===2){const d=pdist(),a=[...P2.values()],r=D.getBoundingClientRect(),mx=((a[0].x+a[1].x)/2-r.left)*k,my=((a[0].y+a[1].y)/2-r.top)*k,c0=Math.max(1,Math.round(sc));
  sc=Math.max(2,Math.min(80,sc*d/pd2));pd2=d;const c1=Math.max(1,Math.round(sc)),u=(mx-ox)/c0,v=(my-oy)/c0;ox=Math.round(mx-u*c1+dx*k/2);oy=Math.round(my-v*c1+dy*k/2);req()}
 else if(tool==='rot'){ox+=Math.round(dx*k);oy+=Math.round(dy*k);req()}
 else if(lp){const n=px(e);line(lp,n);lp=n}});
const up2=e=>{if(P2.size===1&&lp){recent();commit()}P2.delete(e.pointerId);lp=null};
v2.addEventListener('pointerup',up2);v2.addEventListener('pointercancel',up2);
// UI
function setView(v){view=v;$('v3').style.display=v==='3d'?'block':'none';v2.style.display=v==='2d'?'flex':'none';
 $('t3').classList.toggle('on',v==='3d');$('t2').classList.toggle('on',v==='2d');setTimeout(grSync,0);{const pb=$('parts2d');if(pb)pb.style.display=v==='2d'?'':'none';{const q=document.getElementById('hv3');if(q)q.style.display='none'}}resize();if(v==='3d'&&anim&&!af)loop()}
$('t3').onclick=()=>setView('3d');$('t2').onclick=()=>setView('2d');
$('un').onclick=()=>{commit();if(hp>0){hp--;applyH(hist[hp],'o')}};$('rd').onclick=()=>{commit();if(hp<hist.length){applyH(hist[hp],'n');hp++;updHist()}};
document.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{tool=b.dataset.t;document.querySelectorAll('[data-t]').forEach(x=>x.classList.toggle('on',x===b));syncTS()});

$('ly').onclick=openLayers;$('sh').onclick=()=>{lit=!lit;$('sh').classList.toggle('on',lit);applyLight()};
$('c').oninput=e=>{color=bc=e.target.value;renderVar();dispatchEvent(new Event('spcolorchange'))};
let skinImportMode='replace';
const skinImportDlg=document.createElement('div');
skinImportDlg.id='skinImportMode';skinImportDlg.className='md';
skinImportDlg.innerHTML='<div class="pc"><b>Импорт скина</b><div class="skin-import-choice"><button class="b on" id="skinImportFull">Полностью заменить</button><small>Импортированная текстура станет новым видимым скином. Старые слои будут сохранены скрытыми.</small><button class="b" id="skinImportOverlay">Наложить поверх</button><small>Импорт добавится отдельным слоем поверх текущего скина. Прозрачные пиксели сохранят исходный рисунок.</small></div><div class="r"><button class="b" id="skinImportCancel">Отмена</button></div></div>';
document.body.appendChild(skinImportDlg);
$('im').onclick=()=>{skinImportDlg.style.display='flex'};
$('skinImportFull').onclick=()=>{skinImportMode='replace';skinImportDlg.style.display='none';$('fi').click()};
$('skinImportOverlay').onclick=()=>{skinImportMode='overlay';skinImportDlg.style.display='none';$('fi').click()};
$('skinImportCancel').onclick=()=>{skinImportDlg.style.display='none'};
$('fi').onchange=e=>{
 const f=e.target.files&&e.target.files[0];e.target.value='';if(!f)return;
 const u=URL.createObjectURL(f),i=new Image();
 i.onload=()=>{
  try{
   if(!i.naturalWidth||!i.naturalHeight)throw 0;
   const source=i.width===2*i.height?legacy(i):i;
   commit();
   let target;
   if(skinImportMode==='replace'){
    hist=[];hp=0;snap=null;
    layers.forEach(l=>l.v=false);
    target=mkLayer('Импорт — полный скин');
    layers.push(target);setAL(layers.length-1);
   }else{
    target=mkLayer('Наложение — '+f.name.replace(/\.[^.]+$/,'').slice(0,18));
    layers.splice(al+1,0,target);setAL(al+1);
   }
   snap=X.getImageData(0,0,TW,TH);
   X.imageSmoothingEnabled=false;
   X.drawImage(source,0,0,TW,Math.max(1,Math.round(source.height*TW/source.width)));
   commit();req();autoSave();
   if($('lm').style.display==='flex')renderLayers();
   toast(skinImportMode==='replace'?'Скин импортирован':'Текстура добавлена отдельным слоем');
  }catch(err){toast('Не удалось прочитать изображение')}
  finally{URL.revokeObjectURL(u)}
 };
 i.onerror=()=>{URL.revokeObjectURL(u);toast('Формат изображения не поддерживается')};
 i.src=u;
};
$('sv').onclick=()=>{$('mi').src=flat().toDataURL('image/png');$('m').style.display='flex'};
$('mx').onclick=()=>{$('m').style.display='none'};
function parse(t){const o=[],add=h=>{if(!o.includes(h))o.push(h)};
 t.split(/[\s,;"'\[\]]+/).forEach(w=>{if(/^#?[0-9a-f]{6}$/i.test(w))add('#'+w.replace('#','').toLowerCase())});
 t.split('\n').forEach(l=>{const m=l.trim().match(/^(\d{1,3})\s+(\d{1,3})\s+(\d{1,3})(\s|$)/);if(m&&m.slice(1,4).every(v=>v<256))add(r2h(+m[1],+m[2],+m[3]))});return o}
const fromImg=im=>{const o=[],d=im.data;for(let i=0;i<d.length;i+=4)if(d[i+3]){const h=r2h(d[i],d[i+1],d[i+2]);if(!o.includes(h))o.push(h)}return o.slice(0,64)};
function fillSel(){const e=$('ps');e.innerHTML='';pals.forEach((p,i)=>e.add(new Option(p.n,i)));e.value=pa;$('pt').value=pals[pa].c.join('\n')}
$('pb').onclick=()=>{fillSel();$('pm').style.display='flex'};
$('ps').onchange=e=>{pa=+e.target.value;$('pt').value=pals[pa].c.join('\n');savePal();renderCols()};
$('pn').onclick=()=>{askText('Название палитры','').then(n=>{if(!n)return;pals.push({n:n.slice(0,30),c:[]});pa=pals.length-1;fillSel();savePal();renderCols()})};
$('pd').onclick=()=>{if(pals.length<2)return;askYes('Удалить палитру «'+pals[pa].n+'»?').then(y=>{if(!y)return;pals.splice(pa,1);pa=0;fillSel();savePal();renderCols()})};
$('pa').onclick=()=>{$('pt').value=($('pt').value.trim()+'\n'+color).trim()};
$('pk').onclick=()=>{$('pt').value=fromImg((comp(),XC.getImageData(0,0,TW,TH))).join('\n')};
$('pf').onclick=()=>$('pfi').click();
$('pfi').onchange=e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
 if(f.type.startsWith('image/')){const u=URL.createObjectURL(f),i=new Image();i.onload=()=>{try{const c=document.createElement('canvas');c.width=Math.min(i.naturalWidth,256);c.height=Math.min(i.naturalHeight,256);const g=c.getContext('2d');g.drawImage(i,0,0,c.width,c.height);$('pt').value=fromImg(g.getImageData(0,0,c.width,c.height)).join('\n');toast('Цвета извлечены из изображения')}catch(err){toast('Не удалось извлечь цвета из файла')}finally{URL.revokeObjectURL(u)}};i.onerror=()=>{URL.revokeObjectURL(u);toast('Изображение не удалось открыть')};i.src=u}
 else f.text().then(t=>{const a=parse(t);if(!a.length)throw 0;$('pt').value=a.join('\n');toast('Палитра импортирована')}).catch(()=>toast('В файле не найдены HEX или RGB цвета'))};
$('po').onclick=()=>{pals[pa].c=parse($('pt').value);savePal();renderCols();$('pm').style.display='none'};
$('pc2').onclick=()=>{$('pm').style.display='none'};
$('gr').onclick=()=>{if(view==='3d')setc('g3',!cfg.g3);else{grid=!grid;req()}grSync()};
$('zr').onclick=()=>{if(view==='2d')fit2();else{cp.set(0,0,95);pivot.rotation.set(.15,-.6,0)}req()};
let cfg={hq:true,b3:'',c2:'checker',o2:'',ca:'#cfcfcf',cb:'#f0f0f0',ns:25,vc:true,vd:false,us:100,up:100,ub:18,ug:false,th:'',ac:'',lm:'bb',lb:100,ls:60,lf:true,ro:50,rs:100,uv:false,fg:true,g3:false,gs:1,ga:25,bp:'',vn:8,vk:60};const D0=Object.assign({},cfg);const rows=[];
try{Object.assign(cfg,JSON.parse(localStorage.getItem('sp_c')||'{}'))}catch(e){}
function applyCfg(){R.setClearColor(cfg.b3||'#000000',cfg.b3?1:0);applyUI();applyLight();if(fg)fg.visible=cfg.fg!==false;$('stage').dataset.bp=cfg.bp||''}
function setc(k,v){cfg[k]=v;try{localStorage.setItem('sp_c',JSON.stringify(cfg))}catch(e){}rows.forEach(f=>f());applyCfg();dispatchEvent(new Event('spcfgchange'))}
function mkRow(id,key,pre){const row=$(id),ci=document.createElement('input'),bs=[];ci.type='color';
 pre.forEach(([n,v])=>{const b=document.createElement('button');b.className='b';b.textContent=n;b.onclick=()=>setc(key,v);row.appendChild(b);bs.push([b,v])});
 ci.oninput=()=>setc(key,ci.value);row.appendChild(ci);
 rows.push(()=>{bs.forEach(([b,v])=>b.classList.toggle('on',cfg[key]===v));if(/^#/.test(cfg[key]))ci.value=cfg[key]})}
const BG=[['Тема',''],['Белый','#ffffff'],['Серый','#808080'],['Чёрный','#000000']];
mkRow('k3','b3',BG);mkRow('k2','c2',[['Шахматка','checker']].concat(BG.slice(1)));mkRow('ko','o2',BG);
$('ca').oninput=e=>{cfg.ca=e.target.value;setc('c2','checker')};$('cb').oninput=e=>{cfg.cb=e.target.value;setc('c2','checker')};
rows.push(()=>{$('ca').value=cfg.ca;$('cb').value=cfg.cb});

function mkSl(id,key,name,mn,mx,suf){const l=document.createElement('label'),n=document.createElement('em'),i=document.createElement('input'),v=document.createElement('span');n.textContent=name;i.type='range';i.min=mn;i.max=mx;l.append(n,i,v);$(id).appendChild(l);i.oninput=()=>setc(key,+i.value);rows.push(()=>{i.value=cfg[key];v.textContent=cfg[key]+suf})}
function mkCh(id,key,pre){const row=$(id),bs=[];pre.forEach(([n,v])=>{const b=document.createElement('button');b.className='b';b.textContent=n;b.onclick=()=>setc(key,v);row.appendChild(b);bs.push([b,v])});rows.push(()=>bs.forEach(([b,v])=>b.classList.toggle('on',cfg[key]===v)))}
mkCh('kg','ug',[['Обычный',false],['Стеклянный',true]]);mkCh('kt','th',[['Авто',''],['Светлая','light'],['Тёмная','dark']]);
mkSl('ks','us','Размер интерфейса',80,150,'%');mkSl('ks','up','Прозрачность панелей',20,100,'%');mkSl('ks','ub','Размытие стекла',0,40,'px');
mkRow('ka','ac',[['Синий',''],['Зелёный','#2fa36b'],['Розовый','#e0507a'],['Оранж.','#ee8a2b']]);
mkCh('kl','lm',[['Blockbench','bb'],['Minecraft','mc'],['Плоский','flat']]);mkCh('kf','lf',[['Свет за камерой',true],['Свет за моделью',false]]);
mkSl('kz','lb','Яркость',40,160,'%');mkSl('kz','ls','Тени',0,100,'%');mkSl('kvn','vn','Количество шагов',2,24,'');mkSl('kvn','vk','Сила перехода',10,100,'%');
$('kr').onclick=()=>{Object.assign(cfg,D0);setc('us',D0.us)};
function applyUI(){const d=document.documentElement,s=d.style;s.setProperty('--u',cfg.us/100);s.setProperty('--pa',cfg.up/100);s.setProperty('--bl',(cfg.ug?cfg.ub:0)+'px');d.classList.toggle('glass',!!cfg.ug);
 cfg.th?d.setAttribute('data-theme',cfg.th):d.removeAttribute('data-theme');
 if(/^#/.test(cfg.ac)){const [r,g,b]=h2r(cfg.ac);s.setProperty('--ac',cfg.ac);s.setProperty('--tint','rgba('+r+','+g+','+b+',.16)')}else{s.removeProperty('--ac');s.removeProperty('--tint')}
 req()}
L1.position.set(-.5,1,.8);L2.position.set(.8,.15,.6);const SHC=[.6,.6,1,.5,.8,.8];
function shadeCols(s){const f=s/.6;base.concat(over).forEach(m=>{const a=m.geometry.attributes.color;for(let i=0;i<24;i++){const v=Math.max(.2,1-(1-SHC[i>>2])*f);a.setXYZ(i,v,v,v)}a.needsUpdate=true})}
function applyLight(){const m=lit?cfg.lm:'flat',b=cfg.lb/100,s=cfg.ls/100,mc=m==='mc',k=.85*s;
 if(mat.vertexColors!==mc){mat.vertexColors=mc;mat.needsUpdate=true}
 (cfg.lf?scene:pivot).add(L1,L2);
 L1.intensity=k*b;L2.intensity=.4*s*b;amb.intensity=b*(1.05-k);L1.visible=L2.visible=true;
 if(m==='flat'){amb.intensity=b;L1.visible=L2.visible=false}
 else if(mc){amb.intensity=b;L1.visible=L2.visible=false;shadeCols(s)}
 req()}
rows.forEach(f=>f());applyCfg();
$('st').onclick=()=>{$('sm').style.display='flex'};$('sx').onclick=()=>{$('sm').style.display='none'};
$('mr').onclick=()=>{mir=!mir;$('mr').classList.toggle('on',mir)};
const Z=o=>{const a=[0,1,2,3,4,5].map(()=>[0,0,0]);for(const k in o)a[k]=o[k];return a};
const PRE=[['Стоя',Z({})],['T-поза',Z({2:[0,0,-90],3:[0,0,90]})],['Ходьба',Z({2:[30,0,0],3:[-30,0,0],4:[-30,0,0],5:[30,0,0]})],['Бег',Z({2:[50,0,0],3:[-60,0,0],4:[-60,0,0],5:[40,0,0]})],['Сидя',Z({2:[-20,0,0],3:[-20,0,0],4:[-90,0,0],5:[-90,0,0]})],['Приветствие',Z({0:[0,20,0],2:[0,0,-165]})],['Руки вверх',Z({2:[0,0,-165],3:[0,0,165]})],['Зомби',Z({2:[-90,0,0],3:[-90,0,0]})],['Прыжок',Z({2:[0,0,-60],3:[0,0,60],4:[-20,0,-20],5:[-20,0,20]})]];
let pose=Z({}),cust=[];try{cust=JSON.parse(localStorage.getItem('sp_z')||'[]')}catch(e){}
const saveZ=()=>{try{localStorage.setItem('sp_z',JSON.stringify(cust))}catch(e){}};
['Голова','Правая рука','Левая рука','Правая нога','Левая нога'].forEach((n,k)=>$('zp').add(new Option(n,[0,2,3,4,5][k])));
function setPose(p){anim=null;pose=p.map(a=>a.slice());jt.forEach((g,i)=>g.rotation.set(pose[i][0]*Math.PI/180,pose[i][1]*Math.PI/180,pose[i][2]*Math.PI/180));syncZ();req()}
function syncZ(){const i=+$('zp').value;['x','y','z'].forEach((a,k)=>$('z'+a).value=pose[i][k])}
$('zp').onchange=syncZ;
['x','y','z'].forEach((a,k)=>$('z'+a).oninput=e=>{pose[+$('zp').value][k]=+e.target.value;setPose(pose)});
function zb(t,f){const b=document.createElement('button');b.className='b';b.textContent=t;b.onclick=f;$('zl').appendChild(b)}
function listZ(){$('zl').innerHTML='';PRE.forEach(([n,p])=>zb(n,()=>setPose(p)));
 cust.forEach((c,i)=>{zb('★ '+c.n,()=>setPose(c.p));zb('✕',()=>{askYes('Удалить позу «'+c.n+'»?').then(y=>{if(y){cust.splice(i,1);saveZ();listZ()}})})})}
$('zs').onclick=()=>{const n=$('zn').value.trim();if(!n)return;cust.push({n:n.slice(0,24),p:pose.map(a=>a.slice())});$('zn').value='';saveZ();listZ()};
$('zb').onclick=()=>{setView('3d');listZ();syncZ();$('zm').style.display='flex'};
$('zc').onclick=()=>{$('zm').style.display='none'};
let curTS='';
const NM={wand:'Замена цвета',bevel:'Оттенение',blur:'Размытие',stamp:'Детали',pick:'Пипетка',sel:'Выделение',shape:'Фигуры',pen:'Кисть',erase:'Ластик',noise:'Шум',light:'Свет и тень',fill:'Заливка'},SCH={bevel:['amt'],blur:['size','shape','amt'],stamp:['st'],shape:['fm','ff','gs'],pen:['size','shape','op','pat'],erase:['size','shape','op'],noise:['size','shape','amt'],light:['mode','size','shape','amt'],fill:['em','op'],wand:['em']};
const SHP=[['Квадрат','sq'],['Круг','ci'],['Ромб','di'],['Крест','cr'],['Разброс','sp']],MOD=[['Осветлить','light'],['Затемнить','dark'],['Контраст','contrast']];
const LB={gs:['Свет',-60,60,'%'],size:['Размер',1,16,'px'],op:['Непрозр.',5,100,'%'],amt:['Сила',1,100,'%']};
function lightIcon(){const e=document.querySelector('[data-t=light]');if(e)e.innerHTML=ICON[TS.light.mode]||ICON.light}
function rg(P,T,k){const [n,mn,mx,sf]=LB[k],l=document.createElement('label'),i=document.createElement('input'),v=document.createElement('span');i.type='range';i.min=mn;i.max=mx;i.value=T[k];v.textContent=T[k]+sf;
 i.oninput=()=>{T[k]=+i.value;v.textContent=T[k]+sf;saveTS()};l.append(n,i,v);P.appendChild(l)}
function ch(P,T,k,opts,t){const r=document.createElement('div');r.className='r';opts.forEach(([n,v])=>{const b=document.createElement('button');b.className='b'+(T[k]===v?' on':'');b.textContent=n;
 b.onclick=()=>{T[k]=v;saveTS();lightIcon();openTS(t)};r.appendChild(b)});P.appendChild(r)}
function closeTS(){$('tp').style.display='none';curTS=''}
function openTS(t){curTS=t;const P=$('tp'),T=TS[t],sr=$('stage').getBoundingClientRect(),tr=$('tb').getBoundingClientRect(),wd=Math.max(180,Math.min(300,sr.width-(tr.right-sr.left)-76));let lf=tr.right-sr.left+12;if(lf+wd>sr.width)lf=Math.max(4,tr.left-sr.left-wd-12);P.innerHTML='';addHandle(P);P.style.left=lf+'px';P.style.width=wd+'px';P.style.display='flex';
 const h=document.createElement('b');h.textContent=NM[t];P.appendChild(h);
 SCH[t].forEach(k=>k==='st'?ch(P,T,k,Object.keys(STAMPS).map(n=>[n,n]),t):k==='pat'?ch(P,T,k,[['Сплошной','s'],['Шахматка','c'],['Линии','l'],['Точки','d']],t):k==='fm'?ch(P,T,k,[['Линия','line'],['Рамка','rect'],['Овал','ell'],['Градиент','grad']],t):k==='em'?ch(P,T,k,[['Цвет',0],['Стереть',1]],t):k==='ff'?ch(P,T,k,[['Контур',0],['Заливка',1]],t):k==='shape'?ch(P,T,k,SHP,t):k==='mode'?ch(P,T,k,MOD,t):rg(P,T,k));
 const x=document.createElement('button');x.className='b on';x.textContent='Готово';x.onclick=closeTS;P.appendChild(x)}
function syncTS(){setInfo();$('sb').style.display=tool==='sel'?'flex':'none';document.querySelectorAll('.tw').forEach(w=>w.classList.toggle('on',w.firstChild.dataset.t===tool));if($('tp').style.display==='flex'){TS[tool]?openTS(tool):closeTS()}}
['pen','erase','noise','light','fill','wand','shape','bevel','blur','stamp'].forEach(t=>{const b=document.querySelector('[data-t='+t+']'),w=document.createElement('span');w.className='tw';b.replaceWith(w);w.appendChild(b);
 const g=document.createElement('button');g.className='b gb';g.innerHTML=ICON.cfg;g.onclick=()=>{if($('tp').style.display==='flex'&&curTS===t)closeTS();else openTS(t)};w.appendChild(g)});
lightIcon();syncTS();
let bc=color;
function ramp(hex,t,up,con){const [r,g,b]=h2r(hex),k=t*(cfg.vk||60)/100;
 if(cfg.vx){const M=Math.max(r,g,b),S=M?(M-Math.min(r,g,b))/M:0;let c=[r,g,b];
  if(cfg.vx==='val'){const V=up?M+(255-M)*t:M*(1-t);c=c.map(v=>M?v*V/M:V)}
  else if(S){const n=up?S+(1-S)*t:S*(1-t);c=c.map(v=>M-(M-v)*n/S)}
  return r2h(...c.map(v=>Math.round(v)))}
 if(!con){const e=up?255:0;return r2h(...[r,g,b].map(v=>Math.round(v+(e-v)*k)))}
 let [h,sa,l]=rgb2hsl(r,g,b);const tg=up?55:250,df=((tg-h+540)%360)-180;h=(h+df*k*.12+360)%360;
 sa=Math.max(0,Math.min(1,up?sa*(1-k*.25):sa*(1+k*.12)));l=up?l+(1-l)*k*.9:l*(1-k*.8);
 return r2h(...hsl2rgb(h,sa,Math.max(0,Math.min(1,l))))}
function renderVar(){const vs=$('vs'),up=!cfg.vd,con=cfg.vc!==false,bo=cfg.vb===true;vs.innerHTML='';const x=cfg.vx,N=x==='sat'?['Насыщ.','Насыщенность: сочнее или бледнее','Сочнее','Бледнее','Оба']:x==='val'?['Яркость','Яркость: ярче или темнее','Ярче','Темнее','Оба']:[con?'Тоны':'Смесь',con?'Оттенки со сдвигом тона':'Простое смешивание с белым или чёрным','Свет','Тень','Свет+тень'];$('vm').textContent=N[0];$('vm').title=N[1];$('vd').textContent=N[bo?4:up?2:3];
 const n=Math.max(2,Math.min(16,cfg.vn||8));let L=[];
 if(bo){const m=Math.max(1,Math.floor((n-1)/2));for(let i=m;i>=1;i--)L.push(ramp(bc,i/m,false,con));L.push(bc);for(let i=1;i<=m;i++)L.push(ramp(bc,i/m,true,con))}
 else for(let i=0;i<n;i++)L.push(i?ramp(bc,i/(n-1),up,con):bc);
 L=L.filter((h,i)=>i===0||h!==L[i-1]);
 L.forEach(h=>{const e=document.createElement('i');e.style.background=h;if(String(h).toLowerCase()===String(color).toLowerCase())e.className='on';e.onclick=()=>{color=h;$('c').value=h;renderVar();dispatchEvent(new Event('spcolorchange'))};vs.appendChild(e)});if(!vs.querySelector('.on')&&/^#/.test(color)&&bc!==color){bc=color;renderVar()}}
$('vmn').onclick=()=>{setc('vn',Math.max(2,(cfg.vn||8)-1))};$('vpl').onclick=()=>{setc('vn',Math.min(24,(cfg.vn||8)+1))};
$('vm').onclick=()=>{if(cfg.vx==='sat')setc('vx','val');else if(cfg.vx==='val'){setc('vx','');setc('vc',true)}else if(cfg.vc!==false)setc('vc',false);else setc('vx','sat');renderVar()};
$('vd').onclick=()=>{if(cfg.vb){setc('vb',false)}else if(cfg.vd){setc('vd',false);setc('vb',true)}else setc('vd',true);renderVar()};
$('vp').onclick=()=>{const [r,g,b]=h2r(color);let [h,sa,l]=rgb2hsl(r,g,b);h=(h+160)%360;l=l<.5?Math.min(.85,l+.4):Math.max(.15,l-.4);sa=Math.max(.35,sa);setColor(r2h(...hsl2rgb(h,sa,l)));toast('Контрастный цвет. Кнопка ⇄ вернёт прежний')};
function addHandle(el){const h=document.createElement('div');h.className='hd';h.textContent='';el.insertBefore(h,el.firstChild);
 let sx=0,sy=0,x0=0,y0=0,on=false;const put=()=>{el.style.transform='translate('+el._x+'px,'+el._y+'px)'};
 h.addEventListener('pointerdown',e=>{on=true;h.setPointerCapture(e.pointerId);sx=e.clientX;sy=e.clientY;x0=el._x||0;y0=el._y||0});
 h.addEventListener('pointermove',e=>{if(!on)return;el._x=x0+e.clientX-sx;el._y=y0+e.clientY-sy;put();const r=el.getBoundingClientRect();let ax=0,ay=0;
  if(r.right<48)ax=48-r.right;if(r.left>innerWidth-48)ax=innerWidth-48-r.left;if(r.top<0)ay=-r.top;if(r.top>innerHeight-48)ay=innerHeight-48-r.top;if(ax||ay){el._x+=ax;el._y+=ay;put()}});
 const end=()=>{if(on&&(el.id==='tb'||el.id==='vr'))snapDock(el);on=false};h.addEventListener('pointerup',end);h.addEventListener('pointercancel',end);
 h.addEventListener('dblclick',()=>{el._x=el._y=0;el.style.transform='';el.classList.remove('hz')})}
document.querySelectorAll('.pc').forEach(addHandle);addHandle($('tb'));addHandle($('vr'));
renderVar();rows.push(renderVar);
updHist();

const E=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
function snapDock(el){const s=$('stage').getBoundingClientRect(),r=el.getBoundingClientRect(),d=[r.left-s.left,s.right-r.right,r.top-s.top,s.bottom-r.bottom],e=d.indexOf(Math.min(...d));
 el.classList.toggle('hz',e>1);el.classList.add('sn');const w=el.offsetWidth,h=el.offsetHeight,r2=el.getBoundingClientRect(),cl=(v,a,b)=>Math.max(a,Math.min(b,v));
 const L=e===0?6:e===1?s.width-w-6:cl(r2.left-s.left,6,s.width-w-6),T=e===2?6:e===3?s.height-h-6:cl(r2.top-s.top,6,s.height-h-6);
 el._x=(el._x||0)+L-(r2.left-s.left);el._y=(el._y||0)+T-(r2.top-s.top);el.style.transform='translate('+el._x+'px,'+el._y+'px)';setTimeout(()=>el.classList.remove('sn'),260)}
let tree,nodes=[],selN=null,selM='c',lib=[],mods=[],fo={},curTex='';
try{lib=JSON.parse(localStorage.getItem('sp_lib')||'[]');mods=JSON.parse(localStorage.getItem('sp_mod')||'[]')}catch(e){}
const saveAll=()=>Promise.all([kvSet('lib',lib),kvSet('mods',mods)]).then(()=>true).catch(()=>{try{localStorage.setItem('sp_lib',JSON.stringify(lib));localStorage.setItem('sp_mod',JSON.stringify(mods));return true}catch(e){return false}});
function ensureBuiltinSkins(){let changed=false;for(const b of BUILTIN_SKINS){if(!lib.some(x=>x.id===b.id)){lib.push(b);changed=true}}if(changed)saveAll()}

const leaf=(n,ms)=>({n,ms,h:false}),fold=(n,ch)=>({n,ch,o:true});
const setH=(n,h)=>{if(n.ms){n.h=h;n.ms.forEach(m=>m.visible=!h)}else n.ch.forEach(c=>setH(c,h))},allH=n=>n.ms?n.h:n.ch.length>0&&n.ch.every(allH);
const rmN=(p,n)=>{const i=p.ch.indexOf(n);if(i>=0){p.ch.splice(i,1);return true}return p.ch.some(c=>c.ch&&rmN(c,n))},has=(a,b)=>a===b||(a.ch&&a.ch.some(c=>has(c,b)));
function renderOl(){nodes=[];const o=[];(function w(n,d){const i=nodes.push(n)-1;o.push('<div class="tr'+(n===selN?' on':'')+(allH(n)?' h':'')+'" style="padding-left:'+d*14+'px" data-i="'+i+'">'+(n.ch?'<i data-x="c">'+(n.o?'▾':'▸')+'</i>':'<i></i>')+'<span data-x="s">'+E(n.n)+'</span>'+(n.ch&&selN&&!has(selN,n)?'<i data-x="m">⤓</i>':'')+'<i data-x="v" class="ey">'+(allH(n)?'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3l18 18M10.6 6.1A9.6 9.6 0 0112 6c6 0 10 6 10 6a17 17 0 01-3.2 3.8M6.5 7.5C3.8 9.3 2 12 2 12s4 7 10 7c1.6 0 3-.4 4.3-1M9.9 9.9a3 3 0 004.2 4.2"/></svg>':'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>')+'</i></div>');if(n.ch&&n.o)n.ch.forEach(c=>w(c,d+1))})(tree,0);$('olt').innerHTML=o.join('')}
$('olt').onclick=e=>{const t=e.target.closest('[data-x]');if(!t)return;const n=nodes[+t.closest('.tr').dataset.i],x=t.dataset.x;
 if(x==='c')n.o=!n.o;else if(x==='v'){setH(n,!allH(n));req()}else if(x==='s'&&n!==tree)selN=selN===n?null:n;else if(x==='m'&&selN&&!has(selN,n)){const m=selN;rmN(tree,m);n.ch.push(m);n.o=true;selN=null}renderOl()};
$('olb').onclick=()=>{const o=$('ol');o.style.display=o.style.display==='flex'?'none':'flex';renderOl()};$('olx').onclick=()=>{$('ol').style.display='none'};$('ola').onclick=()=>{setH(tree,false);req();renderOl()};$('olh').onclick=()=>{setH(tree,true);req();renderOl()};
$('olf').onclick=()=>{askText('Название папки','').then(n=>{if(n){tree.ch.push(fold(n.slice(0,30),[]));renderOl()}})};
function skinTree(){tree=fold('Модель',['Голова','Тело','Правая рука','Левая рука','Правая нога','Левая нога'].map((n,i)=>fold(n,[leaf('Основа',[base[i]]),leaf('Верхний слой',[over[i]])])))}
function buildJson(j,mod){clearModel();const meta=j&&j.meta||{},els=Array.isArray(j&&j.elements)?j.elements:[],bb=!!(meta.model_format||meta.format_version||j&&j.resolution),res=j&&j.resolution||{},W=Math.max(1,Math.min(1024,+(res.width||meta.texture_width||16))),H=Math.max(1,Math.min(1024,+(res.height||meta.texture_height||16)));if(!els.length)throw new Error('В модели нет элементов');const cubes=els.filter(e=>e&&Array.isArray(e.from)&&Array.isArray(e.to)&&e.from.length>=3&&e.to.length>=3);if(!cubes.length)throw new Error('Не найдены кубы модели');setTexSize(bb?W:64,bb?H:64);
 const mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9];cubes.forEach(e=>[e.from,e.to].forEach(a=>a.forEach((v,i)=>{mn[i]=Math.min(mn[i],v);mx[i]=Math.max(mx[i],v)})));
 const k=32/Math.max(mx[0]-mn[0],mx[1]-mn[1],mx[2]-mn[2],1),c=mn.map((v,i)=>(v+mx[i])/2),sc=a=>a.map((v,i)=>(v-c[i])*k),FN=['east','west','up','down','south','north'],ms=[];
 cubes.forEach(e=>{const f=sc(e.from),t=sc(e.to),s=t.map((v,i)=>Math.max(Math.abs(v-f[i]),.01)),ce=f.map((v,i)=>(v+t[i])/2),G=new THREE.BoxGeometry(s[0],s[1],s[2]),uv=G.attributes.uv;
  FN.forEach((fn,i)=>{const fc=(e.faces||{})[fn],u=(fc&&fc.uv)||[0,0,2,2];rects.push([Math.floor(Math.min(u[0],u[2])*TW/W),Math.floor(Math.min(u[1],u[3])*TH/H),Math.ceil(Math.max(u[0],u[2])*TW/W),Math.ceil(Math.max(u[1],u[3])*TH/H)]);
   const a=u[0]/W,b=u[2]/W;let cc=1-u[1]/H,ee=1-u[3]/H;if(i===2){const q=cc;cc=ee;ee=q}uv.setXY(i*4,a,cc);uv.setXY(i*4+1,b,cc);uv.setXY(i*4+2,a,ee);uv.setXY(i*4+3,b,ee)});
  const r=e.rotation,g=new THREE.Group(),o=e.origin?sc(e.origin):(r&&r.origin?sc(r.origin):ce),m=new THREE.Mesh(G,mat);g.position.set(o[0],o[1],o[2]);
  if(Array.isArray(r))g.rotation.set(r[0]*Math.PI/180,r[1]*Math.PI/180,r[2]*Math.PI/180);else if(r&&r.axis)g.rotation[r.axis]=r.angle*Math.PI/180;
  m.position.set(ce[0]-o[0],ce[1]-o[1],ce[2]-o[2]);g.add(m);pivot.add(g);base.push(m);ms.push(m)});
 const idx=new Map();cubes.forEach((e,i)=>e.uuid&&idx.set(e.uuid,i));const nm=i=>cubes[i].name||'Куб '+(i+1),lf=c=>{const i=typeof c==='string'?idx.get(c):c;return i==null||!ms[i]?null:leaf(nm(i),[ms[i]])},
 mkT=a=>a.map(c=>c&&typeof c==='object'?fold(c.name||'Папка',mkT(c.children||[])):lf(c)).filter(Boolean),src=bb?j.outliner:j.groups;
 tree=fold(j.name||(mod&&mod.n)||'Модель',src&&src.length?mkT(src):ms.map((m,i)=>leaf(nm(i),[m])));curTex=bb&&j.textures&&j.textures[0]&&j.textures[0].source||''}
function useModel(id){selM=id;curM=id;try{hl=null;hv=null;tplHover=null}catch(e){}if(typeof armSync==='function')armSync();layer=0;const m=mods.find(x=>x.id===id);
 if(m){try{buildJson(JSON.parse(m.j),m)}catch(e){toast('Не удалось прочитать модель');return useModel('c')}}else{if(TW%64||TH!==TW)setTexSize(64,64);buildSkin(id==='s');skinTree();setPose(pose)}selN=null;renderOl();req()}
function newSkin(blank){resetLayers();curId=null;hist=[];hp=0;snap=null;updHist();X.clearRect(0,0,TW,TH);if(blank){if(window.FX2&&FX2.resetTimeline)FX2.resetTimeline();req();return}
 if(mods.some(m=>m.id===selM)){X.fillStyle='#bdbdbd';X.fillRect(0,0,TW,TH);if(curTex){const i=new Image();i.onload=()=>{X.clearRect(0,0,TW,TH);X.drawImage(i,0,0,TW,TH);if(window.FX2&&FX2.resetTimeline)FX2.resetTimeline();req()};i.src=curTex}else if(window.FX2&&FX2.resetTimeline)FX2.resetTimeline()}else{const i=new Image();i.onload=()=>{X.clearRect(0,0,TW,TH);X.drawImage(i,0,0,TW,TH);if(window.FX2&&FX2.resetTimeline)FX2.resetTimeline();req()};i.src=DEFSKIN}req()}
function openSaved(s){return new Promise((resolve,reject)=>{if(!s||typeof s.d!=='string'){reject(new Error('В сохранении нет текстуры'));return}const i=new Image();i.onload=()=>{try{setTexSize(i.width,i.height);const model=s.m==='s'||mods.some(m=>m.id===s.m)?s.m:'c';useModel(model);resetLayers();X.clearRect(0,0,TW,TH);X.drawImage(i,0,0,TW,TH);hist=[];hp=0;snap=null;updHist();req();if(window.FX2&&FX2.importTimeline)FX2.importTimeline(s.tl&&s.tl.length?s.tl:[s.d]);/* Восстанавливаем сохранённую объединённую текстуру, не подмешивая устаревшие слои из старых форматов. */resolve()}catch(e){reject(e)}};i.onerror=()=>reject(new Error('Не удалось загрузить сохранённый скин'));i.src=s.d})}
const pv=s=>mods.some(m=>m.id===s.m)?'<img src="'+s.d+'">':'<canvas class="pv" width="96" height="128" data-id="'+s.id+'"></canvas>';
function renderMenu(){const M=[{id:'c',n:'Создать скин'}].concat(mods);
 $('ml').innerHTML=M.map(m=>'<div class="it'+(selM===m.id?' on':'')+'" data-a="m" data-id="'+m.id+'">'+(m.x||!faceU?'':'<img src="'+faceU+'">')+'<span>'+E(m.n)+'</span>'+(m.x?'<i data-a="dm" data-id="'+m.id+'">✕</i>':'')+'</div>').join('');
 const fs=[...new Set(lib.map(s=>s.f||''))].sort(),o=[];fs.forEach(f=>{if(f)o.push('<div class="fh" data-a="tf" data-id="'+E(f)+'">'+(fo[f]?'▸ ':'▾ ')+E(f)+'</div>');if(!fo[f])lib.filter(s=>(s.f||'')===f).forEach(s=>o.push('<div class="it" data-a="o" data-id="'+s.id+'">'+pv(s)+'<span>'+E(s.n)+'</span>'+(s.builtin?'':'<i data-a="mf" data-id="'+s.id+'">⤓</i><i data-a="ds" data-id="'+s.id+'">✕</i>')+'</div>'))});
 $('ms').innerHTML=o.join('')||'<div class="fh">Пока пусто</div>';if(!mini.on){mini.on=1;requestAnimationFrame(miniLoop)}}
const openMenu=()=>{renderMenu();heroFaces();$('mn').style.display='block'},closeMenu=()=>{$('mn').style.display='none'};$('mnb').onclick=openMenu;
$('mn').addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t)return;const a=t.dataset.a,id=t.dataset.id,s=lib.find(x=>x.id===id);
 if(a==='m')selM=id;else if(a==='dm'){askYes('Удалить модель?').then(y=>{if(y){mods=mods.filter(m=>m.id!==id);if(selM===id)selM='c';saveAll();renderMenu()}});return}
 else if(a==='json')$('jf').click();else if(a==='new'){if(mods.some(m=>m.id===selM)){useModel(selM);newSkin();closeMenu()}else openNew();return}else if(a==='close'){closeMenu();return}
 else if(a==='save'){openSave();return}
 else if(a==='o'&&s){openSaved(s).then(()=>{curId=s.id;closeMenu()}).catch(er=>toast('Не удалось открыть сохранённый скин: '+(er&&er.message||'ошибка')));return}else if(a==='ds'){if(s&&s.builtin)return;askYes('Удалить скин?').then(y=>{if(y){lib=lib.filter(x=>x.id!==id);saveAll();renderMenu()}});return}
 else if(a==='mf'&&s){askText('Папка',s.f||'').then(f=>{if(f!==null){s.f=f.slice(0,30);saveAll();renderMenu()}});return}else if(a==='tf')fo[id]=!fo[id];else if(a==='bk'){dlf('skinpaint-backup.json',URL.createObjectURL(new Blob([JSON.stringify({lib,mods})],{type:'application/json'})));return}else if(a==='rs'){$('bf').click();return}saveAll();renderMenu()});
$('jf').onchange=async e=>{const f=e.target.files&&e.target.files[0];e.target.value='';if(!f)return;try{const tx=await f.text(),j=JSON.parse(tx),els=Array.isArray(j.elements)?j.elements:[];if(!els.some(x=>x&&Array.isArray(x.from)&&Array.isArray(x.to)))throw new Error('Файл не похож на модель Blockbench (.json/.bbmodel)');const id='j'+Date.now().toString(36);mods.push({id,n:j.name||f.name.replace(/\.\w+$/,''),j:tx,x:1});selM=id;await saveAll();renderMenu();toast('Модель импортирована')}catch(er){toast(er&&er.message&&er.message.includes('не похож')?er.message:'Не удалось импортировать модель JSON')}};
skinTree();renderOl();openMenu();

const dlf=async(n,h)=>{let u=h,bl=null;try{bl=await(await fetch(h)).blob();u=URL.createObjectURL(bl)}catch(e){}
if(bl&&navigator.maxTouchPoints>0&&navigator.canShare){const f=new File([bl],n,{type:bl.type||'application/octet-stream'});if(navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});return}catch(e){if(e&&e.name==='AbortError')return}}}
const a=document.createElement('a');a.download=n;a.href=u;a.rel='noopener';a.style.display='none';document.body.appendChild(a);a.click();setTimeout(()=>{a.remove();if(bl)URL.revokeObjectURL(u)},4000)};
$('dl').onclick=()=>dlf('skin.png',flat().toDataURL());
$('dj').onclick=()=>{const m=mods.find(x=>x.id===selM);if(!m){toast('Сначала откройте JSON-модель');return}const j=JSON.parse(m.j);j.textures=[{name:'texture',source:flat().toDataURL()}];dlf((m.n||'model')+'.json',URL.createObjectURL(new Blob([JSON.stringify(j)],{type:'application/json'})))};
const layerData=()=>layers.map(l=>({n:l.n,v:l.v,o:l.o,b:l.b,d:l.c.toDataURL(),fx:l.fx||null,parentUid:l.parentUid||null,uid:l.uid,la:!!l.la}));
function loadLayers(L){Promise.all(L.map(l=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.src=l.d}))).then(ims=>{layers=L.map((l,k)=>{const y=mkLayer(l.n);y.v=l.v!==false;y.o=l.o==null?100:l.o;y.b=BN[l.b]?l.b:'source-over';y.uid=l.uid||y.uid;layerUid=Math.max(layerUid,y.uid||0);y.fx=l.fx||null;y.parentUid=l.parentUid||null;y.la=!!l.la;y.x.drawImage(ims[k],0,0);return y});lcnt=layers.length;setAL(0);hist=[];hp=0;snap=null;req()})}
function autoSave(){clearTimeout(at);at=setTimeout(()=>{kvSet('auto',{m:curM,d:flat().toDataURL(),L:layers.length>1?layerData():undefined}).then(()=>{try{localStorage.setItem('sp_hasauto','1');localStorage.removeItem('sp_auto')}catch(e){}}).catch(()=>{try{localStorage.setItem('sp_auto',JSON.stringify({m:curM,d:flat().toDataURL()}))}catch(e){}})},800)}
function shapePts(a,b,m,f){const o=[],[x0,y0]=a,[x1,y1]=b,L=Math.min(x0,x1),R2=Math.max(x0,x1),T=Math.min(y0,y1),B=Math.max(y0,y1);
 if(m==='line'){const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1);for(let i=0;i<=n;i++)o.push([Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n)])}
 else if(m==='rect'){for(let x=L;x<=R2;x++)for(let y=T;y<=B;y++)if(f||x===L||x===R2||y===T||y===B)o.push([x,y])}
 else{const cx=(L+R2)/2,cy=(T+B)/2,rx=(R2-L)/2+.5,ry=(B-T)/2+.5,ins=(x,y)=>((x-cx)/rx)**2+((y-cy)/ry)**2<=1;for(let x=L;x<=R2;x++)for(let y=T;y<=B;y++)if(ins(x,y)&&(f||!ins(x+1,y)||!ins(x-1,y)||!ins(x,y+1)||!ins(x,y-1)))o.push([x,y])}return o}
const reg=()=>sel?[sel.x,sel.y,sel.w,sel.h]:[0,0,TW,TH],cl6=v=>Math.max(0,Math.min(Math.max(TW,TH)-1,v));
let gs=null,mv=null,fl=null,b2=null,cpy=false;
function stamp(nx,ny){const t=document.createElement('canvas');t.width=fl.width;t.height=fl.height;t.getContext('2d').putImageData(fl,0,0);X.drawImage(t,nx,ny)}
v2.addEventListener('pointerdown',e=>{if((tool!=='shape'&&tool!=='sel')||gs)return;v2.setPointerCapture(e.pointerId);const p=px(e);gs={id:e.pointerId,a:p};
 if(tool==='shape'){pushU();gs.b=p;drawShape()}
 else if(sel&&p[0]>=sel.x&&p[0]<sel.x+sel.w&&p[1]>=sel.y&&p[1]<sel.y+sel.h){pushU();fl=X.getImageData(sel.x,sel.y,sel.w,sel.h);if(!cpy)X.clearRect(sel.x,sel.y,sel.w,sel.h);b2=X.getImageData(0,0,TW,TH);mv={a:p,o:[sel.x,sel.y]}}
 else{mv=null;sel={x:cl6(p[0]),y:cl6(p[1]),w:1,h:1}}req()});
function drawShape(){const T=TS.shape;X.putImageData(snap,0,0);X.fillStyle=color;if(T.fm==='grad'){gradRect();req();return}const seen=new Set();shapePts(gs.a,gs.b,T.fm,T.ff).forEach(([x,y])=>{if(x<0||y<0||x>=TW||y>=TH)return;const k=y*TW+x;if(!seen.has(k)){X.fillRect(x,y,1,1);seen.add(k)}if(mir){const m=mpx(x,y);if(m&&m[0]>=0&&m[1]>=0&&m[0]<TW&&m[1]<TH){const mk=m[1]*TW+m[0];if(!seen.has(mk)){X.fillRect(m[0],m[1],1,1);seen.add(mk)}}}});req()}
v2.addEventListener('pointermove',e=>{if(!gs||e.pointerId!==gs.id)return;const p=px(e);
 if(tool==='shape'){gs.b=p;drawShape()}
 else if(mv){X.putImageData(b2,0,0);const nx=mv.o[0]+p[0]-mv.a[0],ny=mv.o[1]+p[1]-mv.a[1];stamp(nx,ny);sel.x=nx;sel.y=ny;req()}
 else{const x0=cl6(Math.min(gs.a[0],p[0])),y0=cl6(Math.min(gs.a[1],p[1]));sel={x:x0,y:y0,w:cl6(Math.max(gs.a[0],p[0]))-x0+1,h:cl6(Math.max(gs.a[1],p[1]))-y0+1};req()}});
const gend=e=>{if(!gs||e.pointerId!==gs.id)return;if(tool==='shape'){recent();commit()}else if(mv){commit();mv=null}gs=null;req()};
v2.addEventListener('pointerup',gend);v2.addEventListener('pointercancel',gend);
function drawReference(n,nh){
 if(!refImg||!refImg.complete||!refImg.naturalWidth||!refImg.naturalHeight)return;
 const scale=Math.max(10,Math.min(300,Number(cfg.rs)||100))/100;
 const fit=Math.min(n/refImg.naturalWidth,nh/refImg.naturalHeight)*scale;
 const w=refImg.naturalWidth*fit,h=refImg.naturalHeight*fit;
 DX.save();DX.globalAlpha=Math.max(0,Math.min(1,(Number(cfg.ro)||50)/100));
 DX.drawImage(refImg,ox+(n-w)/2,oy+(nh-h)/2,w,h);DX.restore();
}
function ovr(c,n,nh){
 if(cfg.uv){{const w=LW(),o=w%2?.5:0;DX.strokeStyle='rgba(47,124,246,.95)';DX.lineWidth=w;rects.forEach(r=>DX.strokeRect(ox+r[0]*c+o,oy+r[1]*c+o,(r[2]-r[0])*c-2*o,(r[3]-r[1])*c-2*o))};if(hl){DX.fillStyle='rgba(255,200,0,.3)';DX.fillRect(ox+hl[0]*c,oy+hl[1]*c,(hl[2]-hl[0])*c,(hl[3]-hl[1])*c)}}
 if(sel&&tool==='sel'){DX.strokeStyle='#fff';DX.lineWidth=2;DX.setLineDash([6,4]);DX.strokeRect(ox+sel.x*c,oy+sel.y*c,sel.w*c,sel.h*c);DX.strokeStyle='#000';DX.lineDashOffset=5;DX.strokeRect(ox+sel.x*c,oy+sel.y*c,sel.w*c,sel.h*c);DX.setLineDash([]);DX.lineDashOffset=0}}
$('sb').onclick=e=>{const t=e.target.closest('[data-s]');if(!t)return;const s=t.dataset.s;
 if(s==='off')sel=null;else if(s==='cpy'){cpy=!cpy;t.textContent='Копировать: '+(cpy?'вкл':'выкл')}
 else if(s==='del'){const [x,y,w,h]=reg();pushU();X.clearRect(x,y,w,h);commit()}
 else if(s==='flip'){const [x,y,w,h]=reg();pushU();const im=X.getImageData(x,y,w,h),u=new Uint32Array(im.data.buffer);for(let j=0;j<h;j++)u.subarray(j*w,j*w+w).reverse();X.putImageData(im,x,y);commit()}
 else if(s==='col'){pushU();ab0=X.getImageData(0,0,TW,TH);['ah','as','ab'].forEach(i=>$(i).value=0);$('ad').style.display='flex'}req()};
let ab0=null;
function rgb2hsl(r,g,b){r/=255;g/=255;b/=255;const m=Math.max(r,g,b),n=Math.min(r,g,b),d=m-n,l=(m+n)/2;let h=0,s=0;if(d){s=l>.5?d/(2-m-n):d/(m+n);h=(m===r?(g-b)/d+(g<b?6:0):m===g?(b-r)/d+2:(r-g)/d+4)*60}return[h,s,l]}
function hsl2rgb(h,s,l){const a=s*Math.min(l,1-l),f=n=>{const k=(n+h/30)%12;return Math.round(255*(l-a*Math.max(-1,Math.min(k-3,9-k,1))))};return[f(0),f(8),f(4)]}
function adj(){if(!ab0)return;const [x,y,w,h]=reg(),d=new ImageData(new Uint8ClampedArray(ab0.data),TW,TH),u=d.data,H=+$('ah').value,Sa=+$('as').value/100,Br=+$('ab').value/100,c01=v=>Math.max(0,Math.min(1,v));
 for(let yy=y;yy<y+h;yy++)for(let xx=x;xx<x+w;xx++){const i=(yy*TW+xx)*4;if(!u[i+3])continue;let [hh,s,l]=rgb2hsl(u[i],u[i+1],u[i+2]);hh=(hh+H+360)%360;s=c01(Sa>=0?s+(1-s)*Sa:s*(1+Sa));l=c01(Br>=0?l+(1-l)*Br:l*(1+Br));const q=hsl2rgb(hh,s,l);u[i]=q[0];u[i+1]=q[1];u[i+2]=q[2]}
 X.putImageData(d,0,0);req()}
['ah','as','ab'].forEach(i=>$(i).oninput=adj);
$('ay').onclick=()=>{commit();ab0=null;$('ad').style.display='none'};
$('aa').onclick=()=>{if(ab0)X.putImageData(ab0,0,0);snap=null;ab0=null;$('ad').style.display='none';req()};
let refObjectURL=null;
$('rf').onclick=()=>$('rfi2').click();
$('rx').onclick=()=>{refImg=null;if(refObjectURL){URL.revokeObjectURL(refObjectURL);refObjectURL=null}req();toast('Референс 2D убран')};
$('rfi2').onchange=e=>{const f=e.target.files&&e.target.files[0];e.target.value='';loadOldRef(f)};
function loadOldRef(f){if(!f)return;if(!f.type.startsWith('image/')){toast('Выберите файл изображения');return}const i=new Image(),u=URL.createObjectURL(f);i.onload=()=>{if(refObjectURL)URL.revokeObjectURL(refObjectURL);refObjectURL=u;refImg=i;req();toast('Референс 2D загружен')};i.onerror=()=>{URL.revokeObjectURL(u);toast('Не удалось открыть изображение')};i.src=u}
$('rfb').onclick=()=>{$('rm').style.display='flex';renderRefList();if(activeRef>=0)syncRefControls()};
$('rmx').onclick=()=>{$('rm').style.display='none'};
mkSl('kr2','ro','Прозрачность референса',5,100,'%');mkSl('kr3','rs','Масштаб референса',25,200,'%');
function rpSync(){const im=$('rpi'),e=$('rpe');if(refImg&&refObjectURL){im.src=refObjectURL;im.style.display='block';e.style.display='none'}else{im.removeAttribute('src');im.style.display='none';e.style.display='block'}}
mkCh('kv','uv',[['Скрыть',false],['Показать',true]]);
[['Ходьба','walk'],['Бег','run'],['Махать','wave'],['Стоп','']].forEach(([n,v])=>{const b=document.createElement('button');b.className='b';b.textContent=n;b.onclick=()=>{if(!v){setPose(pose);return}if(jt.length<6)return;anim=v;loop()};$('an').appendChild(b)});
let af=0;function loop(){cancelAnimationFrame(af);const f=t=>{if(!anim||document.hidden||view!=='3d'){af=0;return}const s=Math.sin(t/1000*(anim==='run'?9:5.5)),A=(anim==='run'?55:32)*Math.PI/180;jt.forEach(g=>g.rotation.set(0,0,0));
 if(anim==='wave')jt[2].rotation.z=-165*Math.PI/180+s*.3;else{jt[2].rotation.x=A*s;jt[3].rotation.x=-A*s;jt[4].rotation.x=-A*s;jt[5].rotation.x=A*s}req();af=requestAnimationFrame(f)};if(!document.hidden&&view==='3d')af=requestAnimationFrame(f)}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&anim&&view==='3d'&&!af)loop()});

if('serviceWorker' in navigator&&/^https?:/.test(location.protocol))navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).catch(()=>{});
kvGet('auto').then(a=>{if(!a){try{a=JSON.parse(localStorage.getItem('sp_auto')||'null')}catch(e){}}if(a&&a.d)openSaved(a);else{let h;try{h=localStorage.getItem('sp_hasauto')}catch(e){}if(h){const i=new Image();i.onload=()=>{X.clearRect(0,0,TW,TH);X.drawImage(i,0,0,TW,TH);req()};i.src=DEFSKIN}}});

function setInfo(x,y){try{if(x!=null){ix=x;iy=y}$('ib').textContent=(NM[tool]||(view==='2d'?'Сдвиг':'Вращение'))+(ix>=0?'  ·  '+ix+', '+iy:'')+'  ·  '+color+'  ·  '+layers[al].n}catch(e){}}
function drawGz(){const g=$('gz').getContext('2d');g.clearRect(0,0,64,64);const q=pivot.quaternion;
 [[1,0,0,'#e5484d','X'],[0,1,0,'#3fb950','Y'],[0,0,1,'#4c8dff','Z']].map(a=>{const v=new THREE.Vector3(a[0],a[1],a[2]).applyQuaternion(q);return{x:32+v.x*22,y:32-v.y*22,z:v.z,c:a[3],l:a[4]}}).sort((a,b)=>a.z-b.z).forEach(a=>{g.globalAlpha=a.z<0?.45:1;g.strokeStyle=a.c;g.lineWidth=2;g.beginPath();g.moveTo(32,32);g.lineTo(a.x,a.y);g.stroke();g.fillStyle=a.c;g.beginPath();g.arc(a.x,a.y,7,0,7);g.fill();g.fillStyle='#fff';g.font='bold 9px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(a.l,a.x,a.y+.5)});g.globalAlpha=1}
fg=new THREE.GridHelper(64,16,0x888888,0x888888);fg.position.y=-16.1;fg.material.transparent=true;fg.material.opacity=.25;fg.material.depthWrite=false;pivot.add(fg);
mkCh('kfg','fg',[['Показать',true],['Скрыть',false]]);
const KEYS={b:'pen',e:'erase',g:'fill',i:'pick',r:'rot',n:'noise',l:'light',u:'shape',m:'sel'};
Object.entries(KEYS).forEach(([k,t])=>{const b=document.querySelector('[data-t='+t+']');if(b)b.title+=' ('+k.toUpperCase()+')'});
addEventListener('keydown',e=>{const t=e.target;if((t&&(/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)||t.isContentEditable||t.closest&&t.closest('[contenteditable="true"]')))||$('mn').style.display==='block')return;const k=e.key.toLowerCase(),m=e.ctrlKey||e.metaKey;if(e.shiftKey&&!m&&(k==='g'||k==='t'))return;
 if(m){if(k==='z'){e.preventDefault();$(e.shiftKey?'rd':'un').click()}else if(k==='y'){e.preventDefault();$('rd').click()}else if(k==='s'){e.preventDefault();$('dl').click()}return}
 if(KEYS[k]){if(tool!==KEYS[k]){const b=document.querySelector('[data-t='+KEYS[k]+']');b&&b.click()}}else if(k==='x')$('mr').click();else if(k==='2'||k==='3')$('t'+k).click();else if(k==='escape'){sel=null;req()}});
{const fi=new Image();fi.onload=()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(fi,8,8,8,8,0,0,64,64);g.drawImage(fi,40,8,8,8,0,0,64,64);faceU=c.toDataURL();if($('mn').style.display==='block')renderMenu()};fi.src=DEFSKIN}
setInfo();applyCfg();

var G=null;
function grSync(){$('gr').classList.toggle('on',view==='3d'?!!cfg.g3:grid)}rows.push(grSync);
mkCh('kg3','g3',[['Сетка выкл',false],['Сетка вкл',true]]);mkCh('kgs','gs',[['1 px',1],['2 px',2],['4 px',4],['8 px',8]]);mkSl('kga','ga','Яркость сетки',5,45,'%');
const nw={a:'c',b:'steve'};
 const ALEX_SKIN="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAERlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAAQKADAAQAAAABAAAAQAAAAABGUUKwAAACuklEQVR4Ae1avUoDQRBOJKCQTkEDEVFUfAV7SzsbH8He5zAWWlkFC7HSyocQ6zSC4g8GotimsFLn5IO9ydzuXu7ibrgJ6DozO9/OfbuZ23WnXnN8bnov37Yu3c6pzVy76h7VrR0CGxs+429vLIvdbh/eEn17qSXa++8DUR+TciamYELEogSEYD2mMXUFxDQbIWLxegsg22cFOA3ZPiv2xs6gY33PX/YWsnwT/fnmvNV+8XhoxZ9bPw66T0hWwPbSovgQt+8fiX611RTtz4Nhom+urYj24dNrop9tb4n2r/69qP9PpSZBH7b32rUa/eDDZeinsa38CvB6C1z303PL5bR1uiRdATRfyPZZc4dsn2VHts+yx5Dts2IbeQfz8z8/77vO99yfD8zxuD0Pvonl8uPjQBZzAM7/2AHivO+744M/BkHL8aBHmwffxPL1wzhmqznAZAN/g13IeRnm/sBBmxcPfmhN/KJYdX4WaPUOME7Snt2dpOTG/mdK3m0aO6RfC/dPdf4VXHi8vw3fhuV7xkidBfA2wN4f2R97fWR77O2R3XGW4P78YVx4vL8N34YFP44nyZXPAUqAtCyqpNMVUKXZlp5VV4DESpV0ugKqNNvSsyY7Qezg0AG7LMjYAULmOy2XP/zQuvDQD60NPy8WMLVVBpQBZUAZUAaUAWVAGVAGlAFlQBlQBpSB6jIwUh9QlApeH2De4RO26x7f9Dd9XX7jxj2R/wlSfYBZI0D1Bagx8AmU+/r4jNtnIgSMG0wIP7FCpGgg5v09YeW9wzf98/rmjb1wDphkfUEZ9/8uQkr5ClB9AGoEaECqL0CNAclUX4AaA5KpvgA1BiRL/qSnj+T7ZynndykElBNKGBQlIAzv8YyqKyCeuQgTia6AMLzHM6qugHjmIkwkpZwFbPf39FiuO3ybv8u3KG0/5AgF3/UrqPsAAAAASUVORK5CYII=";
 const STEVE_SKIN="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAERlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAAQKADAAQAAAABAAAAQAAAAABGUUKwAAACqElEQVR4Ae1avUoDQRC+SEAhnYIJRERR8RXSW9rZ+Aj2Poex0MoqWIiVVj5EsL5GUPzBQCK2Kaw0u/DB3mTvdjebuHvcHMje7Ox8s/ftZm7Wm1piuB7S99+iIb3uZZE6ueud1QoHBFbWbfx3dje0w/rPn7K/3Wxp9YPRUNsfU+dSTJMJMRcmIATrMfnkHRDTaoSYi9VbANE+b4JliPZ5c68fDLuF7/nbdC3PVvZf760W6m9eTgvxV3bOg+YJcgd0muvah+iPvmT/Vquh1b8Nx7K/sb2p1Y9fP2T/cntfq/8ZPGn7/7OTg6AN20ftJBF/uKiM/jK2ld8BVm+B+0F2bamc1ZZL4h0g1gvRPm/tEO3z9Ij2efoYon3e3KbewfT8T8/7pvM9taeOKR7Vu+JTPJM99aeNATj/IwPEed8244M9dUbxqN4Vn+LZ2qt+OQaobOAezEJ2ZZbaAwetKx7s0FJ8H7waPQu00hP4ke3V40VGrh9/Z+TDhpIhTTTUPjN4Ipjw6HgTvgnPdNbInAXwNkDuj+iPXB/RHrk9ojvOEtSePowJj4434ZvwYE9xVbnyMYAJULdDFe95B1Rx1dVn5h2gslHFe94BVVx19ZllJogMDgpkWJCRAUKmGZbJHnZoTXgYh9aE74oHXG6ZAWaAGWAGmAFmgBlgBpgBZoAZYAaYAWagmgxM1Qf40kDrA1y/3/vau85/If8TFPUBao2AqC9AjYHNBH3tbXxgzEIIAHgZWm2FiO/Efb/f+9q7zN+bAFpfQGuLaS0xrR2m3/9d7U3f/01kzOUnIOoDUCMgHIr6AtQYCFnUF6DGQMiivgA1BkL2tRcYs15zIWBW5zHYMQExrELIOfAOCMl+DL55B8SwCiHnwDsgJPsx+PZOhcVD+H6/97X3IfIPyigIxGlhpKAAAAAASUVORK5CYII=";
const BUILTIN_SKINS=[
 {id:'builtin-steve',n:'Стив',m:'c',d:STEVE_SKIN,builtin:true},
 {id:'builtin-alex',n:'Алекс',m:'s',d:ALEX_SKIN,builtin:true}
];
 const KOZHA='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAERlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAAQKADAAQAAAABAAAAQAAAAABGUUKwAAAGvElEQVR4Ae1b3W7dRBC2HaelDW2pKEqIkEARqOISBK/APZd9jj5Hn6PvwCuAuAUkqJBQQ6sG9Tf9S47NfOP99syu18c+iZOcpl4px/O345nxzOwe70me9Yz9n+/WXuTStaza/U3R+tULveaXPvTsFHDlh9t5ir4qtKLXEHH6PI/+ACzy/sIHWXF9W/9SYuCt+ih7DXz1dC7i4Hp2qLR8rcyqx7tzfgQt4kWiZ4YOy4BUGcjTZyDOzPoRbjwsAHjyURDw9PGXGu9C6tPuYQGgtLvC8dTTf5ccp0vDA2B7gcyun+1J/T+gHr2y5nkNmCuK5LrOM70P3jRmHr5uUj5OfcFn93/P8stXM90HSB/I3oqsDLsf4B6hUeY+RRaZU2x/PSeLvo3vb53pPqEpYjhaijN2MBjkISgio86/fOavWS5JFDVEBAMlYnuELxnoW6FResedg2obggHcDkNDEDB4VaRYy7JqpqA6K5mBLSSDoYwV/CgDR9cvzk00ATi4/4c6t/7pjvJnL5qnWKyJ0ygDDPfE+eR1/0xeI7GSn+E6lkrPuDSMG3y6dlXwsHPeB8Rtnsz0lQDL+uVTSeXEfp8pL5mwvvl5YGz5cbPFrR7/KzleZLV1FlnEbHBfmLKNa9mZdrrA+hDRZRBBaA1xPKCbTU/9Zj+rnjzMKjoo9Z6L42x6gO1KUO+39UN3oL9lwOkQtATiDLCGEVYZyQp1rK7UusJ8FYaTuhRKI7TOKw3S5QVprG+b7w4OPh0XF9+llZnB9383Fxsb7vL61u3U/MUmhNzj6u+bH94tywbtBOl8PPk84IMCcB4c7fLhvQ9A/uTu7XrNLWuz/3ZlVSuk3rc0YPiyU+58GwTv4M9fMiu//uV3SX5+cUPpWDE4oL9LXpskBXGVhgl5jLXNLwK83P4qqw9eZ7NH/6T1QV7G7OHf2Ue37rT6nDLdRwln4hqPcTvBy3dskAK+LKXxCmN1AQ7kLdPsRIsrNyxHdeblpt96W6bqo7wEsW803wZjKW6CYvpJ4wyqcV5v2UVP2UNZx9v45seFGVDY7+6AFYcBosjyeC9LszD5/suVJwgQGWVZAYz7xs5DwNKhi3/BZIdQlteUjKGVrDPQ2APIRw+IyyGWj/k6FwaKARog2fQU1z9rjIZR0YBMUofIMcDkE0d/QWml5loa5aNbBujRe0CgZo5Uj+6Js82uj1dLozOcoQGFPAZr1uE+2E4fcdQ5mivwpL5Gm2+iDk1eSqvAwkizAHfTLc3C1A6jYCCu7PhcOVIGN01QMiQ1uBIwMCmZY9LCr8PHVIbpjUNmZZFAaiBQFl0DpRHzXblgCYxXAQ18LO906/0/2em6U4ueP//pTs0niZpBfdm1mzzO9DUmBiC1Yz7l1KFEzXt+CqBT8bxF9FiWejFHeH3fDVo7QTpfSBS5maFOXJHGHBYmzXdoGgZD+OeFOgDM4TyKOEcCOmgYsWxD7Wy4ZNtrYZ0AjM4Px/F0GQw7ASmmQ27uYSOgDY+G0VDwhZbqytXzPTM7BMFTfY6suGQpHU/q6+GHd5BYwQkqsg4hA3TQGTOT8obkQQa0KaV5tkAAvLhksF3V7s+VgJrYAIm7+YquNxmQ1McMFX20xaiYwCkCUwSmCEwRmCIwRWCKwBSBKQJTBKYITBGYIjBFYIrA+L9c6fp9AF6i4GVI3zu6rvl8Vn3zKTf02nonOHTisnLxm6Bl55+U/KkF4KQcOK7e9z4AC09Oh0Q3rtnDe79KrW/pVLxhrqvKvz3mS0q+fAXO0yPeC6dIev7vjr5AV3m85MQLVOBLnP/rhAUfo58Mwfm43ls43jgn3jarc/KWOr+6meXC5yGNn++OyPxJ0QhHZqNngAab5wEdTi54IPMjMszloYjVR9gp6Tv/X3gvYY7eA/TMAMbLH2B7hpDCWwa6uUoHjBHTiJPfSB3pc/QSQN1j6OmS6wG0jD3A4j69HRFBIo3B68Op7yjX0QOgPcDVOJshHaCBMU46rggSaz8IWOKkJ+BbJUvAJxCA+f8K6vGaSdPY8Ri3dmsQ9iQYN3gW2f+DJzt/KDx6APDb4vyy3J4NbKglTg5LHn9ZVt5sfoLnA4XzQ+n8/txySd0p8fEDIOs3T5WZynTA17QrEVvvNI6ywD3sOr9f/sCUzPJ84Ecco68C+AcJPqHZg79aZtm6tXAgGC11fhUgHWVFOJi4PDJ6APA/AzjTx9PHsE4C1l2d6wvcEVqzmSVwELD9/QD0er7o8LBVsCQ8egloWuLpaIpuqTk0lA4TT9mKILF0fPDcjs/jrhd4PKVoIO1/a01NdqGdku0AAAAASUVORK5CYII=';let NWP=[];try{NWP=JSON.parse(localStorage.getItem('sp_pre')||'[]')}catch(e){}
 function nwBase(v){const src=v==='k'?KOZHA:v==='alex'?ALEX_SKIN:v==='steve'?STEVE_SKIN:v==='d'?(mods.some(m=>m.id===nw.a)&&curTex?curTex:STEVE_SKIN):v&&v[0]==='p'&&NWP[+v.slice(1)]?NWP[+v.slice(1)].d:null;if(!src)return Promise.resolve();return new Promise(resolve=>{const i=new Image();i.onload=()=>{X.clearRect(0,0,TW,TH);X.drawImage(i,0,0,TW,TH);req();resolve()};i.onerror=()=>resolve();i.src=src})}
 function nwSavePreset(){
 if(NWP.length>=24){toast('Достигнут лимит: 24 пресета');return}
 askText('Название пресета','Мой пресет '+(NWP.length+1)).then(n=>{
  if(n===null)return; n=n.trim().slice(0,30);if(!n){toast('Введите название пресета');return}
  const item={n,d:flat().toDataURL('image/png'),w:TW,h:TH};
  NWP.push(item);
  try{localStorage.setItem('sp_pre',JSON.stringify(NWP))}
  catch(e){NWP.pop();toast('Недостаточно места для сохранения пресета');return}
  nw.b='p'+(NWP.length-1);nwRebuild();nwSync();toast('Пресет «'+n+'» сохранён')
 });
}
function nwRebuild(){
 const row=$('nwb');row.innerHTML='';
 const sl=document.createElement('select');sl.className='b';sl.id='nwsel';sl.style.flex='1';sl.style.minWidth='0';
 [['b','Пустой'],['steve','Стив'],['alex','Алекс'],['d','Мой скин'],['k','Кожа']].concat(NWP.map((p,i)=>['p'+i,p.n])).forEach(([v,n])=>sl.add(new Option(n,v)));
 sl.onchange=()=>{nw.b=sl.value;nwSync()};
 const save=document.createElement('button');save.className='b';save.id='nwsv';save.textContent='+ Пресет';save.onclick=nwSavePreset;
 const rename=document.createElement('button');rename.className='b';rename.id='nwrename';rename.textContent='Переименовать';
 rename.onclick=()=>{
  if(!nw.b||nw.b[0]!=='p')return;
  const ix=+nw.b.slice(1),item=NWP[ix];if(!item)return;
  askText('Новое название пресета',item.n).then(n=>{
   if(n===null)return;n=n.trim().slice(0,30);if(!n)return;
   const prev=item.n;item.n=n;
   try{localStorage.setItem('sp_pre',JSON.stringify(NWP))}
   catch(e){item.n=prev;toast('Не удалось сохранить название');return}
   nwRebuild();nwSync();toast('Название обновлено')
  })
 };
 const del=document.createElement('button');del.className='b';del.id='nwdel';del.textContent='Удалить';
 del.onclick=()=>{
  if(!nw.b||nw.b[0]!=='p')return;
  const ix=+nw.b.slice(1),item=NWP[ix];if(!item)return;
  askYes('Удалить пресет «'+item.n+'»?').then(ok=>{
   if(!ok)return;NWP.splice(ix,1);
   try{localStorage.setItem('sp_pre',JSON.stringify(NWP))}
   catch(e){toast('Не удалось удалить пресет');return}
   nw.b='d';nwRebuild();nwSync();toast('Пресет удалён')
  })
 };
 const preview=document.createElement('img');preview.id='nwprev';preview.alt='Предпросмотр пресета';
 preview.style.cssText='display:none;width:42px;height:42px;object-fit:contain;image-rendering:pixelated;background:#202328;border:1px solid var(--bd);border-radius:6px;flex:none';
 row.append(preview,sl,save,rename,del);sl.value=nw.b;
}
[['nwa','a',[['Классика','c'],['Slim','s']]],['nwb','b',[['Пустой','b'],['Мой скин','d'],['Кожа','k']]]].forEach(([id,k,pre])=>pre.forEach(([n,v])=>{const b=document.createElement('button');b.className='b';b.textContent=n;b.dataset.v=v;b.onclick=()=>{nw[k]=v;if(k==='a')nw.b=(v==='s'?'alex':'steve');nwSync()};$(id).appendChild(b)}));
function nwSync(){[['nwa','a'],['nwb','b']].forEach(([id,k])=>$(id).querySelectorAll('.b').forEach(b=>b.classList.toggle('on',b.dataset.v===nw[k])));$('nwv').textContent=nwN()+' × '+nwN();const sl=$('nwsel');if(sl)sl.value=nw.b;const isPreset=!!(nw.b&&nw.b[0]==='p'&&NWP[+nw.b.slice(1)]);const dl=$('nwdel'),rn=$('nwrename'),pv=$('nwprev');if(dl)dl.style.display=isPreset?'':'none';if(rn)rn.style.display=isPreset?'':'none';if(pv){pv.style.display=isPreset?'block':'none';if(isPreset)pv.src=NWP[+nw.b.slice(1)].d}}
PRE.forEach(([n],i)=>$('nwp').add(new Option(n,i)));
function openNew(){
 $('nwt').value=64;
 nw.a=mods.some(m=>m.id===selM)?selM:(selM==='s'?'s':'c');nw.b=nw.a==='s'?'alex':'steve';
 const row=$('nwa');let custom=row.querySelector('[data-custom]');if(custom)custom.remove();
 if(mods.some(m=>m.id===selM)){const m=mods.find(m=>m.id===selM),b=document.createElement('button');b.className='b';b.textContent=m.n;b.dataset.v=selM;b.dataset.custom='1';b.onclick=()=>{nw.a=selM;nwSync()};row.appendChild(b)}
 nwRebuild();nwSync();$('nw').style.display='flex'
}
$('nwt').oninput=nwSync;$('nwx').onclick=()=>{$('nw').style.display='none'};
$('nwy').onclick=async()=>{$('nw').style.display='none';setTexSize(nwN(),nwN());useModel(nw.a);await newSkin(true);await nwBase(nw.b);if(!mods.some(m=>m.id===nw.a))setPose(PRE[+$('nwp').value][1]);closeMenu()};

const nwN=()=>Math.min(1024,Math.max(64,Math.round((+$('nwt').value||64)/64)*64));
[64,128,256,512].forEach(n=>{const b=document.createElement('button');b.className='b';b.textContent=n;b.onclick=()=>{$('nwt').value=n;nwSync()};$('nwq').appendChild(b)});
function setTexSize(w,h){KS=w/64;if(w===TW&&h===TH)return;TW=w;TH=h;S.width=w;S.height=h;layers.forEach(l=>{l.c.width=w;l.c.height=h;l.x.imageSmoothingEnabled=false});tex.dispose();tex.needsUpdate=true;G=null;hist=[];hp=0;snap=null;sel=null;if(view==='2d')fit2()}
const gMat=new THREE.ShaderMaterial({uniforms:{uPR:{value:1},uS:{value:new THREE.Vector2(64,64)},uStep:{value:1},uA:{value:.25},tMap:{value:null}},vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',fragmentShader:'uniform float uPR;uniform vec2 uS;uniform float uStep;uniform float uA;uniform sampler2D tMap;varying vec2 vUv;\nfloat ln(vec2 p,float w){vec2 g=abs(fract(p-0.5)-0.5)/fwidth(p);float c=clamp(w*uPR*0.5+0.5-min(g.x,g.y),0.0,1.0);return clamp((c-0.5)*3.0+0.5,0.0,1.0);}\nvoid main(){vec4 t=texture2D(tMap,vUv);if(t.a<0.5)discard;\n vec2 p=vUv*uS,p1=p/uStep,p8=p/8.0;\n float vis=1.0-smoothstep(0.25,0.55,max(fwidth(p1).x,fwidth(p1).y));\n float a1=ln(p1,1.0)*vis*uA,a8=ln(p8,1.6)*min(1.0,uA+0.35),a=max(a1,a8);\n if(a<0.01)discard;\n float lu=dot(t.rgb,vec3(0.299,0.587,0.114));vec3 gc=mix(vec3(0.06),vec3(0.96),smoothstep(0.6,0.25,lu));vec3 c=mix(gc,vec3(0.18,0.48,0.96),step(a1+0.001,a8));\n gl_FragColor=vec4(c,a);}',transparent:true,depthWrite:false,extensions:{derivatives:true},polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});let gT=null,gK='';
function syncGrid(){if(tex.image!==S){tex.image=S;tex.needsUpdate=true}
 const all=base.concat(over);
 if(!cfg.g3){all.forEach(m=>{if(m.userData.gm)m.userData.gm.visible=false});return}
 const u=gMat.uniforms;u.uPR.value=Math.max(1,Math.round(R.getPixelRatio()*.75));u.uS.value.set(TW,TH);u.uStep.value=cfg.gs;u.uA.value=cfg.ga/100;u.tMap.value=tex;
 all.forEach(m=>{let o=m.userData.gm;if(!o){o=new THREE.Mesh(m.geometry,gMat);o.renderOrder=3;m.add(o);m.userData.gm=o}o.visible=over.includes(m)?layer===1:layer===0})}
function drawUV(){const g=$('uvm').getContext('2d'),kx=128/TW,ky=128/TH;g.imageSmoothingEnabled=false;g.clearRect(0,0,128,128);g.drawImage(S,0,0,128,128);g.strokeStyle='rgba(47,124,246,.85)';g.lineWidth=1;rects.forEach(r=>g.strokeRect(r[0]*kx+.5,r[1]*ky+.5,(r[2]-r[0])*kx-1,(r[3]-r[1])*ky-1));if(hl){g.fillStyle='rgba(255,200,0,.35)';g.fillRect(hl[0]*kx,hl[1]*ky,(hl[2]-hl[0])*kx,(hl[3]-hl[1])*ky)}}

function idb(){return new Promise((res,rej)=>{const r=indexedDB.open('skinpaint',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
function kvGet(k){return idb().then(d=>new Promise(r=>{const q=d.transaction('kv').objectStore('kv').get(k);q.onsuccess=()=>r(q.result);q.onerror=()=>r()})).catch(()=>undefined)}
function kvSet(k,v){return idb().then(d=>new Promise((res,rej)=>{const t=d.transaction('kv','readwrite');t.objectStore('kv').put(v,k);t.oncomplete=res;t.onerror=()=>rej(t.error)}))}
var tt=0;function toast(t){const e=$('ts');e.textContent=t;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),2400)}
Promise.all([kvGet('lib'),kvGet('mods')]).then(([l,m])=>{if(Array.isArray(l))lib=l;if(Array.isArray(m))mods=m;if(!Array.isArray(l)&&lib.length)saveAll();ensureBuiltinSkins();if($('mn').style.display==='block')renderMenu()});
function openSave(){const c=lib.find(x=>x.id===curId);$('sdn').value=c?c.n:'';$('sdf').value=c?c.f||'':'';$('sdl').innerHTML=[...new Set(lib.map(s=>s.f).filter(Boolean))].map(f=>'<option value="'+E(f)+'">').join('');$('sdu').style.display=c?'':'none';$('sd').style.display='flex';setTimeout(()=>$('sdn').focus(),60)}
function doSave(upd){const n=($('sdn').value.trim()||'Скин').slice(0,30),f=$('sdf').value.trim().slice(0,30),d=flat().toDataURL(),tl=window.FX2&&FX2.exportTimeline?FX2.exportTimeline():undefined;
 if(upd&&lib.some(x=>x.id===curId)){const s=lib.find(x=>x.id===curId);s.n=n;s.f=f;s.d=d;s.m=curM;s.L=layers.length>1?layerData():undefined;if(tl&&tl.length)s.tl=tl}else{const id=Date.now().toString(36);lib.unshift({id,n,f,m:curM,d,L:layers.length>1?layerData():undefined,tl});curId=id}
 $('sd').style.display='none';try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}saveAll().then(ok=>{toast(ok?'Сохранено в библиотеку':'Не удалось сохранить: нет места');renderMenu()})}
$('sdx').onclick=()=>{$('sd').style.display='none'};$('sdy').onclick=()=>doSave(false);$('sdu').onclick=()=>doSave(true);$('sdn').onkeydown=e=>{if(e.key==='Enter')doSave(false)};
$('sl').onclick=()=>{$('m').style.display='none';openSave()};
$('bf').onchange=async e=>{const f=e.target.files&&e.target.files[0];e.target.value='';if(!f)return;try{const j=JSON.parse(await f.text());if(j&&j.app==='skinpaint'&&j.kv){if(!confirm('Заменить текущие сохранения и настройки данными из копии?'))return;for(const k of Object.keys(j.kv))await kvSet(k,j.kv[k]);for(const k of Object.keys(j.ls||{}))localStorage.setItem(k,j.ls[k]);toast('Копия восстановлена — перезагрузка');setTimeout(()=>location.reload(),700);return}if(!j||!Array.isArray(j.lib)&&!Array.isArray(j.mods))throw 0;const a=new Set(lib.map(x=>x.id)),b=new Set(mods.map(x=>x.id));(j.lib||[]).forEach(x=>{if(x&&x.id&&x.d&&!a.has(x.id)){lib.push(x);a.add(x.id)}});(j.mods||[]).forEach(x=>{if(x&&x.id&&x.j&&!b.has(x.id)){mods.push(x);b.add(x.id)}});const ok=await saveAll();renderMenu();toast(ok?'Копия восстановлена':'Не удалось сохранить импортированную копию')}catch(er){toast('Файл копии повреждён или имеет неизвестный формат')}};
const loadImg=u=>new Promise((res,rej)=>{const i=new Image();i.crossOrigin='anonymous';i.onload=()=>res(i);i.onerror=()=>rej();i.src=u});
async function nickSkin(n){for(const u of ['https://mc-heads.net/skin/'+n,'https://minotar.net/skin/'+n]){try{return await loadImg(u)}catch(e){}}
 try{const j=await(await fetch('https://playerdb.co/api/player/minecraft/'+n)).json(),pl=j.data.player;return await loadImg('https://crafatar.com/skins/'+(pl.raw_id||String(pl.id).replace(/-/g,'')))}catch(e){}throw 0}
$('nkb').onclick=async()=>{const n=$('nkn').value.trim();if(!/^\w{1,16}$/.test(n)){toast('Ник: до 16 символов, латиница, цифры, _');return}toast('Загружаю скин…');
 try{let i=await nickSkin(n);if(i.width===2*i.height)i=legacy(i);if(i.width%64||i.height!==i.width){toast('Старый формат 64×32 не поддерживается');return}
  const c=document.createElement('canvas');c.width=c.height=i.width;const g=c.getContext('2d'),k=i.width/64;g.drawImage(i,0,0);const d=g.getImageData(54*k,20*k,2*k,12*k).data;let slim=true;for(let x=3;x<d.length;x+=4)if(d[x]){slim=false;break}
  setTexSize(i.width,i.height);useModel(slim?'s':'c');resetLayers();X.clearRect(0,0,TW,TH);X.drawImage(i,0,0,TW,TH);hist=[];hp=0;snap=null;updHist();curId=null;closeMenu();req();toast('Скин '+n+(slim?' · Slim':' · Классика'))}
 catch(e){toast('Не удалось загрузить скин. Проверьте ник и интернет')}};
$('nkn').onkeydown=e=>{if(e.key==='Enter')$('nkb').click()};
var dip=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();dip=e;$('ins').style.display=''});
addEventListener('appinstalled',()=>{$('ins').style.display='none'});
$('ins').onclick=async()=>{if(dip){dip.prompt();try{await dip.userChoice}catch(e){}dip=null;$('ins').style.display='none'}else toast('Поделиться → «На экран Домой»')};
{const ios=/iphone|ipad|ipod/i.test(navigator.userAgent),st=matchMedia('(display-mode: standalone)').matches||navigator.standalone;if(ios&&!st)$('ins').style.display=''}
function useArms(id){selM=curM=id;buildSkin(id==='s');skinTree();setPose(pose);hl=null;renderOl();req();autoSave()}
mkCh('kbp','bp',[['Нет',''],['День','day'],['Ночь','night'],['Пещера','cave']]);
{let t0=0,t2=0,mx=0,mv=0,sx=[];const st=$('stage');
 st.addEventListener('touchstart',e=>{if(e.touches.length===1){t0=Date.now();mx=1;mv=0}mx=Math.max(mx,e.touches.length);if(e.touches.length===2)t2=Date.now();sx=[...e.touches].map(t=>[t.clientX,t.clientY]);if(e.touches.length>=2&&snap){if(Date.now()-t0<160){X.putImageData(snap,0,0);snap=null;req()}else{commit()}}},{passive:true});
 st.addEventListener('touchmove',e=>{[...e.touches].forEach((t,i)=>{if(sx[i]&&Math.hypot(t.clientX-sx[i][0],t.clientY-sx[i][1])>12)mv=1})},{passive:true});
 st.addEventListener('touchend',e=>{if(e.touches.length===0&&!mv&&Date.now()-t0<300){if(mx===2&&t2-t0<120&&gOn('undo2')){$('un').click();toast('Отмена')}else if(mx>=3&&gOn('redo3')){$('rd').click();toast('Возврат')}}},{passive:true})}

function wandAt(x,y){const w=sel||{x:0,y:0,w:TW,h:TH},im=X.getImageData(0,0,TW,TH),d=im.data,i0=(y*TW+x)*4,t=[d[i0],d[i0+1],d[i0+2],d[i0+3]],c=h2r(color),er=!!TS.wand.em;
 if(er&&!t[3])return;
 for(let yy=w.y;yy<w.y+w.h&&yy<TH;yy++)for(let xx=w.x;xx<w.x+w.w&&xx<TW;xx++){const i=(yy*TW+xx)*4;if(d[i]===t[0]&&d[i+1]===t[1]&&d[i+2]===t[2]&&d[i+3]===t[3]){
  if(er){d[i]=d[i+1]=d[i+2]=d[i+3]=0}else{d[i]=c[0];d[i+1]=c[1];d[i+2]=c[2];d[i+3]=255}}}
 X.putImageData(im,0,0)}
function bevelAt(x,y){const im=X.getImageData(0,0,TW,TH),d=im.data,i0=(y*TW+x)*4,t=[d[i0],d[i0+1],d[i0+2],d[i0+3]];if(!t[3])return;
 const same=(u,v)=>{const i=(v*TW+u)*4;return d[i]===t[0]&&d[i+1]===t[1]&&d[i+2]===t[2]&&d[i+3]===t[3]},reg=new Uint8Array(TW*TH),st=[[x,y]];reg[y*TW+x]=1;
 while(st.length){const [u0,v0]=st.pop();for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const u=u0+dx,v=v0+dy;if(u>=0&&v>=0&&u<TW&&v<TH&&!reg[v*TW+u]&&same(u,v)){reg[v*TW+u]=1;st.push([u,v])}}}
 const k=TS.bevel.amt/100,sh=(i,f,u,v)=>{const c=shade(d[i],d[i+1],d[i+2],f>0,Math.min(1,Math.abs(f)*1.4),1,matAt(u,v,d[i],d[i+1],d[i+2]));d[i]=c[0];d[i+1]=c[1];d[i+2]=c[2]},G=(u,v)=>u>=0&&v>=0&&u<TW&&v<TH&&reg[v*TW+u];
 for(let v=0;v<TH;v++)for(let u=0;u<TW;u++)if(reg[v*TW+u]){const i=(v*TW+u)*4;if(!G(u,v-1)||!G(u-1,v))sh(i,k,u,v);else if(!G(u,v+1)||!G(u+1,v))sh(i,-k,u,v)}
 X.putImageData(im,0,0)}
function blurPx(x,y,amt){const x0=Math.max(0,x-1),y0=Math.max(0,y-1),x1=Math.min(TW-1,x+1),y1=Math.min(TH-1,y+1),d=X.getImageData(x0,y0,x1-x0+1,y1-y0+1).data;let r=0,g=0,b=0,al=0,n=0;
 for(let i=0;i<d.length;i+=4){const q=d[i+3];r+=d[i]*q;g+=d[i+1]*q;b+=d[i+2]*q;al+=q;n++}if(!al)return;const o=X.getImageData(x,y,1,1).data,k=amt/100,pr=[r/al,g/al,b/al],a2=o[3]+(al/n-o[3])*k,out=[0,1,2].map(c=>Math.round(o[3]?o[c]+(pr[c]-o[c])*k:pr[c]));
 X.putImageData(new ImageData(new Uint8ClampedArray([out[0],out[1],out[2],Math.round(a2)]),1,1),x,y)}
const STAMPS={'Бровь':['####'],'Глаз':['.##.','####','.##.'],'Улыбка':['#....#','.####.'],'Усы':['##..##','.####.'],'Сердце':['.#.#.','#####','.###.','..#..'],'Звезда':['..#..','#####','.###.','##.##'],'Крест':['.#.','###','.#.'],'Полоса':['########'],'Крипер':['##..##','##..##','..##..','.####.','.#..#.']};
function stampAt(x,y){const s=STAMPS[TS.stamp.st]||STAMPS['Глаз'];X.fillStyle=color;s.forEach((row,j)=>[...row].forEach((c,i)=>{if(c==='#'&&x+i<TW&&y+j<TH)X.fillRect(x+i,y+j,1,1)}))}
function gradRect(){const [x0,y0]=gs.a,[x1,y1]=gs.b,L=Math.min(x0,x1),R2=Math.max(x0,x1),T=Math.min(y0,y1),B=Math.max(y0,y1),dx=x1-x0,dy=y1-y0,dd=dx*dx+dy*dy||1,c=h2r(color),k=TS.shape.gs/100;
 for(let y=T;y<=B;y++)for(let x=L;x<=R2;x++){if(x<0||y<0||x>=TW||y>=TH)continue;const t=Math.max(0,Math.min(1,((x-x0)*dx+(y-y0)*dy)/dd)),f=k*t;X.fillStyle='rgb('+c.map(v=>Math.round(f>=0?v+(255-v)*f:v*(1+f)))+')';X.fillRect(x,y,1,1)}}
Object.assign(KEYS,{w:'wand',h:'bevel',k:'blur',t:'stamp'});
function legacy(img){const k=img.width/64,c=document.createElement('canvas');c.width=c.height=img.width;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(img,0,0);
 [[4,16,4,4,20,48],[8,16,4,4,24,48],[8,20,4,12,16,52],[4,20,4,12,20,52],[0,20,4,12,24,52],[12,20,4,12,28,52],[44,16,4,4,36,48],[48,16,4,4,40,48],[48,20,4,12,32,52],[44,20,4,12,36,52],[40,20,4,12,40,52],[52,20,4,12,44,52]].forEach(([sx,sy,w,h,dx,dy])=>{g.save();g.translate((dx+w)*k,dy*k);g.scale(-1,1);g.drawImage(img,sx*k,sy*k,w*k,h*k,0,0,w*k,h*k);g.restore()});return c}
{const lp=document.createElement('canvas');lp.id='lp';lp.width=lp.height=104;document.body.appendChild(lp);const lg=lp.getContext('2d');
 const upd=e=>{if(e.pointerType!=='touch'||view!=='2d'||tool==='rot'||tool==='sel'){lp.style.display='none';return}const p=px(e);lg.imageSmoothingEnabled=false;lg.clearRect(0,0,104,104);lg.fillStyle='#8884';lg.fillRect(0,0,104,104);lg.drawImage(S,p[0]-6,p[1]-6,13,13,0,0,104,104);lg.strokeStyle='#fff';lg.lineWidth=2;lg.strokeRect(48,48,8,8);lg.strokeStyle='#000';lg.lineWidth=1;lg.strokeRect(47,47,10,10);lp.style.left=Math.max(4,Math.min(innerWidth-108,e.clientX-52))+'px';lp.style.top=(e.clientY>170?e.clientY-150:e.clientY+60)+'px';lp.style.display='block'};
 v2.addEventListener('pointerdown',upd);v2.addEventListener('pointermove',e=>{if(lp.style.display==='block'||e.buttons)upd(e)});const hide=()=>{lp.style.display='none'};v2.addEventListener('pointerup',hide);v2.addEventListener('pointercancel',hide)}
function bgCol(){const b=cfg.bp;return b==='day'?'#bfe6ff':b==='night'?'#1d2a5e':b==='cave'?'#2a2a2e':(getComputedStyle(document.documentElement).getPropertyValue('--card').trim()||'#ffffff')}
function snapShot(){const d=R.domElement;cam.position.copy(cp);R.render(scene,cam);const c=document.createElement('canvas');c.width=d.width;c.height=d.height;const g=c.getContext('2d'),bp=cfg.bp;
 if(bp){const cs={day:['#7ec8ff','#cdeaff',.56,'#6aa84f','#4b8a3a'],night:['#0b1030','#1d2a5e',.58,'#2c3a1f','#1a2412'],cave:['#4a4a4f','#4a4a4f',.5,'#151517','#151517']}[bp],gr=g.createLinearGradient(0,0,0,c.height);gr.addColorStop(0,cs[0]);gr.addColorStop(cs[2],cs[1]);gr.addColorStop(cs[2],cs[3]);gr.addColorStop(1,cs[4]);g.fillStyle=gr;g.fillRect(0,0,c.width,c.height)}
 g.drawImage(d,0,0);dlf('skinpaint-render.png',c.toDataURL('image/png'))}
$('ss').onclick=()=>{$('m').style.display='none';snapShot()};
function lzw(px,o){const clear=256,eoi=257;let bits=0,nb=0,buf=[],size=9,next=258,dict=new Map();const emit=c=>{bits|=c<<nb;nb+=size;while(nb>=8){buf.push(bits&255);bits>>=8;nb-=8}};
 o.push(8);emit(clear);let w=px[0];for(let i=1;i<px.length;i++){const c=px[i],k=w*256+c;if(dict.has(k))w=dict.get(k);else{emit(w);if(next<4096){dict.set(k,next++);if(next>(1<<size)&&size<12)size++}else{emit(clear);dict.clear();next=258;size=9}w=c}}
 emit(w);emit(eoi);if(nb>0)buf.push(bits&255);for(let i=0;i<buf.length;i+=255){const ch=buf.slice(i,i+255);o.push(ch.length);for(const v of ch)o.push(v)}}
function gifEnc(fr,w,h,delay){const o=[],b=(...v)=>{for(const x of v)o.push(x)},w16=v=>b(v&255,(v>>8)&255);b(71,73,70,56,57,97);w16(w);w16(h);b(0xF7,0,0);
 for(let r=0;r<6;r++)for(let g=0;g<6;g++)for(let q=0;q<6;q++)b(r*51,g*51,q*51);for(let i=216;i<256;i++)b(0,0,0);
 b(0x21,0xFF,11,78,69,84,83,67,65,80,69,50,46,48,3,1,0,0,0);
 fr.forEach(f=>{b(0x21,0xF9,4,0,delay&255,(delay>>8)&255,0,0,0x2C);w16(0);w16(0);w16(w);w16(h);b(0);const px=new Uint8Array(w*h);for(let i=0;i<w*h;i++){const k=i*4;px[i]=Math.round(f[k]/51)*36+Math.round(f[k+1]/51)*6+Math.round(f[k+2]/51)}lzw(px,o);b(0)});b(0x3B);return new Uint8Array(o)}
async function recGif(kind){toast('Запись GIF…');const d=R.domElement,w=240,h=Math.round(d.height*240/d.width),N=24,fr=[],tc=document.createElement('canvas');tc.width=w;tc.height=h;const g=tc.getContext('2d'),oy=pivot.rotation.y;anim=null;cam.position.copy(cp);
 for(let i=0;i<N;i++){const ph=i/N*Math.PI*2;if(kind==='spin')pivot.rotation.y=oy+ph;else{jt.forEach(q=>q.rotation.set(0,0,0));const A=(kind==='run'?55:32)*Math.PI/180,s=Math.sin(ph);jt[2].rotation.x=A*s;jt[3].rotation.x=-A*s;jt[4].rotation.x=-A*s;jt[5].rotation.x=A*s}
  R.render(scene,cam);drawBG(g,w,h);g.drawImage(d,0,0,w,h);fr.push(g.getImageData(0,0,w,h).data);await new Promise(r=>setTimeout(r,0))}
 pivot.rotation.y=oy;setPose(pose);req();dlf('skinpaint-'+kind+'.gif',URL.createObjectURL(new Blob([gifEnc(fr,w,h,kind==='run'?3:4)],{type:'image/gif'})));toast('GIF готов')}
[['Вращение','spin'],['Ходьба','walk'],['Бег','run']].forEach(([n,v])=>{const b=document.createElement('button');b.className='b';b.textContent=n;b.onclick=()=>{if(v!=='spin'&&jt.length<6){toast('Ходьба и бег только для скинов');return}recGif(v)};$('gf').appendChild(b)});
const PN=['Голова','Тело','Правая рука','Левая рука','Правая нога','Левая нога'];
function emptyBase(cb){comp();const d=XC.getImageData(0,0,TW,TH).data;FT.forEach(f=>{if(f.l)return;const r=f.r;for(let y=Math.round(r[1]);y<Math.round(r[3]);y++)for(let x=Math.round(r[0]);x<Math.round(r[2]);x++)if(d[(y*TW+x)*4+3]<255)cb(f,x,y)})}
function checkSkin(){if(mods.some(m=>m.id===curM)){toast('Проверка только для скинов');return}const rp={};let tot=0;emptyBase((f)=>{rp[f.p]=(rp[f.p]||0)+1;tot++});
 $('ckt').innerHTML=tot?'<div>Пустые пиксели на основном слое станут чёрными в игре:</div>'+Object.keys(rp).map(p=>'<div>• '+PN[p]+': '+rp[p]+' px</div>').join(''):'Всё хорошо: основной слой закрашен полностью.';$('ckf').style.display=tot?'':'none';$('ck').style.display='flex'}
$('ckb').onclick=()=>{$('m').style.display='none';checkSkin()};$('ckx').onclick=()=>{$('ck').style.display='none'};
$('ckf').onclick=()=>{pushU();X.fillStyle=color;emptyBase((f,x,y)=>X.fillRect(x,y,1,1));commit();req();checkSkin()};
function heroFaces(){const mk=eye=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.fillStyle='#5bbcf4';g.fillRect(0,0,64,64);g.fillStyle='#7bd4ff';g.fillRect(8,8,48,48);if(eye){g.fillStyle='#cdefff';g.fillRect(8,24,16,16);g.fillRect(40,24,16,16)}return c.toDataURL()},F=mk(true),B=mk(false);['f1','f2','f3','f4','f5','f6'].forEach(c=>{const e=document.querySelector('.cube .'+c);if(e)e.style.backgroundImage='url('+(c==='f1'?F:B)+')'})}
rows.forEach(f=>f());
setView('3d');req();
$('stage').addEventListener('pointerdown',()=>{$('hint').style.opacity=0},{once:true});

function openLayers(){renderLayers();$('lm').style.display='flex'}
function renderLayers(){const l=layers[al];$('ll').innerHTML=layers.map((x,i)=>i).reverse().map(i=>'<div class="lr'+(i===al?' on':'')+'" data-i="'+i+'"><i data-x="v">'+(layers[i].v?'●':'○')+'</i><span>'+E(layers[i].n)+'</span><small>'+layers[i].o+'%</small></div>').join('');
 if(document.activeElement!==$('ln'))$('ln').value=l.n;$('lo').value=l.o;$('lov').textContent=l.o+'%';if($('lbm'))$('lbm').textContent='Режим: '+BN[l.b||'source-over'];$('lv').textContent='Рисовать в 3D: '+(layer?'внешний слой модели':'основа модели')}
function LA(f){commit();f();renderLayers();req();autoSave()}
$('ll').onclick=e=>{const r=e.target.closest('.lr');if(!r)return;const i=+r.dataset.i;LA(()=>{if(e.target.closest('[data-x=v]'))layers[i].v=!layers[i].v;else setAL(i)})};
$('lo').oninput=e=>{layers[al].o=+e.target.value;$('lov').textContent=e.target.value+'%';req()};$('lo').onchange=renderLayers;
$('ln').oninput=e=>{layers[al].n=e.target.value.slice(0,24)||'Слой';const r=$('ll').querySelector('.lr.on span');if(r)r.textContent=layers[al].n;setInfo()};$('lv').onclick=()=>LA(()=>{layer^=1});$('lc').onclick=()=>{$('lm').style.display='none'};
[['layerTools','+ Слой',()=>{layers.splice(al+1,0,mkLayer('Слой '+(++lcnt)));setAL(al+1)}],
 ['layerTools','Дубликат',()=>{const s=layers[al],n=mkLayer(s.n+' копия');n.x.drawImage(s.c,0,0);n.o=s.o;n.b=s.b;n.la=s.la;layers.splice(al+1,0,n);setAL(al+1)}],
 ['layerTools','Удалить',()=>{if(layers.length<2){toast('Нельзя удалить единственный слой');return}askYes('Удалить слой «'+layers[al].n+'»?').then(y=>{if(y){commit();layers.splice(al,1);setAL(Math.min(al,layers.length-1));renderLayers();req()}})}],
 ['lb','Выше',()=>{if(al<layers.length-1){[layers[al],layers[al+1]]=[layers[al+1],layers[al]];setAL(al+1)}}],
 ['lb','Ниже',()=>{if(al>0){[layers[al],layers[al-1]]=[layers[al-1],layers[al]];setAL(al-1)}}],
 ['lb','Слить вниз',()=>{if(al<1){toast('Ниже нет слоя');return}const s=layers[al],d=layers[al-1];if(s.v){d.x.globalAlpha=s.o/100;d.x.globalCompositeOperation=s.b||'source-over';d.x.drawImage(s.c,0,0);d.x.globalAlpha=1;d.x.globalCompositeOperation='source-over'}layers.splice(al,1);setAL(al-1)}]
].forEach(([r,n,f])=>{const b=document.createElement('button');b.className='b';b.textContent=n;b.onclick=()=>LA(f);$(r).insertBefore(b,r==='lb'?$('lv'):null)});
{const b=document.createElement('button');b.className='b';b.id='lbm';b.onclick=()=>LA(()=>{const l=layers[al],i=BM.findIndex(m=>m[0]===(l.b||'source-over'));l.b=BM[(i+1)%BM.length][0]});$('lb').insertBefore(b,$('lv'))}

// Эффекты слоя в стиле ibis Paint: нижняя панель с категориями и миниатюрами, живой предпросмотр на модели,
// применение «к этому слою» или «новым слоем». Все эффекты считаются попиксельно (работает и на iPhone без ctx.filter).
//FXLIB-START
const FXLIB=(function(){
 const clamp=(v,a,b)=>v<a?a:v>b?b:v,lum=(r,g,b)=>.2126*r+.7152*g+.0722*b;
 const hx=h=>/^#[0-9a-f]{6}$/i.test(h||'')?[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]:[75,140,255];
 const each=(im,f)=>{const d=im.data;for(let i=0;i<d.length;i+=4){if(!d[i+3])continue;const o=f(d[i],d[i+1],d[i+2],i);d[i]=o[0];d[i+1]=o[1];d[i+2]=o[2]}return im};
 const blurP=(im,r)=>{const w=im.width,h=im.height,n=w*h,d=im.data;let P=new Float32Array(n*4),T=new Float32Array(n*4);
  for(let i=0;i<n;i++){const a=d[i*4+3]/255;P[i*4]=d[i*4]*a;P[i*4+1]=d[i*4+1]*a;P[i*4+2]=d[i*4+2]*a;P[i*4+3]=d[i*4+3]}
  const k=2*r+1;
  for(let pass=0;pass<2;pass++){
   for(let y=0;y<h;y++)for(let c=0;c<4;c++){let s=0;for(let x=-r;x<=r;x++)s+=P[(y*w+clamp(x,0,w-1))*4+c];for(let x=0;x<w;x++){T[(y*w+x)*4+c]=s/k;s+=P[(y*w+clamp(x+r+1,0,w-1))*4+c]-P[(y*w+clamp(x-r,0,w-1))*4+c]}}
   for(let x=0;x<w;x++)for(let c=0;c<4;c++){let s=0;for(let y=-r;y<=r;y++)s+=T[(clamp(y,0,h-1)*w+x)*4+c];for(let y=0;y<h;y++){P[(y*w+x)*4+c]=s/k;s+=T[(clamp(y+r+1,0,h-1)*w+x)*4+c]-T[(clamp(y-r,0,h-1)*w+x)*4+c]}}
  }
  return P};
 const fromP=(im,P)=>{const d=im.data,n=im.width*im.height;for(let i=0;i<n;i++){const a=clamp(P[i*4+3],0,255);if(a<.5){d[i*4]=d[i*4+1]=d[i*4+2]=d[i*4+3]=0;continue}const k=255/a;d[i*4]=clamp(P[i*4]*k,0,255);d[i*4+1]=clamp(P[i*4+1]*k,0,255);d[i*4+2]=clamp(P[i*4+2]*k,0,255);d[i*4+3]=Math.round(a)}return im};
 const rng=seed=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 const E=[
  {id:'mono',n:'Моноцвет',cat:'c',lbl:'Сила',min:0,max:100,def:100,u:'%',tint:1,fn:(im,v,t)=>{const a=v/100,T=hx(t);return each(im,(r,g,b)=>{const k=lum(r,g,b)/255;return[r*(1-a)+T[0]*k*a,g*(1-a)+T[1]*k*a,b*(1-a)+T[2]*k*a]})}},
  {id:'gray',n:'Ч/б',cat:'c',lbl:'Сила',min:0,max:100,def:100,u:'%',fn:(im,v)=>{const a=v/100;return each(im,(r,g,b)=>{const l=lum(r,g,b);return[r+(l-r)*a,g+(l-g)*a,b+(l-b)*a]})}},
  {id:'saturate',n:'Насыщенность',cat:'c',lbl:'Насыщ.',min:-100,max:100,def:60,u:'s',fn:(im,v)=>{const a=v/100,k=1+a*(a<0?1:2);return each(im,(r,g,b)=>{const l=lum(r,g,b);return[l+(r-l)*k,l+(g-l)*k,l+(b-l)*k]})}},
  {id:'brightness',n:'Яркость',cat:'c',lbl:'Яркость',min:-100,max:100,def:30,u:'s',fn:(im,v)=>{const k=1+v/100;return each(im,(r,g,b)=>[r*k,g*k,b*k])}},
  {id:'contrast',n:'Контраст',cat:'c',lbl:'Контраст',min:-100,max:100,def:40,u:'s',fn:(im,v)=>{const k=1+v/100;return each(im,(r,g,b)=>[(r-128)*k+128,(g-128)*k+128,(b-128)*k+128])}},
  {id:'hue',n:'Оттенок',cat:'c',lbl:'Сдвиг',min:-180,max:180,def:90,u:'°',fn:(im,v)=>{const c=Math.cos(v*Math.PI/180),s=Math.sin(v*Math.PI/180),m=[.213+c*.787-s*.213,.715-c*.715-s*.715,.072-c*.072+s*.928,.213-c*.213+s*.143,.715+c*.285+s*.14,.072-c*.072-s*.283,.213-c*.213-s*.787,.715-c*.715+s*.715,.072+c*.928+s*.072];return each(im,(r,g,b)=>[r*m[0]+g*m[1]+b*m[2],r*m[3]+g*m[4]+b*m[5],r*m[6]+g*m[7]+b*m[8]])}},
  {id:'temp',n:'Температура',cat:'c',lbl:'Тепло',min:-100,max:100,def:40,u:'s',fn:(im,v)=>{const a=v/100;return each(im,(r,g,b)=>[r+a*40,g+a*6,b-a*40])}},
  {id:'sepia',n:'Сепия',cat:'c',lbl:'Сила',min:0,max:100,def:100,u:'%',fn:(im,v)=>{const a=v/100;return each(im,(r,g,b)=>[r+(r*.393+g*.769+b*.189-r)*a,g+(r*.349+g*.686+b*.168-g)*a,b+(r*.272+g*.534+b*.131-b)*a])}},
  {id:'invert',n:'Инверсия',cat:'c',lbl:'Сила',min:0,max:100,def:100,u:'%',fn:(im,v)=>{const a=v/100;return each(im,(r,g,b)=>[r*(1-a)+(255-r)*a,g*(1-a)+(255-g)*a,b*(1-a)+(255-b)*a])}},
  {id:'poster',n:'Постеризация',cat:'c',lbl:'Уровни',min:2,max:12,def:4,u:'',fn:(im,v)=>{const st=255/(Math.max(2,Math.round(v))-1);return each(im,(r,g,b)=>[Math.round(r/st)*st,Math.round(g/st)*st,Math.round(b/st)*st])}},
  {id:'blur',n:'Размытие',cat:'b',lbl:'Радиус',min:0,max:4,def:1,u:'px',fn:(im,v)=>{const r=Math.round(v);return r>0?fromP(im,blurP(im,r)):im}},
  {id:'glow',n:'Свечение',cat:'b',lbl:'Сила',min:0,max:100,def:60,u:'%',fn:(im,v)=>{const a=v/100,d=im.data,n=im.width*im.height,B=blurP(im,2),P=new Float32Array(n*4);
    for(let i=0;i<n;i++){const al=d[i*4+3]/255;P[i*4]=Math.min(255,d[i*4]*al+B[i*4]*a);P[i*4+1]=Math.min(255,d[i*4+1]*al+B[i*4+1]*a);P[i*4+2]=Math.min(255,d[i*4+2]*al+B[i*4+2]*a);P[i*4+3]=Math.min(255,d[i*4+3]+B[i*4+3]*a)}
    return fromP(im,P)}},
  {id:'grain',n:'Зерно',cat:'s',lbl:'Сила',min:0,max:100,def:40,u:'%',fn:(im,v)=>{const a=v/100*70,R=rng(1234);return each(im,(r,g,b)=>{const n=(R()-.5)*2*a;return[r+n,g+n,b+n]})}},
  {id:'outline',n:'Обводка',cat:'s',lbl:'Сила',min:0,max:100,def:70,u:'%',fn:(im,v)=>{const a=v/100*.65,w=im.width,h=im.height,d=im.data,A=new Uint8Array(w*h);for(let i=0;i<w*h;i++)A[i]=d[i*4+3]?1:0;
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(!A[i])continue;if(x===0||y===0||x===w-1||y===h-1||!A[i-1]||!A[i+1]||!A[i-w]||!A[i+w]){const k=1-a;d[i*4]*=k;d[i*4+1]*=k;d[i*4+2]*=k}}
    return im}}
 ];
 const run=(e,src,v,t)=>{const im=typeof ImageData==='function'?new ImageData(new Uint8ClampedArray(src.data),src.width,src.height):{data:new Uint8ClampedArray(src.data),width:src.width,height:src.height};return e.fn(im,v,t)};
 return{E,run,CATS:[['c','Цвет'],['b','Размытие'],['s','Стиль']]};
})();
//FXLIB-END
(function initEffects(){
 const dlg=$('fxdlg'),btn=$('fxbtn');if(!dlg||!btn)return;
 const tabs=$('fxtabs'),grid=$('fxgrid'),hint=$('fxhint'),params=$('fxparams'),amt=$('fxamount'),val=$('fxval'),lbl=$('fxlbl'),sw=$('fxsw'),apply=$('fxapply'),title=$('fxtitle');
 const st={cat:'c',eff:null,v:0,tint:'#4b8cff',mode:'new',pv:null,src:null,im:null,thumbs:{},raf:0};
 const fmt=(e,v)=>e.u==='%'?v+'%':e.u==='s'?(v>0?'+':'')+v:e.u==='°'?(v>0?'+':'')+v+'°':e.u==='px'?v+' px':String(v);
 const sync=()=>{const R=/^#[0-9a-f]{6}$/i,c=typeof color==='string'&&R.test(color)?color:'#4b8cff';return c};
 function thumb(e){let c=st.thumbs[e.id];if(!c){c=st.thumbs[e.id]=document.createElement('canvas');c.width=st.im.width;c.height=st.im.height}
  c.getContext('2d').putImageData(FXLIB.run(e,st.im,e.def,st.tint),0,0);return c}
 function buildTabs(){tabs.innerHTML='';FXLIB.CATS.forEach(([k,n])=>{const b=document.createElement('button');b.className='b'+(k===st.cat?' on':'');b.textContent=n;b.onclick=()=>{st.cat=k;buildTabs();buildGrid()};tabs.appendChild(b)})}
 function buildGrid(){grid.innerHTML='';FXLIB.E.filter(e=>e.cat===st.cat).forEach(e=>{const t=document.createElement('button');t.className='fx-t'+(st.eff===e?' on':'');const c=thumb(e),n=document.createElement('span');n.textContent=e.n;t.append(c,n);t.onclick=()=>choose(e);grid.appendChild(t)});grid.scrollLeft=0}
 function buildSw(){const cols=[sync()].concat((typeof pals!=='undefined'&&pals[pa]&&pals[pa].c)||[]).filter((h,i,a)=>/^#[0-9a-f]{6}$/i.test(h)&&a.indexOf(h)===i).slice(0,18);sw.innerHTML='';cols.forEach(h=>{const i=document.createElement('i');i.style.background=h;if(h.toLowerCase()===st.tint.toLowerCase())i.className='on';i.onclick=()=>{st.tint=h;buildSw();const m=FXLIB.E[0];const c=thumb(m);preview();grid.querySelectorAll('.fx-t').forEach(t=>{if(t.querySelector('span').textContent===m.n)t.replaceChild(c,t.firstChild)})};sw.appendChild(i)})}
 function removePv(){if(st.pv){const i=layers.indexOf(st.pv);if(i>=0)layers.splice(i,1);st.pv=null;setAL(Math.min(al,layers.length-1));if(typeof renderLayers==='function')renderLayers();req()}}
 function preview(){const e=st.eff;if(!e)return;if(!st.pv){st.pv=mkLayer('Эффект: '+e.n);const i=layers.indexOf(st.src);layers.splice(i+1,0,st.pv)}
  st.pv.n='Эффект: '+e.n;st.pv.x.putImageData(FXLIB.run(e,st.im,st.v,st.tint),0,0);if(typeof renderLayers==='function')renderLayers();req()}
 function choose(e){st.eff=e;st.v=e.def;amt.min=e.min;amt.max=e.max;amt.step=1;amt.value=e.def;lbl.textContent=e.lbl;val.textContent=fmt(e,e.def);
  hint.style.display='none';params.style.display='flex';apply.disabled=false;sw.style.display=e.tint?'flex':'none';if(e.tint)buildSw();
  grid.querySelectorAll('.fx-t').forEach(t=>t.classList.toggle('on',t.querySelector('span').textContent===e.n));preview()}
 amt.oninput=()=>{const e=st.eff;if(!e)return;st.v=+amt.value;val.textContent=fmt(e,st.v);if(!st.raf)st.raf=requestAnimationFrame(()=>{st.raf=0;preview()})};
 $('fxmode').onclick=ev=>{const b=ev.target.closest('[data-m]');if(!b)return;st.mode=b.dataset.m;$('fxmode').querySelectorAll('.b').forEach(x=>x.classList.toggle('on',x===b))};
 function close(){removePv();st.eff=null;st.src=null;st.im=null;st.thumbs={};dlg.style.display='none'}
 btn.onclick=()=>{const src=layers[al];if(!src){toast('Сначала выберите слой');return}
  commit();st.src=src;st.im=src.x.getImageData(0,0,src.c.width,src.c.height);st.eff=null;st.thumbs={};st.tint=sync();st.cat='c';
  title.textContent='Эффекты · '+(src.n||'слой');params.style.display='none';hint.style.display='';apply.disabled=true;
  buildTabs();buildGrid();dlg.style.display='flex'};
 $('fxcancel').onclick=close;
 apply.onclick=()=>{const e=st.eff,src=st.src;if(!e||!src)return;
  if(st.mode==='layer'){const res=FXLIB.run(e,st.im,st.v,st.tint);removePv();pushU();src.x.putImageData(res,0,0);commit();toast('Эффект применён к слою')}
  else{const pv=st.pv;if(!pv){preview()}const out=st.pv;out.parentUid=src.uid;out.fx={kind:e.id,power:st.v,tint:st.tint};st.pv=null;commit();setAL(layers.indexOf(out));toast('Создан отдельный слой эффекта')}
  st.eff=null;st.src=null;st.im=null;st.thumbs={};dlg.style.display='none';if(typeof renderLayers==='function')renderLayers();req();autoSave()};
})();

function dlg(t,inp,d){return new Promise(res=>{const o=document.createElement('div');o.className='md';o.style.cssText='display:flex;z-index:40';o.innerHTML='<div class="pc"><b></b>'+(inp?'<input type="text" class="fi" maxlength="30">':'')+'<div class="r"><button class="b" data-v="0">Отмена</button><button class="b on" data-v="1">'+(inp?'ОК':'Да')+'</button></div></div>';o.querySelector('b').textContent=t;const i=o.querySelector('input');if(i){i.value=d||'';setTimeout(()=>i.focus(),50)}
 const end=v=>{o.remove();res(v?(i?i.value.trim():true):(i?null:false))};o.onclick=e=>{const b=e.target.closest('[data-v]');if(b)end(b.dataset.v==='1')};if(i)i.onkeydown=e=>{if(e.key==='Enter')end(true)};document.body.appendChild(o)})}
const askText=(t,d)=>dlg(t,1,d),askYes=t=>dlg(t,0);

function addSaved(n,c){if(!c.length){toast('Нет цветов для сохранения');return}savedP.unshift({n,c});saveSP();csi=0;renderCols();toast('Сохранено во вкладку «Сохранённые»')}
$('pss').onclick=()=>{const c=parse($('pt').value);addSaved(pals[pa].n,c)};
const GG={m:'rgb',mid:false};
function hslMix(a,b,f){const A=rgb2hsl(...a),B=rgb2hsl(...b);let dh=B[0]-A[0];if(dh>180)dh-=360;if(dh<-180)dh+=360;return r2h(...hsl2rgb((A[0]+dh*f+360)%360,A[1]+(B[1]-A[1])*f,A[2]+(B[2]-A[2])*f))}
function gradCols(){const n=+$('gn').value,st=[$('g1').value].concat(GG.mid?[$('g3').value]:[],[$('g2').value]).map(h2r),o=[];
 for(let i=0;i<n;i++){const t=i/(n-1)*(st.length-1),k=Math.min(st.length-2,Math.floor(t)),f=t-k,a=st[k],b=st[k+1];o.push(GG.m==='rgb'?r2h(...a.map((v,j)=>Math.round(v+(b[j]-v)*f))):hslMix(a,b,f))}return o}
function gUp(){$('gnv').textContent=$('gn').value;$('g3').style.display=GG.mid?'':'none';$('g3t').textContent='Средний цвет: '+(GG.mid?'вкл':'выкл');$('gmd').textContent='Смешивание: '+(GG.m==='rgb'?'RGB':'HSL');
 $('gp').innerHTML=gradCols().map(h=>'<i data-h="'+h+'" style="background:'+h+'"></i>').join('')}
['g1','g2','g3','gn'].forEach(i=>$(i).oninput=gUp);
$('g3t').onclick=()=>{GG.mid=!GG.mid;gUp()};$('gmd').onclick=()=>{GG.m=GG.m==='rgb'?'hsl':'rgb';gUp()};
$('grn').onclick=()=>{const r=()=>r2h(...hsl2rgb(Math.random()*360,.45+Math.random()*.45,.3+Math.random()*.4));$('g1').value=r();$('g2').value=r();$('g3').value=r();gUp()};
$('gp').onclick=e=>{const t=e.target.closest('[data-h]');if(t){setColor(t.dataset.h);toast('Цвет выбран: '+t.dataset.h)}};
$('gsv').onclick=()=>{const n=$('gname').value.trim()||'Градиент '+(savedP.filter(p=>/^Градиент/.test(p.n)).length+1);addSaved(n,gradCols());$('gname').value=''};
gUp();

$('ct0').onclick=()=>{ctab=0;renderCols()};$('ct1').onclick=()=>{ctab=1;renderCols();openSP()};
$('cdel').onclick=()=>{const p=savedP[csi];if(!p)return;askYes('Удалить «'+p.n+'» из сохранённых?').then(y=>{if(y){savedP.splice(csi,1);saveSP();renderCols()}})};
function renderSP(){$('spl').innerHTML=savedP.length?savedP.map((p,i)=>'<div class="it'+(ctab&&i===csi?' on':'')+'" data-i="'+i+'"><div class="ps">'+p.c.slice(0,32).map(h=>'<u style="background:'+h+'"></u>').join('')+'</div><span>'+E(p.n)+'</span><i data-x="d">✕</i></div>').join(''):'<div class="fh">Пока пусто. Сохраните палитру или градиент.</div>'}
function openSP(){renderSP();$('sp').style.display='flex'}
$('spx').onclick=()=>{$('sp').style.display='none'};
$('spl').onclick=e=>{const r=e.target.closest('.it');if(!r)return;const i=+r.dataset.i,p=savedP[i];if(!p)return;
 if(e.target.closest('[data-x=d]')){askYes('Удалить «'+p.n+'» из сохранённых?').then(y=>{if(y){savedP.splice(i,1);saveSP();if(csi>=savedP.length)csi=Math.max(0,savedP.length-1);renderSP();renderCols()}});return}
 csi=i;ctab=1;renderCols();$('sp').style.display='none'};
renderCols();

// Инструмент перемещения отдельных частей модели (только 3D и полный режим)
(function initMoveParts(){
 const btn=$('movePartsBtn'),panel=$('movePartsPanel'),hint=$('movePartsHint'),title=$('movePartsTitle'),step=$('mpStep'),inputs=[$('mpX'),$('mpY'),$('mpZ')],stage=$('stage');
 let active=false,selected=-1,helper=null,toolAtStart=null;
 const originals=new Map(),rotOrig=new Map(),pts=new Map();let gmode='move',gz3=null,gd=null;const RX=[$('mpRX'),$('mpRY'),$('mpRZ')];
 const AX=['x','y','z'],NAMES=['Голова','Тело','Правая рука','Левая рука','Правая нога','Левая нога'];
 const partsNow=()=>jt.length?jt:Array.from(new Set(base.map(m=>m.parent).filter(Boolean)));
 const remember=o=>{if(o&&!originals.has(o))originals.set(o,o.position.clone());if(o&&!rotOrig.has(o))rotOrig.set(o,o.rotation.clone())};
 partsNow().forEach(remember);
 const cur=()=>{const a=partsNow();return selected>=0?a[selected]||null:null};
 const POFF=[[0,-4,0],[0,0,0],[0,4,0],[0,4,0],[0,6,0],[0,6,0]];
  const offOf=o=>{const a=partsNow(),i=a.indexOf(o);return(a===jt&&a.length===6&&i>=0)?new THREE.Vector3(POFF[i][0],POFF[i][1],POFF[i][2]):new THREE.Vector3()};
  const pivotPos=o=>o.position.clone().add(offOf(o).applyEuler(o.rotation));
  const setRot=(o,k,val)=>{const f=offOf(o),p0=f.clone().applyEuler(o.rotation);o.rotation[k]=val;const p1=f.clone().applyEuler(o.rotation);o.position.add(p0).sub(p1)};
  const accent=()=>getComputedStyle(document.documentElement).getPropertyValue('--ac').trim()||'#2f7cf6';
 const enabled=()=>active&&view==='3d'&&!document.body.classList.contains('lite');
 const stp=()=>Math.max(.1,Math.min(16,Number(step.value)||1));
 const r1=v=>Math.round(v*10)/10;
 const syncInputs=()=>{const o=cur();if(o)AX.forEach((k,i)=>{inputs[i].value=String(r1(o.position[k]));RX[i].value=String(Math.round(o.rotation[k]*180/Math.PI*10)/10)})};
 const clearGizmo=()=>{if(gz3){if(gz3.parent)gz3.parent.remove(gz3);gz3.traverse(m=>{if(m.geometry)m.geometry.dispose();if(m.material)m.material.dispose()});gz3=null}};
  const clearHelper=()=>{clearGizmo();gd=null;if(helper){if(helper.parent)helper.parent.remove(helper);helper.geometry.dispose();helper.material.dispose();helper=null}};
  const GCOL=[0xe74c3c,0x2ecc71,0x3498db],GHI=0xffd54a;
  const buildGizmo=o=>{clearGizmo();const g=new THREE.Group();g.renderOrder=999;g.userData.vis=[];
   const vis=c=>{const m=new THREE.MeshBasicMaterial({color:c,depthTest:false,depthWrite:false,transparent:true,opacity:.95});return m},hid=()=>new THREE.MeshBasicMaterial({visible:false});
   const add=(geo,mat,pos,q,i,hit)=>{const m=new THREE.Mesh(geo,mat);m.position.copy(pos);m.quaternion.copy(q);m.frustumCulled=false;m.renderOrder=999;m.userData.k=i;m.userData.hit=!!hit;g.add(m);if(!hit)g.userData.vis.push(m)};
   AX.forEach((k,i)=>{const d=new THREE.Vector3(i===0?1:0,i===1?1:0,i===2?1:0);
    if(gmode==='move'){const q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d);
     add(new THREE.CylinderGeometry(.22,.22,9.2,8),vis(GCOL[i]),d.clone().multiplyScalar(4.6),q,i,false);
     add(new THREE.ConeGeometry(.95,2.8,16),vis(GCOL[i]),d.clone().multiplyScalar(10.4),q,i,false);
     add(new THREE.CylinderGeometry(1.7,1.7,14,6),hid(),d.clone().multiplyScalar(7.5),q,i,true)}
    else{const q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,0,1),d);
     add(new THREE.TorusGeometry(9,.2,8,72),vis(GCOL[i]),new THREE.Vector3(),q,i,false);
     add(new THREE.TorusGeometry(9,1.7,6,48),hid(),new THREE.Vector3(),q,i,true)}});
   add(new THREE.SphereGeometry(.75,12,10),vis(0xffffff),new THREE.Vector3(),new THREE.Quaternion(),-1,false);
   g.position.copy(pivotPos(o));pivot.add(g);gz3=g;scaleGizmo()};
  const markGizmo=k=>{if(!gz3)return;gz3.userData.vis.forEach(m=>{const i=m.userData.k;if(i<0)return;m.material.color.set(k===i?GHI:GCOL[i]);m.material.opacity=(k===null||k===i)?.95:.25})};
  const scaleGizmo=()=>{if(!gz3)return;const o=cur();if(!o)return;gz3.position.copy(pivotPos(o));pivot.updateMatrixWorld(true);const w=new THREE.Vector3();gz3.getWorldPosition(w);gz3.scale.setScalar(Math.max(.2,cam.position.distanceTo(w)/95*.62))};
  const tip=document.createElement('div');tip.style.cssText='position:absolute;z-index:7;pointer-events:none;padding:2px 8px;border-radius:7px;background:rgba(0,0,0,.75);color:#fff;font:600 12px ui-monospace,Menlo,monospace;display:none;white-space:nowrap';stage.appendChild(tip);
  const showTip=(e,t)=>{const r=stage.getBoundingClientRect();tip.textContent=t;tip.style.display='block';tip.style.left=Math.min(r.width-70,Math.max(4,e.clientX-r.left+14))+'px';tip.style.top=Math.max(4,e.clientY-r.top-34)+'px'};
  const updateHelper=()=>{const o=cur();if(!o){clearHelper();return}if(!gz3||gz3.userData.mode!==gmode){buildGizmo(o);gz3.userData.mode=gmode}else scaleGizmo();if(helper&&helper.userData.joint!==o)clearHelperOnly();if(!helper)helper=makeOutline(o);else helper.material.color.set(accent())};
  const clearHelperOnly=()=>{if(helper){if(helper.parent)helper.parent.remove(helper);helper.geometry.dispose();helper.material.dispose();helper=null}};
  const makeOutline=o=>{const bb=new THREE.Box3();let any=false;o.children.forEach(m=>{if(!m.isMesh||m.material===gMat||m.renderOrder>=998||!m.geometry)return;m.geometry.computeBoundingBox();const b=m.geometry.boundingBox.clone().translate(m.position);bb.union(b);any=true});
   if(!any)bb.set(new THREE.Vector3(-2,-2,-2),new THREE.Vector3(2,2,2));const sz=new THREE.Vector3(),c=new THREE.Vector3();bb.getSize(sz);bb.getCenter(c);
   const ln=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(sz.x+.3,sz.y+.3,sz.z+.3)),new THREE.LineBasicMaterial({color:accent(),depthTest:false,depthWrite:false,transparent:true,opacity:.95}));
   ln.position.copy(c);ln.renderOrder=998;ln.userData.joint=o;ln.frustumCulled=false;ln.update=()=>{};o.add(ln);return ln};
 // Панель встаёт по центру снизу и сама поднимается над панелью инструментов/видов, если те пристыкованы вниз
 const place=()=>{if(panel.style.display==='none')return;panel.style.bottom='';if(panel._x||panel._y)return;
  for(let n=0;n<4;n++){const r=panel.getBoundingClientRect();let need=0;
   ['tb','vr','gz'].forEach(id=>{const el=$(id);if(!el||getComputedStyle(el).display==='none')return;const q=el.getBoundingClientRect();if(q.width&&q.right>r.left+1&&q.left<r.right-1&&q.bottom>r.top&&q.top<r.bottom)need=Math.max(need,r.bottom-q.top+8)});
   if(!need)break;panel.style.bottom=((parseFloat(getComputedStyle(panel).bottom)||0)+need)+'px'}};
 const show=()=>{const on=enabled();panel.style.display=on?'flex':'none';if(on)place()};
 const resetUI=()=>{panel.classList.remove('has-selection');title.textContent='Моделирование';hint.textContent='Нажми на часть модели, затем тяни цветные оси (двигать) или кольца (вращать). Пустое место — вращение камеры.'};
 const deselect=()=>{if(selected<0&&!helper)return;selected=-1;clearHelper();resetUI();place();req()};
 const pickPart=e=>{const r=cv.getBoundingClientRect();ndc.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);cam.position.copy(cp);cam.updateMatrixWorld();scene.updateMatrixWorld(true);rc.setFromCamera(ndc,cam);
  const hits=rc.intersectObjects(base.concat(over).filter(m=>m.visible&&m.parent&&m.parent.visible),false);
  if(!hits.length){deselect();return}
  const a=partsNow(),i=a.indexOf(hits[0].object.parent);if(i<0){deselect();return}
  selected=i;remember(a[i]);panel.classList.add('has-selection');
  title.textContent=(a===jt&&a.length===NAMES.length?NAMES[i]:'Часть '+(i+1));
  syncInputs();updateHelper();place();req()};
 const move=(k,d)=>{const o=cur();if(!o)return;o.position[k]=Math.max(-128,Math.min(128,Math.round((o.position[k]+d)*100)/100));syncInputs();updateHelper();req()};
 const setActive=v=>{active=!!v;selected=-1;clearHelper();resetUI();pts.clear();btn.classList.toggle('on',active);document.body.classList.toggle('mp-on',active);
  if(active){anim=null;toolAtStart=tool;const ol=$('ol');if(ol&&getComputedStyle(ol).display!=='none'&&$('olx'))$('olx').click();try{closeTS()}catch(e){}}
  show();req()};
 btn.addEventListener('click',()=>setActive(!active));
 // Нажатие перехватываем до обычных инструментов (чтобы не рисовать по скину).
 // Короткое касание — выбор части, перетаскивание — вращение камеры, два пальца — масштаб и сдвиг.

 // ---- Блокбенч-подобные манипуляторы: тянем цветную ось (двигать) или кольцо (вращать) ----
 const setupCam=()=>{cam.position.copy(cp);cam.updateMatrixWorld();scene.updateMatrixWorld(true)};
 const hitGizmo=e=>{const r=cv.getBoundingClientRect();ndc.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);setupCam();rc.setFromCamera(ndc,cam);
  const hs=rc.intersectObjects(gz3.children.filter(m=>m.userData.hit),false);return hs.length?hs[0].object.userData.k:null};
 const proj=v=>{const r=cv.getBoundingClientRect(),p=v.clone().project(cam);return new THREE.Vector2((p.x+1)/2*r.width,(1-p.y)/2*r.height)};
 const startGizmo=(e,k)=>{const o=cur();anim=null;remember(o);setupCam();const w=new THREE.Vector3();gz3.getWorldPosition(w);
  const d=new THREE.Vector3(k===0?1:0,k===1?1:0,k===2?1:0).transformDirection(pivot.matrixWorld);
  const r=cv.getBoundingClientRect(),a=proj(w);
  gd={id:e.pointerId,k,mode:gmode,sx:e.clientX,sy:e.clientY,a};markGizmo(k);
  if(gmode==='move'){const b=proj(w.clone().addScaledVector(d,1)),df=b.clone().sub(a),len=df.length()||1e-6;gd.dir=df.multiplyScalar(1/len);gd.ppu=len;gd.p0=o.position[AX[k]]}
  else{const v=cam.position.clone().sub(w).normalize();gd.sign=Math.sign(d.dot(v))||1;gd.cx=r.left+a.x;gd.cy=r.top+a.y;gd.last=Math.atan2(e.clientY-gd.cy,e.clientX-gd.cx);gd.acc=0;gd.r0=o.rotation[AX[k]]}};
 cv.addEventListener('pointermove',e=>{if(!gd||e.pointerId!==gd.id)return;const o=cur();if(!o)return;const key=AX[gd.k];
  if(gd.mode==='move'){const t=((e.clientX-gd.sx)*gd.dir.x+(e.clientY-gd.sy)*gd.dir.y)/gd.ppu,sn=stp();o.position[key]=Math.max(-128,Math.min(128,Math.round(Math.round((gd.p0+t)/sn)*sn*100)/100))}
  else{const an=Math.atan2(e.clientY-gd.cy,e.clientX-gd.cx);let df=an-gd.last;if(df>Math.PI)df-=2*Math.PI;if(df<-Math.PI)df+=2*Math.PI;gd.acc+=df;gd.last=an;const deg=Math.round(gd.r0*180/Math.PI-gd.sign*gd.acc*180/Math.PI);setRot(o,key,deg*Math.PI/180);showTip(e,'∠'+key.toUpperCase()+' '+deg+'°')}
  if(gd.mode==='move')showTip(e,key.toUpperCase()+' '+(Math.round(o.position[key]*100)/100));
  syncInputs();updateHelper();markGizmo(gd.k);req()},true);
 const endG=e=>{if(gd&&e.pointerId===gd.id){gd=null;tip.style.display='none';markGizmo(null)}};cv.addEventListener('pointerup',endG);cv.addEventListener('pointercancel',endG);
 let pd0=1,multi=false;
 cv.addEventListener('pointerdown',e=>{if(!enabled())return;e.preventDefault();e.stopImmediatePropagation();if(e.pointerType==='mouse'&&e.button!==0)return;
  try{cv.setPointerCapture(e.pointerId)}catch(_){}
  if(gz3&&cur()&&!gd&&pts.size===0){const h=hitGizmo(e);if(h!==null){startGizmo(e,h);return}}
  pts.set(e.pointerId,{x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY,mv:false});
  if(pts.size>=2){multi=true;const a=[...pts.values()];pd0=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)||1}else multi=false},true);
 cv.addEventListener('pointermove',e=>{const p=pts.get(e.pointerId);if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;
  if(pts.size>=2){const a=[...pts.values()],d=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)||1;zoomAt((a[0].x+a[1].x)/2,(a[0].y+a[1].y)/2,d/pd0);pd0=d;pan(dx/2,dy/2);p.mv=true;return}
  if(!p.mv&&Math.hypot(e.clientX-p.sx,e.clientY-p.sy)<6)return;p.mv=true;rot(dx,dy);if(helper)helper.update()});
 const end=e=>{const p=pts.get(e.pointerId);if(!p)return;pts.delete(e.pointerId);if(e.type==='pointerup'&&!p.mv&&!multi&&enabled())pickPart(e);if(!pts.size)multi=false};
 cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
 const rotBy=(k,deg)=>{const o=cur();if(!o)return;anim=null;setRot(o,k,o.rotation[k]+deg*Math.PI/180);syncInputs();updateHelper();req()};
  document.querySelectorAll('#movePartsPanel [data-axis]').forEach(b=>b.addEventListener('click',()=>{const d=(Number(b.dataset.dir)||1)*stp();if(gmode==='rot')rotBy(b.dataset.axis,Math.sign(d));else move(b.dataset.axis,d)}));
  RX.forEach((el,i)=>el.addEventListener('change',()=>{const o=cur(),v=Number(el.value);if(!o||!Number.isFinite(v))return;anim=null;setRot(o,AX[i],v*Math.PI/180);syncInputs();updateHelper();req()}));
  const setMode=m=>{gmode=m;panel.classList.toggle('m-move',m==='move');panel.classList.toggle('m-rot',m==='rot');$('mpModeMove').classList.toggle('on',m==='move');$('mpModeRot').classList.toggle('on',m==='rot');updateHelper();req()};
  panel.classList.add('m-move');$('mpMore').addEventListener('click',()=>panel.classList.toggle('more'));$('mpModeMove').addEventListener('click',()=>setMode('move'));$('mpModeRot').addEventListener('click',()=>setMode('rot'));
 inputs.forEach((el,i)=>el.addEventListener('change',()=>{const o=cur(),v=Number(el.value);if(!o)return;if(Number.isFinite(v))o.position[AX[i]]=Math.max(-128,Math.min(128,v));syncInputs();updateHelper();req()}));
 $('mpReset').addEventListener('click',()=>{const o=cur(),p=o&&originals.get(o);if(p){o.position.copy(p);const r=rotOrig.get(o);if(r)o.rotation.copy(r);syncInputs();updateHelper();req();toast('Часть возвращена на место')}});
 $('mpResetAll').addEventListener('click',()=>{partsNow().forEach(o=>{const p=originals.get(o);if(p)o.position.copy(p);const r=rotOrig.get(o);if(r)o.rotation.copy(r)});syncInputs();updateHelper();req();toast('Все части возвращены на места')});
 $('mpClose').addEventListener('click',()=>setActive(false));
 if(typeof addHandle==='function')addHandle(panel);
 const oldReq=req;req=function(){if(helper&&selected>=0)helper.update();if(gz3)scaleGizmo();oldReq()};
 const oldSetView=setView;setView=function(v){oldSetView(v);if(v!=='3d'){selected=-1;clearHelper();resetUI();pts.clear()}show()};
 // При смене модели (классика/slim, импорт JSON) выбор и запомненные позиции сбрасываются
 const oldClear=clearModel;clearModel=function(){const r=oldClear.apply(this,arguments);originals.clear();rotOrig.clear();gz3=null;if(selected>=0||helper){selected=-1;clearHelper();resetUI()}return r};
 // Выбрали другой инструмент (кнопкой или горячей клавишей) — режим перемещения выключается, чтобы не было двух активных
 const obs=new MutationObserver(()=>{if(active&&tool!==toolAtStart)setActive(false)});obs.observe($('tb'),{attributes:true,attributeFilter:['class'],subtree:true});
 // Открыли панель «Части модели» — перемещение закрываем, чтобы панели не накладывались
 const olb=$('olb');if(olb)olb.addEventListener('click',()=>{if(active)setActive(false)},true);
 // Панель инструментов или видов пристыковали в другое место / сменили размер окна — пересчитываем положение
 const relayout=new MutationObserver(place);[$('tb'),$('vr')].forEach(el=>el&&relayout.observe(el,{attributes:true,attributeFilter:['class','style']}));
 addEventListener('resize',place);
 const modeObs=new MutationObserver(show);modeObs.observe(document.body,{attributes:true,attributeFilter:['class']});
})();
