/* util.js — общие мелкие хелперы (раньше копировались в заплатках). Грузится ПЕРЕД заплатками.
   spLS(k) / spLS(k,v) — безопасный localStorage; spSvg(path) — SVG-иконка 20px;
   spMkBtn(id,html,title,fn) — кнопка панели; spHsv2rgb(h,s,v) — h 0..360, s/v 0..1 → [r,g,b]. */
window.spLS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
window.spSvg=p=>'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>';
window.spMkBtn=(id,html,title,fn)=>{const b=document.createElement('button');b.className='b';b.id=id;b.type='button';b.title=title;b.setAttribute('aria-label',title);b.innerHTML=html;b.onclick=fn;return b};
window.spHsv2rgb=(h,s,v)=>{const f=n=>{const k=(n+h/60)%6;return v-v*s*Math.max(0,Math.min(k,4-k,1))};return[f(5),f(3),f(1)].map(x=>Math.round(x*255))};
