/* 04-view-input.fn — ФУНКЦИИ зоны (объявления). Грузятся ДО остальных файлов ядра (замена hoisting монолита). */
function rot(dx,dy){const s=window.__sens||1;dx*=s;dy*=s;pivot.rotation.y+=dx*.01;pivot.rotation.x=Math.max(-1.5,Math.min(1.5,pivot.rotation.x+dy*.01));reqV()}
function pan(dx,dy){const u=2*Math.tan(cam.fov*Math.PI/360)*Math.max(Math.abs(cp.z),3)/cv.clientHeight;cp.x-=dx*u;cp.y+=dy*u;reqV()}
function zoomAt(cx,cy,f){const r=cv.getBoundingClientRect(),nx=(cx-r.left)/r.width*2-1,ny=-((cy-r.top)/r.height)*2+1,t=Math.tan(cam.fov*Math.PI/360),m0=(1-1/f)*Math.max(Math.abs(cp.z),1.5),m=cp.z-Math.max(3,Math.min(400,cp.z-m0));
 cp.x+=nx*t*cam.aspect*m;cp.y+=ny*t*m;cp.z-=m;reqV()}
function hit(e,first){const r=cv.getBoundingClientRect();ndc.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);
 cam.position.copy(cp);cam.updateMatrixWorld();scene.updateMatrixWorld(true);
 rc.setFromCamera(ndc,cam);const hs=rc.intersectObjects((tool==='pick'?base.concat(over):(layer?over:base)).filter(m=>m.visible),false);let h=hs[0];if(tool==='pick'&&hs.length){comp();h=hs.find(q=>{if(!q.uv)return false;const x=Math.max(0,Math.min(TW-1,Math.floor(q.uv.x*TW))),y=Math.max(0,Math.min(TH-1,Math.floor((1-q.uv.y)*TH)));return XC.getImageData(x,y,1,1).data[3]>0})||h}if(!h||!h.uv)return;
 act(Math.floor(h.uv.x*TW),Math.floor((1-h.uv.y)*TH),first)}
function pickAny(e){const r=cv.getBoundingClientRect();ndc.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);cam.position.copy(cp);cam.updateMatrixWorld();scene.updateMatrixWorld(true);rc.setFromCamera(ndc,cam);return rc.intersectObjects(base.concat(over).filter(m=>m.visible),false)[0]}
function pick3(e){const r=cv.getBoundingClientRect();ndc.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);cam.position.copy(cp);cam.updateMatrixWorld();scene.updateMatrixWorld(true);rc.setFromCamera(ndc,cam);return rc.intersectObjects((tool==='pick'?base.concat(over):(layer?over:base)).filter(m=>m.visible),false)[0]}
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
function wsSync(){const b=$('wsb');if(!b)return;const ok=curM==='c'||curM==='s';b.style.display=ok?'':'none';b.textContent=curM==='s'?'Slim':'Wide';b.classList.toggle('on',curM==='s')}
