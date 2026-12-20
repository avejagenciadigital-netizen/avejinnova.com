'use strict';
const requested=new URLSearchParams(location.search).get('lang');
const lang=['en','fr'].includes(requested)?requested:'es';
const terms=[
 ['Eventos institucionales','Institutional events','Événements institutionnels'],
 ['Universidad Horizonte · Nombre ficticio','Horizonte University · Fictional name','Université Horizonte · Nom fictif'],
 ['Promoción','Class of','Promotion'],
 ['Una ceremonia para celebrar el logro de toda una generación.','A ceremony celebrating the achievements of a whole class.','Une cérémonie pour célébrer la réussite de toute une promotion.'],
 ['20 de noviembre · 4:00 p. m.','November 20 · 4:00 p.m.','20 novembre · 16 h'],
 ['Salón de actos de la institución · Datos de muestra','University auditorium · Example details','Auditorium de l’université · Exemple fictif'],
 ['Probar pase de acceso','Try an admission pass','Essayer un billet d’accès'],
 ['Mensaje de rectoría · Texto de muestra','A message from the president · Example','Message du rectorat · Exemple'],
 ['El comienzo de una nueva etapa','The start of a new chapter','Le début d’un nouveau chapitre'],
 ['«En nombre de la Universidad Horizonte, les invito a acompañar a nuestra promoción 2027 en su acto de grado. Celebremos juntos el esfuerzo y la alegría de toda una generación».','“On behalf of Horizonte University, I invite you to join the Class of 2027 for their graduation ceremony. Let’s celebrate their hard work and share in their joy.”','« Au nom de l’université Horizonte, je vous invite à la remise des diplômes de la promotion 2027. Célébrons ensemble le travail et la joie de toute une génération. »'],
 ['Rectoría · Universidad Horizonte','Office of the President · Horizonte University','Rectorat · Université Horizonte'],
 ['La invitación final puede abrir con un saludo grabado por la rectora, el rector o la persona anfitriona.','The invitation can open with a recorded greeting from the rector, director or host.','L’invitation peut s’ouvrir sur un message enregistré par le recteur, la direction ou l’hôte.'],
 ['Una invitación para todo el evento','One invitation for the whole event','Une invitation pour tout l’événement'],
 ['Institucional y corporativa','Institutional and corporate','Institutionnel et professionnel'],
 ['Para actos de grado, encuentros profesionales y sesiones especiales. El aforo incluye a estudiantes o participantes y a todos sus acompañantes.','For graduations, professional gatherings and special sessions. Capacity includes all students or participants and their guests.','Pour les remises de diplômes, les rencontres professionnelles et autres événements. La capacité inclut les participants et leurs invités.'],
 ['50–250 asistentes','50–250 attendees','50 à 250 personnes'],
 ['251–500 asistentes','251–500 attendees','251 à 500 personnes'],
 ['Estos son los únicos rangos con tarifa definida.','Prices are defined for these guest counts only.','Les tarifs sont définis uniquement pour ces jauges.'],
 ['Demostración interactiva','Interactive demo','Démonstration interactive'],
 ['Control de acceso por QR','QR admission check','Contrôle d’accès par QR'],
 ['Prueba con un alias ficticio. Los pases y el registro de entrada permanecen en este navegador. La demo no sincroniza dispositivos ni registra asistentes reales.','Use a fictional alias. Passes and check-ins stay in this browser. This demo does not sync between devices or register real attendees.','Utilisez un pseudonyme fictif. Les billets et entrées restent dans ce navigateur. La démo ne synchronise pas les appareils et n’enregistre pas de vrais participants.'],
 ['Vista invitado','Guest view','Vue invité'],
 ['Vista control de acceso','Admission desk view','Vue contrôle d’accès'],
 ['Alias de prueba','Demo alias','Pseudonyme de test'],
 ['Invitado de ejemplo','Sample guest','Invité fictif'],
 ['Emitir pase QR','Issue a QR pass','Créer un billet QR'],
 ['Copiar código','Copy code','Copier le code'],
 ['Descargar QR','Download QR','Télécharger le QR'],
 ['Vista de prueba del personal de puerta. No es un acceso administrativo protegido.','Demo for admission staff, not a protected administrative view.','Vue de test pour le personnel d’accueil, sans accès administratif sécurisé.'],
 ['Código del pase','Pass code','Code du billet'],
 ['Validar y registrar entrada','Validate and check in','Valider et enregistrer l’entrée'],
 ['Activar cámara','Start camera','Activer la caméra'],
 ['Detener cámara','Stop camera','Arrêter la caméra'],
 ['Escribe un alias ficticio.','Enter a fictional alias.','Saisissez un pseudonyme fictif.'],
 ['Se alcanzó el límite de 500 pases de esta prueba.','The 500-pass demo limit has been reached.','La limite de 500 billets de test est atteinte.'],
 ['Pase listo. Cópialo y abre la vista de control para probar la entrada.','Pass ready. Copy the code and try it in the admission desk view.','Billet prêt. Copiez le code et essayez-le dans la vue de contrôle.'],
 ['No fue posible cargar el QR o guardar el pase en este navegador.','Could not load the QR code or save the pass in this browser.','Impossible de charger le QR ou d’enregistrer le billet dans ce navigateur.'],
 ['Código copiado.','Code copied.','Code copié.'],
 ['Copia manualmente el código que figura debajo del QR.','Copy the code shown below the QR manually.','Copiez manuellement le code sous le QR.'],
 ['Entrada registrada','Checked in','Entrée enregistrée'],
 ['Entrada duplicada: este pase ya se utilizó.','Duplicate: this pass has already been used.','Doublon : ce billet a déjà été utilisé.'],
 ['Este código no corresponde a un pase emitido en este navegador.','This pass was not issued in this browser.','Aucun billet ne correspond à ce code dans ce navigateur.'],
 ['No se pudo acceder al registro local.','Could not access the local log.','Impossible d’accéder au registre local.'],
 ['Este navegador no admite el escáner QR. Usa el campo de código.','QR scanning is unavailable in this browser. Enter the code instead.','Ce navigateur ne lit pas les QR. Saisissez le code.'],
 ['Acerca un pase QR de esta demostración a la cámara.','Hold a demo QR pass up to the camera.','Présentez un billet QR de test devant la caméra.'],
 ['La cámara no está disponible. Pega el código manualmente.','Camera unavailable. Paste the pass code instead.','Caméra indisponible. Collez le code manuellement.'],
 ['entradas registradas','checked in','entrées enregistrées'],
 ['pases emitidos en este navegador','passes issued in this browser','billets créés dans ce navigateur'],
 ['Registro local no disponible','Local log unavailable','Registre local indisponible'],
 ['AVEJ INNOVA · Demostración privada','AVEJ INNOVA · Private demo','AVEJ INNOVA · Démonstration privée'],
 ['Retrato ilustrativo de un grupo ficticio de graduados','Illustrative portrait of a fictional graduating class','Portrait illustratif d’une promotion fictive'],
 ['Código QR del pase de demostración','Demo admission pass QR code','Code QR du billet d’accès de test'],
 ['Modo de prueba','Demo mode','Mode de test'],
 ['Idioma','Language','Langue'],
 ['Invitaciones institucionales | AVEJ Innova','Institutional invitations | AVEJ Innova','Invitations institutionnelles | AVEJ Innova']
];
const dictionary=new Map(terms.map(row=>[row[0],row[lang==='en'?1:2]]));
const tr=value=>lang==='es'?value:dictionary.get(value)||value;
document.documentElement.lang=lang;
document.title=tr(document.title);
document.querySelector('header nav a[href="?lang='+lang+'"]')?.setAttribute('aria-current','true');
if(lang!=='es'){
 const tree=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let node;
 while(node=tree.nextNode()){
  const s=node.nodeValue.trim();
  if(dictionary.has(s))node.nodeValue=node.nodeValue.replace(s,tr(s));
 }
 for(const el of document.querySelectorAll('[placeholder],[alt],[aria-label]')){
  for(const attr of ['placeholder','alt','aria-label'])if(el.hasAttribute(attr))el.setAttribute(attr,tr(el.getAttribute(attr)));
 }
}
