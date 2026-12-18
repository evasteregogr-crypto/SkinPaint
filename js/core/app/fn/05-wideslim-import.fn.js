/* 05-wideslim-import.fn — ФУНКЦИИ зоны (объявления). Грузятся ДО остальных файлов ядра (замена hoisting монолита). */
/* Перекладывает руки в текстуре: Wide (4 px) ⇄ Slim (3 px), на всех слоях. Лишний столбец убирается, недостающий дублируется. */
function convArms(toSlim,regs){
 const k=TW/64,d=4,h=12,ow=toSlim?4:3,nw=toSlim?3:4,map=toSlim?[0,1,3]:[0,1,1,2];
 const F=[[d,d,1,0,d],[d+ow,d+nw,1,0,d],[0,0,0,d,h],[d+ow,d+nw,0,d,h],[d,d,1,d,h],[2*d+ow,2*d+nw,1,d,h]];
 layers.forEach(l=>{const src=document.createElement('canvas');src.width=l.c.width;src.height=l.c.height;src.getContext('2d').drawImage(l.c,0,0);const g=l.x;g.imageSmoothingEnabled=false;
  (regs||[[40,16],[40,32],[32,48],[48,48]]).forEach(([u,v])=>{g.clearRect(u*k,v*k,16*k,(d+h)*k);
   F.forEach(([ox,nx,wide,y,hh])=>{const n=wide?nw:d;for(let i=0;i<n;i++){const j=wide?map[i]:i;g.drawImage(src,(u+ox+j)*k,(v+y)*k,k,hh*k,(u+nx+i)*k,(v+y)*k,k,hh*k)}})})})}
function line(a,b){const n=Math.max(Math.abs(b[0]-a[0]),Math.abs(b[1]-a[1]),1);for(let i=1;i<=n;i++){const x=Math.round(a[0]+(b[0]-a[0])*i/n),y=Math.round(a[1]+(b[1]-a[1])*i/n);if(inb([x,y]))act(x,y,false)}}
// UI
function setView(v){view=v;$('v3').style.display=v==='3d'?'block':'none';v2.style.display=v==='2d'?'flex':'none';
 $('t3').classList.toggle('on',v==='3d');$('t2').classList.toggle('on',v==='2d');setTimeout(grSync,0);{const pb=$('parts2d');if(pb)pb.style.display=v==='2d'?'':'none';{const q=document.getElementById('hv3');if(q)q.style.display='none'}}resize();if(v==='3d'&&anim&&!af)loop()}
function parse(t){const o=[],add=h=>{if(!o.includes(h))o.push(h)};
 t.split(/[\s,;"'\[\]]+/).forEach(w=>{if(/^#?[0-9a-f]{6}$/i.test(w))add('#'+w.replace('#','').toLowerCase())});
 t.split('\n').forEach(l=>{const m=l.trim().match(/^(\d{1,3})\s+(\d{1,3})\s+(\d{1,3})(\s|$)/);if(m&&m.slice(1,4).every(v=>v<256))add(r2h(+m[1],+m[2],+m[3]))});return o}
function fillSel(){const e=$('ps');e.innerHTML='';pals.forEach((p,i)=>e.add(new Option(p.n,i)));e.value=pa;$('pt').value=pals[pa].c.join('\n')}
