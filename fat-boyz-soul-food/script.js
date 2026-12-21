(function(){
  var btn=document.querySelector('.nav-toggle');
  var nav=document.getElementById('site-nav');
  if(!btn||!nav) return;
  function setOpen(open){
    btn.setAttribute('aria-expanded',open?'true':'false');
    btn.setAttribute('aria-label',open?'Close menu':'Open menu');
    nav.classList.toggle('open',open);
  }
  btn.addEventListener('click',function(){setOpen(btn.getAttribute('aria-expanded')!=='true');});
  nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setOpen(false);});});
  window.addEventListener('resize',function(){if(window.innerWidth>860) setOpen(false);});
  document.addEventListener('keydown',function(e){if(e.key==='Escape') setOpen(false);});
})();
