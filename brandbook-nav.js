// Accessible hamburger menu. Existing look-dialog and blog scripts remain untouched.
(()=>{
const toggle=document.querySelector('.menu-toggle');
const nav=document.getElementById('main-site-nav');
if(!toggle||!nav)return;
const overlay=document.createElement('div');overlay.className='menu-scrim';document.body.appendChild(overlay);
function setOpen(open){toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'メニューを閉じる':'メニューを開く');nav.classList.toggle('is-open',open);overlay.classList.toggle('is-visible',open);}
toggle.addEventListener('click',()=>setOpen(toggle.getAttribute('aria-expanded')!=='true'));
overlay.addEventListener('click',()=>setOpen(false));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true'){setOpen(false);toggle.focus();}});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setOpen(false)));
})();
