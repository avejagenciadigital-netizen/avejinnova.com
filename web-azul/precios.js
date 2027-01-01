(function(){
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
  ads:{latam:'US$120',eu:'156 €',us:'US$204'},
  // LatAm base; Europa +30 % en euros; USA y Canada +70 % (misma regla de /servicios)
  red1:{latam:'US$180',eu:'234 €',us:'US$306'},
  red2:{latam:'US$300',eu:'390 €',us:'US$510'},
  red3:{latam:'US$700',eu:'910 €',us:'US$1.190'},
  mb1:{latam:'US$50',eu:'65 €',us:'US$85'},
  mb2:{latam:'US$30',eu:'39 €',us:'US$51'},
  mbm:{latam:'US$220',eu:'286 €',us:'US$374'},
  tour:{latam:'US$19,99',eu:'25,99 €',us:'US$33,99'},
  inst1:{latam:'US$100',eu:'130 €',us:'US$170'},
  inst2:{latam:'US$120',eu:'156 €',us:'US$204'}
 };
 // desde el 1 de enero de 2027, 00:00 de Bogota: diseno de locales y casa, +70 % sobre diciembre
 if(Date.now()>=Date.UTC(2027,0,1,5)){
  var ENERO={ie:{latam:'US$21,99',eu:'26,99 €',us:'US$33,99'},pro:{latam:'US$42,49',eu:'55,99 €',us:'US$67,99'},premium:{latam:'US$77,99',eu:'101,99 €',us:'US$118,99'},hogar:{latam:'US$42,49',eu:'55,99 €',us:'US$67,99'}};
  for(var k in ENERO)PRECIOS[k]=ENERO[k];
  document.querySelectorAll('[data-enero]').forEach(function(el){el.textContent=el.getAttribute('data-enero')});
  document.querySelectorAll('[data-wa-enero]').forEach(function(el){el.setAttribute('data-wa',el.getAttribute('data-wa-enero'))});
 }
 // enlaces de pago de Hotmart, copiados de la portada actual (CONFIG.pagos)
 var PAGOS={
  ie:{latam:'https://pay.hotmart.com/T108238666H?off=9upsyvk0',eu:'https://pay.hotmart.com/T108238666H?off=dd7fpvhu',us:'https://pay.hotmart.com/T108238666H?off=vu4e42yb'},
  pro:{latam:'https://pay.hotmart.com/W108239070B?off=klj05l7j',eu:'https://pay.hotmart.com/W108239070B?off=z4fsgw5r',us:'https://pay.hotmart.com/W108239070B?off=2tyk0m3e'},
  premium:{latam:'https://pay.hotmart.com/A108239366T?off=sphb5em6',eu:'https://pay.hotmart.com/A108239366T?off=18wqag66',us:'https://pay.hotmart.com/A108239366T?off=5fazkmzw'},
  hogar:{latam:'https://pay.hotmart.com/R108239496M?off=94ohle52',eu:'https://pay.hotmart.com/R108239496M?off=tvatp1ur',us:'https://pay.hotmart.com/R108239496M?off=twqf4i7e'}
 };
 function pagar(r){document.querySelectorAll('[data-pay]').forEach(function(el){var p=PAGOS[el.getAttribute('data-pay')];if(!p)return;var u=p[r];if(u)el.href=u})}
 // region segun el pais del visitante (zona horaria); no se puede cambiar desde la pagina
 function region(){var tz='';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){}
  if(/^Europe\/|^Atlantic\/(Canary|Madeira|Azores|Reykjavik|Faroe)|^Arctic\//.test(tz))return 'eu';
  if(/^(US|Canada)\/|^America\/(New_York|Chicago|Denver|Los_Angeles|Phoenix|Anchorage|Detroit|Boise|Juneau|Sitka|Nome|Menominee|Indiana|Kentucky|North_Dakota|Toronto|Vancouver|Edmonton|Winnipeg|Halifax|St_Johns|Regina|Montreal|Moncton|Whitehorse|Yellowknife|Iqaluit)|^Pacific\/Honolulu/.test(tz))return 'us';
  return 'latam'}
 var R=region();
 document.querySelectorAll('[data-price]').forEach(function(el){var p=PRECIOS[el.getAttribute('data-price')];if(p)el.textContent=p[R]});
 pagar(R);
})();
