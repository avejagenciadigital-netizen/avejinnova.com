/* The Spanish labels are stable lookup keys, not form values to translate. */
(function () {
  'use strict';
  const entries = [
    ['Ver lámina completa','View full design board','Voir la planche complète'],
    ['Probar demo Personalizada','Try the Personalized demo','Tester la démo personnalisée'],
    ['Muestra de saludo generado con IA.','AI-generated greeting sample.','Exemple de message généré par IA.'],
    ['Invitaciones Interactivas | AVEJ Innova','Interactive Invitations | AVEJ Innova','Invitations interactives | AVEJ Innova'],
    ['Diseños','Designs','Modèles'],
    ['Cotizar','Get a quote','Demander un devis'],
    ['Invitaciones digitales interactivas','Interactive digital invitations','Invitations numériques interactives'],
    ['Una celebración comienza','Every celebration begins','Toute fête commence'],
    ['con una emoción.','with a feeling.','par une émotion.'],
    ['Invitaciones que cobran vida al tocarlas. Elige tu diseño, personalízalo y sorprende a quienes más quieres desde un solo enlace.','Invitations that come to life with a tap. Choose a design, make it your own and surprise the people you love with a single link.','Des invitations qui prennent vie d’un geste. Choisissez votre modèle, personnalisez-le et surprenez vos proches avec un seul lien.'],
    ['Vivir la experiencia','Try the experience','Découvrir l’expérience'],
    ['Explorar catálogo','Explore the collection','Explorer la collection'],
    ['Diseño Botánica · Olivia & Daniel','Botánica design · Olivia & Daniel','Modèle Botánica · Olivia et Daniel'],
    ['Colección de celebración','Celebration collection','Collection de fêtes'],
    ['Escoge una invitación que se sienta tuya.','Choose an invitation that feels like you.','Choisissez une invitation qui vous ressemble.'],
    ['Escoge el estilo por su diseño. Prueba una invitación real para entender cómo funciona la experiencia.','Find the look you love, then open a live invitation to see how it works.','Trouvez le style qui vous plaît, puis ouvrez une invitation de démonstration pour découvrir l’expérience.'],
    ['Tipos de evento','Event categories','Types d’événements'],
    ['Todas','All','Tous'],
    ['Bodas','Weddings','Mariages'],
    ['Boda','Wedding','Mariage'],
    ['Infantiles','Children’s birthdays','Anniversaires d’enfants'],
    ['Cumpleaños infantil','Child’s birthday','Anniversaire d’enfant'],
    ['Temáticos','Themed birthdays','Anniversaires à thème'],
    ['Cumpleaños temático','Themed birthday','Anniversaire à thème'],
    ['Quince años','Quinceañeras','Fêtes des 15 ans'],
    ['Cumpleaños','Birthdays','Anniversaires'],
    ['Graduación','Graduation','Remise de diplômes'],
    ['Bautizos','Baptisms','Baptêmes'],
    ['Bautizo','Baptism','Baptême'],
    ['Comuniones','First communions','Premières communions'],
    ['Primera comunión','First communion','Première communion'],
    ['Baby shower','Baby shower','Fête prénatale'],
    ['Abrir demostración de Botánica','Open the Botánica demo','Ouvrir la démo Botánica'],
    ['Invitación Botánica: tarjeta elegante, rosas marfil, sobre oliva y sello dorado','Botánica invitation: an elegant card, ivory roses, an olive envelope and a gold seal','Invitation Botánica : carte élégante, roses ivoire, enveloppe olive et sceau doré'],
    ['Demo disponible','Live demo','Démo disponible'],
    ['BODAS / COLECCIÓN BOTÁNICA','WEDDINGS / BOTÁNICA COLLECTION','MARIAGES / COLLECTION BOTÁNICA'],
    ['Un sobre verde oliva con sello dorado, textura de papel artesanal y flores naturales. Una apertura íntima que revela la historia de los novios.','An olive-green envelope with a gold seal, handmade paper texture and natural flowers. An intimate opening that reveals the couple’s story.','Une enveloppe vert olive au sceau doré, un grain de papier artisanal et des fleurs naturelles. Une ouverture intimiste qui révèle l’histoire du couple.'],
    ['Apertura interactiva','Interactive opening','Ouverture interactive'],
    ['Fecha revelada','Date reveal','Date à découvrir'],
    ['Agenda y galería','Schedule and gallery','Programme et galerie'],
    ['Probar invitación','Try the invitation','Tester l’invitation'],
    ['Elegir diseño','Choose design','Choisir le modèle'],
    ['Seis estilos de boda','Six wedding styles','Six styles de mariage'],
    ['Vistas de diseño personalizables. La demo Botánica muestra el funcionamiento que se aplicará a las demás opciones.','Explore customizable design previews. The Botánica demo illustrates how the other designs will work.','Explorez les aperçus de modèles personnalisables. La démo Botánica illustre le fonctionnement des autres modèles.'],
    ['Elige la estética de tu celebración. Nombres, colores, imágenes y datos serán personalizables.','Choose a look for your celebration. Names, colors, photos and event details can be customized.','Choisissez le style de votre fête. Noms, couleurs, photos et détails de l’événement sont personnalisables.'],
    ['Probar invitación de esta categoría','Try an invitation in this category','Tester une invitation de cette catégorie'],
    ['Las vistas de diseño permiten elegir la estética; las demos muestran cómo funciona la invitación.','Design previews show the look; live demos show how the invitation works.','Les aperçus présentent le style ; les démos montrent le fonctionnement de l’invitation.'],
    ['De una invitación a una experiencia inolvidable','From an invitation to an unforgettable experience','D’une invitation à une expérience inoubliable'],
    ['Tres experiencias, una historia.','Three experiences, one story.','Trois expériences, une histoire.'],
    ['01 / Esencial','01 / Essential','01 / Essentielle'],
    ['02 / Personalizada','02 / Personalized','02 / Personnalisée'],
    ['03 / Ultra Cinematográfica','03 / Ultra Cinematic','03 / Ultra cinématique'],
    ['Esencial','Essential','Essentielle'],
    ['Personalizada','Personalized','Personnalisée'],
    ['Ultra Cinematográfica','Ultra Cinematic','Ultra cinématique'],
    ['Invitación interactiva','Interactive invitation','Invitation interactive'],
    ['Elige un diseño del catálogo y personaliza sus detalles.','Choose a design from the collection and personalize the details.','Choisissez un modèle de la collection et personnalisez-en les détails.'],
    ['Apertura animada','Animated opening','Ouverture animée'],
    ['Fecha, cuenta regresiva y calendario','Date, countdown and calendar','Date, compte à rebours et calendrier'],
    ['Agenda, ubicación y galería','Schedule, location and gallery','Programme, lieu et galerie'],
    ['Confirmación de asistencia','RSVP','Confirmation de présence'],
    ['Probar demo Esencial','Try the Essential demo','Tester la démo Essentielle'],
    ['Consultar experiencia','Ask about this option','Se renseigner sur cette formule'],
    ['Tu voz, tu momento','Your voice, your moment','Votre voix, votre moment'],
    ['Todo lo anterior, con un video auténtico de los anfitriones que se integra a la invitación.','Everything in Essential, plus a personal video greeting integrated into the invitation.','Tout ce que comprend la formule Essentielle, avec un message vidéo personnel intégré à l’invitation.'],
    ['Video grabado por el anfitrión o saludo con avatar IA','A video recorded by the host or a greeting with an AI avatar','Une vidéo enregistrée par l’hôte ou un message avec un avatar IA'],
    ['Avatar a partir de fotos autorizadas, opcional','Optional avatar from approved photos','Avatar facultatif à partir de photos autorisées'],
    ['Transición audiovisual','Audiovisual transition','Transition audiovisuelle'],
    ['Demo de saludo del anfitrión: en preparación','Host greeting demo: in production','Démo du message de bienvenue : en préparation'],
    ['Protagoniza tu película','Star in your own film','Soyez au cœur de votre film'],
    ['Una pieza audiovisual original con una historia especialmente creada para el evento.','An original film with a story created for your event.','Un film original dont l’histoire est imaginée pour votre événement.'],
    ['Guion y concepto visual','Script and visual concept','Scénario et concept visuel'],
    ['Escenas generadas con IA','AI-generated scenes','Scènes créées par IA'],
    ['Integración en el recorrido móvil','Integrated into the mobile experience','Intégration au parcours sur mobile'],
    ['Demo con película de IA: en preparación','AI film demo: in production','Démo avec un film créé par IA : en préparation'],
    ['Cómo funciona','How it works','Comment ça marche'],
    ['De tu idea al teléfono de tus invitados.','From your idea to your guests’ phones.','De votre idée au téléphone de vos invités.'],
    ['Elige','Choose','Choisissez'],
    ['Prueba el modelo y escoge la experiencia.','Try a demo and choose your experience.','Testez une démo et choisissez votre formule.'],
    ['Personaliza','Personalize','Personnalisez'],
    ['Comparte los datos, el estilo y tus imágenes.','Share your event details, chosen style and photos.','Partagez les détails de votre événement, le style choisi et vos photos.'],
    ['Comparte','Share','Partagez'],
    ['Recibe tu invitación revisada en un enlace único.','Receive your finished invitation as a single link.','Recevez votre invitation finalisée dans un lien unique.'],
    ['Cuéntanos tu idea','Tell us your idea','Parlez-nous de votre idée'],
    ['Vamos a crear algo especial.','Let’s create something special.','Créons ensemble quelque chose d’unique.'],
    ['Selecciona el país de tu celebración, el modelo y la experiencia. Revisa el precio y paga con Hotmart si está disponible, o solicita tu enlace por WhatsApp.','Select your event market, design and experience. Review the price and pay with Hotmart when available, or request your link via WhatsApp.','Choisissez le pays de votre événement, le modèle et la formule. Consultez le prix et payez via Hotmart si disponible, ou demandez votre lien sur WhatsApp.'],
    ['Tipo de evento','Event type','Type d’événement'],
    ['Modelo','Design','Modèle'],
    ['Experiencia','Experience','Formule'],
    ['Fecha del evento, si ya la tienes','Event date, if known','Date de l’événement, si elle est connue'],
    ['Otro diseño (por definir)','Another design (to be decided)','Autre modèle (à définir)'],
    ['Preparar solicitud','Prepare request','Préparer la demande'],
    ['Solicitud preparada','Request prepared','Demande préparée'],
    ['Evento','Event','Événement'],
    ['Diseño','Design','Modèle'],
    ['Fecha','Date','Date'],
    ['Por definir','To be decided','À définir'],
    ['La solicitud aún no se ha enviado.','The request has not been sent yet.','La demande n’a pas encore été envoyée.'],
    ['Cerrar vista','Close preview','Fermer l’aperçu'],
    ['Elegir este diseño','Choose this design','Choisir ce modèle'],
    ['Invitaciones interactivas · AVEJ Innova','Interactive invitations · AVEJ Innova','Invitations interactives · AVEJ Innova'],
    ['Volver a avejinnova.com','Back to avejinnova.com','Retour à avejinnova.com'],
    ['Idioma','Language','Langue'],
    ['Seleccionar idioma','Choose language','Choisir la langue'],
    ['En preparación','In production','En préparation'],
    ['Preview de diseño','Design preview','Aperçu du modèle'],
    ['Ver lámina completa','View full design sheet','Voir la planche complète'],
    ['Ver experiencia','Explore the experience','Découvrir la formule'],
    ['Ver demo','View demo','Voir la démo'],
    ['Probar demo Personalizada','Try the Personalized demo','Tester la démo Personnalisée'],
    ['Probar demo Ultra','Try the Ultra demo','Tester la démo Ultra'],
    ['Ejemplo con avatar generado por IA','Example with an AI-generated avatar','Exemple avec un avatar créé par IA'],
    ['Explorar las tres experiencias','Explore the three experiences','Découvrir les trois formules'],
    ['Cinco estilos','Five styles','Cinq styles'],
    ['Vista de estilo; nombres, fotos, colores y datos son personalizables.','Design preview. Names, photos, colors and event details can be customized.','Aperçu du modèle. Noms, photos, couleurs et informations sont personnalisables.']
  ];
  const designRows = [
    ['La estrella del partido','A stadium night with the birthday guest as the star, in a custom numbered jersey.','Une soirée au stade avec la personne célébrée en vedette et un maillot personnalisé.'],
    ['Guardiana del Alba','An original sun-powered heroine in turquoise and coral, starring the birthday child.','Une héroïne solaire originale en turquoise et corail, avec l’enfant en vedette.'],
    ['Botánica','Olive tones, garden flowers and handmade paper.','Tons olive, fleurs de jardin et papier artisanal.'],
    ['Clásica marfil','Ivory paper, delicate calligraphy and gold trim.','Papier ivoire, calligraphie délicate et bordures dorées.'],
    ['Editorial monocromo','Editorial typography, sharp contrast and clean lines.','Typographie éditoriale, contrastes marqués et lignes épurées.'],
    ['Mediterránea azul','Decorative tiles, lemons and a coastal atmosphere.','Carreaux décoratifs, citrons et ambiance de bord de mer.'],
    ['Romance terracota','Warm colors, organic shapes and wildflowers.','Couleurs chaudes, formes organiques et fleurs sauvages.'],
    ['Nocturna art déco','Black, gold and geometric accents for an evening gala.','Noir, or et accents géométriques pour une réception de gala.'],
    ['Jardín lila','Lavender, ivory and delicate branches for a celebration among the flowers.','Lavande, ivoire et rameaux délicats pour une fête au milieu des fleurs.'],
    ['Gala estelar','Midnight blue and silver lines for a gala entrance.','Bleu nuit et lignes argentées pour une entrée de gala.'],
    ['Rosa editorial','Dusty pink and magazine-inspired typography.','Rose poudré et composition typographique inspirée des magazines.'],
    ['Marea menta','Mint green and airy tile patterns for an outdoor party.','Vert menthe et motifs de mosaïque légers pour une fête en plein air.'],
    ['Aurora dorada','Champagne, honey tones and a sunburst arch for a sunset celebration.','Champagne, tons miel et arc solaire pour une fête au coucher du soleil.'],
    ['Misión órbita','An original rocket among planets, stars and deep observatory blues.','Une fusée originale parmi les planètes, les étoiles et les bleus profonds de l’observatoire.'],
    ['Castillo de bruma','Fairytale towers, a moon and lilac skies for an original fantasy adventure.','Des tours de conte de fées, une lune et un ciel lilas pour une aventure fantastique originale.'],
    ['Expedición jurásica','An illustrated dinosaur, tropical foliage and expedition details.','Un dinosaure illustré, un feuillage tropical et des détails d’expédition.'],
    ['Tesoro de marea','A sailboat on paper waves in a deep-blue and sand palette.','Un voilier sur des vagues de papier, dans une palette de bleu profond et de sable.'],
    ['Carrera del rayo','An original race car, racing curves and checkered flag accents.','Une voiture de course originale, des virages de circuit et des accents de drapeau à damier.'],
    ["Jardín Lila", "Pressed flowers, lavender and a touch of silver.", "Fleurs pressées, lavande et une touche d’argent."],
    ["Rosa Editorial", "Dusty pink, magazine-style margins and satin bows.", "Rose poudré, mise en page éditoriale et nœuds en satin."],
    ["Marea Menta", "Greenhouse greens, arches and water-inspired textures.", "Verts de serre, arches et textures évoquant l’eau."],
    ["Aurora Dorada", "Cream paper, a sunlit terrace and aged gold.", "Papier crème, terrasse ensoleillée et or patiné."],
    ["Gala Estrella", "Midnight blue, geometric frames and celestial details.", "Bleu nuit, cadres géométriques et détails célestes."],
    ["Roja Royal", "Burgundy velvet, gold filigree and a classic portrait.", "Velours bordeaux, filigrane doré et portrait classique."],
    ["Laurel académico", "Laurel green, ivory paper and a class portrait.", "Vert laurier, papier ivoire et portrait collectif de la promotion."],
    ["Honores", "Black-and-white group photography with editorial typography.", "Photographie collective en noir et blanc et composition éditoriale."],
    ["Azul institucional", "Academic blues, geometric frames and bronze accents.", "Tons bleus classiques, cadres géométriques et accents bronze."],
    ["Nuevo amanecer", "Dawn light, sand and terracotta to celebrate a new beginning.", "Lumière de l’aube, sable et terre cuite pour célébrer un nouveau départ."],
    ["Gala burdeos", "Deep burgundy, elegant calligraphy and the sparkle of an evening gala.", "Bordeaux profond, calligraphie raffinée et éclat d’une soirée de gala."],
    ["Trazo contemporáneo", "Contemporary class portrait with clean framing, cobalt, coral and copper accents.", "Portrait collectif contemporain, cadres dégagés et accents cobalt, corail et cuivre."],
    ["Mesa dorada", "An intimate celebration around the table, with ivory paper, brass and olive.", "Une fête intime autour de la table, entre papier ivoire, laiton et vert olive."],
    ["Club cobalto", "Nightclub styling with vinyl records, cobalt and gig-poster typography.", "Esprit club, disques vinyles, bleu cobalt et typographie d’affiche de concert."],
    ["Sol de verano", "A Mediterranean afternoon in orange, lavender and sandy hues.", "Un après-midi méditerranéen en orange, lavande et tons sable."],
    ["Jardín de noche", "Botanical illustrations in deep green and lilac for a celebration among the plants.", "Illustrations botaniques vert profond et lilas pour une fête dans un écrin de verdure."],
    ["Buenas noticias", "A playful newspaper front page in tangerine and blue for a birthday celebration.", "Une une de journal pleine d’humour, en mandarine et bleu, pour fêter un anniversaire."],
    ["Observatorio de cobre", "A moonlit celebration in burgundy and aged copper.", "Une fête au clair de lune, en bordeaux et cuivre patiné."],
    ["Confeti de algodón", "Pastel confetti, pearlescent balloons and a soft, luminous setting.", "Confettis pastel, ballons nacrés et mise en scène douce et lumineuse."],
    ["Circo de papel", "A storybook big top, paper tickets and a schedule worthy of the big show.", "Un chapiteau de conte, des billets en papier et un programme digne du grand spectacle."],
    ["Merienda del bosque", "An original fox illustration, moss green and a charming woodland picnic.", "Un renard illustré, du vert mousse et un charmant goûter en forêt."],
    ["Arcoíris de lino", "Wool and linen textures, with arches in sand, honey and olive tones.", "Textures de laine et de lin, avec des arches aux tons sable, miel et olive."],
    ["Taller de arte", "Textured brushstrokes, a studio palette and an afternoon to get creative.", "Coups de pinceau en relief, palette d’atelier et après-midi créatif."],
    ["Pastelería de fiesta", "Vanilla frosting, star-shaped candles and a hint of mint for a sweet celebration.", "Crème vanillée, bougies étoilées et touche de menthe pour une fête gourmande."],
    ["Luna de encaje", "A sleeping teddy bear on the moon, stars and indigo paper.", "Un ourson endormi sur la lune, des étoiles et du papier indigo."],
    ["Jardín de abril", "A little rabbit among camellias, ribbons and garden-themed borders.", "Un petit lapin parmi les camélias, des rubans et des bordures florales."],
    ["Nube de vainilla", "A teddy bear in a hot-air balloon, with vanilla-toned linen and honey hues.", "Un ourson en montgolfière, du lin couleur vanille et des tons miel."],
    ["Bosque de oliva", "An elephant and a lion among tropical leaves, with sage green accents.", "Un éléphant et un lion parmi des feuilles tropicales, avec des touches de vert sauge."],
    ["Arco de primer sol", "Hot-air balloons at sunrise in clay tones.", "Des montgolfières au lever du soleil, dans des tons argile."],
    ["Mar de caracolas", "A watercolor whale, seashells and aquamarine tones.", "Une baleine à l’aquarelle, des coquillages et des tons aigue-marine."],
    ["Luz de olivo", "Olive branches and sunlit stone arches. Suitable for a baptism or First Communion.", "Rameaux d’olivier et arches de pierre baignées de soleil. Convient à un baptême ou à une première communion."],
    ["Vidriera celeste", "Sapphire stained glass and golden light in a Gothic chapel. Suitable for a baptism or First Communion.", "Vitrail bleu saphir et lumière dorée dans une chapelle gothique. Convient à un baptême ou à une première communion."],
    ["Oro y marfil", "A chalice, wheat and ivory linen with gold accents. Suitable for a baptism or First Communion.", "Calice, épis de blé et lin ivoire rehaussés d’or. Convient à un baptême ou à une première communion."],
    ["Blanco de lirio", "Lilies, carved stone and rosy morning light. Suitable for a baptism or First Communion.", "Lys, pierre sculptée et lumière rosée du matin. Convient à un baptême ou à une première communion."],
    ["Paloma de brisa", "A dove in flight, bright clouds and mist-blue paper. Suitable for a baptism or First Communion.", "Une colombe en plein vol, des nuages clairs et du papier bleu brume. Convient à un baptême ou à une première communion."],
    ["Claustro de luz", "A stone cloister with a discreet cross and morning light. Suitable for a baptism or First Communion.", "Un cloître en pierre, une croix discrète et la lumière du matin. Convient à un baptême ou à une première communion."],
    ["Disco retro", "Mirror balls, vintage lettering and bright dance-floor colors.", "Boules à facettes, lettrage rétro et couleurs vives de piste de danse."],
    ["Fiesta tropical", "Lush foliage, bright colors and a playful tropical party atmosphere.", "Feuillage luxuriant, couleurs éclatantes et ambiance de fête tropicale."],
    ["Mascarada nocturna", "Ornate masks, deep evening tones and touches of gold.", "Masques ouvragés, teintes nocturnes et touches dorées."]
  ];
  const dictionaries = {es:Object.create(null),en:Object.create(null),fr:Object.create(null)};
  for (const [es,en,fr] of entries) {
    dictionaries.es[es]=es; dictionaries.en[es]=en; dictionaries.fr[es]=fr;
  }
  const keys={
    stylesCount:['{count} estilos','{count} styles','{count} styles'],
    galleryTitle:['{count} estilos · {category}','{count} styles · {category}','{count} styles · {category}'],
    expandDesign:['Ampliar diseño {name}','Enlarge {name} design','Agrandir le modèle {name}'],
    previewAlt:['Vista de diseño {name}','{name} design preview','Aperçu du modèle {name}'],
    previewLanguage:['','Design preview shown in Spanish; the invitation is delivered in your selected language.','L’aperçu du modèle est présenté en espagnol ; l’invitation est livrée dans la langue choisie.'],
    quoteResult:['Solicitud preparada\nEvento: {event}\nDiseño: {design}\nExperiencia: {experience}\nFecha: {date}\nLa solicitud aún no se ha enviado.',
      'Request prepared\nEvent: {event}\nDesign: {design}\nExperience: {experience}\nDate: {date}\nThe request has not been sent yet.',
      'Demande préparée\nÉvénement : {event}\nModèle : {design}\nFormule : {experience}\nDate : {date}\nLa demande n’a pas encore été envoyée.']
  };
  for (const [key,row] of Object.entries(keys)) ['es','en','fr'].forEach((lang,i)=>{dictionaries[lang][key]=row[i];});
  const byDesign=new Map(designRows.map(([name,en,fr])=>[name,{en,fr}]));
  const byOriginal=new Map();
  if (typeof groups !== 'undefined') for (const g of Object.values(groups)) for (const [name,description] of g.designs) {
    const word=byDesign.get(name);
    if(word) {
      byOriginal.set(description,word);
      dictionaries.es[description]=description;
      dictionaries.en[description]=word.en;
      dictionaries.fr[description]=word.fr;
    }
  }
  const localeNames={es:'Español',en:'English',fr:'Français'};
  const valid=lang=>Object.hasOwn(localeNames,lang);
  let activeLocale=null;
  function locale(){
    if(activeLocale)return activeLocale;
    const requested=new URLSearchParams(window.location.search).get('lang');
    if(valid(requested))return requested;
    let saved;
    try{saved=window.localStorage.getItem('avej-catalog-language');}catch(_){}
    return valid(saved)?saved:'es';
  }
  function setLocale(lang){
    if(!valid(lang))lang='es';
    activeLocale=lang;
    document.documentElement.lang=lang;
    try{window.localStorage.setItem('avej-catalog-language',lang);}catch(_){}
    try{const url=new URL(window.location.href);url.searchParams.set('lang',lang);history.replaceState(history.state,'',url);}catch(_){}
    return lang;
  }
  function t(key,vars={},lang=locale()){
    if(typeof vars==='string'){lang=vars;vars={};}
    const value=dictionaries[lang]?.[key] ?? dictionaries.es[key] ?? key;
    return String(value).replace(/\{(\w+)\}/g,(_,field)=>String(vars?.[field]??'{'+field+'}'));
  }
  function translateDesign(design,lang=locale()){
    const [name,description,filename]=design;
    return [name,byDesign.get(name)?.[lang] ?? byOriginal.get(description)?.[lang] ?? t(description,{},lang),filename];
  }
  const originalTexts=new WeakMap();
  const originalAttributes=new WeakMap();
  function applyStatic(root=document,lang=locale()){
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{
      acceptNode(node){return node.parentElement?.closest('script,style,template,[data-i18n-skip]')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT;}
    });
    while(walker.nextNode()){
      const node=walker.currentNode;
      const original=originalTexts.get(node)??node.data;
      const key=original.trim();
      if(!key||!(key in dictionaries.es))continue;
      if (node.parentElement?.tagName==='OPTION'&&!node.parentElement.hasAttribute('value')) {
        node.parentElement.setAttribute('value',node.parentElement.value);
      }
      originalTexts.set(node,original);
      node.data=original.replace(key,()=>t(key,{},lang));
    }
    root.querySelectorAll?.('[aria-label], [alt], [placeholder], [title]').forEach(el=>{
      if(el.closest('[data-i18n-skip]'))return;
      for(const attr of ['aria-label','alt','placeholder','title']){
        if(!el.hasAttribute(attr))continue;
        let originals=originalAttributes.get(el);
        const key=originals?.[attr]??el.getAttribute(attr);
        if(!key||!(key in dictionaries.es))continue;
        if(!originals){originals={};originalAttributes.set(el,originals);}
        originals[attr]=key;
        el.setAttribute(attr,t(key,{},lang));
      }
    });
  }
  window.AVEJ_I18N={...dictionaries,localeNames,locale,setLocale,t,translateDesign,applyStatic};
})();
