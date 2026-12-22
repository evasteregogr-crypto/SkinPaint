/* 02-scene3d — состояние, данные и код, выполняемый при загрузке (в исходном порядке). Функции зоны — в app/fn/02-scene3d.fn.js */
// three
const tex=new THREE.CanvasTexture(S);tex.magFilter=tex.minFilter=THREE.NearestFilter;tex.generateMipmaps=false;
const mat=new THREE.MeshLambertMaterial({map:tex,transparent:true,alphaTest:.5});
const scene=new THREE.Scene(),pivot=new THREE.Group();scene.add(pivot);
const refPlanes=[];let activeRef=-1;
const amb=new THREE.AmbientLight(0xffffff,.4),L1=new THREE.DirectionalLight(0xffffff,.6),L2=new THREE.DirectionalLight(0xffffff,.6);L1.position.set(.2,1,-.7);L2.position.set(-.2,1,.7);scene.add(amb,L1,L2);let lit=true;
const base=[],over=[],FT=[],PAIR=[0,1,3,2,5,4];
const PX=[0,0,-6,6,-2,2],PY=[24,18,24,24,12,12],jt=[];buildSkin(false);
const R=new THREE.WebGLRenderer({antialias:false,alpha:true,powerPreference:'high-performance'});R.setPixelRatio(Math.min(devicePixelRatio||1,1.5));
$('v3').appendChild(R.domElement);const cv=R.domElement;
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
let q=false,dirty=true,vOnly=0,gzK='',gridK='';
new ResizeObserver(resize).observe($('stage'));
