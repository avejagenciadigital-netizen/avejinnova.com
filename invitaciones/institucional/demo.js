'use strict';
const STORE='avej-qr-demo-v1', $=id=>document.getElementById(id);
const read=()=>JSON.parse(localStorage.getItem(STORE)||'{}');
const save=v=>localStorage.setItem(STORE,JSON.stringify(v));
const token=i=>'AVEJ27-'+String(i).padStart(3,'0');
const atomic=fn=>navigator.locks?.request?navigator.locks.request(STORE,fn):Promise.resolve().then(fn);
const message=(id,text,state)=>{$(id).textContent=tr(text);$(id).dataset.state=state||'';};
let qrData, current, objectURL, stream, timer, cameraRun=0;
const escapeXml=s=>s.replace(/[<>&'"]/g,'');
async function showQR(code){
 const row=(qrData??=await fetch('./qr-matrices.json').then(r=>{if(!r.ok)throw Error();return r.json()}))[code];
 if(!row)throw Error();
 const d=row.flatMap((line,y)=>[...line].map((v,x)=>v==='1'?'M'+(x+4)+' '+(y+4)+'h1v1h-1z':'')).join('');
 const size=row.length+8;
 const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+size+' '+size+'" shape-rendering="crispEdges"><title>'+escapeXml(code)+'</title><path fill="#fff" d="M0 0h'+size+'v'+size+'H0z"/><path fill="#111" d="'+d+'"/></svg>';
 if(objectURL)URL.revokeObjectURL(objectURL);
 objectURL=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));
 $('qr').src=objectURL;$('qr-download').href=objectURL;$('ticket-code').textContent=code;$('ticket').hidden=false;current=code;
}
function updateCount(){try{const values=Object.values(read());$('count').textContent=values.filter(x=>x.entered).length+' '+tr('entradas registradas')+' · '+values.length+' '+tr('pases emitidos en este navegador');}catch{$('count').textContent=tr('Registro local no disponible');}}
$('issue').addEventListener('submit',async e=>{
 e.preventDefault();
 const name=$('alias').value.trim();
 if(!name)return message('guest-msg','Escribe un alias ficticio.','fail');
 const button=e.submitter;if(button)button.disabled=true;
 try{
  const code=await atomic(()=>{
   const db=read(), found=Object.keys(db).find(k=>db[k].alias.toLocaleLowerCase()===name.toLocaleLowerCase());
   if(found)return found;
   let i=1;while(i<=500&&db[token(i)])i++;
   if(i>500)return null;
   const k=token(i);db[k]={alias:name,entered:null};save(db);return k;
  });
  if(!code)return message('guest-msg','Se alcanzó el límite de 500 pases de esta prueba.','fail');
  await showQR(code); updateCount();
  message('guest-msg','Pase listo. Cópialo y abre la vista de control para probar la entrada.','ok');
 }catch{message('guest-msg','No fue posible cargar el QR o guardar el pase en este navegador.','fail');}
 finally{if(button)button.disabled=false;}
});
$('copy').onclick=async()=>{
 if(!current)return;
 try{await navigator.clipboard.writeText(current);message('guest-msg','Código copiado.','ok');}
 catch{message('guest-msg','Copia manualmente el código que figura debajo del QR.');}
};
async function validate(raw){
 const code=raw.trim().toUpperCase();
 try{
  const status=await atomic(()=>{
   const db=read();
   if(!/^AVEJ27-\d{3}$/.test(code)||!Object.hasOwn(db,code))return 'unknown';
   if(db[code].entered)return 'duplicate';
   db[code].entered=new Date().toISOString();save(db);return 'valid';
  });
  message('staff-msg',status==='valid'?tr('Entrada registrada')+' · '+code:status==='duplicate'?'Entrada duplicada: este pase ya se utilizó.':'Este código no corresponde a un pase emitido en este navegador.',status==='valid'?'ok':'fail');
  updateCount();
 }catch{message('staff-msg','No se pudo acceder al registro local.','fail');}
}
$('check').addEventListener('submit',e=>{e.preventDefault();validate($('code').value);});
function stopCamera(){
 cameraRun++;clearTimeout(timer);stream?.getTracks().forEach(t=>t.stop());stream=null;
 $('scanner').srcObject=null;$('scanner').hidden=true;$('camera').textContent=tr('Activar cámara');
}
$('camera').onclick=async()=>{
 if(stream){stopCamera();return;}
 if(!('BarcodeDetector' in window)||!navigator.mediaDevices?.getUserMedia)return message('staff-msg','Este navegador no admite el escáner QR. Usa el campo de código.');
 const run=++cameraRun;
 try{
  const detector=new BarcodeDetector({formats:['qr_code']});
  const next=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false});
  if(run!==cameraRun){next.getTracks().forEach(t=>t.stop());return;}
  stream=next;const video=$('scanner');video.srcObject=stream;video.hidden=false;await video.play();
  if(run!==cameraRun)return;
  $('camera').textContent=tr('Detener cámara');
  message('staff-msg','Acerca un pase QR de esta demostración a la cámara.');
  async function scan(){
   if(run!==cameraRun)return;
   try{
    const hits=await detector.detect(video);
    if(run!==cameraRun)return;
    if(hits.length){const code=hits[0].rawValue;stopCamera();$('code').value=code;await validate(code);return;}
   }catch{}
   if(run===cameraRun)timer=setTimeout(scan,300);
  }
  scan();
 }catch{if(run===cameraRun){stopCamera();message('staff-msg','La cámara no está disponible. Pega el código manualmente.');}}
};
function tab(staff){$('guest').hidden=staff;$('staff').hidden=!staff;$('guest-tab').setAttribute('aria-pressed',String(!staff));$('staff-tab').setAttribute('aria-pressed',String(staff));if(!staff)stopCamera();else updateCount();}
$('guest-tab').onclick=()=>tab(false);$('staff-tab').onclick=()=>tab(true);
window.addEventListener('storage',e=>{if(e.key===STORE)updateCount()});
window.addEventListener('pagehide',stopCamera);
updateCount();
const photo=document.querySelector('.class-photo img');if(photo?.complete&&photo.naturalWidth)photo.parentElement.hidden=false;else photo?.addEventListener('load',()=>{photo.parentElement.hidden=false});
