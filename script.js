const toggle=document.querySelector('.menu-toggle');
toggle?.addEventListener('click',()=>{const open=document.querySelector('.topbar').classList.toggle('menu-open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation')});
document.querySelectorAll('.desktop-nav a').forEach(link=>link.addEventListener('click',()=>{document.querySelector('.topbar').classList.remove('menu-open');toggle?.setAttribute('aria-expanded','false')}));
document.querySelector('#year').textContent=new Date().getFullYear();
