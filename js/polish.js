/* ENERINFRA — shared polish behaviours (header lift, zoom-safe viewport unit, count-up) */
(function(){
  try{
    var root=document.documentElement;
    // viewport height that stays right under the desktop body zoom
    function setVh(){
      var z=parseFloat(getComputedStyle(document.body).zoom)||1;
      root.style.setProperty('--vh',(innerHeight/z/100)+'px');
    }
    setVh(); addEventListener('resize',setVh);

    // header gets a soft shadow once the page scrolls
    var top=document.querySelector('.top');
    function onScroll(){ if(top) top.classList.toggle('scrolled',scrollY>8); }
    addEventListener('scroll',onScroll,{passive:true}); onScroll();

    // numbers count up when they come into view
    var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
    var nums=[].slice.call(document.querySelectorAll('[data-count]'));
    if(nums.length && !reduce && 'IntersectionObserver' in window){
      var io=new IntersectionObserver(function(es){
        es.forEach(function(e){
          if(!e.isIntersecting) return;
          io.unobserve(e.target); run(e.target);
        });
      },{threshold:.5});
      nums.forEach(function(el){ el.textContent=(0).toFixed(+el.dataset.dec||0); io.observe(el); });
    }
    function run(el){
      var to=parseFloat(el.dataset.count), dec=+el.dataset.dec||0, t0=performance.now(), D=1400;
      (function f(t){
        var k=Math.min(1,(t-t0)/D); k=1-Math.pow(1-k,3);
        el.textContent=(to*k).toFixed(dec);
        if(k<1) requestAnimationFrame(f);
      })(t0);
    }
  }catch(e){ if(window.console) console.warn(e); }
})();
