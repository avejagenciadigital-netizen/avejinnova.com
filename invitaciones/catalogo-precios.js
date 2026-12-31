(() => {
 const form=document.querySelector('#quote');if(!form)return;
 // El mercado sale del país del visitante (zona horaria); no se puede cambiar desde la página
 const MERCADO=(()=>{let tz='';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(_){}
  if(/^Europe\/|^Atlantic\/(Canary|Madeira|Azores|Reykjavik|Faroe)|^Arctic\//.test(tz))return 'eu';
  if(/^Canada\/|^America\/(Toronto|Vancouver|Edmonton|Winnipeg|Halifax|St_Johns|Regina|Montreal|Moncton|Whitehorse|Yellowknife|Iqaluit)/.test(tz))return 'ca';
  if(/^(US|Canada)\/|^America\/(New_York|Chicago|Denver|Los_Angeles|Phoenix|Anchorage|Detroit|Boise|Juneau|Sitka|Nome|Menominee|Indiana|Kentucky|North_Dakota|Toronto|Vancouver|Edmonton|Winnipeg|Halifax|St_Johns|Regina|Montreal|Moncton|Whitehorse|Yellowknife|Iqaluit)|^Pacific\/Honolulu/.test(tz))return 'us';
  if(/^Mexico\/|^America\/(Mexico_City|Monterrey|Tijuana|Cancun|Merida|Chihuahua|Ciudad_Juarez|Hermosillo|Mazatlan|Matamoros|Ojinaga|Bahia_Banderas)/.test(tz))return 'mx';
  return 'latam'})();
 const ZONA=MERCADO==='eu'?'eu':MERCADO==='us'||MERCADO==='ca'?'us':'latam';
 const MONEDA_ZONA=ZONA==='eu'?'EUR':'USD';
 const TARIFA_INST={latam:[100,120],eu:[130,156],us:[170,204]}[ZONA];
 const ADDON_PRICE={latam:5,eu:6.5,us:8.5}[ZONA];
 const ADDON_TXT={latam:'US$5',eu:'6,50 €',us:'US$8.50'}[ZONA];
 const tr={
 es:{price:'Precio de tu invitación',from:'Desde',unit:'USD por invitación',instunit:'USD por evento · aforo total',count:'Aforo total (estudiantes e invitados)',custom:'Consultar cotización',inst:'Institucional · pases QR',corporate:'Eventos institucionales / corporativos',sample:'Revisa tu selección y envíala por WhatsApp a nuestro equipo. No se cobra automáticamente.',download:'Descargar mi selección',event:'Evento',design:'Diseño',experience:'Experiencia',date:'Fecha',pending:'Por definir',features:['Música elegida para la celebración','Álbum interactivo y guía de vestimenta','Lista de regalos cuando corresponda']},
 en:{price:'Your invitation price',from:'From',unit:'USD per invitation',instunit:'USD per event · total attendance',count:'Total attendance (students and guests)',custom:'Request a custom quote',inst:'Institutional · QR passes',corporate:'Institutional / corporate events',sample:'Review your selection and send it to our team on WhatsApp. No automatic payments.',download:'Download my selection',event:'Event',design:'Design',experience:'Experience',date:'Date',pending:'To be decided',features:['Music chosen for the celebration','Interactive album and dress guide','Gift list when appropriate']},
 fr:{price:'Prix de votre invitation',from:'À partir de',unit:'USD par invitation',instunit:'USD par événement · effectif total',count:'Effectif total (élèves et invités)',custom:'Demander un devis',inst:'Institutionnel · billets QR',corporate:'Événements institutionnels / entreprise',sample:'Vérifiez votre choix et envoyez-le à notre équipe sur WhatsApp. Aucun paiement automatique.',download:'Télécharger ma sélection',event:'Événement',design:'Modèle',experience:'Expérience',date:'Date',pending:'À définir',features:['Musique choisie pour la célébration','Album interactif et guide vestimentaire','Liste de cadeaux selon l’occasion']}
 };
 const addon={
  es:{title:'Personalización de diseño +'+ADDON_TXT,detail:'Cambia la paleta de colores, las tipografías, el estilo del sobre, el sello o botón de apertura y los detalles decorativos.',included:'Los nombres, la fecha, las fotos y los datos del evento están incluidos en el precio base.',line:'Personalización de diseño',yes:'Sí',no:'No'},
  en:{title:'Design customization +'+ADDON_TXT,detail:'Change the color palette, fonts, envelope style, opening seal or button, and decorative details.',included:'Names, date, photos, and event details are included in the base price.',line:'Design customization',yes:'Yes',no:'No'},
  fr:{title:'Personnalisation du design +'+ADDON_TXT,detail:'Modifiez la palette de couleurs, les polices, le style de l’enveloppe, le sceau ou le bouton d’ouverture et les détails décoratifs.',included:'Les noms, la date, les photos et les informations sur l’événement sont compris dans le prix de base.',line:'Personnalisation du design',yes:'Oui',no:'Non'}
 };
 const getAddon=()=>addon[document.documentElement.lang]||addon.es;
 const addonField=document.createElement('label');addonField.className='quote-addon';addonField.dataset.i18nSkip='';
 const addonCheck=document.createElement('input');addonCheck.type='checkbox';addonCheck.name='customizeTemplate';addonCheck.value='yes';
 const addonCopy=document.createElement('span'),addonTitle=document.createElement('strong'),addonDetail=document.createElement('small'),addonIncluded=document.createElement('small');
 addonCopy.append(addonTitle,addonDetail,addonIncluded);addonField.append(addonCheck,addonCopy);form.elements.design.closest('label').after(addonField);
 const getT=()=>tr[document.documentElement.lang]||tr.es;
 const instCopy={es:{kicker:'Institucional · Promociones y actos de importancia',head:'Una invitación. Toda una generación.',body:'Saludo de rectoría o dirección, programa del evento, pases QR individuales y demostración del control de acceso.',small:'50–250 asistentes',large:'251–500 asistentes',demo:'Probar demo con QR',quote:'Cotizar evento'},en:{kicker:'Institutional · graduating classes and special events',head:'One invitation. A whole generation.',body:'Leadership greeting, event schedule, individual QR passes and a demonstration of access control.',small:'50–250 attendees',large:'251–500 attendees',demo:'Try QR demo',quote:'Request a quote'},fr:{kicker:'Institutionnel · promotions et événements',head:'Une invitation. Toute une génération.',body:'Message de direction, programme, billets QR individuels et démonstration du contrôle d’accès.',small:'50–250 participants',large:'251–500 participants',demo:'Tester la démo QR',quote:'Demander un devis'}};
 function refreshInstitutional(){document.querySelectorAll('.inst-rates strong').forEach((n,i)=>n.textContent=instPrice(TARIFA_INST[i]));const lang=document.documentElement.lang||'es',d=instCopy[lang]||instCopy.es;document.querySelectorAll('[data-inst]').forEach(n=>n.textContent=d[n.dataset.inst]);const a=document.querySelector('#inst-open');if(a)a.href='institucional/?lang='+lang;}
 document.querySelector('#inst-quote')?.addEventListener('click',()=>{form.elements.event.value='Eventos institucionales';form.elements.event.dispatchEvent(new Event('change',{bubbles:true}));});

 const baseList=document.querySelector('.packages article ul'),output=document.querySelector('#quote-result');
 const packageField=form.elements.package.closest('label');
 const countLabel=document.createElement('label');countLabel.dataset.i18nSkip='';countLabel.hidden=true;
 const countTitle=document.createElement('span'),count=document.createElement('input');count.type='number';count.name='aforo';count.min=1;count.max=10000;count.step=1;count.value='50';
 countLabel.append(countTitle,count);packageField.after(countLabel);
 const institutional=()=>['Graduación','Eventos institucionales'].includes(form.elements.event.value);
 const tiers=['Esencial','Personalizada','Ultra Cinematográfica'];
 const markets={
  latam:{currency:'USD',prices:[19.99,29.99,34.99,44.99,49.99,44.99,69.99],offers:['vm0ef0qp','3qpg5gix','wfe8w063','26w4wusk','ls018c5f','l6v3v4ri','e0kv909c']},
  mx:{currency:'MXN',prices:[499,749,899,1199,1299,1099,1799],offers:['yr6ic9js','z49yyqqd','opfrm76v','28iqywb7','8p9nwcta','yt7homzf','g2drpii9']},
  us:{currency:'USD',prices:[49,79,89,119,149,129,199],offers:['acrffv3r','v9obt3a9','foklht7x','p95fxj65','v1xr8jb7','mq5hng5o','4sxdwxl8']},
  ca:{currency:'CAD',prices:[69,109,119,159,199,179,269],offers:['xwm58gea','hagz2c06','zojg0z4i','ahdg8woa','oe80sv2u','wupj13t7','t5d9k9qx']},
  eu:{currency:'EUR',prices:[49,79,89,119,149,129,199],offers:['1uclisvs','zjnkx0w7','4jd7dwps','cjf6x9oc','0857cck5','ffklh63b','yps72yyr']}
 };
 const buyText={
 es:{market:'¿Dónde se celebra el evento?',names:['Latinoamérica (excepto México)','México','Estados Unidos','Canadá','Eurozona'],pay:'Pagar con Hotmart',after:'Pago único. Tras el pago aprobado, recibirás las instrucciones para enviarnos los datos de tu invitación. Hotmart confirma los impuestos aplicables antes de pagar.',pending:'El pago directo para esta selección aún no está habilitado. Solicita el enlace correcto por WhatsApp.',marketOther:'Otro país (cotización)',select:'Selecciona el mercado',region:'Mercado'},
 en:{market:'Where is the event taking place?',names:['Latin America (except Mexico)','Mexico','United States','Canada','Eurozone'],pay:'Pay with Hotmart',after:'One-time payment. After approval, you will receive instructions to submit your invitation details. Hotmart confirms applicable taxes before payment.',pending:'Direct payment for this selection is not enabled yet. Request the correct payment link on WhatsApp.',marketOther:'Other country (quote)',select:'Select market',region:'Market'},
 fr:{market:'Où se déroule votre événement ?',names:['Amérique latine (hors Mexique)','Mexique','États-Unis','Canada','Zone euro'],pay:'Payer sur Hotmart',after:'Paiement unique. Après validation, vous recevrez les instructions pour transmettre les informations de votre invitation. Hotmart confirme les taxes applicables avant le paiement.',pending:'Le paiement direct pour cette sélection n’est pas encore disponible. Demandez le lien correct sur WhatsApp.',marketOther:'Autre pays (devis)',select:'Sélectionnez le marché',region:'Marché'}
 };
 const BT=()=>buyText[document.documentElement.lang]||buyText.es;
 const marketField=document.createElement('label');marketField.dataset.i18nSkip='';const marketLabel=document.createElement('span'),region=document.createElement('select');region.name='market';region.required=true;region.dataset.i18nSkip='';marketField.append(marketLabel,region);form.prepend(marketField);
 ['','latam','mx','us','ca','eu','other'].forEach(k=>{let opt=document.createElement('option');opt.value=k;region.append(opt)});region.value=MERCADO;marketField.hidden=true;
 const instPrice=n=>ZONA==='eu'?n+' €':'US$'+n;
 function updateMarket(){marketLabel.textContent=BT().market;[BT().select,...BT().names,BT().marketOther].forEach((n,i)=>region.options[i].textContent=n)}
 const market=()=>markets[region.value];const currency=()=>institutional()?MONEDA_ZONA:market()?.currency||'USD';
 const offerIndex=()=>{const ev=form.elements.event.value,t=form.elements.package.value;if(t==='Esencial')return ['Boda','Quince años'].includes(ev)?1:0;if(t==='Personalizada')return ev==='Boda'?3:2;if(t==='Ultra Cinematográfica')return ev==='Boda'?6:ev==='Cumpleaños infantil'?5:4;return -1};
 const checkout=()=>{if(institutional()||addonCheck.checked||!market())return null;const i=offerIndex(),code=market().offers[i],product=i<2?'G109085795C':i<4?'O109130842C':'C109138105A';return i>=0&&code?'https://pay.hotmart.com/'+product+'?off='+code:null};
 const basePrice=()=>{if(institutional()){const n=Number(count.value);return Number.isInteger(n)&&n>=50&&n<=500?(n<=250?TARIFA_INST[0]:TARIFA_INST[1]):null}return market()?.prices[offerIndex()]??null};
 const price=()=>{const base=basePrice();return base===null?null:base+(currency()===MONEDA_ZONA&&addonCheck.checked?ADDON_PRICE:0)};
 const format=(v,c=currency())=>new Intl.NumberFormat(document.documentElement.lang||'es',{style:'currency',currency:c,currencyDisplay:'code'}).format(v);
 const summary=document.createElement('div');summary.className='quote-price';summary.dataset.i18nSkip='';
 const value=document.createElement('strong'),title=document.createElement('span'),sub=document.createElement('small');summary.append(title,value,sub);form.querySelector('button[type=submit]').before(summary);
 const displayPrice=(n,T)=>n===null?T.custom:format(n)+(addonCheck.checked&&currency()!==MONEDA_ZONA?' + '+ADDON_TXT:'');
 const addonLine=()=>getAddon().line+': '+(addonCheck.checked?getAddon().yes+' (+'+ADDON_TXT+')':getAddon().no);
 function refresh(){refreshInstitutional();updateMarket();const T=getT(),inst=institutional(),n=price();packageField.hidden=inst;form.elements.package.disabled=inst;countLabel.hidden=!inst;count.disabled=!inst;count.required=inst;countTitle.textContent=T.count;
 const A=getAddon();addonTitle.textContent=A.title;addonDetail.textContent=A.detail;addonIncluded.textContent=A.included;
 const opt=form.elements.event.querySelector('option[value="Eventos institucionales"]');if(opt)opt.textContent=T.corporate;
 if(baseList){baseList.querySelectorAll('[data-extra-feature]').forEach(n=>n.remove());for(const feature of T.features){const l=document.createElement('li');l.dataset.extraFeature='1';l.dataset.i18nSkip='';l.textContent=feature;baseList.append(l)}}
 title.textContent=T.price;value.textContent=displayPrice(n,T);sub.textContent=(inst?T.instunit.replace('USD',MONEDA_ZONA):T.unit.replace('USD',currency()))+(addonCheck.checked?' · '+A.line+' +'+ADDON_TXT:'');document.querySelectorAll('.packages article').forEach((a,i)=>{let badge=a.querySelector('.package-start');if(!badge){badge=document.createElement('p');badge.className='package-start';badge.dataset.i18nSkip='';a.querySelector('h3').after(badge)}badge.textContent=T.from+' '+format(markets[MERCADO].prices[[0,2,5][i]],markets[MERCADO].currency)})}
 function changed(){refresh();output.hidden=true}
 form.addEventListener('change',changed);count.addEventListener('input',changed);
 document.addEventListener('click',e=>{if(e.target.closest('[data-pick],[data-package],#design-pick'))setTimeout(changed,0)});
 document.querySelector('#locale')?.addEventListener('change',()=>setTimeout(changed,0));
 form.addEventListener('submit',()=>{const T=getT(),f=new FormData(form),selectedPrice=price(),inst=institutional(),btn=document.createElement('button'),note=document.createElement('p'),total=document.createElement('p');const extra=document.createElement('p');extra.className='quote-customization';const A=getAddon();extra.textContent=[addonLine(),...(addonCheck.checked?[A.detail]:[]),A.included].join(' ');total.className='quote-total';total.textContent=T.price+': '+displayPrice(selectedPrice,T);note.textContent=checkout()?BT().after:BT().pending;btn.type='button';btn.className='primary';btn.textContent=T.download;
 const labels=[['event',T.event],['design',T.design],['package',T.experience],['date',T.date]],d=labels.map(([id,l])=>l+': '+(id==='package'&&inst?T.inst:(f.get(id)||T.pending)));
 d.push(BT().region+': '+region.options[region.selectedIndex].textContent);if(inst)d.push(T.count+': '+f.get('aforo'));d.push(addonLine());if(addonCheck.checked)d.push(A.detail);d.push(A.included);
 btn.addEventListener('click',()=>{const blob=new Blob(['AVEJ Innova\n'+d.join('\n')+'\n'+T.price+': '+displayPrice(selectedPrice,T)+'\n'+T.sample],{type:'text/plain;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='AVEJ-invitacion-seleccion.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),5000)});const wa=document.createElement('a');wa.className='primary';wa.target='_blank';wa.rel='noopener noreferrer';const wtext={es:['Hola, quiero cotizar una invitación AVEJ Innova.','Enviar solicitud por WhatsApp'],en:['Hello, I would like an AVEJ Innova invitation quote.','Send request via WhatsApp'],fr:['Bonjour, je souhaite un devis AVEJ Innova pour une invitation.','Envoyer la demande par WhatsApp']}[document.documentElement.lang]||['Hola, quiero cotizar una invitación AVEJ Innova.','Enviar solicitud por WhatsApp'];wa.textContent=wtext[1];wa.href='https://wa.me/573138287521?text='+encodeURIComponent([wtext[0],...d,T.price+': '+displayPrice(selectedPrice,T)].join('\n'));output.append(extra,total,note);const pay=checkout();if(pay){const a=document.createElement('a');a.className='primary';a.textContent=BT().pay;a.href=pay;a.target='_blank';a.rel='noopener noreferrer';a.dataset.hotmartCheckout='';output.append(a)}output.append(wa,btn)});
 refresh();
})();
