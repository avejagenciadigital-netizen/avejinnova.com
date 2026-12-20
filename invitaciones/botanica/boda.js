const $=s=>document.querySelector(s);
const date=new Date('2027-03-20T15:00:00-05:00');
const url=new URL(location.href);
const requestedLanguage=url.searchParams.get('lang');
const lang=['es','en','fr'].includes(requestedLanguage)?requestedLanguage:'es';
const dictionary=window.BOTANICA_TRANSLATIONS[lang], t=key=>dictionary[key];
const locale={es:'es-CO',en:'en-US',fr:'fr-FR'}[lang];
const timezone='America/Bogota';
const variant=url.searchParams.get('variante')||url.searchParams.get('variant')||'esencial';
const videoMode={personalizada:'personalizada',personal:'personalizada',cinematografica:'ultra',cinematic:'ultra',ultra:'ultra'}[variant];
const videoConfig=window.BOTANICA_VIDEO||{};
const publicDemo='https://avejinnova.com/invitaciones/botanica/';
function formatDate(options,d=date){return new Intl.DateTimeFormat(locale,{timeZone:timezone,...options}).format(d);}
function dateParts(options){return Object.fromEntries(new Intl.DateTimeFormat(locale,{timeZone:timezone,...options}).formatToParts(date).filter(part=>part.type!=='literal').map(part=>[part.type,part.value]));}
function localize(){
 document.documentElement.lang=lang;
 document.title=t('title');
 $('meta[property="og:title"]').content=t('title');
 $('meta[property="og:description"]').content=t('description');
 $('meta[property="og:image:alt"]').content=t('portrait');
 document.querySelectorAll('[data-i18n]').forEach(el=>{el.textContent=t(el.dataset.i18n);});
 const attributes={openLabel:'aria-label',portrait:'alt',scratchLabel:'aria-label',countdown:'aria-label',venueAlt:'alt',expandPortrait:'aria-label',portraitAlt:'alt',expandFlowers:'aria-label',flowersAlt:'alt',expandTable:'aria-label',tableAlt:'alt',expandHands:'aria-label',handsAlt:'alt',palette:'aria-label',guestExample:'placeholder',closePhoto:'aria-label',largePhoto:'alt'};
 document.querySelectorAll('[data-i18n-attr]').forEach(el=>{
  const key=el.dataset.i18nAttr;
  el.setAttribute(attributes[key],t(key));
 });
 document.querySelectorAll('[data-language]').forEach(select=>{
  select.value=lang;
  select.addEventListener('change',()=>{
   const next=new URL(location.href);
   next.searchParams.set('lang',select.value);
   location.assign(next.href);
  });
 });
 const parts=dateParts({weekday:'long',day:'numeric',month:'long',year:'numeric'});
 $('#date-weekday').textContent=parts.weekday.toLocaleUpperCase(locale);
 $('#date-day').textContent=parts.day;
 $('#date-month').textContent=parts.month.toLocaleUpperCase(locale)+' · '+parts.year;
 $('#hero-date').textContent=formatDate({dateStyle:'long'}).toLocaleUpperCase(locale);
 document.querySelectorAll('.timeline time').forEach(el=>{
  const time=el.textContent;
  el.dateTime=time;
  el.textContent=formatDate({hour:'numeric',minute:'2-digit',hourCycle:lang==='en'?'h12':'h23'},new Date('2027-03-20T'+time+':00-05:00'));
 });
 const calendarLink=new URL('https://calendar.google.com/calendar/render');
 calendarLink.search=new URLSearchParams({action:'TEMPLATE',text:'['+t('demo')+'] '+t('event'),dates:'20270320T200000Z/20270321T030000Z',details:t('eventDesc'),ctz:timezone,hl:lang});
 $('#google-calendar').href=calendarLink.href;
 $('#share').hidden=lang!=='es';
 const mapLink=new URL($('.venue a').href);
 mapLink.searchParams.set('hl',lang);
 $('.venue a').href=mapLink.href;
}
localize();
function configureVideo(){
 const media=videoMode&&videoConfig[videoMode];
 if(!media||typeof media.src!=='string'||!media.src.trim())return;
 const raw=media.src.trim();
 let source;
 try{source=new URL(raw,location.href);}catch{return;}
 const prefix=new URL('./video/',location.href).pathname;
 const sharedPrefix=new URL('../media/',location.href).pathname;
 const safeLocal=source.origin===location.origin&&(source.pathname.startsWith(prefix)||source.pathname.startsWith(sharedPrefix));
 if(!safeLocal&&(source.protocol!=='https:'||!/^https:\/\//i.test(raw)))return;
 const section=$('#demo-video'), player=section.querySelector('video');
 const heading=media.titles?.[lang]||t(videoMode==='ultra'?'videoUltra':'videoPersonal');
 $('#demo-video-title').textContent=heading;
 // Ignore files that cannot be loaded; no empty player for missing media.
 player.addEventListener('loadedmetadata',()=>{section.hidden=false;},{once:true});
 player.addEventListener('error',()=>{section.hidden=true;});
 player.src=source.href;
 player.load();
}
configureVideo();
function preparePortrait(){const hero=$('#invitation .hero'),stage=$('.envelope-scene'),card=$('.matching-portrait'); card.replaceChildren();const clone=hero.cloneNode(true);clone.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'));clone.querySelectorAll('a').forEach(a=>a.removeAttribute('href'));card.append(clone);const r=hero.getBoundingClientRect(),st=stage.getBoundingClientRect(),sc=Math.min(st.width*.72/r.width,st.height*.52/r.height);card.style.setProperty('--card-width',r.width+'px');card.style.setProperty('--card-height',r.height+'px');card.style.setProperty('--card-left',(r.left-st.left)+'px');card.style.setProperty('--card-top',(r.top-st.top)+'px');card.style.setProperty('--start-scale',sc);const center=r.top+r.height/2;card.style.setProperty('--start-y',(st.top+st.height*.59-center)+'px');card.style.setProperty('--rise-y',(st.top+st.height*.31-center)+'px');card.style.setProperty('--lift-y',(st.top+st.height*.26-center)+'px');card.style.setProperty('--land-w',st.width*.79+'px');card.style.setProperty('--land-h',st.height*.33+'px');card.style.setProperty('--land-left',st.width*.105+'px');card.style.setProperty('--land-top',st.height*.326+'px');card.style.setProperty('--land-rise',st.height*.065+'px');card.style.setProperty('--land-font',Math.max(26,st.width*.084)+'px');card.style.setProperty('--hero-font',getComputedStyle(hero.querySelector('h1')).fontSize);}let revealing=false;
function show(animate){
 if(revealing)return;revealing=true;
 const stage=$('#demo-video'),player=stage.querySelector('video');
 const hasFilm=()=>videoMode&&player.getAttribute('src')&&!player.error;
 $('#invitation').hidden=false;
 if(hasFilm()){stage.hidden=false;stage.classList.add('opening-film');player.dataset.awaitingReveal='true';}
 const begin=()=>{
   $('#opening').hidden=true;document.body.style.overflow='';window.scrollTo(0,0);initScratch();tick();
   if(hasFilm()&&!stage.hidden){
     stage.scrollIntoView({behavior:'instant',block:'start'});
     // Start only after the envelope has fully revealed the invitation.
     // Never start hidden or seek back to zero after playback.
     delete player.dataset.awaitingReveal;
     player.play()?.catch(()=>{player.focus({preventScroll:true});});
   }
 };
 if(animate){preparePortrait();$('#opening').classList.add('revealing');setTimeout(begin,matchMedia('(prefers-reduced-motion: reduce)').matches?0:3100)}else begin()
};
document.body.style.overflow='hidden';$('#open').onclick=()=>show(true);$('#skip').onclick=()=>show(false);$('#again').onclick=()=>{delete $('#demo-video video').dataset.awaitingReveal;$('#demo-video video').pause();$('#demo-video video').currentTime=0;revealing=false;$('#invitation').hidden=true;$('#opening').hidden=false;$('#opening').classList.remove('revealing');document.body.style.overflow='hidden';window.scrollTo(0,0);$('#open').focus()};
function tick(){let s=Math.max(0,Math.floor((date-Date.now())/1000));$('#count').innerHTML=[[Math.floor(s/86400),t('days')],[Math.floor(s/3600)%24,t('hours')],[Math.floor(s/60)%60,t('min')],[s%60,t('sec')]].map(([n,l])=>`<div><b>${String(n).padStart(2,'0')}</b><span>${l}</span></div>`).join('')};setInterval(tick,1000);
let drawing=false,previous=null,moves=0,ready=false;const canvas=$('#scratch'),ctx=canvas.getContext('2d');function initScratch(){if(ready)return;ready=true;const rect=canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(rect.width*dpr);canvas.height=Math.round(rect.height*dpr);const w=canvas.width,h=canvas.height,g=ctx.createLinearGradient(0,0,w,h);g.addColorStop(0,'#c6a36b');g.addColorStop(.28,'#e9d8a9');g.addColorStop(.55,'#ac854c');g.addColorStop(.85,'#e9d8a9');g.addColorStop(1,'#b98e56');ctx.fillStyle=g;ctx.fillRect(0,0,w,h);ctx.strokeStyle='#fff2b6';ctx.lineWidth=2*dpr;ctx.strokeRect(10*dpr,10*dpr,w-20*dpr,h-20*dpr);ctx.fillStyle='#4a432c';ctx.textAlign='center';ctx.font=`italic ${25*dpr}px Georgia`;ctx.fillText(t('scratch'),w/2,h/2-3*dpr);ctx.font=`${11*dpr}px Georgia`;ctx.fillText(t('dateLabel'),w/2,h/2+27*dpr);};function clearDate(){$('.scratch').classList.add('done');$('#reveal').textContent=t('revealed');$('#reveal').disabled=true;};$('#reveal').onclick=clearDate;function point(e){const r=canvas.getBoundingClientRect();return [(e.clientX-r.left)*canvas.width/r.width,(e.clientY-r.top)*canvas.height/r.height]};function draw(e){if(!drawing)return;const p=point(e);ctx.globalCompositeOperation='destination-out';ctx.strokeStyle='#000';ctx.lineWidth=canvas.width*.15;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(...(previous||p));ctx.lineTo(p[0]+.1,p[1]+.1);ctx.stroke();previous=p;if(++moves%20===0){const data=ctx.getImageData(0,0,canvas.width,canvas.height).data;let clear=0,total=0;for(let i=3;i<data.length;i+=64){total++;if(data[i]<20)clear++}if(clear/total>.42)clearDate()}}canvas.addEventListener('pointerdown',e=>{drawing=true;previous=null;canvas.setPointerCapture(e.pointerId);draw(e)});canvas.addEventListener('pointermove',draw);canvas.addEventListener('pointerup',()=>{drawing=false;previous=null});canvas.addEventListener('pointercancel',()=>{drawing=false;previous=null});
$('#calendar').onclick=()=>{const stamp=new Date().toISOString().replace(/[-:]|\.\d{3}/g,'');const file=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//AVEJ//Demo//'+lang.toUpperCase(),'BEGIN:VEVENT','UID:olivia-daniel-demo@avejinnova.com','DTSTAMP:'+stamp,'DTSTART:20270320T200000Z','DTEND:20270321T030000Z','SUMMARY:['+t('demo')+'] '+t('event'),'DESCRIPTION:'+t('eventDesc'),'END:VEVENT','END:VCALENDAR'].join('\r\n');const url=URL.createObjectURL(new Blob([file],{type:'text/calendar;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='Olivia-Daniel-demo-'+lang+'.ics';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)};document.querySelectorAll('[data-image]').forEach(b=>b.onclick=()=>{$('#large-image').src='assets/'+b.dataset.image;$('#lightbox').showModal()});$('#close-image').onclick=()=>$('#lightbox').close();$('#rsvp').onsubmit=e=>{e.preventDefault();const d=new FormData(e.currentTarget);$('#result').hidden=false;$('#result').textContent=t('ready');const text=`[${t('demo')}] ${t('event')} · ${t('replyLabel')}\n${t('name')}: ${d.get('name')}\n${t('response')}: ${t(d.get('response')==='decline'?'decline':'accept')}\n${t('guests')}: ${d.get('guests')}\n${t('testMessage')}`;window.open('https://wa.me/?text='+encodeURIComponent(text),'_blank','noopener,noreferrer')};

$('#share').onclick=()=>{window.open('https://wa.me/?text='+encodeURIComponent(t('shareMessage')+' '+publicDemo),'_blank','noopener,noreferrer')};
