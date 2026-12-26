(function(){
  // mobile nav
  var t=document.querySelector('.nav-toggle'),n=document.getElementById('nav');
  if(t&&n){t.addEventListener('click',function(){var o=n.classList.toggle('open');t.setAttribute('aria-expanded',o)});}
  // reveal on scroll
  var els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
    els.forEach(function(e){io.observe(e)});
  } else els.forEach(function(e){e.classList.add('in')});
  // click-to-load YouTube (no tracking until clicked)
  document.querySelectorAll('.video[data-yt]').forEach(function(v){
    var id=v.getAttribute('data-yt');
    v.style.backgroundImage='url(https://i.ytimg.com/vi/'+id+'/hqdefault.jpg)';
    v.querySelector('button').addEventListener('click',function(){
      v.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1" title="'+(v.getAttribute('data-title')||'Video')+'" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
    });
  });
  // timeline filters
  var f=document.querySelector('.filters[data-for]');
  if(f){
    var items=document.querySelectorAll('#'+f.getAttribute('data-for')+' li');
    f.addEventListener('click',function(e){
      var b=e.target.closest('button');if(!b)return;
      f.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
      var k=b.getAttribute('data-k');
      items.forEach(function(li){li.classList.toggle('hidden',k!=='all'&&(li.getAttribute('data-k')||'').indexOf(k)<0)});
    });
  }
  // 2003 roster
  var R=window.ZF_ROSTER_2003,box=document.getElementById('roster');
  if(R&&box){
    var q=document.getElementById('rq'),sel=document.getElementById('rr'),cnt=document.getElementById('rc');
    var ranks=[];R.forEach(function(m){if(ranks.indexOf(m.r)<0)ranks.push(m.r)});
    ranks.forEach(function(r){var o=document.createElement('option');o.value=r;o.textContent=r;sel.appendChild(o)});
    function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
    function draw(){
      var s=q.value.trim().toLowerCase(),r=sel.value,out=[];
      R.forEach(function(m){if((!s||m.n.toLowerCase().indexOf(s)>=0)&&(!r||m.r===r))out.push(m)});
      box.innerHTML=out.map(function(m){return '<div><span>'+esc(m.n)+'<br><em>'+esc(m.r)+'</em></span><small>'+(m.c?'cb '+m.c:'—')+'</small></div>'}).join('');
      cnt.textContent=out.length+' of '+R.length+' members';
    }
    q.addEventListener('input',draw);sel.addEventListener('change',draw);draw();
  }
})();
