const $=s=>document.querySelector(s),I=window.AVEJ_I18N;
const {t,translateDesign}=I;I.setLocale(I.locale());
const ordered=['Bodas','Quince años','Infantiles','Temáticos','Cumpleaños','Graduación','Baby shower','Bautizos','Comuniones'];
const demos={"Quince años":"experiencia/?tipo=quince","Graduación":"experiencia/?tipo=graduacion","Cumpleaños":"experiencia/?tipo=cumple-adulto","Infantiles":"experiencia/?tipo=cumple-infantil","Temáticos":"experiencia/?tipo=cumple-tematico","Baby shower":"experiencia/?tipo=baby-shower","Bautizos":"experiencia/?tipo=bautizo","Comuniones":"experiencia/?tipo=comunion",Bodas:'https://avejinnova.com/invitaciones/botanica/'};
const initialCat=new URLSearchParams(location.search).get('cat');let active=initialCat==='Todas'||ordered.includes(initialCat)?initialCat:'Todas',currentPreview=null;
function src(cat,d){return 'assets/'+groups[cat].folder+'/'+d[2]}
const categoryPhotographs={Bodas:'botanica/assets/novios.webp','Quince años':'experiencia/arte/quince-0.webp',Infantiles:'experiencia/arte/cumple-infantil-0.webp',Temáticos:'experiencia/arte/cumple-tematico-0.webp','Cumpleaños':'experiencia/arte/cumple-adulto-0.webp','Graduación':'institucional/promocion.webp','Baby shower':'experiencia/arte/baby-shower-0.webp',Bautizos:'experiencia/arte/bautizo-0.webp',Comuniones:'experiencia/arte/comunion-0.webp'};
function demoURL(cat){if(cat==='Graduación')return 'institucional/?lang='+I.locale();if(cat==='Bodas')return 'botanica/?lang='+I.locale();const k=new URLSearchParams((demos[cat]||'').split('?')[1]||'').get('tipo');return 'experiencia/'+k+'/?lang='+I.locale()}
function updateDemoLinks(){document.querySelectorAll('a[href^="https://avejinnova.com/invitaciones/botanica/"],a[data-wedding-demo]').forEach(a=>{a.dataset.weddingDemo='1';a.href=demoURL('Bodas')});document.querySelectorAll('[data-personal-demo]').forEach(a=>a.href='botanica/?lang='+I.locale()+'&variante=personalizada')}
const variantNames={
 es:{ultra:'Ultra cinematográfica',personalizada:'Personalizada',esencial:'Esencial',ecografia:'Ecografía',qr:'Demo institucional con QR',play:'Ver demo'},
 en:{ultra:'Ultra cinematic',personalizada:'Personalized',esencial:'Essential',ecografia:'Ultrasound',qr:'Institutional QR demo',play:'Try demo'},
 fr:{ultra:'Ultra cinématographique',personalizada:'Personnalisée',esencial:'Essentielle',ecografia:'Échographie',qr:'Démo institutionnelle avec QR',play:'Voir la démo'}
};
function categoryDemos(cat){
 if(!demos[cat])return [];
 const name=variantNames[I.locale()]||variantNames.es, base=demoURL(cat);
 if(cat==='Graduación')return [{kind:'esencial',label:name.qr,href:base}];
 const type=new URLSearchParams(demos[cat].split('?')[1]||'').get('tipo');
 const mapped=window.AVEJ_EVENT_VIDEOS||{},files=mapped[cat==='Bodas'?'bodas':type]||{};
 const options=[];
 for(const kind of ['ultra','personalizada','ecografia']){
   if(kind==='ultra'&&cat==='Infantiles'&&mapped['emma-aventura']?.ultra){
     options.push({kind,label:name[kind],href:'experiencia/?tipo=emma-aventura&lang='+I.locale()+'&variante=ultra'});continue;
   }
   if(files[kind])options.push({kind,label:name[kind],href:base+'&variante='+kind});
 }
 options.push({kind:'esencial',label:name.esencial,href:base});
 return options;
}
function renderVariants(){
 const box=$('#category-variants'), main=$('#category-demo'), choices=categoryDemos(active);
 const [lead,...other]=choices;
 box.replaceChildren();box.hidden=other.length===0;main.hidden=!lead;
 if(lead){
   main.href=lead.href;main.textContent='▶ '+variantNames[I.locale()].play+' · '+lead.label;
   for(const v of other){const a=document.createElement('a');a.className='demo-secondary';a.href=v.href;a.textContent='▶ '+v.label;box.append(a);}
 }
 // The editorial Botánica art still opens the original interaction; its prominent CTA shows the more expressive greeting.
 if(active==='Bodas'&&lead){
   const featured=$('#featured .card-actions .primary');
   featured.href=lead.href;featured.textContent='▶ '+variantNames[I.locale()].play+' · '+lead.label;
 }
}
function render(){renderCarousel();renderVariants();$('#featured').hidden=active!=='Bodas';$('#weddings').hidden=active==='Todas';if(active==='Todas')return;const g=groups[active];$('#gallery-title').textContent=active==='Graduación'?({es:'Graduaciones y actos institucionales',en:'Graduations and institutional events',fr:'Remises de diplômes et événements institutionnels'})[I.locale()]:t('galleryTitle',{count:g.designs.length,category:t(active)});$('#gallery-subtitle').textContent=t(active==='Bodas'?'Vistas de diseño personalizables. La demo Botánica muestra el funcionamiento que se aplicará a las demás opciones.':'Elige la estética de tu celebración. Nombres, colores, imágenes y datos serán personalizables.')+(I.locale()==='es'?'':' '+t('previewLanguage'));if(active==='Graduación')$('#gallery-subtitle').textContent=({es:'Un solo evento para toda la promoción o institución: saludo de la dirección, programa, credenciales QR individuales y control de aforo. Desde US$100 (50–250 invitados).',en:'One event for the entire graduating class or institution: leadership greeting, schedule, individual QR passes and capacity control. From US$100 (50–250 guests).',fr:'Un événement pour toute la promotion ou institution : accueil de la direction, programme, billets QR individuels et capacité. Dès 100 USD (50–250 invités).'})[I.locale()];$('#wedding-designs').innerHTML=g.designs.map((d,i)=>{const [name,desc,img]=translateDesign(d);return `<article class="design-card"><button data-preview="${i}" aria-label="${t('expandDesign',{name})}"><img loading="lazy" src="${src(active,d)}" alt="${t('previewAlt',{name})}"></button><div class="design-text"><h4>${name}</h4><p>${desc}</p><a href="#solicitar" class="simple" data-pick="${name}" data-design-cat="${active}">${t('Elegir diseño')}</a></div></article>`}).join('')}
function syncDesign(){const d=$('select[name=design]'),cat=$('select[name=event]').value==='Eventos institucionales'?'Graduación':ordered.find(c=>groups[c].event===$('select[name=event]').value),previous=d.value,list=cat?groups[cat].designs:[];d.replaceChildren(...list.map(([name])=>new Option(name,name)),new Option(t('Otro diseño (por definir)'),'Otro diseño (por definir)'));if(list.some(x=>x[0]===previous))d.value=previous}
function pick(name,cat='Bodas'){$('select[name=event]').value=groups[cat].event;syncDesign();$('select[name=design]').value=name;$('select[name=package]').value='Esencial';$('select[name=event]').dispatchEvent(new Event('change',{bubbles:true}));}
function setCat(cat){active=cat;const url=new URL(location.href);url.searchParams.set('cat',active);history.replaceState(history.state,'',url);render()}
document.addEventListener('click',e=>{let b=e.target.closest('[data-category-tile]');if(b){setCat(b.dataset.categoryTile);const heading=$('#gallery-title');heading.focus({preventScroll:true});heading.scrollIntoView({block:'start',behavior:carouselMotion.matches?'instant':'smooth'});}b=e.target.closest('[data-pick]');if(b)pick(b.dataset.pick,b.dataset.designCat);b=e.target.closest('[data-package]');if(b)$('select[name=package]').value=b.dataset.package;b=e.target.closest('[data-preview]');if(b){const d=groups[active].designs[Number(b.dataset.preview)];currentPreview={cat:active,d};const [name,desc]=translateDesign(d);$('#design-image').src=src(active,d);$('#design-full').href=src(active,d);$('#design-image').alt=t('previewAlt',{name});$('#design-title').textContent=name;$('#design-desc').textContent=desc+' '+t('Vista de estilo; nombres, fotos, colores y datos son personalizables.')+' '+t('previewLanguage');$('#design-dialog').showModal()}});
$('#close-preview').onclick=()=>$('#design-dialog').close();
$('#design-pick').onclick=()=>{if(currentPreview){pick(currentPreview.d[0],currentPreview.cat);$('#design-dialog').close()}};
$('select[name=event]').addEventListener('change',syncDesign);
$('#quote').onsubmit=e=>{e.preventDefault();const d=new FormData(e.currentTarget);const out=$('#quote-result');out.hidden=false;let date=d.get('date');if(date){try{date=new Intl.DateTimeFormat(I.locale(),{dateStyle:'long',timeZone:'UTC'}).format(new Date(date+'T00:00:00Z'))}catch(_){}}out.textContent=t('quoteResult',{event:t(d.get('event')),design:t(d.get('design')),experience:(['Graduación','Eventos institucionales'].includes(d.get('event'))?({es:'Institucional con QR',en:'Institutional with QR',fr:'Institutionnel avec QR'})[I.locale()]:t(d.get('package'))),date:date||t('Por definir')})};
function setUltraLink(){const a=$('[data-ultra-demo]'),f=window.AVEJ_EVENT_VIDEOS||{};let path=f['emma-aventura']?.ultra?'experiencia/?tipo=emma-aventura&lang='+I.locale()+'&variante=ultra':f['baby-shower']?.ultra?'experiencia/baby-shower/?lang='+I.locale()+'&variante=ultra':'';a.hidden=!path;$('[data-ultra-pending]').hidden=!!path;if(path){a.href=path;a.textContent=({es:'Ver la historia cinematográfica de Emma',en:'See Emma’s cinematic story',fr:'Voir l’histoire cinématographique d’Emma'})[I.locale()]}}
function language(){I.applyStatic(document);setUltraLink();$('#locale').value=I.locale();$('#locale').setAttribute('aria-label',t('Idioma'));updateDemoLinks();render();syncDesign()}
$('#locale').onchange=e=>{I.setLocale(e.target.value);language()};
const carouselText={
 es:{region:'Celebraciones',prompt:'Elige una celebración para abrir sus plantillas',play:'Reproducir',pause:'Pausar',next:'Celebración siguiente',prev:'Celebración anterior',demo:'Ver demo interactiva',designs:'Ver plantillas'},
 en:{region:'Celebrations',prompt:'Choose a celebration to see its templates',play:'Play',pause:'Pause',next:'Next celebration',prev:'Previous celebration',demo:'Try interactive demo',designs:'See templates'},
 fr:{region:'Célébrations',prompt:'Choisissez une célébration pour voir ses modèles',play:'Lire',pause:'Pause',next:'Célébration suivante',prev:'Célébration précédente',demo:'Tester la démo interactive',designs:'Voir les modèles'}
};
const copyCarousel=()=>carouselText[I.locale()]||carouselText.es;
const carousel=$('#celebration-carousel'), track=$('#celebration-track'), carouselMotion=matchMedia('(prefers-reduced-motion: reduce)');
const playControl=$('#carousel-play'), nextControl=$('#carousel-next'), prevControl=$('#carousel-prev');
let focusedIndex=1, centerOnLoad=true, carouselLang='', carouselPlaying=!carouselMotion.matches, carouselHover=false, carouselFocus=false, resumeAt=0;
const pauseAfterInteraction=()=>{resumeAt=Date.now()+6500;};
function labelPlayback(){const c=copyCarousel();playControl.textContent=carouselPlaying?'❚❚ '+c.pause:'▶ '+c.play;}
function renderCarousel(){
 const c=copyCarousel(),lang=I.locale();
 if(carouselLang!==lang){carouselLang=lang;carousel.setAttribute('aria-label',c.region);$('#carousel-prompt').textContent=c.prompt;
   nextControl.setAttribute('aria-label',c.next);prevControl.setAttribute('aria-label',c.prev);
   track.innerHTML=ordered.map(cat=>`<article class="celebration-slide"><button type="button" class="category-tile" data-category-tile="${cat}" aria-controls="weddings"><img src="${categoryPhotographs[cat]}" decoding="async" alt=""><span><strong>${t(cat)}</strong><small>${c.designs} · ${t('stylesCount',{count:groups[cat].designs.length})}</small></span></button><div class="carousel-demo-options">${categoryDemos(cat).map((v,i)=>`<a class="carousel-demo ${i===0?'carousel-demo-lead':'carousel-demo-alt'}" href="${v.href}" aria-label="${c.demo} · ${v.label} · ${t(cat)}">${i===0?'▶ ':''}${v.label}</a>`).join('')}</div></article>`).join('');
 }
 track.querySelectorAll('[data-category-tile]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.categoryTile===active));
 labelPlayback();
 if(centerOnLoad){centerOnLoad=false;requestAnimationFrame(()=>{const selected=ordered.indexOf(active);centerCard(selected===-1?1:selected,'instant');positionCarouselFocus();});}
 else queuePosition();
}
function positionCarouselFocus(){
 const cards=[...track.children];if(!cards.length||!track.clientWidth)return;
 const rect=track.getBoundingClientRect(),center=rect.left+track.clientWidth/2;
 let near=0,closest=Infinity;
 cards.forEach((card,i)=>{const r=card.getBoundingClientRect(),distance=Math.abs(r.left+r.width/2-center);if(distance<closest){closest=distance;near=i;}});
 focusedIndex=near;
 cards.forEach((card,i)=>{
   card.classList.toggle('is-center',i===near);
   card.classList.toggle('is-left',i<near);
   card.classList.toggle('is-right',i>near);
 });
 $('#carousel-count').textContent=String(near+1).padStart(2,'0')+' / '+String(cards.length).padStart(2,'0');
}
function centerCard(index,behavior){
 const card=track.children[index];if(!card)return;
 const r=card.getBoundingClientRect(),viewport=track.getBoundingClientRect();
 track.scrollTo({left:track.scrollLeft+r.left+r.width/2-viewport.left-track.clientWidth/2,behavior});
}
function advanceCarousel(dir){
 const count=track.childElementCount;if(!count)return;
 const index=(focusedIndex+dir+count)%count,wrapped=Math.abs(index-focusedIndex)>1;
 centerCard(index,carouselMotion.matches||wrapped?'instant':'smooth');
}
let positionFrame=0;
function queuePosition(){if(positionFrame)return;positionFrame=requestAnimationFrame(()=>{positionFrame=0;positionCarouselFocus();});}
track.addEventListener('scroll',queuePosition,{passive:true});
window.addEventListener('resize',queuePosition,{passive:true});
prevControl.onclick=()=>{pauseAfterInteraction();advanceCarousel(-1);};
nextControl.onclick=()=>{pauseAfterInteraction();advanceCarousel(1);};
playControl.onclick=()=>{carouselPlaying=!carouselPlaying;resumeAt=0;labelPlayback();if(carouselPlaying)advanceCarousel(1);};
track.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')carouselHover=true;});
track.addEventListener('pointerleave',()=>{carouselHover=false;});
track.addEventListener('pointerdown',pauseAfterInteraction);
track.addEventListener('wheel',pauseAfterInteraction,{passive:true});
track.addEventListener('focusin',()=>{carouselFocus=true;});
track.addEventListener('focusout',e=>{carouselFocus=track.contains(e.relatedTarget);});
carouselMotion.addEventListener?.('change',e=>{if(e.matches){carouselPlaying=false;labelPlayback();}});
setInterval(()=>{const r=track.getBoundingClientRect();if(carouselPlaying&&!carouselHover&&!carouselFocus&&Date.now()>=resumeAt&&!document.hidden&&r.bottom>0&&r.top<innerHeight)advanceCarousel(1);},3600);
language();
