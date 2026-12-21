(function(){
  var toggle=document.querySelector('.menu-toggle');
  var nav=document.getElementById('site-nav');
  if(toggle&&nav){
    function close(){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open menu');}
    toggle.addEventListener('click',function(){
      var open=nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded',open?'true':'false');
      toggle.setAttribute('aria-label',open?'Close menu':'Open menu');
    });
    nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',close);});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
    window.addEventListener('resize',function(){if(window.innerWidth>920)close();});
  }
  var y=document.getElementById('year'); if(y) y.textContent=new Date().getFullYear();
})();
