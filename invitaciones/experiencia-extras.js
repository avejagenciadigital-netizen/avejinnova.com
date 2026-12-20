(() => {
  const path=new URL(location.href), isWedding=path.pathname.includes('/botanica/');
  const key=isWedding?'bodas':(document.body.dataset.event||'quince');
  const lang=document.documentElement.lang||'es';
  const T={
    es:{listen:'Activar música',pause:'Pausar música',playing:'Música de la invitación',sample:'Melodía de muestra. En tu invitación se integra la canción que elijas.',wear:'Inspiración de vestuario',gift:'Nuestra lista de regalos',giftNote:'Lista de regalos de ejemplo. Tu compañía es lo más importante.',giftCopy:'Copiar lista de regalos',copied:'Lista copiada',photo:'Fotografía de referencia del código de vestimenta',color:'Colores sugeridos',swipe:'Desliza para recorrer las fotografías'},
    en:{listen:'Play music',pause:'Pause music',playing:'Invitation soundtrack',sample:'Sample melody. Your invitation can feature the song you choose.',wear:'What to wear',gift:'Our gift list',giftNote:'Sample wish list. Your presence means the most to us.',giftCopy:'Copy wish list',copied:'List copied',photo:'Dress code reference photograph',color:'Suggested colors',swipe:'Swipe to explore the photos'},
    fr:{listen:'Écouter la musique',pause:'Mettre en pause',playing:'Musique de l’invitation',sample:'Mélodie de démonstration. Choisissez la chanson de votre invitation.',wear:'Inspiration vestimentaire',gift:'Notre liste de cadeaux',giftNote:'Exemple de liste de cadeaux. Votre présence compte avant tout.',giftCopy:'Copier la liste de cadeaux',copied:'Liste copiée',photo:'Photographie de référence de la tenue',color:'Couleurs conseillées',swipe:'Faites défiler les photos'}
  }[lang]||{};
  const clothes={
    bodas:[['#697449','#a7ad83','#dbc7a4','#f0e6d3'],['Oliva','Salvia','Champagne','Marfil'],['Olive','Sage','Champagne','Ivory'],['Olive','Sauge','Champagne','Ivoire']],
    quince:[['#aa91bd','#d4badc','#ddd5c9','#8995a8'],['Lavanda','Malva','Champagne','Azul grisáceo'],['Lavender','Mauve','Champagne','Slate blue'],['Lavande','Mauve','Champagne','Bleu ardoise']],
    graduacion:[['#40495a','#526d53','#d7c9ae','#e8e5dc'],['Azul marino','Verde laurel','Arena','Marfil'],['Navy','Laurel green','Sand','Ivory'],['Bleu marine','Vert laurier','Sable','Ivoire']],
    'cumple-adulto':[['#6d303d','#303039','#cba46e','#e3c8b0'],['Burdeos','Negro','Dorado','Perla'],['Burgundy','Black','Gold','Pearl'],['Bordeaux','Noir','Or','Perle']],
    'cumple-infantil':[['#e3a5a0','#f5d19c','#b9c6a6','#e7d6ec'],['Rosa','Miel','Salvia','Lila'],['Pink','Honey','Sage','Lilac'],['Rose','Miel','Sauge','Lilas']],
    'cumple-tematico':[['#183358','#4c83b2','#8dcddd','#e8d4a2'],['Azul noche','Azul órbita','Celeste','Dorado'],['Midnight','Orbit blue','Sky blue','Gold'],['Nuit','Bleu orbital','Bleu ciel','Or']],
    'baby-shower':[['#b9a2ca','#f5e9d6','#d9b5c3','#cad2c2'],['Lila','Crema','Rosa empolvado','Salvia'],['Lilac','Cream','Dusty rose','Sage'],['Lilas','Crème','Rose poudré','Sauge']],
    bautizo:[['#e9e0ce','#a5b39a','#d8c6a9','#f3eee3'],['Marfil','Salvia','Arena','Blanco'],['Ivory','Sage','Sand','White'],['Ivoire','Sauge','Sable','Blanc']],
    comunion:[['#e7e4d7','#adc3d2','#d4c6ac','#f6f2e8'],['Marfil','Azul suave','Arena','Blanco'],['Ivory','Soft blue','Sand','White'],['Ivoire','Bleu doux','Sable','Blanc']]
  };
  const gifts={
    bodas:[['Lencería de hogar','Experiencia para dos','Aporte para la luna de miel'],['Home linens','Experience for two','Honeymoon contribution'],['Linge de maison','Expérience à deux','Participation au voyage de noces']],
    quince:[['Recuerdos y accesorios','Libros o accesorios creativos','Aporte para un sueño'],['Keepsakes and accessories','Books or creative supplies','Contribution to a dream'],['Souvenirs et accessoires','Livres ou matériel créatif','Participation à un rêve']],
    'cumple-adulto':[['Una experiencia especial','Un detalle personal','Un libro para recordar'],['A special experience','A personal gift','A memorable book'],['Une expérience spéciale','Une attention personnelle','Un livre souvenir']],
    'cumple-infantil':[['Libros de aventura','Juegos creativos','Materiales de arte'],['Adventure books','Creative games','Art supplies'],['Livres d’aventure','Jeux créatifs','Matériel artistique']],
    'cumple-tematico':[['Kit creativo','Juegos de aventuras','Libros ilustrados'],['Creative kit','Adventure games','Illustrated books'],['Kit créatif','Jeux d’aventure','Livres illustrés']],
    'baby-shower':[['Ropa de recién nacido','Mantas y muselinas','Pañales y artículos de cuidado'],['Newborn clothes','Blankets and muslins','Diapers and baby care'],['Vêtements de naissance','Couvertures et langes','Couches et soins pour bébé']]
  };
  const L=lang==='en'?1:lang==='fr'?2:0;
  const type=key==='emma-aventura'?'cumple-infantil':key;
  const dress=isWedding?document.querySelector('.dress'):document.querySelector('#vestimenta')?.parentElement;
  const dd=clothes[type];
  if(dress&&dd){
    const swatches=isWedding?dress.querySelector('.colors'):dress.querySelector('#paleta');
    if(swatches){swatches.classList.add('extra-swatches');swatches.setAttribute('aria-label',T.color);swatches.replaceChildren(...dd[0].map((color,i)=>{const x=document.createElement('div'),sw=document.createElement('i'),label=document.createElement('small');sw.style.background=color;sw.setAttribute('aria-hidden','true');label.textContent=dd[L+1][i];x.append(sw,label);return x;}));}
    const fig=document.createElement('figure');fig.className='dress-photo';fig.hidden=true;
    const img=new Image();img.loading='eager';img.decoding='async';img.alt=T.photo;img.addEventListener('load',()=>fig.hidden=false);img.src='../assets/dress/'+type+'.webp';
    const link=document.createElement('a');link.href=img.src;link.target='_blank';link.rel='noopener';link.append(img);const caption=document.createElement('figcaption');caption.textContent=T.wear;fig.append(link,caption);dress.append(fig);
  }
  const gift=gifts[type];
  if(gift){
    const section=isWedding?document.querySelector('.gift'):document.createElement('section');
    if(section){
      if(!isWedding){section.className='chapter color extra-gifts';document.querySelector('#asistencia')?.closest('section')?.before(section)}
      else section.classList.add('extra-gifts');
      const title=document.createElement('h2');title.textContent=T.gift;
      const p=document.createElement('p');p.textContent=T.giftNote;
      const list=document.createElement('ul');list.className='gift-list';
      gift[L].forEach(item=>{const li=document.createElement('li');li.textContent=item;list.append(li)});
      const copy=document.createElement('button');copy.type='button';copy.className='gift-copy';copy.textContent=T.giftCopy;
      copy.addEventListener('click',async()=>{const msg=gift[L].join('\n');try{await navigator.clipboard.writeText(msg);copy.textContent=T.copied;setTimeout(()=>copy.textContent=T.giftCopy,1800)}catch{const area=document.createElement('textarea');area.value=msg;copy.after(area);area.select();}});
      section.replaceChildren(title,p,list,copy);
    }
  }
  const audio=new Audio('../media/melodia-demo.mp3'); audio.loop=true;audio.preload='none';audio.volume=.36;
  const ctl=document.createElement('button');ctl.type='button';ctl.className='invitation-music';ctl.hidden=true;ctl.setAttribute('aria-pressed','false');
  const svg='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M9 17V6l11-2v11M9 9l11-2"/><ellipse cx="6" cy="17.5" rx="3" ry="2.5"/><ellipse cx="17" cy="15.5" rx="3" ry="2.5"/></svg>';
  const label=document.createElement('span');ctl.innerHTML=svg;ctl.append(label);document.body.append(ctl);
  let chosen=false,opening=false;
  const video=isWedding?document.querySelector('#demo-video video'):document.querySelector('#event-video');
  const reflect=()=>{label.textContent=chosen?T.pause:T.listen;ctl.setAttribute('aria-pressed',String(chosen));ctl.title=T.sample};
  const resume=()=>{if(chosen&&(!video||(!video.dataset.awaitingReveal&&(video.paused||video.ended))))audio.play().catch(()=>{chosen=false;reflect()});};reflect();
  ctl.addEventListener('click',()=>{chosen=!chosen;chosen?resume():audio.pause();reflect()});
  const activate=()=>{if(opening)return;opening=true;chosen=true;ctl.hidden=false;reflect();resume()};
  (isWedding?['#open','#skip']:['#sello','#omitir']).forEach(sel=>document.querySelector(sel)?.addEventListener('click',activate));
  document.querySelector(isWedding?'#again':'#repetir')?.addEventListener('click',()=>{opening=false;chosen=false;audio.pause();ctl.hidden=true;reflect()});
  video?.addEventListener('play',()=>audio.pause());video?.addEventListener('pause',resume);video?.addEventListener('ended',resume);
  const gallery=document.querySelector(isWedding?'.gallery':'#galeria');
  if(gallery){gallery.setAttribute('aria-label',T.swipe);}
})();
