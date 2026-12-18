
(()=>{const nk=document.getElementById('nkn'),row=nk&&nk.closest('.r'),sec=row&&row.closest('section');
if(sec){const n=document.createElement('section'),t=document.createElement('h4');t.textContent='Найти скин';n.appendChild(t);n.appendChild(row);sec.before(n)}
const g=document.getElementById('gsec');if(!g)return;const h=g.querySelector('h4');if(!h)return;
h.setAttribute('role','button');h.tabIndex=0;h.setAttribute('aria-expanded','false');
const t=()=>{g.classList.toggle('open');h.setAttribute('aria-expanded',g.classList.contains('open'))};
h.addEventListener('click',t);h.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();t()}})})();
