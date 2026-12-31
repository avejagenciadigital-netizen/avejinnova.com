(function(){
 var WA='573138287521';
 document.querySelectorAll('[data-wa]').forEach(function(a){a.href='https://wa.me/'+WA+'?text='+encodeURIComponent(a.getAttribute('data-wa'))});
 var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1}):null;
 document.querySelectorAll('.reveal').forEach(function(el){io?io.observe(el):el.classList.add('in')});
 // boton flotante: aparece al bajar
 var fw=document.querySelector('.float-wa');
 if(fw){var onS=function(){fw.classList.toggle('show',scrollY>520)};addEventListener('scroll',onS,{passive:true});onS()}
 // antes / despues
 document.querySelectorAll('.ba').forEach(function(b){var r=b.querySelector('input'),af=b.querySelector('.after'),bar=b.querySelector('.bar'),g=b.querySelector('.grip');
  function f(){var v=r.value;af.style.clipPath='inset(0 0 0 '+v+'%)';bar.style.left=v+'%';g.style.left=v+'%'}r.addEventListener('input',f);f()});
})();
