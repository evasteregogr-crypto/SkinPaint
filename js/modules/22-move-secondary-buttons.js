
/* Перекладываем второстепенные кнопки из верхней панели в полосу над палитрой (обработчики остаются на тех же кнопках) */
(function(){const cols=document.getElementById('cols');if(!cols||document.getElementById('viewStrip'))return;
 const st=document.createElement('div');st.id='viewStrip';st.className='row bt';
 ['gr','parts2d','zr','zb','olb','rfb','ly','|','im','fxbtn'].forEach(id=>{
  if(id==='|'){const i=document.createElement('i');i.className='sp';st.appendChild(i);return}
  const b=document.getElementById(id);if(b)st.appendChild(b)});
 cols.parentNode.insertBefore(st,cols)})();
