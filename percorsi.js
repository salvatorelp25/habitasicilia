/* Il contenuto arriva soltanto dal catalogo pubblico. Nessun servizio di tracciamento. */
(function(){
 'use strict';
 const byId=id=>document.getElementById(id);
 const list=typeof HABITA_LISTINGS==='undefined'?null:HABITA_LISTINGS;
 const sale=r=>r.Stato==='Attivo'&&r.Operazione==='Vendita'&&/^HS-\d{3,7}$/.test(r.ID);
 const action=(link,text)=>{link.href='https://wa.me/393292422874?text='+encodeURIComponent(text)};
 function compare(){
  if(!Array.isArray(list)||!byId('hs-appartamenti'))return;
  const container=byId('hs-appartamenti');
  const records=list.filter(r=>sale(r)&&r.Tipologia==='Appartamento'&&/canicatt[iì]\b|canicattì/i.test(r.Zona));
  const fragment=document.createDocumentFragment();
  for(const item of records){
   const el=(tag,txt)=>{const a=document.createElement(tag);a.textContent=txt;return a};
   const row=document.createElement('article');
   row.className='hs-immobile';
   const zona=String(item.Zona).replace(/^Canicatt[iì]\s*[•-]\s*/i,'');
   const label=item.ID+' · '+item.MetriQuadri+' mq';
   const url='immobile-'+item.ID.toLowerCase()+'.html';
   const src=String(item.FotoURL);
   if(/^(?:img|hs\d+|case)\/[^?#\\]+\.(?:jpe?g|webp|png)$/i.test(src)&&!src.includes('..')){
    const photo=document.createElement('img');photo.src=src;photo.alt='Appartamento '+item.ID+' a Canicattì, '+zona;
    photo.width=720;photo.height=450;photo.decoding='async';photo.addEventListener('error',()=>photo.remove());
    row.append(photo);
   }
   const ref=el('p',label);ref.className='hs-rif';
   const link=el('a','Scheda e foto di '+item.ID);link.href=url;
   row.append(ref,el('h3',zona),el('p',[item.Piano,item.Locali].filter(Boolean).join(' · ')),link);
   fragment.append(row);
  }
  container.replaceChildren(fragment);
  byId('hs-stato').textContent=records.length?'Le schede seguono il catalogo di Habita Sicilia. Verifica con Salvatore prezzo e disponibilità prima della visita.':'Al momento il catalogo non mostra appartamenti in vendita a Canicattì. Puoi indicare qui sotto cosa stai cercando.';
 }
 function message(){
  const form=byId('hs-prepara');if(!form)return;
  const selling=form.dataset.tipo==='eredita';
  const base=selling?'Vendere casa ereditata':'Appartamenti';
  function paint(){
   const f=new FormData(form);
   const fields=Array.from(f.entries()).filter(([,v])=>v).map(([k,v])=>k+': '+v+'.');
   const msg=['Habita Sicilia · '+base,'Buongiorno Salvatore, '+(selling?'vorrei capire come vendere casa a Canicattì dopo una successione.':'cerco un appartamento da acquistare a Canicattì.'),...fields,selling?'Possiamo organizzare un primo confronto?':'Quali immobili potrei visitare?'].join('\n');
   byId('hs-testo').textContent=msg;action(byId('hs-chat'),msg);
   byId('hs-email').href='mailto:info@habitasicilia.it?subject='+encodeURIComponent('Habita Sicilia · '+base)+'&body='+encodeURIComponent(msg);
  }
  form.addEventListener('submit',e=>e.preventDefault());
  form.addEventListener('change',paint);
  form.addEventListener('reset',()=>setTimeout(paint,0));
  window.addEventListener('pageshow',paint);
  byId('hs-stampa').addEventListener('click',()=>window.print());
  paint();form.hidden=false;
 }
 function catalog(){
  const field=byId('filterKeyword'),empty=byId('nessuno');
  if(!field||!empty||!Array.isArray(list))return;
  const villa=byId('hs-ville-avviso');
  function suggest(){
   const term=field.value.toLowerCase().trim();
   const rental=byId('filterOperazione').value==='Affitto'||/\b(affitto|locazione)\b/i.test(term);
   const villas=/\b(vill[ae]|villett[ae]|villin[oi])\b/i.test(term);
   const goal=villas&&!rental?'Villette':!rental&&(/appartament/.test(term)||byId('filterTipologia').value==='Appartamento')?'Appartamenti':'Case';
   villa.hidden=!villas||rental;
   const subject=rental?'una casa in affitto':goal==='Villette'?'una villetta da acquistare':goal==='Appartamenti'?'un appartamento da acquistare':'una casa da acquistare';
   const zone=byId('filterZona'),parts=['Habita Sicilia · '+goal,'Buongiorno Salvatore, cerco '+subject+' a Canicattì.'];
   if(zone.value)parts.push('Zona: '+zone.options[zone.selectedIndex].text+'.');
   for(const [id,prefix,suffix] of [['maxEuro','Budget massimo',' €'],['minMq','Superficie minima',' mq']]){
    const raw=byId(id).value.trim();
    if(/^(?:\d{1,8}|\d{1,3}(?:[. ]\d{3}){1,2})$/.test(raw)){
     const n=Number(raw.replace(/[. ]/g,''));
     if(n>0&&n<100000000)parts.push(prefix+': '+n.toLocaleString('it-IT')+suffix+'.');
    }
   }
   parts.push('Possiamo verificare insieme le disponibilità?');
   action(byId('hs-domanda'),parts.join('\n'));
  }
  document.querySelectorAll('.filter-bar select,.filter-bar input').forEach(e=>e.addEventListener('input',suggest));
  byId('resetFilters').addEventListener('click',suggest);
  suggest();
 }
 function season(){
  const d=new Date();const show=d.getMonth()===11||(d.getMonth()===0&&d.getDate()<=6);
  if(!show)document.querySelectorAll('.festive-frame-wrap,#xmasMusicBtn').forEach(el=>el.hidden=true);
 }
 function prepare(){
  season();compare();message();catalog();
  const select=byId('hs-operazione');
  if(select)document.querySelectorAll('[data-valutazione]').forEach(a=>a.addEventListener('click',()=>{select.value='Richiedere una valutazione tecnica'}));
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',prepare);else prepare();
})();

(function(){
 const menu=document.querySelector('header .nav-container nav,header .navbar .nav-menu');
 if(!menu)return;
 const toggle=document.createElement('button');
 menu.id='hs-menu-principale';
 toggle.className='hs-menu-toggle';
 toggle.type='button';toggle.setAttribute('aria-controls',menu.id);
 function open(show){
  toggle.textContent=show?'Chiudi':'Menu';
  toggle.setAttribute('aria-expanded',String(show));
 }
 open(false);
 menu.before(toggle);
 toggle.addEventListener('click',()=>open(toggle.getAttribute('aria-expanded')!=='true'));
 menu.addEventListener('click',event=>{if(event.target.closest('a'))open(false)});
 document.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true'){
   open(false);toggle.focus();
  }
 });
})();
