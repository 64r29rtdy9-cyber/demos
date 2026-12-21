(function(){
  var t=document.getElementById('menuToggle'), n=document.getElementById('nav');
  if(!t||!n) return;
  t.addEventListener('click',function(){
    var open=n.classList.toggle('open');
    t.setAttribute('aria-expanded',open?'true':'false');
    t.setAttribute('aria-label',open?'Close menu':'Open menu');
  });
  n.addEventListener('click',function(e){
    if(e.target.tagName==='A'){n.classList.remove('open');t.setAttribute('aria-expanded','false');}
  });
})();
