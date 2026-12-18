
(function bb2(){
 try{cfg;req}catch(e){return setTimeout(bb2,300)}
 if(window.__bb2)return;window.__bb2=1;
 const root=document.documentElement;let saved=null;
 const apply=()=>{
  const on=root.getAttribute('data-bg')==='blockbench';
  if(on&&!saved){saved={c2:cfg.c2,ca:cfg.ca,cb:cfg.cb};cfg.c2='checker';cfg.ca='#161a1f';cfg.cb='#111418'}
  else if(!on&&saved){cfg.c2=saved.c2;cfg.ca=saved.ca;cfg.cb=saved.cb;saved=null}
  const m=document.querySelector('meta[name=theme-color]');if(m)m.content=on?'#12151a':m.content;
  req();
 };
 new MutationObserver(apply).observe(root,{attributes:true,attributeFilter:['data-bg']});apply();
})();
