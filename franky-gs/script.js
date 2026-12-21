(function(){
  var toggle=document.getElementById('menuToggle');
  var nav=document.getElementById('nav');
  function close(){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open menu');}
  toggle.addEventListener('click',function(){
    var open=nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded',open?'true':'false');
    toggle.setAttribute('aria-label',open?'Close menu':'Open menu');
  });
  nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',close);});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
  window.addEventListener('resize',function(){if(window.innerWidth>860)close();});
  var day=new Date().getDay();
  var row=document.querySelector('.hours tr[data-day="'+day+'"]');
  if(row)row.classList.add('today');
  var y=document.getElementById('year'); if(y)y.textContent=new Date().getFullYear();
})();
