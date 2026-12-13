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
 // precios por region (tomados de la web actual y de /servicios)
 var PRECIOS={
  ie:{latam:'US$12,99',eu:'15,99 €',us:'US$19,99'},
  pro:{latam:'US$24,99',eu:'32,99 €',us:'US$39,99'},
  premium:{latam:'US$45,99',eu:'59,99 €',us:'US$69,99'},
  web1:{latam:'US$190',eu:'247 €',us:'US$323'},
  web2:{latam:'US$400',eu:'520 €',us:'US$680'},
  bot:{latam:'US$150',eu:'195 €',us:'US$255'},
  ag1:{latam:'US$250',eu:'325 €',us:'US$425'},
  ag2:{latam:'US$450',eu:'585 €',us:'US$765'},
  ag3:{latam:'US$900',eu:'1.170 €',us:'US$1.530'},
  hogar:{latam:'US$24,99',eu:'32,99 €',us:'US$39,99'},
  auto:{latam:'US$140',eu:'182 €',us:'US$238'},
  google:{latam:'US$100',eu:'130 €',us:'US$170'},
  ads:{latam:'US$120',eu:'156 €',us:'US$204'}
 };
 // enlaces de pago de Hotmart, copiados de la portada actual (CONFIG.pagos)
 var PAGOS={
  ie:{latam:'https://pay.hotmart.com/T108238666H?off=9upsyvk0',eu:'https://pay.hotmart.com/T108238666H?off=dd7fpvhu',us:'https://pay.hotmart.com/T108238666H?off=vu4e42yb'},
  pro:{latam:'https://pay.hotmart.com/W108239070B?off=klj05l7j',eu:'https://pay.hotmart.com/W108239070B?off=z4fsgw5r',us:'https://pay.hotmart.com/W108239070B?off=2tyk0m3e'},
  premium:{latam:'https://pay.hotmart.com/A108239366T?off=sphb5em6',eu:'https://pay.hotmart.com/A108239366T?off=18wqag66',us:'https://pay.hotmart.com/A108239366T?off=5fazkmzw'},
  hogar:{latam:'https://pay.hotmart.com/R108239496M?off=94ohle52',eu:'https://pay.hotmart.com/R108239496M?off=tvatp1ur',us:'https://pay.hotmart.com/R108239496M?off=twqf4i7e'},
  guia:'https://pay.hotmart.com/P108056690W?off=z6t186dy'
 };
 function pagar(r){document.querySelectorAll('[data-pay]').forEach(function(el){var p=PAGOS[el.getAttribute('data-pay')];if(!p)return;var u=typeof p==='string'?p:p[r];if(u)el.href=u})}
 var btns=[].slice.call(document.querySelectorAll('[data-region]'));
 pagar('latam');
 if(!btns.length)return;
 function guess(){try{var s=localStorage.getItem('avej-region');if(s)return s}catch(e){}
  var tz=(Intl.DateTimeFormat().resolvedOptions().timeZone||'');
  if(/^Europe\//.test(tz))return 'eu';
  if(/^America\/(New_York|Chicago|Denver|Los_Angeles|Phoenix|Anchorage|Detroit|Toronto|Vancouver|Edmonton|Winnipeg|Halifax|Regina|St_Johns|Indiana|Kentucky|Boise)/.test(tz))return 'us';
  return 'latam'}
 function set(r){btns.forEach(function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-region')===r))});
  document.querySelectorAll('[data-price]').forEach(function(el){var p=PRECIOS[el.getAttribute('data-price')];if(p)el.textContent=p[r]});
  pagar(r);
  try{localStorage.setItem('avej-region',r)}catch(e){}}
 btns.forEach(function(b){b.addEventListener('click',function(){set(b.getAttribute('data-region'))})});
 set(guess());
})();
