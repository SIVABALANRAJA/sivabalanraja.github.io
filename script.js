const root=document.documentElement;
const toggle=document.getElementById('theme-toggle');
let theme='light';
try { theme=localStorage.getItem('sr-theme-v2')==='dark'?'dark':'light'; } catch {}
function setTheme(value){
 root.dataset.theme=value;
 toggle.querySelector('span').textContent=value==='dark'?'☀':'☾';
 toggle.setAttribute('aria-label',value==='dark'?'Switch to light theme':'Switch to dark theme');
 try { localStorage.setItem('sr-theme-v2',value); } catch {}
}
setTheme(theme);
toggle.addEventListener('click',()=>setTheme(root.dataset.theme==='dark'?'light':'dark'));
const menu=document.getElementById('menu-toggle'), nav=document.getElementById('site-nav');
function setMenu(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close menu':'Open menu')}
menu.addEventListener('click',()=>setMenu(!nav.classList.contains('open')));
nav.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
const navLinks=[...nav.querySelectorAll('a')];
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>{
  const visible=entries.filter(e=>e.isIntersecting);
  if(visible.length) {
    const id=visible[0].target.id;
    navLinks.forEach(a=>{const active=a.hash==='#'+id;a.classList.toggle('current',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
  }
 },{rootMargin:'-15% 0px -65% 0px'});
 document.querySelectorAll('main section[id]').forEach(section=>observer.observe(section));
}
document.getElementById('year').textContent=new Date().getFullYear();
