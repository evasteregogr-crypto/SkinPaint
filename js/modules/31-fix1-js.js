
(function f1(){
 const st=document.getElementById('stage'),box=document.getElementById('pv2');
 if(!st||!box)return setTimeout(f1,300);
 const upd=()=>{const on=box.style.display==='block'&&box.offsetHeight>0;st.classList.toggle('pv',on);st.style.setProperty('--pvh',on?box.offsetHeight+'px':'0px')};
 new MutationObserver(upd).observe(box,{attributes:true,attributeFilter:['style']});
 new ResizeObserver(upd).observe(box);upd();
})();
