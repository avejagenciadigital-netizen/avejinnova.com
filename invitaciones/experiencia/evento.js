const data={
 'emma-aventura':{tone:'stars',name:'Emma',mark:'8',type:'Cumpleaños cinematográfico',tag:'El portal de los ocho años',date:'2027-01-22',time:'16:00',venue:'Bosque de Chapultepec, Ciudad de México',timeZone:'America/Mexico_City',offset:'-06:00',welcome:'La aventura empieza contigo',copy:'Emma encontró un cofre, cruzó un portal y descubrió un mundo mágico. Ahora te toca acompañarla en la celebración de sus ocho años.',schedule:[['16:00','Bienvenida de exploradores'],['16:30','Aventura y juegos'],['18:00','Pastel y despedida']],palette:['#38204e','#21102d','#fff3e4','#bb94e2','#e0b977','#180e22']},
 quince:{tone:'stars',name:'Valentina',mark:'XV',type:'Mis quince años',tag:'Una noche para recordar',date:'2027-05-15',time:'18:00',venue:'Teatro Mayor Julio Mario Santo Domingo, Bogotá',welcome:'La noche de mis sueños',copy:'Quiero compartir contigo un momento que guardaré para siempre.',schedule:[['18:00','Bienvenida'],['19:00','Vals y brindis'],['20:00','Cena y celebración']],palette:['#34234c','#211830','#fff2e8','#c293d9','#f2d7aa','#171122']},
 graduacion:{tone:'editorial',name:'Alejandro',mark:'’27',type:'Graduación',tag:'El comienzo de una etapa',date:'2027-06-26',time:'16:00',venue:'Biblioteca Pública Virgilio Barco, Bogotá',welcome:'Celebremos este logro',copy:'Este camino no lo recorrí solo. Me encantaría celebrar contigo lo que viene.',schedule:[['16:00','Llegada y registro'],['17:00','Ceremonia'],['18:30','Fotos y recepción']],palette:['#425146','#f6f0e3','#22362b','#8d9978','#e4d3ac','#26332c']},
 'cumple-adulto':{tone:'deco',name:'Camila',mark:'30',type:'Cumpleaños',tag:'Treinta vueltas y contando',date:'2027-07-17',time:'19:00',venue:'Museo de Arte Moderno de Bogotá',welcome:'Brindemos por lo vivido',copy:'Un encuentro, una buena conversación y todas las ganas de celebrar.',schedule:[['19:00','Nos encontramos'],['20:00','Brindis'],['21:00','Música y celebración']],palette:['#692f31','#301a21','#fff0d9','#bd7466','#f6d3a2','#25151b']},
 'cumple-infantil':{tone:'party',name:'Luna',mark:'8',type:'Cumpleaños infantil',tag:'Un día para jugar',date:'2027-08-07',time:'15:00',venue:'Parque de los Novios, Bogotá',welcome:'¡Ven a mi fiesta!',copy:'Vamos a jugar, reírnos y celebrar juntos mis ocho años.',schedule:[['15:00','Llegada a la fiesta'],['15:45','Juegos'],['17:00','Torta y despedida']],palette:['#895053','#fff4e3','#603040','#e99889','#ffe0ae','#78464c']},
 'cumple-tematico':{tone:'stars',name:'Nico',mark:'✦',type:'Misión espacial',tag:'Una aventura fuera de órbita',date:'2027-08-21',time:'16:00',venue:'Planetario de Bogotá',welcome:'La cuenta regresiva empezó',copy:'Reúne a tu tripulación. Despegamos para celebrar el cumpleaños de Nico.',schedule:[['16:00','Llegada de tripulantes'],['16:40','Misión espacial'],['18:00','Torta de la galaxia']],palette:['#22375c','#131f36','#ecf4ff','#76a8da','#e4caaa','#0e192a']},
 'baby-shower':{tone:'pearl',name:'Emilia',mark:'E',type:'Baby shower',tag:'Un amor que está por llegar',date:'2027-09-04',time:'15:00',venue:'Jardín Botánico de Bogotá',welcome:'Esperando a Emilia',copy:'Queremos compartir la alegría de esta nueva vida con quienes queremos.',schedule:[['15:00','Bienvenida'],['16:00','Juegos y recuerdos'],['17:00','Una merienda juntos']],palette:['#5c6375','#f7eef4','#503e55','#aa84a3','#f5debe','#414658']},
 bautizo:{tone:'garden',name:'Elisa',mark:'E',type:'Bautizo',tag:'Un nuevo comienzo',date:'2027-09-18',time:'11:00',venue:'Catedral Primada de Colombia, Bogotá',welcome:'Una bendición en familia',copy:'Acompáñanos en este día especial de amor, fe y gratitud.',schedule:[['11:00','Ceremonia'],['12:00','Fotografías'],['13:00','Encuentro familiar']],palette:['#465a45','#fbf5e4','#324834','#829267','#efdbad','#28382d']},
 comunion:{tone:'pearl',name:'Martín',mark:'M',type:'Primera comunión',tag:'Un día de fe y alegría',date:'2027-10-02',time:'11:00',venue:'Iglesia de San Francisco, Bogotá',welcome:'Celebremos juntos',copy:'Mi familia y yo queremos compartir contigo este momento tan especial.',schedule:[['11:00','Ceremonia'],['12:00','Fotografías'],['13:00','Celebración familiar']],palette:['#3f5570','#f6f1e4','#253d55','#7893ad','#ebd9b1','#293b4e']}
};
const $=s=>document.querySelector(s);
const params=new URLSearchParams(location.search);
const request=params.get('tipo')||document.documentElement.dataset.event||'quince';
const lang=Object.hasOwn(langs,params.get('lang'))?params.get('lang'):'es',t=langs[lang];
const locale={es:'es-CO',en:'en-US',fr:'fr-FR'}[lang];
document.documentElement.lang=lang;
document.querySelectorAll('[data-i]').forEach(n=>{n.textContent=t[n.dataset.i]});
document.querySelectorAll('[data-language]').forEach(n=>{n.innerHTML='<label>'+t.langLabel+' <select aria-label="'+t.langLabel+'"><option value="es">ES</option><option value="en">EN</option><option value="fr">FR</option></select></label>';const sel=n.querySelector('select');sel.value=lang;sel.addEventListener('change',()=>{const url=new URL(location.href);url.searchParams.set('lang',sel.value);location.assign(url.href)})});
const key=Object.hasOwn(data,request)?request:'quince';
const event=data[key],tr=translations[lang]?.[key],isEmma=key==='emma-aventura';
const eventZone=event.timeZone||'America/Bogota';
const eventTimeLabel=isEmma?({es:'Hora de Ciudad de México',en:'Mexico City time',fr:'Heure de Mexico'})[lang]:t.colTime;
const eventDateTime=clock=>new Date(date+'T'+clock+':00'+(event.offset||'-05:00'));
const {tone,date,time,venue,palette}=event;
const babyMarina=key==='baby-shower'&&params.get('variante')==='personalizada'&&!!window.AVEJ_EVENT_VIDEOS?.[key]?.personalizada;
const name=babyMarina?'Marina':event.name,mark=babyMarina?'M':event.mark;
const [type,tag,baseWelcome,copy]=tr||[event.type,event.tag,event.welcome,event.copy];
const welcome=babyMarina?baseWelcome.replace('Emilia','Marina'):baseWelcome;
const schedule=event.schedule.map(([h,label],i)=>[h,tr?.[5][i]||label]);
['bg','paper','ink','accent','foil','dark'].forEach((n,i)=>document.documentElement.style.setProperty('--'+n,palette[i]));
document.body.classList.add('theme-'+tone,'cerrado');
document.body.dataset.event=key;
const visual=i=>'arte/'+key+'-'+i+'.webp';
document.documentElement.style.setProperty('--cover-art','url("'+visual(0)+'")');
document.title=type+' · '+name+' · AVEJ';
for(const [id,label] of [['entrada','envelope'],['sello','open'],['reloj','count'],['event-video','video'],['paleta','palette']]){$('#'+id).setAttribute('aria-label',t[label])}
$('#asistencia input[name=nombre]').placeholder=t.placeholder;
const motifs={
 deco:'<path d="M19 48L180 16L341 48V552L180 584L19 552Z M28 54L180 25L332 54V546L180 575L28 546Z M37 61L180 34L323 61V539L180 566L37 539Z"/><path class="accent" d="M19 48L180 85L341 48 M19 552L180 515L341 552"/>',
 editorial:'<path d="M25 77H335 M25 524H335 M26 93H99 M261 507H334"/><text stroke="none" fill="var(--accent)" x="25" y="58" font-size="13" font-family="monospace">2027</text>',
 garden:'<path d="M22 125Q33 39 117 18M33 78Q62 39 83 39M41 52Q38 24 57 18M55 46Q52 23 74 15M39 61Q18 44 30 24 M338 475Q327 561 243 582M327 523Q298 562 277 562M319 548Q322 576 303 582M305 554Q308 577 286 585M321 539Q342 556 330 576"/><rect x="14" y="12" width="332" height="576" rx="157" opacity=".63"/>',
 pearl:'<rect x="15" y="14" width="330" height="571" rx="150"/><rect x="23" y="23" width="314" height="552" rx="145"/><path d="M180 64q-46 -26 -37 11q14 25 37-11q46-26 37 11q-14 25-37-11m0 0l-17 45m17-45l17 45"/>',
 party:'<path d="M23 110Q17 33 61 50Q105 72 77 104Q54 116 23 110Z M302 481Q348 489 338 538Q326 570 297 550Q272 538 302 481Z M29 495l25 20m-5-33l-20 35 M305 110l23-20m-3 30l-12-38" stroke-width="3"/><circle cx="107" cy="36" r="7"/><circle cx="291" cy="60" r="11"/><circle cx="74" cy="559" r="7"/><circle cx="230" cy="566" r="5"/>',
 stars:'<path d="M180 15L342 105V495L180 585L18 495V105Z M180 26L332 112V488L180 574L28 488V112Z"/>'+[[56,111],[308,111],[173,87],[71,501],[285,480],[180,540],[48,190],[310,203]].map(([x,y],i)=>'<path class="accent" d="M'+(x-7)+' '+y+'h14m-7 -7v14"/><circle cx="'+(x+12)+'" cy="'+(y+12)+'" r="'+(i%2?1:2)+'"/>').join('')
};
const dateObj=eventDateTime(time);
const formatDate=opts=>new Intl.DateTimeFormat(locale,{timeZone:eventZone,...opts}).format(dateObj);
const fecha=formatDate({day:'numeric',month:'long',year:'numeric'});
function art(head='h1'){return '<div class="card-art has-art"><img class="cover-visual" alt="" aria-hidden="true" fetchpriority="high" src="'+visual(0)+'"><svg class="ornament" aria-hidden="true" viewBox="0 0 360 600" preserveAspectRatio="none">'+motifs[tone]+'</svg><div class="cover-copy"><p class="eyebrow">'+type+'</p><span class="monogram">'+mark+'</span><'+head+'>'+name+'</'+head+'><p class="cover-sub">'+tag+'</p><span class="cover-date">'+fecha+'</span></div><span class="cue">'+t.scroll+'</span></div>'}
$('#portada').innerHTML=art();
$('#tarjeta-vuelo').innerHTML=art();
$('#sello').textContent=mark; $('#sello-titulo').textContent=type+' · '+name;
$('#bienvenida').textContent=welcome; $('#mensaje').textContent=copy;
$('#fecha').textContent=fecha; $('#hora').textContent=formatDate({hour:'numeric',minute:'2-digit'})+' · '+eventTimeLabel;
$('#lugar').textContent=venue.split(',')[0];
$('#programa').innerHTML=schedule.map(([t,s])=>'<li><time>'+new Intl.DateTimeFormat(locale,{hour:'numeric',minute:'2-digit',timeZone:eventZone}).format(eventDateTime(t))+'</time><span>'+s+'</span></li>').join('');
$('#maps').href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(venue);
const stamp=d=>d.toISOString().replace(/[-:]|\.\d{3}/g,'');
const end=new Date(dateObj.getTime()+4*3600000);
const summary='[DEMO] '+type+' · '+name;
const p=new URLSearchParams({action:'TEMPLATE',text:summary,dates:stamp(dateObj)+'/'+stamp(end),details:t.calendar,location:venue,ctz:eventZone});
$('#google').href='https://calendar.google.com/calendar/render?'+p;
const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//AVEJ//Invitaciones//ES','BEGIN:VEVENT','UID:'+key+'-'+date+'@avejinnova.com','DTSTAMP:'+stamp(new Date()),'DTSTART:'+stamp(dateObj),'DTEND:'+stamp(end),'SUMMARY:'+summary,'LOCATION:'+venue.replaceAll(',','\\,'),'DESCRIPTION:'+t.calendar,'END:VEVENT','END:VCALENDAR',''].join('\r\n');
$('#ics').href=URL.createObjectURL(new Blob([ics],{type:'text/calendar;charset=utf-8'}));
$('#wa').href='https://wa.me/?text='+encodeURIComponent(t.wa+' '+type+' · '+name+' · '+fecha+'.');
const video=$('#event-video');
const variant=params.get('variante')||(isEmma?'ultra':'esencial');
const cinematic=variant==='ultra';
const media=window.AVEJ_EVENT_VIDEOS?.[key]?.[variant];
const mediaLabels={es:{personalizada:'Muestra de saludo ficticio con IA · audio original en español',ultra:'Muestra de película cinematográfica con IA · audio original en español',ecografia:'Muestra de ecografía ficticia · narración original en español'},en:{personalizada:'AI sample greeting · original Spanish audio',ultra:'AI cinematic sample · original Spanish audio',ecografia:'Fictional ultrasound sample · Spanish narration'},fr:{personalizada:'Exemple de message par IA · audio original espagnol',ultra:'Exemple de film IA · audio original espagnol',ecografia:'Échographie fictive · narration espagnole'}};
if(media){event.video='../media/'+media;$('#video-kind').textContent=mediaLabels[lang]?.[variant]||''}
if(event.video&&(/^https:\/\//.test(event.video)||/^\.\.\/media\/[A-Za-z0-9_.-]+\.mp4$/i.test(event.video))){video.src=event.video;$('#con-video').hidden=false;video.addEventListener('error',()=>{$('#con-video').hidden=true});}
if(cinematic&&media&&!isEmma){
 video.poster=visual(0);video.preload='metadata';video.width=360;video.height=640;
 const films={quince:{es:'El sueño de una vida',en:'The dream of a lifetime',fr:'Le rêve de toute une vie'},'baby-shower':{es:'Antes de conocerte',en:'Before we met you',fr:'Avant de te rencontrer'}};
 const title=films[key]?.[lang];
 if(title){video.setAttribute('aria-label',title);$('#video-kind').textContent=title;}
}
if(isEmma&&media){
 video.poster=visual(3);
 video.preload='metadata';
 video.width=480;video.height=854;
 const filmLabel=({es:'Película original de Emma · 30 segundos',en:'Emma’s original film · 30 seconds',fr:'Film original d’Emma · 30 secondes'})[lang];
 video.setAttribute('aria-label',filmLabel);
 $('#video-kind').textContent=filmLabel;
}
function tick(){const z=Math.max(0,Math.floor((dateObj-Date.now())/1000));$('#reloj').innerHTML=[[Math.floor(z/86400),t.units[0]],[Math.floor(z/3600)%24,t.units[1]],[Math.floor(z/60)%60,t.units[2]],[z%60,t.units[3]]].map(([v,l])=>'<div><b>'+v+'</b>'+l+'</div>').join('')}
tick();setInterval(tick,1000);
$('#asistencia').addEventListener('submit',ev=>{
 ev.preventDefault();const f=new FormData(ev.currentTarget),res=$('#resultado');
 const n=String(f.get('nombre')).trim();if(!n){ev.currentTarget.querySelector('input[name=nombre]').focus();return}
 const yes=f.get('respuesta')==='yes',companions=yes?f.get('acompanantes'):'0';
 const msg=t.hello+' '+type+' · '+name+'.\n'+t.guestName+': '+n+'\n'+t.rsvp+': '+(yes?t.yes:t.no)+'\n'+t.companions+': '+companions+'\n'+t.calendar;
 const url='https://wa.me/?text='+encodeURIComponent(msg);
 res.hidden=false;res.replaceChildren(document.createTextNode(t.waReady+' '));
 const fallback=document.createElement('a');fallback.href=url;fallback.target='_blank';fallback.rel='noopener';fallback.textContent=t.openWa;res.append(fallback);
 window.open(url,'_blank','noopener');
});
const dress={'emma-aventura':'Ropa cómoda para explorar. Puedes sumar un detalle lila, morado o dorado.',quince:'Gala. Prendas elegantes en tonos suaves de la colección.',graduacion:'Formal. Tonos neutros o un acento de verde.', 'cumple-adulto':'Cóctel. Tonos ricos con un toque dorado.', 'cumple-infantil':'Casual y cómodo. Usa tu color favorito.', 'cumple-tematico':'Trae un detalle espacial o una prenda azul.', 'baby-shower':'Casual elegante. Tonos pastel, crema o lila.', bautizo:'Elegante de día. Tonos claros o verde suave.',comunion:'Formal de día. Marfil, azul suave o neutros.'};
$('#vestimenta').textContent=tr?.[4]||dress[key];
const colors=[palette[1],palette[2],palette[3],palette[4]];
$('#paleta').innerHTML=colors.map(c=>'<span style="--tono:'+c+'" aria-label="'+c+'"></span>').join('');
const galleryLabels=isEmma?({es:['Emma','El lobo guardián','El cristal mágico'],en:['Emma','The guardian wolf','The magic crystal'],fr:['Emma','Le loup gardien','Le cristal magique']})[lang]:t.artPhoto;
function artwork(i,large=false){return '<img width="450" height="350" '+(large?'':'loading="lazy" ')+'decoding="async" src="'+visual(i)+'" alt="'+galleryLabels[i]+'">'}
$('#galeria').innerHTML=galleryLabels.map((s,i)=>'<button type="button" data-art="'+i+'">'+artwork(i)+'<span>'+s+'</span></button>').join('');
$('#galeria').addEventListener('click',e=>{const b=e.target.closest('[data-art]');if(!b)return;$('#obra').innerHTML=artwork(Number(b.dataset.art),true);$('#detalle-galeria').showModal()});
$('#cerrar-obra').addEventListener('click',()=>$('#detalle-galeria').close());
const raspa=$('#raspa'),lab=$('#revelar');let ctx,drawing=false,last=null,moves=0,clear=false;
function spray(){if(clear)return;const box=raspa.getBoundingClientRect(),dpr=Math.min(2,devicePixelRatio||1);raspa.width=Math.round(box.width*dpr);raspa.height=Math.round(box.height*dpr);ctx=raspa.getContext('2d');if(!ctx)return;const {width:w,height:h}=raspa;const g=ctx.createLinearGradient(0,0,w,h);g.addColorStop(0,'#a67942');g.addColorStop(.33,'#f6dfa7');g.addColorStop(.6,'#bf9561');g.addColorStop(1,'#f0d4a3');ctx.fillStyle=g;ctx.fillRect(0,0,w,h);ctx.strokeStyle='#ffefc8';ctx.lineWidth=1.4*dpr;ctx.strokeRect(8*dpr,8*dpr,w-16*dpr,h-16*dpr);ctx.fillStyle='#3c2f26';ctx.textAlign='center';ctx.font='italic '+(25*dpr)+'px Georgia';ctx.fillText(t.scratch,w/2,h/2-4*dpr);ctx.font='600 '+(11*dpr)+'px sans-serif';ctx.fillText(t.eventDate,w/2,h/2+22*dpr)}
function clearDate(){clear=true;raspa.classList.add('raspado');lab.textContent=t.dateRevealed;lab.disabled=true}
lab.addEventListener('click',clearDate);
function draw(e){if(!drawing||!ctx||clear)return;const r=raspa.getBoundingClientRect(),p=[(e.clientX-r.left)*raspa.width/r.width,(e.clientY-r.top)*raspa.height/r.height];ctx.globalCompositeOperation='destination-out';ctx.lineWidth=raspa.width*.13;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(...(last||p));ctx.lineTo(p[0]+.1,p[1]+.1);ctx.stroke();last=p;if(++moves%15===0){const alpha=ctx.getImageData(0,0,raspa.width,raspa.height).data;let n=0,k=0;for(let j=3;j<alpha.length;j+=64){k++;if(alpha[j]<20)n++}if(n/k>.45)clearDate()}}
raspa.addEventListener('pointerdown',e=>{drawing=true;last=null;raspa.setPointerCapture(e.pointerId);draw(e)});raspa.addEventListener('pointermove',draw);['pointerup','pointercancel'].forEach(ev=>raspa.addEventListener(ev,()=>{drawing=false;last=null}));spray();

let open=false;
const filmStage=$('#con-video');
function hasFilm(){return !!video.getAttribute('src')&&!filmStage.hidden;}
function finish(){
 $('#entrada').hidden=true;$('#entrada').classList.remove('abriendo','en-transicion');document.body.classList.remove('cerrado');$('#site').inert=false;
 $('#portada').setAttribute('tabindex','-1');
 if(hasFilm()){
   filmStage.scrollIntoView({behavior:'instant',block:'start'});
   if(video.currentTime>0)video.currentTime=0;
   video.focus({preventScroll:true});
 }else $('#portada').focus({preventScroll:true});
}
$('#site').inert=true;
function start(animate){if(open)return;open=true;window.scrollTo({top:0,behavior:'instant'});
 if(hasFilm()){
   filmStage.classList.add('emma-film');
   if(filmStage.previousElementSibling!==$('#portada'))$('#portada').after(filmStage);
   video.play()?.catch(()=>{}); // Same trusted click; native controls remain available if blocked.
 }
 if(!animate||matchMedia('(prefers-reduced-motion: reduce)').matches||!Element.prototype.animate){finish();return}
 $('#entrada').classList.add('abriendo');
 setTimeout(()=>{
   const target=$('#portada').getBoundingClientRect(),original=$('#tarjeta-vuelo').getBoundingClientRect(),flying=document.createElement('div');
   flying.className='tarjeta-animada';flying.innerHTML=art();Object.assign(flying.style,{left:target.left+'px',top:target.top+'px',width:target.width+'px',height:target.height+'px'});flying.setAttribute('aria-hidden','true');document.body.append(flying);$('#entrada').classList.add('en-transicion');
   const frame=flying.animate([{left:original.left+'px',top:original.top+'px',width:original.width+'px',height:original.height+'px'},{left:target.left+'px',top:target.top+'px',width:target.width+'px',height:target.height+'px'}],{duration:660,easing:'cubic-bezier(.22,.78,.28,1)',fill:'forwards'});
   frame.finished.then(()=>{finish();flying.remove()}).catch(()=>{finish();flying.remove()});
 },1110);
}
$('#sello').addEventListener('click',()=>start(true));$('#omitir').addEventListener('click',()=>start(false));
$('#repetir').addEventListener('click',()=>{open=false;video.pause();if(video.getAttribute('src'))video.currentTime=0;$('#site').inert=true;$('#entrada').hidden=false;document.body.classList.add('cerrado');window.scrollTo({top:0,behavior:'instant'});$('#sello').focus()});
