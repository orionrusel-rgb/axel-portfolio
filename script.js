(function(){
  var $=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  /* clock */
  function tick(){try{var d=new Date(),z=Intl.DateTimeFormat().resolvedOptions().timeZone||'',m={'Asia/Jakarta':'WIB','Asia/Pontianak':'WIB','Asia/Makassar':'WITA','Asia/Jayapura':'WIT'};
    document.getElementById('clock').textContent=d.toLocaleTimeString('en-GB',{hour12:false});
    document.getElementById('tz').textContent=m[z]||(d.getTimezoneOffset()===-420?'WIB':null)||((new Intl.DateTimeFormat('en',{timeZoneName:'short'}).formatToParts(d).filter(function(p){return p.type==='timeZoneName'})[0]||{}).value)||'WIB'}catch(e){}}
  tick();setInterval(tick,1000);
  function pt(){var p=document.getElementById('pclock');if(p){var d=new Date();p.innerHTML=('0'+d.getHours()).slice(-2)+'<em>:</em>'+('0'+d.getMinutes()).slice(-2)}}pt();setInterval(pt,1000);
  /* split words into masks */
  function split(el){var i=0;(function w(n){Array.prototype.slice.call(n.childNodes).forEach(function(c){
    if(c.nodeType===3){var f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(function(t){
      if(!t.trim()){f.appendChild(document.createTextNode(t));return}
      var m=document.createElement('span');m.className='m';var s=document.createElement('span');s.textContent=t;s.style.transitionDelay=(i++*45)+'ms';m.appendChild(s);f.appendChild(m)});c.replaceWith(f)}
    else if(c.nodeType===1&&c.tagName!=='BR')w(c)})})(el)}
  $('.sp').forEach(split);
  /* tiles: move gradient to inner layer for parallax */
  $('.tile').forEach(function(t){var g=(t.className.match(/\bg\d\b/)||[])[0];var im=document.createElement('div');im.className='im'+(g?' '+g:'');if(g)t.classList.remove(g);t.insertBefore(im,t.firstChild);var ig=t.querySelector(':scope>img');if(ig)im.appendChild(ig)});
  /* reveal on view */
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  $('.sp:not([data-hero]),.rv,.lbl,.tile,h2.big').forEach(function(el){io.observe(el)});
  /* hero intro */
  var hero=document.getElementById('hero');
  setTimeout(function(){hero.classList.add('on');$('[data-hero]').forEach(function(h){h.classList.add('on')})},150);
  /* counters */
  var co=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var el=e.target,n=+el.dataset.n,t0=performance.now();
    (function f(t){var p=Math.min((t-t0)/1600,1);el.textContent=Math.round(n*(1-Math.pow(1-p,4)))+(el.dataset.s||'');if(p<1)requestAnimationFrame(f)})(t0);co.unobserve(el)})},{threshold:.5});
  $('[data-n]').forEach(function(el){co.observe(el)});
  /* marquee clone */
  $('.mq .tr').forEach(function(t){t.appendChild(t.firstElementChild.cloneNode(true))});
  /* scroll: hero slide-over parallax + image parallax */
  var hc=document.getElementById('hc'),hov=document.getElementById('hov'),nv=document.getElementById('nav'),tk=false;
  function onScroll(){tk=false;var y=window.scrollY,vh=window.innerHeight,p=Math.min(y/vh,1);
    hc.style.transform='translate3d(0,'+(y*.16).toFixed(1)+'px,0)';hov.style.opacity=(p*.72).toFixed(3)}
  window.addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(onScroll)}},{passive:true});onScroll();
  /* menu + services stack */
  var mb=document.getElementById('mb'),mn=document.getElementById('menu');
  var hero=document.getElementById('hero'),mbusy=false;
  function top0(){window.scrollTo({top:0,behavior:'instant'})}
  function openMenu(){if(mbusy||mn.classList.contains('on'))return;mbusy=true;mb.classList.add('on');top0();mn.style.display='block';void mn.offsetWidth;mn.classList.add('on');
    setTimeout(function(){hero.style.display='none';nv.style.display='none';mn.classList.add('flow');top0();mbusy=false},950)}
  function closeMenu(cb){if(mbusy||!mn.classList.contains('on'))return;mbusy=true;mb.classList.remove('on');top0();hero.style.display='';nv.style.display='';mn.classList.remove('flow');void mn.offsetWidth;mn.classList.remove('on');
    setTimeout(function(){mn.style.display='none';mbusy=false;if(cb)cb()},950)}
  function tm(o){if(o===false)closeMenu();else openMenu()}
  mb.addEventListener('click',function(){tm()});
  document.getElementById('mc').addEventListener('click',function(){tm(false)});
  /* testimonials: continuous sideways drift, opacity follows position */
  (function(){var ts=document.getElementById('ts'),tk=document.getElementById('tk'),q=document.getElementById('bq'),br=document.getElementById('br'),bw=document.getElementById('bw');
    var base=Array.prototype.slice.call(tk.children),f=base[2];
    q.textContent='“'+f.dataset.q+'”';split(q);io.observe(q);br.textContent=f.dataset.r.replace(/[★☆]/g,'').trim();bw.innerHTML=f.querySelector('.who').innerHTML;
    [0,1].forEach(function(){base.forEach(function(n){tk.appendChild(n.cloneNode(true))})});
    var items=Array.prototype.slice.call(tk.children),off=0,last=performance.now(),vis=true,sp=matchMedia('(prefers-reduced-motion:reduce)').matches?0:30;
    new IntersectionObserver(function(e){vis=e[0].isIntersecting;last=performance.now()}).observe(ts);
    function frame(t){var dt=Math.min(t-last,64);last=t;
      if(vis){var g=parseFloat(getComputedStyle(tk).columnGap)||0,iw=base[0].offsetWidth,W=base.length*(iw+g),sw=ts.clientWidth;
        off=(off+sp*dt/1000)%W;var x=off-W;tk.style.transform='translate3d('+x+'px,0,0)';
        items.forEach(function(n){var cx=n.offsetLeft+x+iw/2-sw*.38,d=Math.abs(cx)/(sw*.5);n.style.opacity=Math.max(.18,1-Math.pow(d,1.15)).toFixed(3)})}
      requestAnimationFrame(frame)}
    requestAnimationFrame(frame)})();
  /* menu links: close the menu, then navigate (fixes reference bug where the menu stayed open) */
  $('#menu a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();var t=document.querySelector(a.getAttribute('href'));closeMenu(function(){if(t)t.scrollIntoView({behavior:'smooth'})})})});
  $('#menu .ml a[href^="http"]').forEach(function(a){a.addEventListener('click',function(){closeMenu()})});
  window.addEventListener('keydown',function(e){if(e.key==='Escape')tm(false)});
  $('.sv').forEach(function(s,i){s.style.setProperty('--i',i);s.classList.remove('rv')});
  /* smooth (inertial) wheel scrolling */
  (function(){
    if(matchMedia('(prefers-reduced-motion:reduce)').matches||matchMedia('(pointer:coarse)').matches)return;
    var de=document.documentElement,mn2=document.getElementById('menu'),target=window.scrollY,cur=target,run=false;
    function step(){cur+=(target-cur)*.09;if(Math.abs(target-cur)<.4){cur=target;run=false}
      window.scrollTo({top:cur,behavior:'instant'});if(run)requestAnimationFrame(step)}
    window.addEventListener('wheel',function(e){
      if(e.ctrlKey||e.defaultPrevented)return;
      if(mn2.classList.contains('on')&&!mn2.classList.contains('flow'))return;
      var dy=e.deltaMode===1?e.deltaY*16:e.deltaMode===2?e.deltaY*window.innerHeight:e.deltaY;
      if(!run){cur=window.scrollY;target=cur}
      target=Math.max(0,Math.min(de.scrollHeight-window.innerHeight,target+dy));
      e.preventDefault();if(!run){run=true;requestAnimationFrame(step)}},{passive:false});
    window.addEventListener('scroll',function(){if(!run){cur=target=window.scrollY}},{passive:true});
  })();
  /* journey tabs */
  $('.jt').forEach(function(t){t.addEventListener('click',function(){
    $('.jt').forEach(function(x){x.classList.remove('on');x.setAttribute('aria-selected','false')});
    t.classList.add('on');t.setAttribute('aria-selected','true');
    $('.jp').forEach(function(p){p.classList.toggle('on',p.id==='p-'+t.dataset.p)})})});
  /* faq */
  $('.fq button').forEach(function(b){b.addEventListener('click',function(){b.parentNode.classList.toggle('open')})});
  /* testimonial arrows */
  $('.arr .btn').forEach(function(b){b.addEventListener('click',function(){var t=document.getElementById('tt');t.scrollBy({left:+b.dataset.d*(t.firstElementChild.offsetWidth+18),behavior:'smooth'})})});
})();
