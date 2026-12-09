(function(){
  var px=[].slice.call(document.querySelectorAll('.px'));
  var shows={
    warm:{c:['#ffd9a0'],ms:0},
    xmas:{c:['#ff3b30','#ff3b30','#34d058','#34d058'],ms:420},
    july:{c:['#ff3b30','#ffffff','#3b82ff'],ms:380},
    game:{c:['#a855f7','#a855f7','#f5c518','#f5c518'],ms:420},
    spooky:{c:['#ff7a00','#ff7a00','#9b4dff'],ms:480}
  };
  var still=window.matchMedia('(prefers-reduced-motion: reduce)').matches, timer=null, step=0, cur=shows.warm;
  function paint(){px.forEach(function(p,i){p.style.color=cur.c[(i+step)%cur.c.length]});}
  function twinkle(){px.forEach(function(p){p.style.opacity=Math.random()<.12?.55:1});}
  function run(name,user){
    cur=shows[name];step=0;clearInterval(timer);px.forEach(function(p){p.style.opacity=1});paint();
    if(still&&!user)return;
    timer=setInterval(cur.ms?function(){step++;paint()}:twinkle,cur.ms||700);
  }
  [].forEach.call(document.querySelectorAll('.shows button'),function(b){
    b.addEventListener('click',function(){
      [].forEach.call(document.querySelectorAll('.shows button'),function(x){x.setAttribute('aria-pressed',x===b)});
      run(b.dataset.show,true);
    });
  });
  run('warm');
  [].forEach.call(document.querySelectorAll('.tiles button'),function(b){b.addEventListener('click',function(){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true')})});
  [].forEach.call(document.querySelectorAll('[data-back]'),function(b){b.addEventListener('click',function(e){if(history.length>1){e.preventDefault();history.back()}})});
  document.getElementById('yr').textContent=new Date().getFullYear();
})();
