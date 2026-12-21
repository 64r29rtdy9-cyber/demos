(function(){
  var t=document.getElementById('menuToggle'), n=document.getElementById('nav');
  if(t&&n){
    t.addEventListener('click',function(){
      var open=n.classList.toggle('open');
      t.setAttribute('aria-expanded',open?'true':'false');
      t.setAttribute('aria-label',open?'Close menu':'Open menu');
    });
    n.addEventListener('click',function(e){
      if(e.target.closest('a')){n.classList.remove('open');t.setAttribute('aria-expanded','false');t.setAttribute('aria-label','Open menu');}
    });
    document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&n.classList.contains('open')){n.classList.remove('open');t.setAttribute('aria-expanded','false');t.focus();} });
  }
  // Highlight today (San Antonio time)
  try{
    var d=new Date(new Date().toLocaleString('en-US',{timeZone:'America/Chicago'})).getDay();
    var row=document.querySelector('#hours tr[data-day="'+d+'"]');
    if(row) row.classList.add('today');
  }catch(e){}
  var y=document.getElementById('year'); if(y) y.textContent=new Date().getFullYear();
})();
