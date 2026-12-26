(() => {
 const header=document.querySelector('.site-header');
 const toggle=document.querySelector('.nav-toggle');
 const links=document.querySelector('.nav-links');
 const glow=document.querySelector('.cursor-glow');
 const update=()=>{if(header)header.classList.toggle('scrolled',window.scrollY>20);};
 window.addEventListener('scroll',update,{passive:true}); update();
 if(toggle&&links){toggle.addEventListener('click',()=>{const open=toggle.classList.toggle('open');links.classList.toggle('open',open);document.body.classList.toggle('menu-open',open);toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');});
 links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{toggle.classList.remove('open');links.classList.remove('open');document.body.classList.remove('menu-open');toggle.setAttribute('aria-expanded','false');}));}
 if(glow&&window.matchMedia('(pointer:fine)').matches){window.addEventListener('mousemove',e=>{glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px';glow.style.opacity='1';});document.addEventListener('mouseleave',()=>glow.style.opacity='0');}
 document.querySelectorAll('.reveal').forEach(el=>{if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.12});observer.observe(el);}else el.classList.add('visible');});
 const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
})();