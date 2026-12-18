/* 01-state.fn — ФУНКЦИИ зоны (объявления). Грузятся ДО остальных файлов ядра (замена hoisting монолита). */
function mkLayer(n){const c=Object.assign(document.createElement('canvas'),{width:S.width,height:S.height}),x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingEnabled=false;return{uid:++layerUid,n,v:true,o:100,b:'source-over',c,x}}
function setAL(i){al=Math.max(0,Math.min(layers.length-1,i));X=layers[al].x}
function resetLayers(){lcnt=1;layers=[mkLayer('Слой 1')];setAL(0)}
function comp(){XC.clearRect(0,0,S.width,S.height);layers.forEach(l=>{if(!l.v)return;XC.globalAlpha=l.o/100;XC.globalCompositeOperation=l.b||'source-over';XC.drawImage(l.c,0,0)});XC.globalAlpha=1;XC.globalCompositeOperation='source-over'}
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
function cross(u,v,w,h,d){return [[u+d,v,u+d+2*w,v+d],[u,v+d,u+2*d+2*w,v+d+h]]}
function fillBox(p,col){X.fillStyle=col;cross(p[0],p[1],p[2],p[3],p[4]).forEach(r=>X.fillRect(r[0],r[1],r[2]-r[0],r[3]-r[1]))}
function initSkin(){X.clearRect(0,0,TW,TH);
 const c=['#e0ac82','#3a8fb7','#e0ac82','#e0ac82','#3b3f9e','#3b3f9e'];
 parts.forEach((p,i)=>fillBox(p,c[i]));
 X.fillStyle='#4a2f1b';X.fillRect(8,0,16,8);X.fillRect(0,8,32,3);
 X.fillStyle='#fff';X.fillRect(10,13,2,1);X.fillRect(12,13,0,0);X.fillRect(12+4,13,2,1);
 X.fillStyle='#3b3b8c';X.fillRect(11,13,1,1);X.fillRect(17,13,1,1)}
