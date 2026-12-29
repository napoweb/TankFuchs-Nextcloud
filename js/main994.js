(()=>{
'use strict'
const start=async()=>{
const root=document.getElementById('tf9')
if(!root)return
const demo=root.dataset.demo==='1',dav=root.dataset.dav
// Generated from appinfo/info.xml by tests/stampVersion994.js.
const bundledVersion994='9.11.1'
const appVersion992=root.dataset.version===bundledVersion994?root.dataset.version:bundledVersion994
// Local, per-browser use days. No payment or usage telemetry.
const supportKey982='tf982:support:'+dav
function supportDay982(){const d=new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000}
function supportState982(){
 try{
  const x=JSON.parse(localStorage.getItem(supportKey982)||'{}')
  return {days:Number.isInteger(x.days)?Math.max(0,Math.min(20,x.days)):0,last:Number.isInteger(x.last)?x.last:-1,until:Number.isInteger(x.until)?x.until:-1,hidden:x.hidden===true}
 }catch{return null}
}
function supportSave982(x){try{localStorage.setItem(supportKey982,JSON.stringify(x));return true}catch{return false}}
function supportVisit982(){
 if(demo||document.hidden)return null
 const s=supportState982(),d=supportDay982()
 if(!s)return null
 if(!s.hidden&&s.days<20&&d>s.last){
  s.days++;s.last=d
  if(!supportSave982(s))return null
 }
 return s
}
function supportOptions982(){
 return '<div class="supportOptions982"><p>Freiwilliger Beitrag zur Weiterentwicklung. Alle Funktionen bleiben kostenlos.</p><div class="row">'+[3,5,10].map(n=>'<a href="https://paypal.me/napoHD/'+n+'EUR" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">'+n+' €</a>').join('')+'<a href="https://paypal.me/napoHD" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">Freier Betrag</a></div><small>PayPal wird extern geöffnet. TankFuchs erhält keine Zahlungsdaten und prüft keine Zahlungen.</small></div>'
}
function supportBanner982(s){
 if(!s||s.hidden||s.days<20||supportDay982()<s.until)return ''
 return '<section class="box support982 supportCompact983"><strong>♥ TankFuchs freiwillig unterstützen</strong><div class="row"><button class="cta" type="button" data-support982="open">TankFuchs unterstützen</button><button type="button" data-support982="later">Später</button><button type="button" data-support982="hide">Nicht mehr anzeigen</button></div><div hidden class="supportChoices982">'+supportOptions982()+'</div></section>'
}

const $=q=>root.querySelector(q),esc=x=>String(x??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
const dt=x=>new Date(+x),day=x=>{let d=dt(x);return new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,16)}
const num=(n,p=2)=>n.toLocaleString('de-DE',{minimumFractionDigits:p,maximumFractionDigits:p}),eur=n=>num(n/100)+' €'
const err=m=>{throw Error(m)},enc=s=>new TextEncoder().encode(s),str=b=>new TextDecoder('utf-8',{fatal:true}).decode(b)
const hash=async b=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',b)),v=>v.toString(16).padStart(2,'0')).join('')
const hex=/^[0-9a-f]{64}$/,mb=1048576
let writable=false
let folder='TankFuchs/Sicherungen/Sync-v1',head='',tag='',rows={},tab=4,car='',year='',term='',busy=false,ready=false,checked='',urls=[],memory=new Map()
// A verified materialized Sync-v1 snapshot, scoped to the signed-in DAV account.
// Only metadata, never image bytes. Opt out and erase in Settings.
const startPref976='tf976:startup:'+dav
let startConfig976={fast:true,interval:30}
try{const p=JSON.parse(localStorage.getItem(startPref976)||'{}');if(typeof p.fast==='boolean')startConfig976.fast=p.fast;if([0,15,30,60,120,300].includes(p.interval))startConfig976.interval=p.interval}catch{}
let cloudVerified976=false,checking976=false,startup976=true,background976=null,cacheStamp976=0,cacheEpoch976=0,lastPoll976=0
let dbPromise976=null
function db976(){
 if(dbPromise976)return dbPromise976
 dbPromise976=new Promise((resolve,reject)=>{
  if(!window.indexedDB){reject(Error('Kein Browserspeicher'));return}
  let done=false
  const timer=setTimeout(()=>{done=true;reject(Error('Browserspeicher nicht verfügbar'))},1500)
  const r=indexedDB.open('TankFuchs-Web-976',1)
  r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains('snapshots'))r.result.createObjectStore('snapshots')}
  r.onsuccess=()=>{clearTimeout(timer);if(done){r.result.close();return}r.result.onversionchange=()=>r.result.close();resolve(r.result)}
  r.onerror=r.onblocked=()=>{clearTimeout(timer);done=true;reject(Error('Browserspeicher nicht verfügbar'))}
 }).catch(e=>{dbPromise976=null;throw e})
 return dbPromise976
}
async function cacheOp976(mode,op){
 const db=await db976()
 return new Promise((resolve,reject)=>{
  const tx=db.transaction('snapshots',mode)
  const req=op(tx.objectStore('snapshots'))
  tx.oncomplete=()=>resolve(req.result)
  tx.onabort=tx.onerror=()=>reject(tx.error||Error('Browserspeicher fehlgeschlagen'))
 })
}
async function clearCache976(){
 cacheEpoch976++;cacheStamp976=0
 try{await cacheOp976('readwrite',s=>s.delete(dav));return true}catch{return false}
}
function serviceBook812(raw){
 if(raw==null)return {enabled:false,hours:null,entries:[]}
 if(typeof raw!=='string'||raw.length>128000)throw Error('Ungültiges Wartungsbuch')
 const x=JSON.parse(raw),int=(v,m)=>v==null||Number.isSafeInteger(v)&&v>=0&&v<=m
 const str=(v,m)=>typeof v==='string'&&v.length<=m
 const day=v=>v==null||typeof v==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&v>='1900-01-01'&&Number.isFinite(Date.parse(v))&&new Date(v).toISOString().slice(0,10)===v
 if(!x||typeof x.enabled!=='boolean'||!int(x.hoursAt,253402300799999)||!int(x.hours,600000000)||!Array.isArray(x.entries)||x.entries.length>150)throw Error('Ungültiges Wartungsbuch')
 const seen=new Set()
 for(const e of x.entries){
  if(!e||!str(e.id,64)||!/^[a-zA-Z0-9-]{1,64}$/.test(e.id)||seen.has(e.id)||!['log','plan'].includes(e.kind)||!str(e.title,100)||!e.title.trim()||!day(e.date)||!int(e.km,100000000)||!int(e.minutes,600000000)||!int(e.cost,1000000000)||!str(e.shop,120)||!str(e.note,500)||!int(e.repeatMonths,120)||!int(e.repeatKm,1000000)||!int(e.repeatMinutes,600000)||e.repeatMonths===0||e.repeatKm===0||e.repeatMinutes===0||(e.repeatMonths!=null&&e.date==null)||(e.repeatKm!=null&&e.km==null)||(e.repeatMinutes!=null&&e.minutes==null)||(e.kind==='log'?e.date==null:e.date==null&&e.km==null&&e.minutes==null))throw Error('Ungültiger Wartungseintrag')
  seen.add(e.id)
 }
 return x
}
function serviceDialog812(id){
 const v=rows[id],original=v.service812,base=head,scope=folder
 let book=serviceBook812(original),editId=null
 const meter=meter880(book,fills(),id),originalMinutes=meter.minutes
 book.hours=originalMinutes
 const number=(name,label,value,step='1')=>'<label>'+label+'<input name="'+name+'" type="number" min="0" step="'+step+'" value="'+esc(value??'')+'"></label>'
 const draw=()=>{
  const odo=vehicleMetrics(id,v,fills()).odo
  const today=new Date(),date=[today.getFullYear(),String(today.getMonth()+1).padStart(2,'0'),String(today.getDate()).padStart(2,'0')].join('-')
  const rowsHtml=book.entries.map(e=>{
   const due=e.kind==='plan'&&((e.date&&e.date<=date)||(e.km!=null&&odo!=null&&+odo>=e.km)||(e.minutes!=null&&book.hours!=null&&book.hours>=e.minutes))
   return '<div class="box"><strong>'+esc(e.title)+'</strong><p>'+esc([e.kind==='plan'?(due?'Fällig':'Geplant'):'Wartung',e.date,e.km==null?null:e.km+' km',e.minutes==null?null:e.minutes/60+' h',e.cost==null?null:eur(e.cost)].filter(x=>x!=null).join(' · '))+'</p>'+esc(e.shop)+' '+esc(e.note)+(writable?'<div class="row"><button type="button" data-serviceedit="'+esc(e.id)+'">Bearbeiten</button>'+(e.kind==='plan'?'<button type="button" data-servicedone="'+esc(e.id)+'">Erledigt</button>':'')+'<button type="button" data-serviceremove="'+esc(e.id)+'">Entfernen</button></div>':'')+'</div>'
  }).join('')
  form.innerHTML='<div class="wide"><label><input id="serviceEnabled812" type="checkbox" '+(book.enabled?'checked':'')+(writable?'':' disabled')+'> Wartungsbuch aktiv</label></div>'+number('hours','Betriebsstundenzähler (h)',book.hours==null?'':book.hours/60,'any')+'<div class="wide">'+(meter.gap?'Laufzeiten fehlen. Stand vor der nächsten Ablesung korrigieren.':'Stand bei der letzten Tankung. Neue Laufzeiten werden addiert.')+rowsHtml+'</div>'+(writable?'<div class="wide row"><button type="button" id="newLog812">+ Wartung</button><button type="button" id="newPlan812">+ Erinnerung</button></div><div id="serviceEdit812" class="wide"></div><button class="wide cta" type="submit">Speichern</button>':'<small class="wide">Zum Ändern den Bearbeitungsmodus aktivieren.</small>')
  $('#serviceEnabled812').onchange=e=>book.enabled=e.target.checked
  form.elements.hours.disabled=!writable
  const updateHours=()=>{const h=form.elements.hours.value;book.hours=h===''?null:Math.round(Number(h)*60)}
  form.elements.hours.onchange=updateHours
  function edit(e){
   editId=e.id
   $('#serviceEdit812').innerHTML='<div class="form"><label>Arbeit<input id="seTitle812" maxlength="100" value="'+esc(e.title)+'"></label><label>Datum<input id="seDate812" type="date" value="'+esc(e.date||'')+'"></label>'+number('seKm812','km',e.km)+number('seH812','Stunden',e.minutes==null?'':e.minutes/60,'any')+number('seCost812','Kosten €',e.cost==null?'':e.cost/100,'0.01')+'<label>Werkstatt<input id="seShop812" maxlength="120" value="'+esc(e.shop)+'"></label><label>Notiz<textarea id="seNote812" maxlength="500">'+esc(e.note)+'</textarea></label>'+(e.kind==='plan'?number('seMonths812','Wiederholung Monate',e.repeatMonths)+number('seRepeatKm812','Wiederholung km',e.repeatKm)+number('seRepeatH812','Wiederholung Stunden',e.repeatMinutes==null?'':e.repeatMinutes/60,'any'):'')+'<button type="button" id="seApply812">Übernehmen</button><button type="button" id="seCancel812">Abbrechen</button></div>'
   $('#seCancel812').onclick=()=>{editId=null;$('#serviceEdit812').innerHTML=''}
   $('#seApply812').onclick=()=>{try{
    const n=(k,f=1)=>!form.elements[k]||form.elements[k].value===''?null:Math.round(Number(form.elements[k].value)*f)
    const item={...e,title:$('#seTitle812').value.trim(),date:$('#seDate812').value||null,km:n('seKm812'),minutes:n('seH812',60),cost:n('seCost812',100),shop:$('#seShop812').value,note:$('#seNote812').value,repeatMonths:n('seMonths812'),repeatKm:n('seRepeatKm812'),repeatMinutes:n('seRepeatH812',60)}
    const next={...book,entries:[...book.entries.filter(x=>x.id!==item.id),item]}
    serviceBook812(JSON.stringify(next));book=next;editId=null;$('#error').textContent='';draw()
   }catch(e){$('#error').textContent=e.message}}
  }
  if(writable){
   const fresh=kind=>edit({id:crypto.randomUUID(),kind,title:'',date:kind==='log'?date:null,km:kind==='log'&&odo!=null?+odo:null,minutes:null,cost:null,shop:'',note:'',repeatMonths:null,repeatKm:null,repeatMinutes:null})
   $('#newLog812').onclick=()=>fresh('log');$('#newPlan812').onclick=()=>fresh('plan')
   form.querySelectorAll('[data-serviceedit]').forEach(b=>b.onclick=()=>edit(book.entries.find(e=>e.id===b.dataset.serviceedit)))
   form.querySelectorAll('[data-servicedone]').forEach(b=>b.onclick=()=>{try{
    if(editId)err('Bitte zuerst die Bearbeitung abschließen.')
    const e=book.entries.find(x=>x.id===b.dataset.servicedone)
    if((e.repeatKm!=null&&odo==null)||(e.repeatMinutes!=null&&book.hours==null))err('Aktueller Zählerstand fehlt.')
    const log={...e,id:crypto.randomUUID(),kind:'log',date,km:odo==null?null:+odo,minutes:book.hours,repeatMonths:null,repeatKm:null,repeatMinutes:null}
    let nextDate=null
    if(e.repeatMonths!=null){const d=new Date(date+'T12:00:00Z'),day=d.getUTCDate();d.setUTCDate(1);d.setUTCMonth(d.getUTCMonth()+e.repeatMonths);const last=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,0)).getUTCDate();d.setUTCDate(Math.min(day,last));nextDate=d.toISOString().slice(0,10)}
    const next=e.repeatMonths!=null||e.repeatKm!=null||e.repeatMinutes!=null?{...e,date:nextDate,km:e.repeatKm==null?null:+odo+e.repeatKm,minutes:e.repeatMinutes==null?null:book.hours+e.repeatMinutes}:null
    const updated={...book,entries:[...book.entries.filter(x=>x.id!==e.id),log,...(next?[next]:[])]};serviceBook812(JSON.stringify(updated));book=updated;draw()
   }catch(e){$('#error').textContent=e.message}})
   form.querySelectorAll('[data-serviceremove]').forEach(b=>b.onclick=()=>{if(confirm('Eintrag entfernen? Erst Speichern übernimmt die Änderung.')){book.entries=book.entries.filter(e=>e.id!==b.dataset.serviceremove);draw()}})
  }
  submit=async()=>{if(editId)err('Bitte zuerst den Eintrag übernehmen oder abbrechen.');updateHours();if(head!==base||folder!==scope||rows[id]?.service812!==original)err('Zwischenzeitlich geändert. Bitte neu öffnen.');const raw=serviceBook812(original)
   const change=book.hours!==originalMinutes||raw.hoursAt==null&&book.hours!=null
   const data=JSON.stringify({...book,hours:change?book.hours:raw.hours,hoursAt:change?(book.hours==null?null:meter.last):raw.hoursAt});serviceBook812(data);await write(id,{...rows[id],service812:data})}
 }
 openDialog('Wartungsbuch · '+v.name,'',true)
 const badge=document.createElement('span')
 badge.className='serviceBeta814'
 badge.textContent='BETA'
 modal.querySelector('h2').append(' ',badge)
 draw()
}
const supportMail9111='napoweb.feedback@gmail.com'
function feedback812(){
 const contact='<a href="mailto:'+supportMail9111+'">'+supportMail9111+'</a>'
 openDialog('Feedback',`<section class="wide feedback9111">
  <div>Support · ${contact}</div>
  <div class="kinds9111" role="group" aria-label="Art des Feedbacks">
   <button type="button" aria-pressed="true">Fehler</button>
   <button type="button" aria-pressed="false">Idee</button>
  </div>
  <label>Kurzbeschreibung<input id="fbTitle812" maxlength="100" required></label>
  <label>Beschreibung<textarea id="fbBody812" maxlength="2000" rows="4" required></textarea></label>
  <label class="diag9111"><input type="checkbox" id="fbDiag9111">Browser und Betriebssystem anhängen</label>
  <small id="fbInfo9111" hidden></small>
  <small>Keine Zugangsdaten, API-Keys, Belege oder Tankdaten anhängen. GitHub-Meldungen sind öffentlich und benötigen ein Konto.</small>
  <button type="button" class="cta" id="fbMail812">Per E-Mail senden</button>
  <button type="button" id="fbGit812">Auf GitHub melden</button>
  <button type="button" id="fbCopy812">Text kopieren</button>
  <button type="button" id="fbShare9111">Teilen</button>
  <small role="status" id="fbStatus9111"></small>
  <textarea aria-label="Feedback manuell kopieren" id="fbManual9111" readonly hidden rows="4"></textarea>
 </section>`,false)
 form.querySelector('[type=submit]').remove()
 submit=async()=>{}
 modal.scrollTop=0
 const title=$('#fbTitle812'),body=$('#fbBody812'),diag=$('#fbDiag9111'),info=$('#fbInfo9111')
 const status=$('#fbStatus9111'),manual=$('#fbManual9111'),share=$('#fbShare9111')
 const actions=[$('#fbMail812'),$('#fbGit812'),$('#fbCopy812'),share]
 const kinds=[...form.querySelectorAll('.kinds9111 button')]
 const ua=navigator.userAgent
 const browser=ua.match(/(?:Edg|OPR|Firefox|FxiOS)\/\d+/)?.[0]||ua.match(/(?:Chrome|CriOS)\/\d+/)?.[0]||(/Safari/.test(ua)?'Safari':'Browser unbekannt')
 const os=ua.match(/Android|iPhone|iPad|Windows|Mac OS|Linux/)?.[0]||'System unbekannt'
 info.textContent=browser+' · '+os
 let kind='Fehler'
 function refresh(){
  for(const button of actions)button.disabled=!(title.value.trim()&&body.value.trim())
  info.hidden=!diag.checked
  manual.hidden=true;manual.value='';status.textContent=''
 }
 kinds.forEach(button=>button.onclick=()=>{
  kind=button.textContent
  for(const b of kinds)b.setAttribute('aria-pressed',String(b===button))
  refresh()
 })
 title.oninput=body.oninput=diag.onchange=refresh
 share.hidden=typeof navigator.share!=='function'
 refresh()
 function data(){
  const version='TankFuchs Nextcloud '+appVersion992
  const subject='['+version+'] '+kind+': '+title.value.trim()
  const message=body.value.trim()+'\n\n'+version+(diag.checked?'\n'+info.textContent:'')
  return {subject,message,text:subject+'\n\n'+message}
 }
 function fallback(text,reason){
  status.textContent=reason+' Bitte den Text manuell kopieren.'
  manual.hidden=false;manual.value=text;manual.focus();manual.select()
 }
 actions[0].onclick=()=>{
  const d=data()
  const url='mailto:'+supportMail9111+'?subject='+encodeURIComponent(d.subject)+'&body='+encodeURIComponent(d.message.replace(/\n/g,'\r\n'))
  status.textContent='Falls sich kein E-Mail-Programm öffnet, nutze „Text kopieren“.'
  location.href=url
 }
 actions[1].onclick=()=>{
  const d=data(),url='https://github.com/napoweb/TankFuchs-Nextcloud/issues/new?'+new URLSearchParams({title:d.subject,body:d.message})
  if(url.length>6500)return fallback(d.text,'Text zu lang für einen GitHub-Link.')
  window.open(url,'_blank','noopener,noreferrer')
 }
 actions[2].onclick=async()=>{
  const d=data()
  try{await navigator.clipboard.writeText(d.text);status.textContent='Kopiert.'}
  catch{fallback(d.text,'Zwischenablage nicht verfügbar.')}
 }
 share.onclick=async()=>{
  const d=data()
  try{await navigator.share({title:d.subject,text:d.text})}
  catch(e){if(e.name!=='AbortError')fallback(d.text,'Teilen ist nicht verfügbar.')}
 }
}
function validateRows976(next){
 if(!next||typeof next!=='object'||Array.isArray(next)||Object.keys(next).length>200000)err('Ungültiger Datenstand.')
 for(const [k,v] of Object.entries(next)){
  if(!/^[vf][a-z0-9-]{1,64}$/.test(k)||!v||typeof v!=='object'||Array.isArray(v))err('Datensatz ungültig.')
  if(k[0]==='f'&&(!Object.hasOwn(next,v.vehicleId)||!/^v/.test(v.vehicleId)||v.timestamp==null||v.timestamp===''||!Number.isFinite(+dt(v.timestamp))))err('Tankung ohne Fahrzeug oder Datum.')
  if(k[0]==='v')serviceBook812(v.service812)
  if(k[0]==='v'&&typeof v.name!=='string')err('Fahrzeug fehlt.')
  if(k[0]==='f'&&!validProfile991(v))err('Ungültiges Fahrprofil.')
  for(const [name,min,max] of (k[0]==='v'?[['defaultOffroadPercent',0,100]]:[['offroadPercent',0,100],['engineMinutes',1,600000]]))
   if(v[name]!=null&&(optionalInt987(v[name],min,max)===null||(k[0]==='f'&&(v.balanceOnly||(+v.reserveMl>0&&+v.reserveMl===+v.litersMilli)))))err('Ungültige Geländedaten.')
 }
}
async function restoreCache976(){
 if(demo||!startConfig976.fast||!window.isSecureContext||!crypto.subtle)return false
 try{
  const c=await cacheOp976('readonly',s=>s.get(dav))
  if(!c||typeof c.payload!=='string'||c.payload.length>16*mb||!hex.test(c.hash)||await hash(enc(c.payload))!==c.hash)return false
  const x=JSON.parse(c.payload)
  if(x.format!==1||x.scope!==path(folder)||!hex.test(x.head)||!Number.isFinite(x.saved)||Date.now()-x.saved>30*86400000||x.saved>Date.now()+60000||!Number.isInteger(x.count)||x.count<1||x.count>20000||!Array.isArray(x.recent)||x.recent.length>30||!Number.isFinite(Date.parse(x.last)))return false
  if(!x.recent.every(r=>typeof r.stand==='string'&&/^[a-f0-9]{12}$/.test(r.stand)&&['fahrzeuge','eintraege','entfernt'].every(k=>Number.isSafeInteger(r[k])&&r[k]>=0)))return false
  validateRows976(x.rows)
  rows=Object.assign(Object.create(null),x.rows);head=x.head;tag='';loadedFolder=folder;ready=true
  diag.count=x.count;diag.recent=x.recent;diag.last=x.last;diag.failure='';diag.scan=null
  checked=new Date(x.last).toLocaleTimeString('de-DE');cacheStamp976=x.saved
  return true
 }catch{return false}
}
async function persistCache976(){
 if(demo||!startConfig976.fast||!ready||!cloudVerified976||loadedFolder!==folder||!hex.test(head))return
 const epoch=cacheEpoch976,scope=path(folder),saved=Date.now(),id=head
 try{
  const payload=JSON.stringify({format:1,scope,head:id,saved,last:diag.last,count:diag.count,recent:diag.recent,rows})
  if(payload.length>16*mb)return
  const checksum=await hash(enc(payload))
  if(epoch!==cacheEpoch976||!startConfig976.fast||head!==id||scope!==path(folder)||!cloudVerified976)return
  await cacheOp976('readwrite',s=>s.put({payload,hash:checksum},dav))
  if(epoch===cacheEpoch976)cacheStamp976=saved
 }catch{/* Live synchronization remains available if browser storage is blocked. */}
}
async function denied976(e,scope){
 if(scope!==folder)return
 cloudVerified976=false;mode(false)
 if(e?.status===401||e?.status===403||e?.status===404&&e.pointer976){
  await clearCache976()
  if(scope!==folder)return
  rows=Object.create(null);head='';tag='';loadedFolder='';ready=false;diag.count=0;diag.recent=[];diag.scan=null;diag.last='';checked=''
  thumbs.clear();mode(false);render()
 }
}
function cloudWriteAllowed976(){return demo||cloudVerified976&&ready&&loadedFolder===folder}
function ensureEditing976(){
 if(!cloudWriteAllowed976()){message('Bitte zuerst den Cloud-Stand erfolgreich prüfen.');return false}
 if(writable)return true
 mode(true);return true
}

const logo='<svg viewBox="0 0 64 64" aria-hidden="true"><path fill="#f66b1b" d="M5 4l16 11h22L59 4l-1 22 5 17-31 18L1 43l5-17z"/><path fill="#612910" d="M10 12l8 5-8 4zm44 0-8 5 8 4z"/><path fill="#fff3de" d="M1 43q12-15 31 12 18-27 31-12L32 61z"/><g fill="#211915"><circle cx="20" cy="33" r="3"/><circle cx="44" cy="33" r="3"/><path d="M26 54q6-4 12 0l-6 7z"/></g></svg>'
const icon='<span class="icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M2 21h14M5 21V3h9v18M5 10h9m0 3h2q2 0 2 2v2a2 2 0 004 0V8l-4-4m1 2v4h3"/></svg></span>'
root.innerHTML='<div class="wrap"><div class="row spread"><div class="row logo">'+logo+'<span>Tank<span class="accent">Fuchs</span></span></div><div class="row"><small id="status" role="status"></small><button id="lock">Lesemodus · Bearbeiten aktivieren</button><button id="refresh">Aktualisieren</button><button id="settings" aria-label="Einstellungen" title="Einstellungen"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M10 2h4l.5 2.4 2 .8 2-1.3 2.8 2.8-1.3 2 .8 2 2.2.5v4l-2.2.5-.8 2 1.3 2-2.8 2.8-2-1.3-2 .8L14 23h-4l-.5-2.4-2-.8-2 1.3-2.8-2.8 1.3-2-.8-2L1 14v-4l2.2-.5.8-2-1.3-2 2.8-2.8 2 1.3 2-.8z"/><circle cx="12" cy="12" r="3.3"/></svg></button></div></div><div class="row tabs"></div><div class="alert" id="notice" role="alert"></div><div id="view"></div></div><dialog><div class="row spread"><h2></h2><button type="button" id="tf9-dismiss" aria-label="Schließen">✕</button></div><form class="form"></form><div class="alert" id="error" role="alert"></div></dialog>'
const modal=$('dialog'),form=$('form'),status=$('#status'),view=$('#view')
root.dataset.editable979='0'
function message(t){$('#notice').textContent=t}
function syncStatus(){
 status.textContent=demo?'Demo · nur im Arbeitsspeicher':checking976?(ready?'Cloud wird geprüft · '+(cloudVerified976?'letzter Stand':'lokale Vorschau'):'Cloud wird geladen …'):diag.failure?(ready?'Letzter Stand · Abgleich fehlgeschlagen':'Abgleich fehlgeschlagen'):cloudVerified976?'Cloud geprüft · '+checked:ready?'Lokale Vorschau · noch nicht geprüft':startup976?'Starte TankFuchs …':'Nicht verbunden'
 status.classList.toggle('syncPending976',!demo&&!cloudVerified976)
}
async function run(fn){
 if(busy)return
 background976?.abort();busy=true;message('');$('#error').textContent='';status.textContent='Bitte warten …'
 const locked=[...root.querySelectorAll('button:not(:disabled)')]
 locked.forEach(b=>b.disabled=true)
 try{await fn()}catch(e){(modal.open?$('#error'):$('#notice')).textContent=e.message}
 finally{busy=false;locked.forEach(b=>{if(b.isConnected)b.disabled=false});if(tab===3)updateReceiptSelection950();syncStatus()}
}
function path(s){
 const parts=s.trim().replace(/^\/+|\/+$/g,'').split('/')
 if(parts.some(x=>!x||x==='.'||x==='..'||/[\\\x00-\x1f]/.test(x))||parts.at(-1)!=='Sync-v1')err('Bitte den vollständigen Ordner bis einschließlich Sync-v1 angeben.')
 return parts.map(encodeURIComponent).join('/')
}
async function request(name,data,etag,signal,scope=folder){
 if(data&&(!writable||!cloudWriteAllowed976()||scope!==folder))err('Lesemodus oder ungeprüfter Cloud-Stand.')
 const url=new URL(dav+path(scope)+'/'+name,location.href)
 if(url.origin!==location.origin)err('Nextcloud-Adresse prüfen.')
 const token=document.head.dataset.requesttoken||window.OC?.requestToken
 if(!token)err('Anmeldung abgelaufen. Bitte die Seite neu laden.')
 const headers={requesttoken:token,'X-Requested-With':'XMLHttpRequest'}
 if(data){headers['Content-Type']='application/octet-stream';headers[etag?'If-Match':'If-None-Match']=etag||'*'}
 return fetch(url,{signal,headers,method:data?'PUT':'GET',body:data,credentials:'same-origin',cache:'no-store',redirect:'error'})
}
async function read(name,expected,signal,scope=folder){
 let r=await request(name,null,null,signal,scope)
 if(!r.ok)throw Object.assign(new Error(r.status===404?'Abgleich nicht gefunden oder unvollständig. In Android zuerst „Abgleich einrichten“ und den Ordner prüfen.':'Lesefehler HTTP '+r.status),{status:r.status})
 const limit=name==='head.bin'?64:32*mb
 if(+r.headers.get('Content-Length')>limit)err('Datei zu groß.')
 const b=new Uint8Array(await r.arrayBuffer())
 if(b.length>limit||expected&&await hash(b)!==expected)err('Ungültige Datei oder Prüfsumme.')
 return [b,r.headers.get('ETag')]
}
async function pointer(signal,scope=folder){
 let pair;try{pair=await read('head.bin',null,signal,scope)}catch(e){e.pointer976=true;throw e}
 const [b,t]=pair,h=str(b)
 if(!hex.test(h)||!/^"[^"]+"$/.test(t))err('Ungültiger Stand oder fehlendes ETag.')
 return [h,t]
}
// Der Sync-v1-Verlauf enthält weder Gerätekennung noch Änderungszeit.
const diag={last:'',failure:'',count:0,recent:[],scan:null}
function recordRevision(id,changes){
 const keys=Object.keys(changes)
 return {stand:id.slice(0,12),fahrzeuge:keys.filter(k=>k.startsWith('v')).length,
  eintraege:keys.filter(k=>k.startsWith('f')).length,entfernt:keys.filter(k=>changes[k]===null).length}
}
function markRead(){
 diag.last=new Date().toISOString()
 diag.failure=''
 checked=new Date(diag.last).toLocaleTimeString('de-DE')
}
function rememberRevision(count,latest,append){
 diag.count=count+(append?diag.count:0)
 diag.recent=latest.concat(append?diag.recent:[]).slice(0,30)
 diag.scan=null
 markRead()
}
function reason940(e){
 if(e.status===404)return 'Datei fehlt'
 if(e.status===401||e.status===403)return 'Zugriff verweigert. Anmeldung und Berechtigungen prüfen.'
 if(e.status)return 'Lesefehler HTTP '+e.status
 if(e.name==='TimeoutError')return 'Zeitüberschreitung'
 if(e instanceof TypeError)return 'Verbindung oder Antwort prüfen.'
 if(e instanceof SyntaxError)return 'Ungültiges Datenformat'
 return e.name==='Error'?e.message:'Prüfung fehlgeschlagen'
}
function failed940(e){
 diag.failure=e.status===404?'Sync-Daten fehlen. Ordner und Einrichtung auf Android prüfen.':reason940(e)
 if(tab===5)syncPanel()
}
async function load(){
 const scope=folder
 try{await readStand({scope})}
 catch(e){await denied976(e,scope);failed940(e);throw e}
}
function inventory940(){
 const refs=new Map()
 let vehicles=0,entries=0,receipts=0,photos=0
 for(const [key,f] of Object.entries(rows)){
  const car=key.startsWith('v')
  if(car)vehicles++
  else if(!f.balanceOnly)entries++
  const h=car?f.photo:f.receipt
  if(!h)continue
  if(car)photos++;else receipts++
  if(!refs.has(h))refs.set(h,[])
  refs.get(h).push(car?'Fahrzeugfoto':'Beleg')
 }
 return {vehicles,entries,receipts,photos,refs}
}
const stamp940=t=>t?new Date(t).toLocaleString('de-DE'):'Noch keine erfolgreiche Prüfung'
async function audit940(){
 const refs=inventory940().refs
 const result={zeit:new Date().toISOString(),gesamt:refs.size,geprueft:0,lesbar:0,bytes:0,probleme:[],abgebrochen:false}
 diag.scan=result
 const area=$('#audit940'),controller=new AbortController()
 area.innerHTML='<progress></progress><div class="row spread"><span role="status"></span><button>Abbrechen</button></div>'
 const p=area.querySelector('progress'),label=area.querySelector('span')
 p.max=Math.max(1,refs.size)
 area.querySelector('button').onclick=()=>controller.abort()
 for(const [h,uses] of refs){
  if(controller.signal.aborted)break
  p.value=result.geprueft
  label.textContent='Prüfe Bild '+(result.geprueft+1)+' von '+refs.size
  const stop=new AbortController()
  const cancel=()=>stop.abort()
  controller.signal.addEventListener('abort',cancel)
  const timer=setTimeout(cancel,45000)
  try{
   if(typeof h!=='string'||!hex.test(h))err('Ungültiger Bildverweis')
   const [bytes]=await read('m-'+h+'.bin',h,stop.signal)
   result.bytes+=bytes.length
   imageType(bytes)
   let bitmap
   try{bitmap=await createImageBitmap(new Blob([bytes]))}
   catch{err('Bild nicht lesbar')}
   bitmap.close()
   result.lesbar++
  }catch(e){
   if(controller.signal.aborted)break
   result.probleme.push({bild:typeof h==='string'&&hex.test(h)?h.slice(0,12):'–',
    typ:[...new Set(uses)].join(' / '),grund:stop.signal.aborted?'Zeitüberschreitung':reason940(e)})
  }finally{
   clearTimeout(timer)
   controller.signal.removeEventListener('abort',cancel)
  }
  result.geprueft++
 }
 result.abgebrochen=result.geprueft<refs.size
 if(tab===5)syncPanel()
}
function amount940(n,one,many){return num(n,0)+' '+(n===1?one:many)}
function syncPanel(){
 const {vehicles,entries,receipts,photos,refs}=inventory940()
 const {failure,last,count,recent,scan}=diag
 const good=!demo&&cloudVerified976&&last&&!failure
 const title=demo?'Demo':failure?'Abgleich fehlgeschlagen':good?'Nextcloud erreichbar':ready?'Lokale Vorschau · noch nicht geprüft':'Noch nicht geprüft'
 const report={version:'9.9.1',erstellt:new Date().toISOString(),status:title,letzteErfolgreichePruefung:last||null,
  fehler:failure||null,stand:head.slice(0,12),fahrzeuge:vehicles,tankbuch:entries,belege:receipts,
  fahrzeugfotos:photos,bilddateien:refs.size,bildpruefung:scan,anzahlStaende:count,verlauf:recent}
 const metrics=ready?[['Fahrzeuge',vehicles],['Tankbucheinträge',entries],['Belege',receipts]]:[]
 view.innerHTML=`
 <div class="row spread"><h1>Synchronisation</h1><button id="report940">Diagnosebericht ↓</button></div>
 <section class="box sync940">
  <div class="row spread"><div>
   <h2 class="${good?'ok':'accent'}" role="status">● ${title}</h2>
   <small>Zuletzt erfolgreich geprüft · ${stamp940(last)}</small>
  </div>${demo?'':'<button class="cta" id="pull940">Jetzt abgleichen</button>'}</div>
  ${failure?'<p>'+esc(failure)+(ready?' Angezeigt wird der letzte geladene Stand.':'')+'</p>':''}
  <p>${esc(loadedFolder||folder)}</p>
  <small>Der Abgleich lädt Änderungen aus Nextcloud. Wann das Handy zuletzt synchronisiert hat, ist in Sync-v1 nicht gespeichert.</small>
 </section>
 ${ready?`<div class="grid">${metrics.map(([k,n])=>kpi(k,num(n,0))).join('')}</div>
 <div class="columns940">
 <section class="box sync940">
 <h2>Bilddateien</h2>
 <p>${amount940(photos,'Fahrzeugfoto','Fahrzeugfotos')} · ${amount940(receipts,'Beleg','Belege')} · ${amount940(refs.size,'Datei','verschiedene Dateien')}</p>
 <small>Die Prüfung lädt aktuell verknüpfte Originale einmal pro Datei und prüft Prüfsumme und Lesbarkeit. Ältere Bilder aus der Historie zählen nicht mit.</small>
 <div id="audit940">
 ${scan?`<strong class="${scan.abgebrochen||scan.probleme.length?'accent':'ok'}">${scan.abgebrochen?'Abgebrochen · ':''}${scan.lesbar} von ${scan.gesamt} lesbar · ${num(scan.bytes/mb)} MiB</strong>
 <small>${stamp940(scan.zeit)} · ${scan.geprueft} geprüft · Größe der Dateien mit bestätigter Prüfsumme</small>
 ${scan.probleme.slice(0,15).map(x=>'<p>'+esc(x.typ+' · '+x.bild+' · '+x.grund)+'</p>').join('')}
 ${scan.probleme.length>15?'<small>Alle Probleme stehen im Bericht.</small>':''}`:''}
 ${!demo&&refs.size?'<button id="test940">Bilder prüfen</button>':''}
 </div></section>
 <section class="box sync940">
 <h2>Verlauf · ${amount940(count,'Stand','Stände')}</h2>
 <small>Bis zu 30 letzte Stände, neuester zuerst. Die Zahlen enthalten auch Löschungen.</small>
 <div class="log940">${recent.map((r,i)=>`<div><b class="${i?'':'accent'}">#${count-i} · ${r.stand}</b><small>${amount940(r.fahrzeuge,'Fahrzeug','Fahrzeuge')} · ${amount940(r.eintraege,'Eintrag','Einträge')} · ${r.entfernt} gelöscht</small></div>`).join('')}</div>
 </section></div>`:'<p>Für die Übersicht zuerst den Sync-v1-Ordner laden.</p>'}
 <small>Der JSON-Bericht enthält technische Kennungen und Zähler, keine Fotos, Fahrzeugnamen oder Tankstellen.</small>`
 if($('#pull940'))$('#pull940').onclick=()=>run(load)
 if($('#test940'))$('#test940').onclick=()=>run(audit940)
 $('#report940').onclick=()=>{
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([JSON.stringify(report,null,2)],{type:'application/json'}))
  a.download='TankFuchs-Diagnose.json';a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 }
}

async function readStand({scope=folder,signal,guard=()=>true,prefetched=null}={}){
 if(demo){ready=true;cloudVerified976=true;render();return}
 if(!window.isSecureContext||!crypto.subtle)err('Bitte Nextcloud über HTTPS öffnen.')
 const anchor=loadedFolder===scope?head:'',baseRows=rows,wasVerified=cloudVerified976
 const current=()=>!signal?.aborted&&scope===folder&&guard()
 const [h,t]=prefetched||await pointer(signal,scope)
 if(!current())return
 if(h===anchor&&ready){
  tag=t;cloudVerified976=true;markRead()
  if(!wasVerified)render();else if(tab===5)syncPanel()
  if(Date.now()-cacheStamp976>86400000)void persistCache976()
  return
 }
 cloudVerified976=false;syncStatus()
 const seen=new Set(),next=Object.create(null)
 let id=h,total=0,latest=[]
 while(id&&id!==anchor){
  if(!current())return
  if(!hex.test(id)||seen.has(id)||seen.size>=20000)err('Ungültige oder zu lange Historie.')
  seen.add(id)
  if(!ready&&(seen.size===1||seen.size%10===0))status.textContent='Lade Historie · '+seen.size+' Stände …'
  const [b]=await read('r-'+id+'.bin',id,signal,scope)
  if((total+=b.length)>512*mb)err('Historie zu groß.')
  const f=JSON.parse(str(b))
  if(f.format!==1||typeof f.parent!=='string'||!f.changes||typeof f.changes!=='object'||Array.isArray(f.changes))err('Unbekanntes Sync-Format.')
  for(const [k,v] of Object.entries(f.changes)){
   if(!/^[vf][a-z0-9-]{1,64}$/.test(k)||v!==null&&typeof v!=='string')err('Datensatz ungültig.')
   if(!(k in next))next[k]=v===null?null:JSON.parse(v)
  }
  if(latest.length<30)latest.push(recordRevision(id,f.changes))
  id=f.parent
 }
 if(anchor&&id===anchor)for(const [k,v] of Object.entries(baseRows))if(!(k in next))next[k]=v
 for(const k of Object.keys(next))if(next[k]===null)delete next[k]
 validateRows976(next)
 if(!current())return
 rememberRevision(seen.size,latest,!!anchor&&id===anchor)
 loadedFolder=scope;rows=next;head=h;tag=t;ready=true;cloudVerified976=true;render();void persistCache976()
}
async function immutable(name,b,h){
 const res=await request(name,b)
 if(!res.ok&&res.status!==412)err('Upload fehlgeschlagen (HTTP '+res.status+').')
 await read(name,h)
}
// A user-confirmed vehicle deletion is one atomic revision, including every child.
async function deleteFamily990(key,expectedHead,expectedFolder){
 if(!writable||!cloudWriteAllowed976()||folder!==expectedFolder||head!==expectedHead||!key.startsWith('v')||!rows[key])err('Stand geändert. Bitte aktualisieren.')
 const refs=[key,...Object.keys(rows).filter(id=>id.startsWith('f')&&rows[id].vehicleId===key)]
 const changes=Object.fromEntries(refs.map(id=>[id,null]))
 if(!demo){
  const [h,t]=await pointer()
  if(h!==head||t!==tag)err('Inzwischen geändert. Bitte aktualisieren.')
  const bytes=enc(JSON.stringify({format:1,parent:head,changes,confirmedDeletes:refs}))
  if(bytes.length>8*mb)err('Zu viele Einträge in einer Änderung.')
  const id=await hash(bytes)
  await immutable('r-'+id+'.bin',bytes,id)
  const response=await request('head.bin',enc(id),tag)
  if(response.status===412)err('Parallel geändert. Bitte aktualisieren.')
  if(!response.ok)err('Speicherfehler HTTP '+response.status+'. Bitte aktualisieren.')
  const [actual,newTag]=await pointer()
  if(actual!==id)err('Stand geändert. Bitte aktualisieren.')
  head=actual;tag=newTag;rememberRevision(1,[recordRevision(actual,changes)],true)
 }
 for(const ref of refs)delete rows[ref]
 if(car===key)car=''
 modal.close();render();void persistCache976()
 message('Fahrzeug und '+(refs.length-1)+' Tankbucheinträge gelöscht. Sync-Historie bleibt erhalten.')
}
async function write(key,obj,media){
 if(!writable)err('Lesemodus aktiv. Zum Speichern zuerst Bearbeiten aktivieren.')
 const value=JSON.stringify(obj).replaceAll('/','\\/')
 if(enc(value).length>512*1024)err('Eintrag zu groß.')
 if(demo){if(media)memory.set(media.h,media.b)}
 else{
  const [h,t]=await pointer()
  if(h!==head||t!==tag)err('Inzwischen geändert. Deine Eingaben bleiben hier sichtbar. Bitte kopieren, schließen und aktualisieren.')
  const patch=enc(JSON.stringify({format:1,parent:head,changes:{[key]:value}})),newId=await hash(patch)
  if(media)await immutable('m-'+media.h+'.bin',media.b,media.h)
  await immutable('r-'+newId+'.bin',patch,newId)
  const res=await request('head.bin',enc(newId),tag)
  if(res.status===412)err('Parallel geändert. Eingaben kopieren, schließen und aktualisieren.')
  if(!res.ok)err('Speicherfehler HTTP '+res.status+'. Bitte aktualisieren.')
  const [actual,newTag]=await pointer()
  if(actual!==newId)err('Stand hat sich geändert. Vor erneutem Speichern aktualisieren.')
  head=actual;tag=newTag;rememberRevision(1,[recordRevision(actual,{[key]:value})],true)
 }
 if(key[0]==='v')garageFilter=obj.archived?'archive':'active'
 rows[key]=obj;modal.close();render();void persistCache976()
}
const thumbs=new Map(),pending=new Map()
const prefix='tf902:'+dav+'|'
let enabled=false,loadedFolder=''
try{enabled=sessionStorage.getItem(prefix)==='1'}catch{}
function previewSetting976(value){
 enabled=value
 try{
  for(const k of Object.keys(sessionStorage))if(k.startsWith(prefix))sessionStorage.removeItem(k)
  if(enabled)sessionStorage.setItem(prefix,'1')
 }catch{enabled=false;message('Tab-Speicher nicht verfügbar.')}
}
async function photo(h,node){
 try{
  if(!hex.test(h))err('Bildverweis ungültig')

  const k=prefix+folder+':'+h

  if(!node.dataset.image){
   const b=demo?memory.get(h):
    (await read('m-'+h+'.bin',h))[0]

   if(!node.isConnected)return

   const url=URL.createObjectURL(new Blob([b]))
   urls.push(url)
   node.src=url
   return
  }

  let src=thumbs.get(k)

  if(!src&&enabled){
   try{
    src=sessionStorage.getItem(k)
   }catch{}
  }

  if(!src){
   if(!pending.has(k)){
    pending.set(k,(async()=>{
     const b=demo?memory.get(h):
      (await read('m-'+h+'.bin',h))[0]

     const img=await createImageBitmap(new Blob([b]))

     try{
      const c=document.createElement('canvas')

      const r=Math.min(
       1,
       640/img.width,
       420/img.height
      )

      c.width=Math.max(1,Math.round(img.width*r))
      c.height=Math.max(1,Math.round(img.height*r))

      c.getContext('2d').drawImage(
       img,0,0,c.width,c.height
      )

      return c.toDataURL('image/webp',0.86)

     }finally{
      img.close()
     }
    })().finally(()=>pending.delete(k)))
   }

   src=await pending.get(k)
  }

  thumbs.set(k,src)

  if(thumbs.size>24){
   thumbs.delete(thumbs.keys().next().value)
  }

  if(enabled){
   try{
    sessionStorage.setItem(k,src)
   }catch{}
  }

  if(node.isConnected)node.src=src
  return src

 }catch{
  node.alt='Foto nicht verfügbar'
  return null
 }
}
function cars(){return Object.entries(rows).filter(([k])=>k[0]==='v').sort((a,b)=>a[1].name.localeCompare(b[1].name,'de'))}
function fills(){return Object.entries(rows).filter(([k,f])=>k[0]==='f'&&!f.balanceOnly).sort((a,b)=>b[1].timestamp-a[1].timestamp)}
const option=(id,label,sel)=>'<option value="'+esc(id)+'" '+(id===sel?'selected':'')+'>'+esc(label)+'</option>'
const list=(id,opts,sel)=>'<select aria-label="'+id+'" name="'+id+'">'+opts.map(([k,t])=>option(k,t,sel)).join('')+'</select>'
const station=f=>+f.reserveMl<0?'Aus Kanister':f.stationName||(+f.reserveMl?'Kanisterkauf':'Tankstelle unbekannt')
const kpi=(title,val,c='')=>'<div class="box kpi"><small>'+title+'</small><strong class="value '+c+'">'+val+'</strong></div>'



let pick913='',back913=false
// Shared vehicle selection. The quad journal requires one concrete vehicle.
function vehicleRail986(fleet,selected=car,allowAll=true){
 const options=allowAll?[['',{name:'Alle Fahrzeuge'}],...fleet]:fleet
 return '<div class="rail vehicleRail986" role="group" aria-label="Fahrzeugauswahl">'+options.map(([id,v])=>'<button type="button" data-vehicle986="'+esc(id)+'" aria-pressed="'+String(id===selected)+'">'+(v.photo?'<img alt="" data-image="'+esc(v.photo)+'">':'')+'<span>'+esc(v.name+(v.archived?' · Archiv':''))+'</span></button>').join('')+'</div>'
}
function selectVehicle986(id,keyboardFocus=false){
 car=id
 if(tab===7)quadState975.vehicle=id
 if(tab===2&&id&&garageFilter!=='all')garageFilter=rows[id]?.archived?'archive':'active'
 if(tab===6){stationState970.vehicle=id;saveStationPref970()}
 render()
 const button=view.querySelector('[data-vehicle986][aria-pressed=true]')
 if(keyboardFocus)button?.focus({preventScroll:true})
}



root.addEventListener('click',e=>{

 const b=e.target.closest('button')

 if(!b||!view.contains(b))return

 if(back913&&b.hasAttribute('data-reset')){

  e.stopPropagation()

  if(busy)return

  month=''
  back913=false
  tab=4

  render()

  return
 }

 if(tab!==4){
  if(b.dataset.month)back913=false
  return
 }

 if(!b.dataset.pick&&
    !b.dataset.month&&
    b.dataset.tab!=='0')return

 e.stopPropagation()

 if(busy)return

 if(tab===4&&b.dataset.pick){

  pick913=pick913===b.dataset.pick?
   '':b.dataset.pick
  car=pick913

  const y=root.scrollTop

  const box=view.querySelector('.panels904')

  box.outerHTML=panels913(fills())

  mark913()

  view.style.paddingBottom=''

  const gap=y+root.clientHeight-root.scrollHeight

  if(gap>0)
   view.style.paddingBottom=gap+'px'

  root.scrollTop=y

  return
 }

 car=pick913

 term=year=''

 month=b.dataset.month||''

 back913=!!month

 tab=0

 render()

},true)

function mark913(){

 view.querySelectorAll('.car904[data-pick]').forEach(b=>{

  const on=b.dataset.pick===pick913

  b.setAttribute('aria-pressed',String(on))

  b.title=on?
   'Alle Fahrzeuge anzeigen':
   'Übersicht filtern'

  b.style.borderColor=on?'var(--a)':''

  b.style.boxShadow=on?
   'inset 4px 0 var(--a)':''

 })
}

function vehicleMetrics(k,v,entries){
  const all=entries.filter(([,f])=>f.vehicleId===k).map(x=>x[1])

  const a=all.filter(f=>+f.reserveMl!==+f.litersMilli).reverse()

  let start=null,last=null,pending=0,km=0,ml=0

  a.forEach((f,i)=>{

   const n=+f.odometerKm
   const q=+f.litersMilli-Math.max(0,+f.reserveMl)

   if(!Number.isFinite(n)||n<0||!(q>0)||
    [a[i-1],a[i+1]].some(x=>x&&+x.timestamp===+f.timestamp)){
    start=last=null
    pending=0
    return
   }

   if(f.missingBefore||
    last!==null&&(n<last||n-last>2000)){
    start=null
    pending=0
   }

   last=n

   if(start===null){
    if(f.fullTank)start=n
    return
   }

   pending+=q

   if(f.fullTank&&n>start){
    km+=n-start
    ml+=pending
    pending=0
    start=n
   }
  })

  const odo=a.at(-1)?.odometerKm??v.startKm

  const cost=all.reduce((t,f)=>
   t+(+f.reserveMl<0?0:+f.totalCents),0)

 return {all,odo,ml,km,cost}
}
let garageFilter='active'
function garage(fleet,entries){
 const active=fleet.filter(([,v])=>!v.archived).length
 const tabs=[['active','Aktiv',active],['archive','Archiv',fleet.length-active],['all','Alle',fleet.length]]
 if(car&&garageFilter!=='all')garageFilter=rows[car]?.archived?'archive':'active'
 const visible=fleet.filter(([id,v])=>(!car||id===car)&&(garageFilter==='all'||!!v.archived===(garageFilter==='archive')))
 const cards=visible.map(([key,v])=>{
  const id=esc(key)
  const {all,odo,ml,km,cost}=vehicleMetrics(key,v,entries)
  const badges=[v.fuelType,v.offroad&&'Gelände',v.canister&&'Kanister',v.archived&&'Archiv'].filter(Boolean)
  const picture=v.photo?'<img class="tf-car" data-image="'+esc(v.photo)+'" alt="Fahrzeugfoto">':logo
  return `<article class="box vehicle920 editCard977">
   ${cardPen977(id,"Fahrzeug")}
   <div class="row badges920">${badges.map(x=>'<small>'+esc(x)+'</small>').join('')}</div>
   <div class="hero920">${v.photo?'<button data-zoomcar="'+id+'" aria-label="Foto vergrößern">'+picture+'<span>Vergrößern ↗</span></button>':picture}</div>
   <h2>${esc(v.name)}</h2>
   <small>${all.length} Einträge · ${odo==null?'Kein Kilometerstand':num(+odo,0)+' km'}</small>
   ${v.vehicleNote?'<p>'+esc(v.vehicleNote)+'</p>':''}
   <div class="row spread metrics">
    <span><small>Ø l/100 km</small><b>${km?num(ml/km/10,1):'–'}</b></span>
    <span><small>Ausgaben</small><b class="accent">${eur(cost)}</b></span>
   </div>
   <div class="row actions920">
    <button data-book="${id}">Tankbuch</button><button data-service812="${id}">Wartungsbuch <span class="serviceBeta814">BETA</span></button>
   </div>
  </article>`
 }).join('')
 return vehicleRail986(fleet)+'<div class="row space tabs920">'+tabs.map(([k,label,n])=>`<button data-garage="${k}" aria-pressed="${garageFilter===k}">${label} · ${n}</button>`).join('')+
 '</div><div class="grid garage920">'+(cards||'<p>Keine Fahrzeuge in dieser Auswahl.</p>')+'</div>'
}
// Mask edits are confined to the browser. The original decoded pixels remain
// immutable; only the alpha channel is edited until the user saves a new PNG.
function vehiclePhoto(pic){
 const pane=document.createElement('section')
 pane.className='wide studio920 studio980'
 pane.innerHTML=`<div class="zoom"><canvas aria-label="Fahrzeugvorschau"></canvas></div>
 <div class="row photoActions980"><button type="button" data-scale>Vergrößern</button>
 ${writable?'<button type="button" data-cut>Automatisch freistellen</button><button type="button" data-undo980>Rückgängig</button><button type="button" data-original>Original</button>':''}</div>
 ${writable?'<div class="row photoTools980" role="group" aria-label="Freistellwerkzeuge"><button type="button" data-tool980="view" aria-pressed="true">Ansicht</button><button type="button" data-tool980="pick" aria-pressed="false">Farbpicker</button><button type="button" data-tool980="erase" aria-pressed="false">Radierer</button><button type="button" data-tool980="restore" aria-pressed="false">Wiederherstellen</button></div><div class="photoSettings980"><label data-tune>Toleranz <output data-tolerance980>48</output><input type="range" min="5" max="160" value="48" aria-label="Farbtoleranz"></label><label hidden data-brush980>Pinselgröße <output data-size980>5 %</output><input type="range" min="1" max="25" value="5" aria-label="Pinselgröße"></label></div>':''}
 <small role="status"></small>`
 form.prepend(pane)
 const canvas=pane.querySelector('canvas'),ctx=canvas.getContext('2d',{willReadFrequently:true})
 const hint=pane.querySelector('small'),scale=pane.querySelector('[data-scale]')
 const file=form.querySelector('[type=file]'),remove=form.querySelector('[name=remove]')
 const tune=pane.querySelector('[data-tune]'),slider=tune?.querySelector('input')
 const brush=pane.querySelector('[data-brush980]'),brushSize=brush?.querySelector('input')
 const save=form.querySelector('[type=submit]'),undo=pane.querySelector('[data-undo980]')
 let revision=0,loading=false,failed=false,readyImage=false,source=null,frame=null,original=null,mask=null,initial=0,visible=0,history=[],tool='view',stroke=null
 function active(){return readyImage&&writable&&cloudWriteAllowed976()&&!busy&&!loading}
 function controls(){
  if(!writable)return
  pane.querySelectorAll('button:not([data-scale]),input').forEach(el=>el.disabled=!readyImage||loading)
  undo.disabled=!readyImage||loading||!history.length
  if(save)save.disabled=loading||failed||(readyImage&&visible===0)
 }
 function status(msg=''){
  if(!writable){hint.textContent='';return}
  const guidance=tool==='pick'?'Hintergrundfarbe im Bild anklicken. Nur zusammenhängende ähnliche Pixel werden entfernt.':
   tool==='erase'?'Über unerwünschte Stellen malen.':tool==='restore'?'Über entfernte Stellen malen, um Originalpixel wiederherzustellen.':
   'Automatisch freistellen oder Farbpicker, Radierer und Wiederherstellen nutzen.'
  hint.textContent=msg||((visible===0?'Alles transparent – bitte rückgängig machen oder wiederherstellen. ':visible!==initial?'Vorschau geändert · wird erst beim Speichern synchronisiert. ':'')+guidance)
  controls()
 }
 function selectTool(next){
  tool=next;canvas.dataset.tool980=next
  pane.querySelectorAll('[data-tool980]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tool980===next)))
  if(tune)tune.hidden=next==='erase'||next==='restore'
  if(brush)brush.hidden=next!=='erase'&&next!=='restore'
  if(readyImage)status()
 }
 function pushHistory(before=mask.slice()){
  history.push(before);if(history.length>8)history.shift()
 }
 function redraw(){
  visible=0
  for(let i=0;i<mask.length;i++){frame.data[4*i+3]=mask[i];if(mask[i])visible++}
  ctx.putImageData(frame,0,0)
 }
 function change(i,alpha){
  if(mask[i]===alpha)return false
  if(mask[i]&&!alpha)visible--;else if(!mask[i]&&alpha)visible++
  mask[i]=alpha;frame.data[4*i+3]=alpha
  return true
 }
 // Flood only connected pixels similar to the picked source color; unlike a
 // global color key, a disconnected vehicle part of the same color is safe.
 function flood(seed,auto=false){
  if(!active())return
  const w=canvas.width,h=canvas.height,d=source.data,n=w*h
  if(!auto&&!mask[seed]){status('Bitte einen sichtbaren Hintergrundbereich auswählen.');return}
  const before=mask.slice(),queue=new Uint32Array(n),seen=new Uint8Array(n)
  const corners=[0,w-1,w*(h-1),n-1]
  const solidCorners=corners.filter(i=>original[i]>0)
  if(auto&&!solidCorners.length){status('Die Bildecken sind bereits transparent. Farbpicker oder Radierer für weitere Korrekturen nutzen.');return}
  const rgb=auto?[0,1,2].map(c=>solidCorners.map(i=>d[4*i+c]).sort((a,b)=>a-b)[Math.floor((solidCorners.length-1)/2)]):[d[4*seed],d[4*seed+1],d[4*seed+2]]
  const limit=Number(slider.value)**2
  let end=0,removed=0
  function add(i){
   if(seen[i])return
   seen[i]=1;const p=4*i
   if(!mask[i]){if(!auto||original[i])return}
   else{
    if((d[p]-rgb[0])**2+(d[p+1]-rgb[1])**2+(d[p+2]-rgb[2])**2>limit)return
    if(change(i,0))removed++
   }
   queue[end++]=i
  }
  if(auto){
   for(let x=0;x<w;x++){add(x);add((h-1)*w+x)}
   for(let y=0;y<h;y++){add(y*w);add(y*w+w-1)}
  }else add(seed)
  for(let i=0;i<end;i++){
   const k=queue[i]
   if(k%w)add(k-1);if(k%w<w-1)add(k+1);if(k>=w)add(k-w);if(k<n-w)add(k+w)
  }
  if(!removed||visible===0||(auto&&visible<initial*.02)){
   mask=before;redraw()
   status(removed?'Zu viel Bildfläche würde entfernt. Bitte kleinere Toleranz oder Radierer verwenden.':'Kein passender Bereich gefunden. Toleranz anpassen.');return
  }
  pushHistory(before);ctx.putImageData(frame,0,0);status()
 }
 function point(e){
  const r=canvas.getBoundingClientRect()
  return {x:Math.min(canvas.width-1,Math.max(0,Math.floor((e.clientX-r.left)*canvas.width/r.width))),y:Math.min(canvas.height-1,Math.max(0,Math.floor((e.clientY-r.top)*canvas.height/r.height)))}
 }
 function brushLine(a,b){
  const w=canvas.width,h=canvas.height,r=Math.max(1,Math.min(w,h)*Number(brushSize.value)/200)
  const x0=Math.max(0,Math.floor(Math.min(a.x,b.x)-r)),x1=Math.min(w-1,Math.ceil(Math.max(a.x,b.x)+r))
  const y0=Math.max(0,Math.floor(Math.min(a.y,b.y)-r)),y1=Math.min(h-1,Math.ceil(Math.max(a.y,b.y)+r))
  const dx=b.x-a.x,dy=b.y-a.y,len=dx*dx+dy*dy
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
   const t=len?Math.max(0,Math.min(1,((x-a.x)*dx+(y-a.y)*dy)/len)):0
   if((x-a.x-t*dx)**2+(y-a.y-t*dy)**2>r*r)continue
   const i=y*w+x
   if(change(i,tool==='restore'?original[i]:0))stroke.changed=true
  }
  ctx.putImageData(frame,0,0,x0,y0,x1-x0+1,y1-y0+1);controls()
 }
 function endStroke(e){
  if(!stroke||stroke.id!==e.pointerId)return
  const previous=stroke;stroke=null
  if(previous.changed)pushHistory(previous.before)
  status()
 }
 scale.onclick=()=>{
  const large=canvas.classList.toggle('large920')
  scale.textContent=large?'Einpassen':'Vergrößern'
 }
 function reset(){
  if(!active())return
  if(visible!==initial){pushHistory();mask=original.slice();redraw()}
  selectTool('view');status('Originalvorschau wiederhergestellt.')
 }
 async function loadPhoto(f){
  const token=++revision
  readyImage=failed=false;stroke=null;history=[];source=frame=original=mask=null;initial=visible=0
  loading=!!(pic||f)
  pane.hidden=!loading;controls()
  if(!loading)return
  canvas.width=1;hint.textContent='Bild wird geladen …'
  try{
   if(f&&(!f.size||f.size>10*mb||!['image/jpeg','image/webp','image/png'].includes(f.type)))err('JPG, PNG oder WebP bis 10 MB wählen.')
   const blob=f||new Blob([demo?memory.get(pic):(await read('m-'+pic+'.bin',pic))[0]])
   const bm=await createImageBitmap(blob)
   try{
    if(token!==revision||!pane.isConnected)return
    const ratio=Math.min(1,1600/Math.max(bm.width,bm.height))
    canvas.width=Math.max(1,Math.round(bm.width*ratio));canvas.height=Math.max(1,Math.round(bm.height*ratio))
    ctx.drawImage(bm,0,0,canvas.width,canvas.height)
    source=ctx.getImageData(0,0,canvas.width,canvas.height)
    frame=new ImageData(new Uint8ClampedArray(source.data),canvas.width,canvas.height)
    original=new Uint8Array(canvas.width*canvas.height)
    for(let i=0;i<original.length;i++){original[i]=source.data[4*i+3];if(original[i])initial++}
    mask=original.slice();visible=initial;readyImage=true
    selectTool('view')
   }finally{bm.close()}
  }catch{
   if(token===revision){
    failed=!!f
    hint.textContent=f?'Bild ungültig. Bitte JPG, PNG oder WebP bis 10 MB wählen.':'Foto nicht verfügbar. Die Zuordnung bleibt erhalten.'
   }
  }finally{
   if(token===revision){loading=false;controls();if(readyImage)status()}
  }
 }
 if(writable){
  file.onchange=()=>{if(remove)remove.value='0';loadPhoto(file.files[0])}
  pane.querySelector('[data-cut]').onclick=()=>flood(0,true)
  pane.querySelector('[data-original]').onclick=reset
  undo.onclick=()=>{if(active()&&history.length){mask=history.pop();redraw();status('Letzte Änderung rückgängig gemacht.')}}
  slider.oninput=()=>{pane.querySelector('[data-tolerance980]').value=slider.value}
  brushSize.oninput=()=>{pane.querySelector('[data-size980]').value=brushSize.value+' %'}
  pane.querySelectorAll('[data-tool980]').forEach(b=>b.onclick=()=>selectTool(b.dataset.tool980))
  canvas.onpointerdown=e=>{
   if(!active()||tool==='view'||e.button!==0||stroke)return
   e.preventDefault();const p=point(e)
   if(tool==='pick'){flood(p.y*canvas.width+p.x);return}
   stroke={id:e.pointerId,before:mask.slice(),last:p,changed:false}
   canvas.setPointerCapture(e.pointerId);brushLine(p,p)
  }
  canvas.onpointermove=e=>{if(stroke&&stroke.id===e.pointerId&&active()){const p=point(e);brushLine(stroke.last,p);stroke.last=p}}
  canvas.onpointerup=endStroke;canvas.onpointercancel=endStroke;canvas.onlostpointercapture=endStroke
  if(remove)remove.onchange=()=>{
   if(remove.value==='1'){file.value='';revision++;readyImage=failed=loading=false;stroke=null;history=[];source=frame=original=mask=null;pane.hidden=true;controls()}
   else loadPhoto(file.files[0])
  }
 }
 loadPhoto()
 return async()=>{
  if(loading||failed||stroke)err('Bildauswahl prüfen.')
  if(!readyImage)return null
  if(visible===0)err('Das Bild ist vollständig transparent. Bitte wiederherstellen.')
  if(visible===initial)return null
  // This very PNG is uploaded as immutable Sync-v1 media, and its digest is
  // written to the vehicle's photo field for Android to download.
  const png=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'))
  if(!png||png.size>10*mb)err('PNG zu groß. Bitte ein kleineres Bild verwenden.')
  return png
 }
}

function dashboard(fleet,entries){
 const drive981=driving981(fleet,entries)

 pick913=fleet.some(([id,v])=>id===car&&!v.archived)?car:''



 const cards=fleet.filter(([,v])=>!v.archived).map(([k,v])=>{

  const {all,odo,ml,km,cost}=vehicleMetrics(k,v,entries)
  return `<div class="editCard977 overviewCard977"><button class="box car904" data-pick="${esc(k)}">

   <span class="row spread">
    <span>
     <small>${esc(v.fuelType)} · ${all.length} Einträge</small>
     <strong>${esc(v.name)}</strong>
    </span>

    ${v.photo?'<img alt="Fahrzeug" data-image="'+esc(v.photo)+'">':logo}

   </span>

   <span class="row spread metrics">

    <span>
     <small>Kilometerstand</small>
     ${odo==null?'–':num(+odo,0)+' km'}
    </span>

    <span>
     <small>Ø l/100 km</small>
     ${km?num(ml/km/10,1):'–'}
    </span>

    <span class="accent">
     <small>Ausgaben gesamt</small>
     ${eur(cost)}
    </span>

   </span>
   <small>Erfasste Strecke: ${recorded981(entries.filter(([,f])=>f.vehicleId===k),drive981)}</small>
  </button>${cardPen977(k,"Fahrzeug")}</div>`

 }).join('')

 

 return '<div class="grid fleet904">'+
  (cards||'Keine aktiven Fahrzeuge.')+
  '</div>'+panels913(entries)
}

function panels913(entries){
 const drive981=driving981(cars(),entries)

 if(pick913)
  entries=entries.filter(([,f])=>
   f.vehicleId===pick913
  )

 const months=new Map()

 for(const [,f] of entries){
  if(+f.reserveMl<0)continue

  const m=day(f.timestamp).slice(0,7)

  months.set(m,(months.get(m)||0)+ +f.totalCents)
 }

 const recent=[...months].slice(0,6)

 const max=Math.max(1,...recent.map(x=>x[1]))

 return '<div class="grid panels904">'+

 '<section class="box">'+

 '<div class="row spread">'+
 '<h2>Letzte Tankvorgänge</h2>'+
 '<button data-tab="0">Tankbuch öffnen ›</button>'+
 '</div>'+

 (entries.slice(0,5).map(([k,f])=>entry981(k,f,drive981)).join('')||
 'Noch keine Tankvorgänge.')+

 '</section>'+

 '<section class="box">'+

 '<h2>Monatskosten</h2>'+
 '<small>'+esc(rows[pick913]?.name||'Alle Fahrzeuge')+' · bis zu 6 Monate mit Käufen</small>'+

 (recent.map(([m,c])=>`
  <button class="month904" data-month="${esc(m)}">
   <span class="row spread">
    ${m.slice(5)}/${m.slice(0,4)}
    <b>${eur(c)}</b>
   </span>

   <progress max="${max}" value="${c}"></progress>
  </button>
 `).join('')||'<p>Noch keine Käufe.</p>')+

 '</section></div>'
}


const statsPref960='tf960:statistics:'+dav
const pro={from:'',to:'',metric:'1',span:'month',vehicle:'',period:'',preset:'all'}
try{
 const saved=JSON.parse(localStorage.getItem(statsPref960)||'{}')
 for(const k of ['from','to'])if(typeof saved[k]==='string'&&(!saved[k]||/^\d{4}-\d{2}-\d{2}$/.test(saved[k])))pro[k]=saved[k]
 if(['1','2','3','4','5','6'].includes(saved.metric))pro.metric=saved.metric
 if(['entry','week','month','year'].includes(saved.span))pro.span=saved.span
 if(typeof saved.vehicle==='string')pro.vehicle=saved.vehicle
 if(typeof saved.period==='string')pro.period=saved.period
 if(['all','30','365','month','prevmonth','quarter','year','prevyear','custom'].includes(saved.preset))pro.preset=saved.preset
}catch{}
let classic=false
const labels960=['Zeitraum','Kosten €','Verbrauch l/100 km','Preis €/l','Gekauft l','Strecke km','Käufe','Volltankintervalle']
const unit960=['','€','l/100 km','€/l','l','km','']
const precision960=[0,2,1,3,1,0,0,0]
const fmt960=(n,j)=>n==null||!Number.isFinite(n)?'–':num(n,precision960[j])
const iso960=d=>d.toISOString().slice(0,10)
const shift960=(d,n)=>{const a=new Date(d+'T00:00:00Z');a.setUTCDate(a.getUTCDate()+n);return iso960(a)}
const month960=(d,n)=>{const a=new Date(d.slice(0,7)+'-01T00:00:00Z');a.setUTCMonth(a.getUTCMonth()+n);return iso960(a)}
const week960=d=>{const a=new Date(d+'T00:00:00Z');return shift960(d,-((a.getUTCDay()+6)%7))}
const date960=f=>day(f.timestamp).slice(0,10)
function range960(preset){
 const today=day(Date.now()).slice(0,10),y=today.slice(0,4)
 if(preset==='all')return ['','']
 if(preset==='30'||preset==='365')return [shift960(today,1-Number(preset)),today]
 if(preset==='month')return [today.slice(0,7)+'-01',today]
 if(preset==='prevmonth')return [month960(today,-1),shift960(today.slice(0,7)+'-01',-1)]
 if(preset==='quarter')return [y+'-'+String(Math.floor((+today.slice(5,7)-1)/3)*3+1).padStart(2,'0')+'-01',today]
 if(preset==='year')return [y+'-01-01',today]
 if(preset==='prevyear')return [String(+y-1)+'-01-01',String(+y-1)+'-12-31']
 return [pro.from,pro.to]
}
function key960(id,f,span){
 const d=date960(f)
 return span==='entry'?day(f.timestamp)+' · '+id:span==='week'?week960(d):span==='year'?d.slice(0,4):d.slice(0,7)
}
function pretty960(key,span){
 if(span==='entry')return key.slice(8,10)+'.'+key.slice(5,7)+'.'+key.slice(0,4)+' '+key.slice(11,16)
 if(span==='week'){const d=shift960(key,6);return key.slice(8,10)+'.'+key.slice(5,7)+'.–'+d.slice(8,10)+'.'+d.slice(5,7)+'.'+d.slice(0,4)}
 if(span==='year')return key
 return new Date(key+'-01T12:00:00').toLocaleDateString('de-DE',{month:'short',year:'numeric'})
}
const empty960=()=>({c:0,l:0,q:0,km:0,b:0,n:0,events:0,driven:0,drivenCount:0,invalidPurchase:0,min:null,max:null})
function purchase960(x,c,l){x.c+=c;x.l+=l;x.b++;const p=c*10/l;x.min=x.min===null?p:Math.min(x.min,p);x.max=x.max===null?p:Math.max(x.max,p)}
function interval960(x,q,km){x.q+=q;x.km+=km;x.n++}
function grouped960(map,key){if(!map.has(key))map.set(key,empty960());return map.get(key)}
function row960(name,x){const known=x.events>0&&x.invalidPurchase===0;return [name,known?x.c/100:null,x.km?x.q/x.km/10:null,known&&x.l?x.c*10/x.l:null,known?x.l/1000:null,x.n?x.km:null,known?x.b:null,x.events?x.n:null]}
function analyze960(fleet,entries,from,to,vehicle,span){
 const result={total:empty960(),periods:new Map(),vehicles:new Map(),fuels:new Map(),stations:new Map(),terrain:new Map(),quadIntervals:[],issues:[],open:0,unanchored:0,entryCount:0,canisterOnly:0}
 const inside=d=>(!from||d>=from)&&(!to||d<=to)
 const land={EASY:'Leicht',MEDIUM:'Mittel',HARD:'Schwer',EXTREME:'Extrem'}
 const perVehicle=new Map()
 for(const pair of entries){const id=pair[1].vehicleId;if(!perVehicle.has(id))perVehicle.set(id,[]);perVehicle.get(id).push(pair)}
 for(const [vid,v] of fleet){
  const chosen=!vehicle||vehicle===vid
  const a=(perVehicle.get(vid)||[]).slice().sort((a,b)=>+a[1].timestamp-+b[1].timestamp||a[0].localeCompare(b[0]))
  const tank=a.filter(([,f])=>!f.balanceOnly&&!(+f.reserveMl===+f.litersMilli&&+f.litersMilli>0))
  const timestamps=new Map();for(const [,f] of tank)timestamps.set(+f.timestamp,(timestamps.get(+f.timestamp)||0)+1)
  let start=null,last=null,pending=0,pendingCount=0,kind='',pendingInside=0,anchorId='',anchorDate='',legs=[]
  const restart=(anchor=null,id='',date='')=>{start=anchor;anchorId=id;anchorDate=date;pending=pendingCount=pendingInside=0;kind='';legs=[]}
  for(const [id,f] of a){
   const d=date960(f);if(to&&d>to)break
   const inRange=inside(d),selected=inRange&&chosen
   const r=+f.reserveMl,l=+f.litersMilli,c=+f.totalCents,n=+f.odometerKm
   const period=selected?grouped960(result.periods,key960(id,f,span)):null
   const vehicleGroup=inRange?grouped960(result.vehicles,vid):null
   const sets=selected?[result.total,period,vehicleGroup]:inRange?[vehicleGroup]:[]
   if(inRange)vehicleGroup.events++
   if(selected){result.entryCount++;result.total.events++;period.events++}
   const issue=reason=>{if(selected)result.issues.push({id,date:d,vehicle:v.name,reason})}
   if(f.balanceOnly)continue
   if(r>=0){
    if(Number.isFinite(c)&&c>=0&&Number.isFinite(l)&&l>0){
     for(const x of sets)purchase960(x,c,l)
     if(selected){
      purchase960(grouped960(result.fuels,f.fuelType||'Ohne Angabe'),c,l)
      const location=[f.stationName,f.stationStreet,[f.stationPostalCode,f.stationCity].filter(Boolean).join(' ')].filter(Boolean).join(' · ')||'Tankstelle unbekannt'
      purchase960(grouped960(result.stations,location),c,l)
     }
    }else{for(const x of sets)x.invalidPurchase++;issue('Ungültige Kaufmenge oder Kosten')}
   }
   if(r===l&&l>0){if(selected)result.canisterOnly++;continue}
   const q=l-Math.max(0,r)
   if(timestamps.get(+f.timestamp)>1||!Number.isFinite(q)||!(q>0)||f.odometerKm==null||f.odometerKm===''||!Number.isFinite(n)||n<0){
    issue(timestamps.get(+f.timestamp)>1?'Mehrdeutige Uhrzeit (gleicher Zeitpunkt)':'Ungültiger Kilometerstand oder Tankmenge')
    restart();last=null;continue
   }
   if(last!==null&&!f.missingBefore&&n>=last&&n-last<=2000){for(const x of sets){x.driven+=n-last;x.drivenCount++}}
   if(last!==null&&n<last){issue('Kilometerstand rückläufig');restart()}
   else if(last!==null&&n-last>2000){issue('Kilometerabstand über 2.000 km');restart()}
   if(f.missingBefore){issue('Vorherige Tankung fehlt');restart()}
   last=n
   if(start===null){if(f.fullTank)restart(n,id,d);else if(selected)result.unanchored++;continue}
   pending+=q;pendingCount++;legs.push(f);if(selected)pendingInside++
   const t=terrainProfile991(f)||land[f.terrain]||'Ohne Angabe'
   kind=kind==='Ohne Angabe'||t==='Ohne Angabe'?'Ohne Angabe':kind&&kind!==t?'Gemischt':t
   if(f.fullTank&&n>start){
    for(const x of sets)interval960(x,pending,n-start)
    if(selected&&v.offroad===true)interval960(grouped960(result.terrain,kind),pending,n-start)
    if(selected)result.quadIntervals.push({start:anchorId,end:id,from:anchorDate,to:d,km:n-start,ml:pending,legs})
    restart(n,id,d)
   }
  }
  if(chosen)result.open+=pendingInside
 }
 return result
}
// Distances belong to the later physical refueling, independent of filters.
function driving981(fleet,entries){
 const legs=new Map(),rates=new Map(),groups=new Map()
 for(const pair of entries){const f=pair[1];if(f.balanceOnly||(+f.reserveMl>0&&+f.reserveMl===+f.litersMilli))continue;if(!groups.has(f.vehicleId))groups.set(f.vehicleId,[]);groups.get(f.vehicleId).push(pair)}
 for(const list of groups.values()){
  list.sort((a,b)=>+a[1].timestamp-+b[1].timestamp)
  let previous=null
  for(let i=0;i<list.length;i++){
   const [id,f]=list[i],n=Number(f.odometerKm),t=+f.timestamp,q=+f.litersMilli-Math.max(0,+f.reserveMl)
   if(f.odometerKm==null||f.odometerKm===''||!Number.isSafeInteger(n)||n<0||!Number.isFinite(q)||q<=0||[list[i-1],list[i+1]].some(a=>a&&+a[1].timestamp===t)){previous=null;continue}
   if(previous!==null&&!f.missingBefore&&n>=previous&&n-previous<=2000)legs.set(id,n-previous)
   previous=n
  }
 }
 for(const p of analyze960(fleet,entries,'','','','entry').quadIntervals)rates.set(p.end,p)
 return {legs,rates}
}
function recorded981(items,d){
 let km=0,known=false
 for(const [id] of items)if(d.legs.has(id)){km+=d.legs.get(id);known=true}
 return known?num(km,0)+' km':'–'
}
function entry981(k,f,d){
 const period=d.rates.get(k),leg=d.legs.get(k),transfer=+f.reserveMl<0,can=+f.reserveMl!==0
 const title=transfer?'Aus Kanister':+f.reserveMl>0?(+f.reserveMl===+f.litersMilli?'Kanisterkauf':'Tank + Kanister'):station(f)
 const qty=num(+f.litersMilli/1000,1)+' l'
 const meta=[['◫',dt(f.timestamp).toLocaleDateString('de-DE')],['',qty],...(leg==null?[]:[['↝',num(leg,0)+' km']]),...(period?[['◴',num(period.ml/period.km/10,1)+' l/100 km']]:[])]
 const symbol=can?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="4" y="6" width="16" height="16" rx="2"/><rect x="11" y="2" width="8" height="4" rx="1"/><path d="M4 3h3M8 10l8 8m0-8-8 8"/></svg>':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="3" y="2" width="12" height="20" rx="2"/><path d="M1 22h16M3 10h12m0 2c8 0 0 8 5 8q2 0 2-3V8l-4-4"/></svg>'
 return '<div class="entryCard977 editCard977"><button class="item entry981 '+(can?'can981':'')+'" data-edit="'+esc(k)+'"><span class="pump981">'+symbol+'</span><span class="entryBody981"><span class="entryTitle981"><strong>'+esc(title)+'</strong><b>'+eur(+f.totalCents)+'</b></span><small>'+esc(rows[f.vehicleId]?.name||'Fahrzeug')+(f.receipt?' · Beleg':'')+'</small><span class="entryMeta981">'+meta.map(([icon,value],i)=>'<small '+(period&&i===meta.length-1?'title="'+esc('Volltankintervall über '+num(period.km,0)+' km')+'"':'')+'>'+esc((icon?icon+' ':'')+value)+'</small>').join('')+'</span></span></button>'+cardPen977(k,'Tankung')+'</div>'
}
function previous960(from,to,preset){
 if(!from||!to||from>to)return null
 if(preset==='year'||preset==='prevyear'||preset==='quarter'||preset==='month'||preset==='prevmonth'){
  const months=preset.includes('year')?12:preset==='quarter'?3:1
  const pfrom=month960(from,-months),boundary=shift960(from,-1)
  const days=Math.round((new Date(to)-new Date(from))/86400000)
  return [pfrom,preset==='prevmonth'||preset==='prevyear'?boundary:[shift960(pfrom,days),boundary].sort()[0]]
 }
 const days=Math.round((new Date(to)-new Date(from))/86400000)+1
 return [shift960(from,-days),shift960(from,-1)]
}
function points960(result,span,from,to){
 const entries=[...result.periods].sort(([a],[b])=>a.localeCompare(b))
 if(!entries.length)return {points:[],limited:false}
 if(span==='entry')return {points:entries.slice(-240),limited:entries.length>240}
 let first=from||(span==='month'?entries[0][0]+'-01':span==='year'?entries[0][0]+'-01-01':entries[0][0])
 let last=to||(span==='month'?entries.at(-1)[0]+'-01':span==='year'?entries.at(-1)[0]+'-01-01':entries.at(-1)[0])
 const norm=d=>span==='week'?week960(d):span==='month'?d.slice(0,7)+'-01':d.slice(0,4)+'-01-01'
 first=norm(first);last=norm(last)
 const step=(d,n)=>span==='week'?shift960(d,n*7):month960(d,n*(span==='year'?12:1))
 const points=[]
 let d=last
 for(;d>=first&&points.length<240;d=step(d,-1)){
  const key=span==='month'?d.slice(0,7):span==='year'?d.slice(0,4):d
  points.push([key,result.periods.get(key)||null])
 }
 return {points:points.reverse(),limited:d>=first}
}
function saveStats960(){pro.vehicle=car;try{localStorage.setItem(statsPref960,JSON.stringify(pro))}catch{}}
function budget960(entries,car){
 const key='tf960:budget:'+dav+':'+folder+':'+(car||'all')
 const today=day(Date.now()).slice(0,10),from=today.slice(0,7)+'-01'
 let target=0
 try{const n=Number(localStorage.getItem(key));if(Number.isFinite(n)&&n>0&&n<=1000000)target=n}catch{}
 const spent=entries.reduce((n,[,f])=>{const d=date960(f),c=+f.totalCents;return (!car||f.vehicleId===car)&&d>=from&&d<=today&&+f.reserveMl>=0&&Number.isFinite(c)&&c>=0?n+c/100:n},0)
 return {key,target,spent,month:new Date(from+'T12:00:00').toLocaleDateString('de-DE',{month:'long',year:'numeric'})}
}
// One export entry point per view. Native details preserves keyboard access.
function exportMenu997(items){
 return '<details class="exportMenu997"><summary>Export <span aria-hidden="true">⌄</span></summary><div class="exportDrop997">'+items.map(([id,label,disabled])=>'<button type="button" data-export997="'+esc(id)+'"'+(disabled?' disabled':'')+'>'+esc(label)+'</button>').join('')+'</div></details>'
}
function bindExport997(id,action){
 const button=view.querySelector('[data-export997="'+id+'"]')
 if(button)button.onclick=()=>{button.closest('details').open=false;action()}
}
root.addEventListener('pointerdown',e=>{for(const menu of root.querySelectorAll('.exportMenu997[open]'))if(!menu.contains(e.target))menu.open=false})
root.addEventListener('keydown',e=>{if(e.key==='Escape'){const menu=root.querySelector('.exportMenu997[open]');if(menu){menu.open=false;menu.querySelector('summary').focus();e.preventDefault()}}})
function bookPdfRange997(y,m){
 if(/^\d{4}-\d{2}$/.test(m))return [m+'-01',shift960(month960(m+'-01',1),-1)]
 return y?[y+'-01-01',y+'-12-31']:['','']
}
function openRecap880(selected){
 const fleet=cars()
 if(!fleet.length)return
 const d=document.createElement('dialog')
 d.className='reportDialog997'
 root.append(d)
 d.addEventListener('close',()=>d.remove(),{once:true})
 d.showModal()
 recap880(d,{fleet,selected,allEntries:fills(),photo:h=>{const node=document.createElement('img');node.dataset.image=h;return photo(h,node)}})
}
function openPdfReport996(initialCar='',initialFrom='',initialTo=''){
 const fleet=cars(),entries=fills()
 if(!fleet.length){message('Bitte zuerst ein Fahrzeug anlegen.');return}
 if(root.querySelector('.reportDialog997[open]'))return
 const d=document.createElement('dialog');d.className='reportDialog997';d.setAttribute('aria-labelledby','reportTitle997')
 const choice=(name,label,checked=true)=>'<label class="reportChoice997"><input type="checkbox" name="'+name+'"'+(checked?' checked':'')+'><span>'+esc(label)+'</span></label>'
 d.innerHTML='<form><h2 id="reportTitle997">PDF-Bericht erstellen</h2><fieldset><legend>Fahrzeuge</legend>'+choice('all','Alle Fahrzeuge',!initialCar)+
 '<div class="reportVehicleList997">'+fleet.map(([id,v])=>'<label class="reportChoice997"><input type="checkbox" name="vehicle" value="'+esc(id)+'" '+(!initialCar||id===initialCar?'checked':'')+'>'+(v.photo&&hex.test(v.photo)?'<img alt="" data-report-thumb="'+esc(v.photo)+'">':'')+'<span>'+esc(v.name+(v.archived?' · Archiv':''))+'</span></label>').join('')+'</div>'+
 '</fieldset><label class="reportPeriod997">Zeitraum<select name="preset"><option value="custom">Benutzerdefiniert / aktueller Filter</option><option value="year">Dieses Jahr</option><option value="prevyear">Letztes Jahr</option><option value="month">Dieser Monat</option><option value="prevmonth">Letzter Monat</option><option value="all">Gesamt</option></select></label>'+
 '<div class="reportDates997"><label>Von<input type="date" name="from" value="'+esc(initialFrom)+'"></label><label>Bis<input type="date" name="to" value="'+esc(initialTo)+'"></label></div>'+
 '<fieldset><legend>Inhalte</legend>'+choice('charts','Diagramme')+choice('details','Tankbuch-Einträge')+choice('special','Offroad und Kanister (falls aktiv)')+choice('photos','Fahrzeugfotos')+choice('records','Rekorde im gewählten Zeitraum',false)+choice('hideAddresses','Tankstellenadressen ausblenden',false)+'</fieldset>'+
 '<p class="reportNote997">Kennzahlen, Kraftstoffe und Tankstellen sind immer enthalten.</p><p role="alert" data-error></p><div class="reportActions997"><button type="button" data-cancel>Abbrechen</button><button type="submit" class="cta">Druckvorschau / PDF</button></div></form>'
 root.append(d)
 const form=d.querySelector('form'),el=form.elements,checks=[...form.querySelectorAll('[name=vehicle]')]
 const photoPromises=new Map()
 for(const img of d.querySelectorAll('[data-report-thumb]')){
  // Existing authenticated, hash-checked thumbnail pipeline; no other service.
  img.dataset.image=img.dataset.reportThumb
  photoPromises.set(img.dataset.reportThumb,photo(img.dataset.reportThumb,img))
 }
 function update(){el.all.checked=checks.every(x=>x.checked);el.all.indeterminate=!el.all.checked&&checks.some(x=>x.checked)}
 checks.forEach(x=>x.onchange=update);el.all.onchange=()=>{checks.forEach(x=>x.checked=el.all.checked);update()};update()
 el.preset.onchange=()=>{if(el.preset.value!=='custom'){[el.from.value,el.to.value]=range960(el.preset.value)}}
 el.from.onchange=el.to.onchange=()=>el.preset.value='custom'
 d.querySelector('[data-cancel]').onclick=()=>d.close()
 d.addEventListener('close',()=>d.remove(),{once:true})
 form.onsubmit=e=>{
  e.preventDefault()
  const chosen=fleet.filter(([id])=>checks.some(x=>x.value===id&&x.checked)),from=el.from.value,to=el.to.value
  const error=d.querySelector('[data-error]')
  if(!chosen.length||from&&to&&from>to){error.textContent='Bitte Fahrzeuge und einen gültigen Zeitraum auswählen.';return}
  const w=window.open('','_blank');if(!w){error.textContent='Bitte Druckfenster erlauben.';return}
  w.opener=null
  try{
   let logo=''
   try{const u=new URL(root.dataset.foxLogo,location.href);if(u.origin===location.origin&&/^https?:$/.test(u.protocol))logo=u.href}catch{}
   w.document.open();w.document.write(reportBuild998({fleet:chosen,allEntries:Object.entries(rows).filter(([id])=>id[0]==='f'),from,to,charts:el.charts.checked,details:el.details.checked,special:el.special.checked,photos:el.photos.checked,records:el.records.checked,hideAddresses:el.hideAddresses.checked,platform:'Nextcloud',version:appVersion992,logo,created:new Date().toLocaleString('de-DE')}));w.document.close()
   const button=w.document.createElement('button');button.textContent='Drucken / als PDF speichern';button.onclick=()=>{paginate880(w.document);w.print()}
   const bar=w.document.createElement('div');bar.className='printbar'
   const hint=w.document.createElement('small');hint.textContent='A4 · Druckvorschau'
   const privacy=w.document.createElement('small');privacy.textContent='Für PDFs ohne Serveradresse im Druckdialog „Kopf- und Fußzeilen“ ausschalten.'
   bar.append(button,hint,privacy);w.document.body.prepend(bar)
   const prepare=()=>{if(!w.closed){paginate880(w.document);if(w.document.querySelector('.sheet880'))hint.textContent='A4 · Seitenzahlen unten mittig'}}
   const photoNodes=[...w.document.querySelectorAll('[data-report-photo]')]
   if(!photoNodes.length)prepare()
   if(photoNodes.length){
    button.disabled=true;hint.textContent='Fahrzeugfotos werden geladen …'
    let timedOut=false
    const timeout=setTimeout(()=>{timedOut=true;if(!w.closed){prepare();button.disabled=false;hint.textContent='A4 · Nicht alle Fahrzeugfotos verfügbar'}},10000)
    Promise.all(photoNodes.map(async img=>{
     const src=reportPhotoData997(await photoPromises.get(img.dataset.reportPhoto))
     if(!src||timedOut||w.closed)return false
     img.src=src
     try{await img.decode()}catch{return false}
     if(timedOut||w.closed)return false
     img.hidden=false
     return true
    })).then(results=>{clearTimeout(timeout);if(!timedOut&&!w.closed){prepare();button.disabled=false;hint.textContent=results.every(Boolean)?'A4 · Druckvorschau':'A4 · Nicht alle Fahrzeugfotos verfügbar'}}).catch(()=>{clearTimeout(timeout);if(!w.closed){prepare();button.disabled=false;hint.textContent='A4 · Nicht alle Fahrzeugfotos verfügbar'}})
   }
   d.close()
  }catch(e){w.close();error.textContent='Bericht konnte nicht erstellt werden.';console.error(e)}
 }
 d.showModal()
}

function stats910(){
 const fleet=cars(),entries=fills()
 if(pro.preset!=='custom')[pro.from,pro.to]=range960(pro.preset)
 saveStats960()
 const invalid=pro.from&&pro.to&&pro.from>pro.to
 const result=invalid?null:analyze960(fleet,entries,pro.from,pro.to,car,pro.span)
 const selectedName=rows[car]?.name||'Alle Fahrzeuge'
 const presets=[['30','30 Tage'],['365','365 Tage'],['month','Dieser Monat'],['prevmonth','Letzter Monat'],['quarter','Quartal'],['year','Dieses Jahr'],['prevyear','Letztes Jahr'],['all','Gesamt']]
 const select=(name,label,opts,value)=>'<label>'+label+list(name,opts,value)+'</label>'
 const input=(key,title)=>'<label>'+title+'<input type="date" id="'+key+'" value="'+esc(pro[key])+'"></label>'
 view.innerHTML=`
 <div class="row spread"><h1>Statistik Pro</h1><div class="row"><button id="quadFromStats975" data-tab="7">Quad &amp; Motorrad</button><button id="basic91">Basisansicht</button>${exportMenu997([['recap','Rückblick als Bild'],['pdf','PDF-Bericht',!fleet.length],['excel','Excel-Export',!result?.entryCount]])}</div></div>
 ${vehicleRail986(fleet)}
 <div class="statsFilters960 vehicleDates986">${input('from','Von')}${input('to','Bis')}${select('preset960','Zeitraum',[['custom','Benutzerdefiniert'],...presets],pro.preset)}</div>
 <div class="row presets960">${presets.filter(([k])=>['30','month','year','all'].includes(k)).map(([k,t])=>`<button data-preset960="${k}" aria-pressed="${pro.preset===k}">${t}</button>`).join('')}</div>
 <div id="statsBody960"></div>`
 bindExport997('recap',()=>openRecap880(car))
 if(car&&rows[car])$('#statsBody960').insertAdjacentHTML('beforebegin',milestones880(car,rows[car],entries))
 bindExport997('pdf',()=>openPdfReport996(car,pro.from,pro.to))
 $('#basic91').onclick=()=>{classic=true;render()}
 $('[name=preset960]').onchange=e=>{pro.preset=e.target.value;render()}
 for(const k of ['from','to'])$('#'+k).onchange=e=>{pro[k]=e.target.value;pro.preset='custom';render()}
 view.querySelectorAll('[data-preset960]').forEach(b=>b.onclick=()=>{pro.preset=b.dataset.preset960;render()})
 const body=$('#statsBody960')
 if(invalid){body.innerHTML='<p class="alert">Das Startdatum liegt nach dem Enddatum.</p>';return}
 if(!result.entryCount){body.innerHTML='<p class="box">Keine Einträge im Zeitraum.</p>';return}
 const sum=row960('Gesamt',result.total),i=+pro.metric
 const prevRange=previous960(pro.from,pro.to,pro.preset)
 const prev=prevRange?analyze960(fleet,entries,...prevRange,car,pro.span):null
 const prevRow=prev?.entryCount?row960('Vorperiode',prev.total):null
 const delta=j=>{
  if(!prevRange)return ''
  if(!prevRow||sum[j]===null||prevRow[j]===null)return '<small>Kein Vergleichswert</small>'
  if(prevRow[j]===0)return '<small>Vorperiode: '+fmt960(prevRow[j],j)+'</small>'
  const p=(sum[j]/prevRow[j]-1)*100
  return '<small>Vorperiode: '+(p>0?'+':'')+num(p,1)+' %</small>'
 }
 const metricCards=[[1,'Ausgaben','accent'],[2,'Ø l/100 km',''],[3,'Ø €/l','ok'],[4,'Gekauft',''],[5,'Ausgewertete Strecke',''],[7,'Volltankintervalle','']]
 const graph=points960(result,pro.span,pro.from,pro.to),points=graph.points
 const time=points.map(([k,x])=>[k,x?row960(pretty960(k,pro.span),x):[pretty960(k,pro.span),...Array(7).fill(null)]])
 const values=time.map(([,r])=>r[i])
 const highest=Math.max(0,...values.filter(Number.isFinite)),raw=highest>0?highest/4:1
 const power=10**Math.floor(Math.log10(raw)),step=([1,2,2.5,5,10].find(x=>x*power>=raw)||10)*power
 const top=step*4,percent=v=>v==null?null:Math.max(0,Math.min(100,v/top*100))
 const line=i===2||i===3
 const chartLabel=['Einzelne Tankungen','Wochen','Monate','Jahre'][['entry','week','month','year'].indexOf(pro.span)]
 const vehicleList=[...result.vehicles].map(([id,x])=>[id,row960(rows[id].name,x)])
 const fuelList=[...result.fuels].sort(([a],[b])=>a.localeCompare(b,'de'))
 const stationList=[...result.stations].sort((a,b)=>b[1].b-a[1].b||b[1].c-a[1].c)
 const off=[...result.terrain]
 const table=(headers,data)=>'<div class="table960"><table><thead><tr>'+headers.map(t=>'<th scope="col">'+esc(t)+'</th>').join('')+'</tr></thead><tbody>'+data.map(r=>'<tr>'+r.map(v=>'<td>'+esc(v??'–')+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'
 const purchaseRows=list=>list.map(([name,x])=>[name,fmt960(x.c/100,1),fmt960(x.l/1000,4),fmt960(x.c*10/x.l,3),fmt960(x.min,3),fmt960(x.max,3),x.b])
 const purchaseHead=['Name','Kosten €','Liter','Ø €/l','Min. €/l','Max. €/l','Käufe']
 const note='Verbrauch und Strecke nach Abschlussdatum des Volltankintervalls; Ausgaben und Preise nach Kaufdatum inkl. Kanister. Ø Preis mengen­gewichtet. Aus Kanister ist kein erneuter Kauf. Gemischte Kraftstoffe nur als gemeinsame Gesamtsumme; Kraftstoffpreise separat unten.'
 const qualityRows=[['Tankungen im gewählten Zeitraum',result.entryCount],['Reine Kanisterkäufe',result.canisterOnly],['Volltankintervalle',result.total.n],['Offene Tankvorgänge am Ende',result.open],['Teilbetankungen ohne Start-Volltank',result.unanchored],['Prüfhinweise (mehrere je Eintrag möglich)',result.issues.length]]
 const budget=budget960(entries,car)
 const quality=result.issues.length?result.issues.slice(0,30).map(x=>`<div class="entryCard977 editCard977"><button class="issue960" data-edit="${esc(x.id)}"><span>${esc(x.date)} · ${esc(x.vehicle)}</span><strong>${esc(x.reason)}</strong></button>${cardPen977(x.id,"Tankung")}</div>`).join(''):'<p class="muted">Keine der geprüften Auffälligkeiten im Zeitraum.</p>'
 const chartPoints=time.map(([key,r],j)=>{
  const p=percent(values[j]),next=percent(values[j+1])
  const segment=line&&p!==null&&next!==null&&j<values.length-1?`<span aria-hidden="true" class="segment960" style="clip-path:polygon(0 ${100-p}%,100% ${100-next}%,100% ${Math.min(100,101-next)}%,0 ${Math.min(100,101-p)}%)"></span>`:''
  return `<div class="point960">${segment}<button data-point="${j}" aria-label="${esc(r[0]+' · '+labels960[i]+' '+fmt960(r[i],i))}" aria-pressed="false" class="plotBtn960">${p===null?'<span class="missingPoint960">–</span>':line?`<span class="dot960" style="bottom:${p}%"></span>`:`<span class="bar960" style="height:${p}%"></span>`}</button><span class="pointLabel960">${esc(r[0])}</span></div>`
 }).join('')
 body.innerHTML=`
 <div class="grid statsKpis960">${metricCards.map(([j,t,cls])=>`<div class="box kpi960"><small>${t}</small><b class="value ${cls}">${fmt960(sum[j],j)}${sum[j]!==null&&unit960[j]?' '+unit960[j]:''}</b>${delta(j)}</div>`).join('')}<div class="box kpi960"><small>Erfasste Strecke (Ende im Zeitraum)</small><b class="value">${result.total.drivenCount?num(result.total.driven,0)+' km':'–'}</b></div></div>
 ${offroadPanel987(fleet,entries,pro.from,pro.to,car)}
 ${prevRange?`<small class="prev960">Vergleich: ${esc(prevRange[0])} bis ${esc(prevRange[1])}</small>`:''}
 <section class="box statBox960"><div class="row spread"><h2>${esc(labels960[i])} · ${chartLabel}</h2><small>${esc(selectedName)}</small></div>
 <div class="statsGraphFilters960">${select('Kurve','Kennzahl',labels960.slice(1,7).map((t,j)=>[String(j+1),t]),pro.metric)}${select('Raster','Auflösung',[['entry','Tankungen'],['week','Wochen'],['month','Monate'],['year','Jahre']],pro.span)}</div>
 <small>${num(result.total.km,0)} km ausgewertet · ${result.total.n} Volltankintervalle</small>
 ${graph.limited?'<p class="muted">Diagramm auf die letzten 240 Zeitpunkte begrenzt; Auswertung und Export umfassen den gesamten gewählten Zeitraum.</p>':''}
 <div class="chartFrame960"><div class="axis960">${[4,3,2,1,0].map(n=>`<span>${num(n*step,Math.min(4,Math.max(0,-Math.floor(Math.log10(step))+1)))}</span>`).join('')}</div>
 <div class="chartScroll960"><div class="chartPlot960 ${time.length===1?'single960':''}" style="--points:${time.length}"><div class="gridlines960"></div>${chartPoints}</div></div></div>
 <div id="point91" aria-live="polite"></div></section>
 <section class="box statBox960"><h2>Fahrzeugvergleich</h2><small>Alle Fahrzeuge im ausgewählten Zeitraum; antippen zum Filtern.</small><div class="fleet911">${vehicleList.map(([id,r])=>`<button data-vehicle960="${esc(id)}" aria-pressed="${car===id}"><strong>${esc(r[0])}</strong><span class="row spread"><b class="accent">${fmt960(r[1],1)} €</b><b>${fmt960(r[2],2)} l/100 km</b></span><small>${fmt960(r[5],5)} km · ${fmt960(r[6],6)} Käufe</small><small>${fmt960(r[4],4)} l · ${fmt960(r[3],3)} €/l</small></button>`).join('')}</div></section>
 <section class="box statBox960"><h2>Kraftstoffvergleich</h2>${fuelList.length?table(purchaseHead,purchaseRows(fuelList)):'<p>Keine auswertbaren Käufe.</p>'}</section>
 <section class="box statBox960"><h2>Tankstellen</h2><small>Nach Anzahl der Käufe; Preise nur aus eigenen Belegen und Einträgen.</small>${stationList.length?table(purchaseHead,purchaseRows(stationList.slice(0,20))):'<p>Keine auswertbaren Käufe.</p>'}${stationList.length>20?'<small>Die vollständige Liste enthält der Export.</small>':''}</section>
 ${fleet.some(([id,v])=>v.offroad&&(!car||car===id))?`<section class="box statBox960"><h2>Geländestatistik</h2>${off.length?table(['Schwierigkeit','Ø l/100 km','Strecke km','Intervalle'],off.map(([t,x])=>[t,fmt960(x.q/x.km/10,2),fmt960(x.km,5),x.n])):'<p>Noch keine abgeschlossenen Geländeintervalle.</p>'}</section>`:''}
 <section class="box statBox960 budget960"><h2>Monatliches Kraftstoffbudget</h2><small>${esc(budget.month)} · ${esc(selectedName)} · nur in diesem Browser</small><div class="row spread space"><div><small>Bisher ausgegeben</small><b class="value accent">${eur(budget.spent*100)}</b></div>${budget.target?`<div><small>${budget.spent>budget.target?'Budget überschritten':'Noch verfügbar'}</small><b class="value">${eur(Math.abs(budget.target-budget.spent)*100)}</b></div>`:''}</div>${budget.target?`<progress max="${budget.target}" value="${Math.min(budget.spent,budget.target)}" aria-label="Budgetauslastung"></progress><small>${num(budget.spent/budget.target*100,1)} % von ${eur(budget.target*100)}</small>`:''}<div class="row budgetControls960"><label>Budget pro Monat (€)<input id="budget960" type="number" min="0" max="1000000" step="0.01" value="${budget.target||''}" placeholder="Optional"></label><button id="budgetSave960">Speichern</button><button id="budgetClear960">Entfernen</button></div><small>Ausgaben des aktuellen Kalendermonats, unabhängig vom Statistikzeitraum.</small></section>
 <section class="box statBox960"><h2>Datenqualität</h2><div class="grid quality960">${qualityRows.map(([t,n])=>`<div><small>${esc(t)}</small><b>${n}</b></div>`).join('')}</div><div class="issues960">${quality}</div>${result.issues.length>30?'<small>Alle Hinweise sind im Export enthalten.</small>':''}<small>Prüfhinweise unterbrechen ggf. die Verbrauchsberechnung, löschen aber keine Tankung.</small></section>
 <p class="muted">${note}</p>`
 $('#budgetSave960').onclick=()=>{
  const input=$('#budget960'),n=Number(input.value)
  if(!input.value||!input.checkValidity()||!Number.isFinite(n)||n<=0){message('Bitte ein positives Monatsbudget bis 1.000.000 € eingeben.');input.focus();return}
  try{localStorage.setItem(budget.key,String(Math.round(n*100)/100));message('');render()}catch{message('Budget konnte nicht lokal gespeichert werden.')}
 }
 $('#budgetClear960').onclick=()=>{try{localStorage.removeItem(budget.key);message('');render()}catch{message('Budget konnte nicht entfernt werden.')}}
 $('[name=Kurve]').onchange=e=>{pro.metric=e.target.value;render()}
 $('[name=Raster]').onchange=e=>{pro.span=e.target.value;pro.period='';render()}
 function point(j,store=true){
  if(!time[j])return
  const [key,r]=time[j]
  if(store){pro.period=key;saveStats960()}
  body.querySelectorAll('[data-point]').forEach((b,n)=>b.setAttribute('aria-pressed',String(n===j)))
  $('#point91').innerHTML='<b class="accent">'+esc(r[0])+'</b><div class="details911">'+labels960.slice(1).map((t,x)=>'<span><small>'+esc(t)+'</small><b>'+fmt960(r[x+1],x+1)+'</b></span>').join('')+'</div>'
 }
 const active=time.findIndex(([k])=>k===pro.period)
 const fallback=time.reduce((last,[,r],j)=>r[i]!==null?j:last,0)
 point(active<0?fallback:active,false)
 body.querySelectorAll('[data-point]').forEach(b=>{b.onclick=()=>point(+b.dataset.point);b.onfocus=()=>point(+b.dataset.point);b.onmouseenter=()=>point(+b.dataset.point,false)})
 if(time.length>6){const plot=$('.chartScroll960');const chosen=body.querySelector('[data-point][aria-pressed=true]');if(chosen)plot.scrollLeft=Math.max(0,chosen.closest('.point960').offsetLeft-plot.clientWidth/2)}
 body.querySelectorAll('[data-vehicle960]').forEach(b=>b.onclick=()=>{const id=b.dataset.vehicle960;car=car===id?'':id;render();$('[data-vehicle960="'+CSS.escape(id)+'"]')?.focus({preventScroll:true})})
 const report=[['TankFuchs · Statistik · '+selectedName],[pro.from||'Anfang',pro.to||'Ende'],labels960,sum, ...(prevRow?[['Vergleichszeitraum',...prevRange],prevRow]:[]),[],['Zeitraum'],labels960,...[...result.periods].sort(([a],[b])=>a.localeCompare(b)).map(([k,x])=>row960(pretty960(k,pro.span),x)),[],['Fahrzeugvergleich'],labels960,...vehicleList.map(([,r])=>r),[],['Kraftstoffvergleich'],purchaseHead,...fuelList.map(([n,x])=>[n,x.c/100,x.l/1000,x.c*10/x.l,x.min,x.max,x.b]),[],['Tankstellen'],purchaseHead,...stationList.map(([n,x])=>[n,x.c/100,x.l/1000,x.c*10/x.l,x.min,x.max,x.b]),[],['Gelände','Ø l/100 km','km','Intervalle'],...off.map(([t,x])=>[t,x.q/x.km/10,x.km,x.n]),[],['Datenqualität'],...qualityRows,...result.issues.map(x=>[x.date,x.vehicle,x.reason]),[],[note]]
 bindExport997('excel',()=>{
  const xml='<?xml version="1.0" encoding="UTF-8"?><?mso-application progid="Excel.Sheet"?><Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet"><Worksheet ss:Name="TankFuchs"><Table>'+report.map(r=>'<Row>'+r.map(v=>'<Cell><Data ss:Type="'+(typeof v==='number'?'Number':'String')+'">'+esc(typeof v==='string'?v.replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g,''):v??'')+'</Data></Cell>').join('')+'</Row>').join('')+'</Table></Worksheet></Workbook>'
  save950(new Blob([xml],{type:'application/xml'}),'TankFuchs-Statistik.xml')
 })
}

// Belege: Filter und Vorschaubilder bleiben im Arbeitsspeicher dieser Seite.
const receipts={from:'',to:'',term:'',list:false}
const mini=new Map(),originals=new Map(),loading=new Map()
let observer,waiting=[],active=0
function imageType(b){
 const sig=(...values)=>values.every((v,i)=>b[i]===v)
 if(sig(255,216,255))return 'jpeg'
 if(sig(137,80,78,71,13,10,26,10))return 'png'
 if(sig(82,73,70,70)&&String.fromCharCode(...b.slice(8,12))==='WEBP')return 'webp'
 err('Unbekanntes Bildformat.')
}
function receiptBlob(h){
 if(!hex.test(h))err('Ungültiger Belegverweis.')
 const key=folder+':'+h
 if(originals.has(key))return originals.get(key)
 if(!loading.has(key)){
  const request=(async()=>{
   const b=demo?memory.get(h):(await read('m-'+h+'.bin',h))[0]
   const blob=new Blob([b],{type:'image/'+imageType(b)})
   if(blob.size<=6*mb){
    originals.set(key,blob)
    if(originals.size>3)originals.delete(originals.keys().next().value)
   }
   return blob
  })().finally(()=>loading.delete(key))
  loading.set(key,request)
 }
 return loading.get(key)
}
async function thumbnail(node){
 const h=node.dataset.mini,k=folder+':'+h
 try{
  if(!mini.has(k)){
   const img=await createImageBitmap(await receiptBlob(h))
   try{
    const c=document.createElement('canvas'),scale=Math.min(1,480/img.width,640/img.height)
    c.width=Math.max(1,Math.round(img.width*scale))
    c.height=Math.max(1,Math.round(img.height*scale))
    c.getContext('2d').drawImage(img,0,0,c.width,c.height)
    mini.set(k,c.toDataURL('image/webp',.8))
    if(mini.size>48)mini.delete(mini.keys().next().value)
   }finally{img.close()}
  }
  if(node.isConnected)node.src=mini.get(k)
 }catch{node.alt='Vorschau nicht verfügbar'}
}
function pump(){
 while(active<2&&waiting.length){
  const node=waiting.shift()
  if(!node.isConnected)continue
  active++
  thumbnail(node).finally(()=>{active--;pump()})
 }
}
const receiptPref='tf950:receipt-layout:'+dav
try{receipts.list=localStorage.getItem(receiptPref)==='list'}catch{}
Object.assign(receipts,{kind:'with',sort:'date-desc',period:''})
const selected950=new Set()
let selectionFolder950=''
let updateReceiptSelection950=()=>{}
function csv950(items){
 const quote=(v,text=false)=>{
  let s=String(v??'')
  if(text&&(/^[\s\u0000-\u0020]*[=+@-]/.test(s)||/^[\t\r\n]/.test(s)))s="'"+s
  return '"'+s.replaceAll('"','""')+'"'
 }
 const decimal=(n,p)=>Number.isFinite(n)?n.toFixed(p).replace('.',','):''
 const header=['Datum','Uhrzeit','Fahrzeug','Tankstelle','Straße','PLZ','Ort','Kraftstoff','Kilometerstand','Liter','Betrag EUR','Preis EUR/l','Vollgetankt','Beleg','Vorgang']
 return '\ufeff'+[header.map(v=>quote(v)).join(';'),...items.map(([,f])=>{
  const [date,time]=day(f.timestamp).split('T')
  const ml=+f.litersMilli,cents=+f.totalCents
  return [quote(date),quote(time),quote(rows[f.vehicleId]?.name,true),quote(station(f),true),quote(f.stationStreet,true),quote(f.stationPostalCode,true),quote(f.stationCity,true),quote(f.fuelType,true),quote(decimal(f.odometerKm==null||f.odometerKm===''?NaN:+f.odometerKm,0)),quote(decimal(ml/1000,3)),quote(decimal(cents/100,2)),quote(decimal(f.unitPriceMilli!=null?+f.unitPriceMilli/1000:ml>0?cents*10/ml:NaN,3)),quote(f.fullTank?'Ja':'Nein'),quote(f.receipt?'Ja':'Nein'),quote(+f.reserveMl<0?'Aus Kanister':+f.reserveMl>0?'Kanister beteiligt':'Tankung')].join(';')
 })].join('\r\n')+'\r\n'
}
function save950(blob,name){
 const link=document.createElement('a')
 link.href=URL.createObjectURL(blob);link.download=name
 root.append(link);link.click();link.remove()
 setTimeout(()=>URL.revokeObjectURL(link.href),30000)
}
function exportCsv950(items){
 save950(new Blob([csv950(items)],{type:'text/csv;charset=utf-8'}),'TankFuchs-'+(tab===3?'Belege':'Tankbuch')+'.csv')
}
function receiptName950(id,f,blob){
 return 'TankFuchs-'+day(f.timestamp).slice(0,10)+'-'+id+'.'+blob.type.split('/')[1]
}
const crcTable950=Uint32Array.from({length:256},(_,i)=>{
 for(let j=0;j<8;j++)i=i&1?(i>>>1)^0xedb88320:i>>>1
 return i>>>0
})
function zip950(files){
 const parts=[],central=[];let offset=0,centralSize=0
 for(const file of files){
  const n=enc(file.name),data=file.data
  let crc=0xffffffff
  for(const b of data)crc=(crc>>>8)^crcTable950[(crc^b)&255]
  crc=(crc^0xffffffff)>>>0
  const head=new Uint8Array(30+n.length),h=new DataView(head.buffer)
  h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x800,true);h.setUint16(12,33,true)
  h.setUint32(14,crc,true);h.setUint32(18,data.length,true);h.setUint32(22,data.length,true);h.setUint16(26,n.length,true);head.set(n,30)
  const dir=new Uint8Array(46+n.length),d=new DataView(dir.buffer)
  d.setUint32(0,0x02014b50,true);d.setUint16(4,20,true);d.setUint16(6,20,true);d.setUint16(8,0x800,true);d.setUint16(14,33,true)
  d.setUint32(16,crc,true);d.setUint32(20,data.length,true);d.setUint32(24,data.length,true);d.setUint16(28,n.length,true);d.setUint32(42,offset,true);dir.set(n,46)
  parts.push(head,data);central.push(dir);offset+=head.length+data.length;centralSize+=dir.length
 }
 const end=new Uint8Array(22),e=new DataView(end.buffer)
 e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,centralSize,true);e.setUint32(16,offset,true)
 return new Blob([...parts,...central,end],{type:'application/zip'})
}
async function downloadReceipt950(id,f){
 const blob=await receiptBlob(f.receipt)
 save950(blob,receiptName950(id,f,blob))
}
async function downloadZip950(items){
 if(!items.length||items.length>100)err('Bitte 1 bis 100 Belege auswählen.')
 const files=[];let total=0
 for(const [id,f] of items){
  const blob=await receiptBlob(f.receipt)
  total+=blob.size
  if(total>150*mb)err('ZIP-Auswahl zu groß (maximal 150 MiB). Bitte aufteilen.')
  files.push({name:receiptName950(id,f,blob),data:new Uint8Array(await blob.arrayBuffer())})
  status.textContent='Beleg '+files.length+' / '+items.length+' geladen …'
 }
 files.push({name:'Belege.csv',data:enc(csv950(items))})
 save950(zip950(files),'TankFuchs-Belege.zip')
}
function receiptPage(fleet,entries){
 const {from,to,term,list:compact,kind,sort,period}=receipts
 const query=term.trim().toLocaleLowerCase('de')
 const base=entries.filter(([,f])=>{
  if(car&&car!==f.vehicleId)return false
  const d=day(f.timestamp).slice(0,10)
  return (!from||d>=from)&&(!to||d<=to)&&(!period||d.startsWith(period))&&
   [station(f),f.stationStreet,f.stationCity,f.stationPostalCode].join(' ').toLocaleLowerCase('de').includes(query)
 })
 const withCount=base.filter(([,f])=>f.receipt).length
 const items=base.filter(([,f])=>kind==='all'||(kind==='with')===!!f.receipt)
 const compare=(a,b)=>sort==='date-asc'?+a.timestamp-+b.timestamp:sort==='amount-desc'?+b.totalCents-+a.totalCents:sort==='amount-asc'?+a.totalCents-+b.totalCents:sort==='vehicle'?rows[a.vehicleId].name.localeCompare(rows[b.vehicleId].name,'de'): +b.timestamp-+a.timestamp
 items.sort((a,b)=>compare(a[1],b[1])||+b[1].timestamp-+a[1].timestamp||a[0].localeCompare(b[0]))
 const visible=items.filter(([,f])=>f.receipt),positions=new Map(visible.map(([id],i)=>[id,i]))
 if(selectionFolder950!==folder){selected950.clear();selectionFolder950=folder}
 for(const id of selected950)if(!positions.has(id))selected950.delete(id)
 const total=items.reduce((n,[,f])=>n+Number(f.totalCents||0),0)
 const months=[...new Set(entries.map(([,f])=>day(f.timestamp).slice(0,7)))].sort().reverse()
 const periods=[['','Alle Zeiträume']]
 if(period&&!months.some(m=>m.startsWith(period)))periods.push([period,period+' · keine Einträge'])
 for(const y of [...new Set(months.map(m=>m.slice(0,4)))]){
  periods.push([y,y+' · Gesamt'])
  for(const m of months.filter(x=>x.startsWith(y)))periods.push([m,new Date(+y,+m.slice(5)-1,1).toLocaleDateString('de-DE',{month:'long',year:'numeric'})])
 }
 const cards=items.map(([id,f])=>{
  const details=`<span class="slipInfo"><small>${dt(f.timestamp).toLocaleDateString('de-DE')} · ${num(+f.litersMilli/1000,1)} l</small><strong>${esc(station(f))}</strong><small>${esc(rows[f.vehicleId].name)}</small><b class="accent">${eur(+f.totalCents)}</b></span>`
  return `<article class="box slip editCard977">
   ${cardPen977(id,"Tankung")}
   ${f.receipt?`<button class="slipOpen" data-slip="${positions.get(id)}" aria-label="Beleg ansehen · ${esc(station(f))}"><span class="paper"><img alt="Beleg" data-mini="${esc(f.receipt)}"></span>${details}</button>`:`<div class="slipOpen missing950"><span class="paper">Kein Foto</span>${details}</div>`}
   <div class="slipActions950">${f.receipt?`<label class="select950"><input type="checkbox" data-select950="${esc(id)}" ${selected950.has(id)?'checked':''}> Auswählen</label><button data-dl950="${esc(id)}">Download</button>`:''}
    </div></article>`
 }).join('')
 view.innerHTML=`
 <div class="row spread"><h1>Belege</h1><div class="row tabs920">
 <button data-layout="grid" aria-pressed="${!compact}">Galerie</button>
 <button data-layout="list" aria-pressed="${compact}">Liste</button></div></div>
 ${vehicleRail986(fleet)}
 <div class="filters filters950">
 <label>Tankstelle / Ort<input id="station930" type="search" aria-label="Tankstelle oder Ort" placeholder="Suchen …" value="${esc(term)}"></label>
 <label>Von<input id="from930" type="date" value="${esc(from)}"></label>
 <label>Bis<input id="to930" type="date" value="${esc(to)}"></label>
 <label>Zeitraum${list('Belegzeitraum',periods,period)}</label>
 <label>Belegstatus${list('Belegstatus',[['with','Mit Beleg'],['without','Ohne Beleg'],['all','Alle Tankungen']],kind)}</label>
 <label>Sortierung${list('Belegsortierung',[['date-desc','Neueste zuerst'],['date-asc','Älteste zuerst'],['amount-desc','Höchster Betrag'],['amount-asc','Niedrigster Betrag'],['vehicle','Fahrzeug']],sort)}</label>
 <button id="reset930">Zurücksetzen</button></div>
 <div class="row spread space"><div><b aria-live="polite">${items.length} ${kind==='with'?(items.length===1?'Beleg':'Belege'):(items.length===1?'Tankung':'Tankungen')} · ${eur(total)}</b><small class="count950">${withCount} mit Beleg · ${base.length-withCount} ohne Beleg</small></div>
 <small>${writable?'Bearbeitung aktiv':'Lesemodus'}</small></div>
 <div class="row export950"><button id="csv950" ${items.length?'':'disabled'}>CSV exportieren</button>
 <button id="all950" ${visible.length?'':'disabled'}>Alle Belege auswählen</button>
 <button id="none950">Auswahl aufheben</button><button id="zip950">ZIP laden</button><small id="selection950" role="status"></small></div>
 <div class="slips ${compact?'compact':''}">${cards||'<p class="box">'+(from&&to&&from>to?'Bitte Start- und Enddatum prüfen.':'Keine passenden Einträge.')+'</p>'}</div>`
 function updateSelection(){
  $('#selection950').textContent=selected950.size+' ausgewählt'
  $('#zip950').disabled=busy||!selected950.size||selected950.size>100
  $('#none950').disabled=busy||!selected950.size
  $('#all950').disabled=busy||!visible.length||visible.length===selected950.size
 }
 view.querySelectorAll('[data-layout]').forEach(b=>b.onclick=()=>{receipts.list=b.dataset.layout==='list';try{localStorage.setItem(receiptPref,b.dataset.layout)}catch{}render()})
 view.querySelectorAll('[data-slip]').forEach(b=>b.onclick=()=>{if(!busy)showReceipt(visible,+b.dataset.slip)})
 view.querySelectorAll('[data-select950]').forEach(b=>b.onchange=()=>{if(b.checked)selected950.add(b.dataset.select950);else selected950.delete(b.dataset.select950);updateSelection()})
 view.querySelectorAll('[data-dl950]').forEach(b=>b.onclick=()=>run(()=>downloadReceipt950(b.dataset.dl950,rows[b.dataset.dl950])).finally(updateSelection))
 $('#csv950').onclick=()=>exportCsv950(items)
 $('#all950').onclick=()=>{for(const [id] of visible)selected950.add(id);view.querySelectorAll('[data-select950]').forEach(b=>b.checked=true);updateSelection()}
 $('#none950').onclick=()=>{selected950.clear();view.querySelectorAll('[data-select950]').forEach(b=>b.checked=false);updateSelection()}
 $('#zip950').onclick=()=>run(()=>downloadZip950(visible.filter(([id])=>selected950.has(id)))).finally(updateSelection)
 for(const [name,key] of [['Belegzeitraum','period'],['Belegstatus','kind'],['Belegsortierung','sort']])$('[name='+name+']').onchange=e=>{receipts[key]=e.target.value;render()}
 for(const key of ['from','to'])$('#'+key+'930').onchange=e=>{receipts[key]=e.target.value;render()}
 $('#reset930').onclick=()=>{car=receipts.term=receipts.from=receipts.to=receipts.period='';receipts.kind='with';receipts.sort='date-desc';selected950.clear();render()}
 observer=new IntersectionObserver(events=>{
  for(const entry of events)if(entry.isIntersecting&&entry.target.isConnected){
   observer?.unobserve(entry.target);waiting.push(entry.target)
  }
  pump()
 },{root,rootMargin:'250px'})
 view.querySelectorAll('[data-mini]').forEach(el=>observer.observe(el))
 updateReceiptSelection950=updateSelection
 updateSelection()
}
function showReceipt(items,index){
 const [id,f]=items[index]
 const dlg=document.createElement('dialog')
 dlg.className='viewer930'
 dlg.setAttribute('aria-label','Belegansicht')
 dlg.innerHTML=`
 <div class="row spread head930"><button data-prev aria-label="Vorheriger Beleg">‹</button>
 <div><strong>${esc(station(f))}</strong><small>${index+1} / ${items.length} · ${dt(f.timestamp).toLocaleDateString('de-DE')} · ${esc(rows[f.vehicleId].name)} · ${num(+f.litersMilli/1000,1)} l · ${eur(+f.totalCents)}</small></div>
 <button data-next aria-label="Nächster Beleg">›</button><button data-close aria-label="Schließen">✕</button></div>
 <div class="stage930"><div><img alt="Beleg wird geladen …"></div></div>
 <div class="row tools930"><button data-minus aria-label="Verkleinern">−</button><button data-fit>Einpassen</button>
 <button data-plus aria-label="Vergrößern">+</button><button data-rotate>90° ↻</button>
 <button data-download>Original laden</button><button data-entry>Tankung</button>
 ${writable?'<button data-replace>Ersetzen</button><input hidden type="file" accept="image/jpeg,image/png,image/webp"><button data-remove>Entfernen</button>':''}</div>
 <small role="status">Bild wird geladen …</small>`
 root.append(dlg)
 const q=s=>dlg.querySelector(s),stage=q('.stage930'),img=q('img'),notice=q('[role=status]')
 let zoom=1,angle=0,url='',blob,saving=false
 function fit(){
  if(!img.naturalWidth)return
  const turn=angle%180!==0,w=img.naturalWidth,h=img.naturalHeight
  const x=turn?h:w,y=turn?w:h
  const scale=zoom*Math.min(stage.clientWidth/x,stage.clientHeight/y)
  img.parentElement.style.width=Math.floor(x*scale)+'px'
  img.parentElement.style.height=Math.floor(y*scale)+'px'
  img.style.width=w*scale+'px'
  img.style.height=h*scale+'px'
  img.style.transform='translate(-50%,-50%) rotate('+angle+'deg)'
  q('[data-fit]').textContent=zoom===1?'Einpassen':Math.round(zoom*100)+' %'
 }
 const resize=new ResizeObserver(fit)
 resize.observe(stage)
 function close(){
  if(saving)return
  resize.disconnect()
  dlg.close();dlg.remove()
  if(url)URL.revokeObjectURL(url)
 }
 function move(step){
  if(saving||!items[index+step])return
  close();showReceipt(items,index+step)
 }
 dlg.oncancel=e=>{e.preventDefault();close()}
 dlg.onkeydown=e=>{
  if(zoom!==1)return
  if(e.key==='ArrowLeft')move(-1)
  if(e.key==='ArrowRight')move(1)
 }
 q('[data-close]').onclick=close
 q('[data-prev]').disabled=index===0
 q('[data-next]').disabled=index===items.length-1
 q('[data-prev]').onclick=()=>move(-1)
 q('[data-next]').onclick=()=>move(1)
 q('[data-plus]').onclick=()=>{zoom=Math.min(6,zoom+.5);fit()}
 q('[data-minus]').onclick=()=>{zoom=Math.max(1,zoom-.5);fit()}
 q('[data-fit]').onclick=()=>{zoom=1;fit()}
 q('[data-rotate]').onclick=()=>{angle=(angle+90)%360;fit()}
 q('[data-entry]').onclick=()=>{if(!saving){close();edit(id)}}
 q('[data-download]').disabled=true
 q('[data-download]').onclick=()=>{
  if(!url)return
  const link=document.createElement('a')
  link.download='TankFuchs-'+day(f.timestamp).slice(0,10)+'-'+f.receipt.slice(0,8)+'.'+blob.type.split('/')[1]
  link.href=url;link.click()
 }
 async function update(file){
  if(!writable||busy||saving||rows[id]!==f)return
  saving=busy=true
  dlg.querySelectorAll('button').forEach(el=>el.disabled=true)
  try{
   let media
   if(file){
    if(file.size>10*mb||!file.size)err('Bild bis 10 MB wählen.')
    const b=new Uint8Array(await file.arrayBuffer())
    imageType(b)
    const bitmap=await createImageBitmap(file)
    bitmap.close()
    media={b,h:await hash(b)}
   }
   if(!confirm(file?'Diesen Beleg durch '+file.name+' ersetzen?':'Belegzuordnung entfernen? Die Tankung und die Sync-Historie bleiben erhalten.'))return
   notice.textContent='Wird gespeichert …'
   await write(id,{...f,receipt:media?.h??null},media)
   saving=false;close()
  }catch(e){notice.textContent=e.message||'Speichern fehlgeschlagen.'}
  finally{
   busy=saving=false
   dlg.querySelectorAll('button').forEach(el=>el.disabled=false)
   q('[data-prev]').disabled=index===0
   q('[data-next]').disabled=index===items.length-1
   q('[data-download]').disabled=!url
   syncStatus()
  }
 }
 if(writable){
  q('[data-remove]').onclick=()=>update(null)
  q('[data-replace]').onclick=()=>q('input').click()
  q('input').onchange=e=>{
   const file=e.target.files[0];e.target.value=''
   if(file)update(file)
  }
 }
 dlg.showModal()
 q('[data-close]').focus()
 ;(async()=>{
  try{
   blob=await receiptBlob(f.receipt)
   if(!dlg.open)return
   url=URL.createObjectURL(blob)
   img.src=url
   await img.decode()
   if(!dlg.open)return
   fit()
   q('[data-download]').disabled=saving
   if(!saving)notice.textContent='Zoom und Drehung ändern nur die Ansicht.'
  }catch{if(dlg.open&&!saving)notice.textContent='Beleg konnte nicht geladen werden. Verbindung und Bilddatei prüfen.'}
 })()
}

const stationPref970='tf970:stations:'+dav
const stationState970={query:'',vehicle:'',fuel:'',from:'',to:'',sort:'visits',favorite:false,selected:'',mapMode:'all'}
try{
 const saved=JSON.parse(localStorage.getItem(stationPref970)||'{}')
 for(const k of ['vehicle','fuel','from','to','sort'])if(typeof saved[k]==='string')stationState970[k]=saved[k]
 if(!['visits','recent','name','price','cost'].includes(stationState970.sort))stationState970.sort='visits'
 stationState970.favorite=saved.favorite===true
}catch{}
function saveStationPref970(){
 const {vehicle,fuel,from,to,sort,favorite}=stationState970
 try{localStorage.setItem(stationPref970,JSON.stringify({vehicle,fuel,from,to,sort,favorite}))}catch{}
}
const normalize970=x=>String(x??'').trim().normalize('NFKC').toLocaleLowerCase('de').replace(/\s+/g,' ')
const text970=x=>String(x??'').trim()
function coord970(f){
 const lat=f.stationLatitude,lon=f.stationLongitude
 if(lat==null||lon==null||text970(lat)===''||text970(lon)==='')return null
 const y=Number(lat),x=Number(lon)
 return Number.isFinite(y)&&Number.isFinite(x)&&Math.abs(y)<=90&&Math.abs(x)<=180?{lat:y,lon:x}:null
}
function dist970(a,b){
 const rad=Math.PI/180,dy=(b.lat-a.lat)*rad,dx=(b.lon-a.lon)*rad
 const h=Math.sin(dy/2)**2+Math.cos(a.lat*rad)*Math.cos(b.lat*rad)*Math.sin(dx/2)**2
 return 12742000*Math.asin(Math.min(1,Math.sqrt(Math.max(0,h))))
}
function stationIdentity970(f){
 const name=text970(f.stationName),street=text970(f.stationStreet),postal=text970(f.stationPostalCode),city=text970(f.stationCity),coord=coord970(f)
 const address=[street,[postal,city].filter(Boolean).join(' ')].filter(Boolean).join(', ')
 const normalized=[name,street,postal,city].map(normalize970)
 // Do not guess a location from a chain name or a city alone.
 const complete=!!(street&&(postal||city))
 const key=complete?JSON.stringify(['address',...normalized]):coord?JSON.stringify(['gps',normalized[0],coord.lat.toFixed(4),coord.lon.toFixed(4)]):JSON.stringify(['unconfirmed',...normalized])
 return {key,name:name||'Tankstelle ohne Namen',street,postal,city,address,coord,complete}
}
function stations970(entries){
 const groups=new Map()
 for(const [id,f] of entries){
  // Reserve transfers and internal balance rows are never purchases.
  if(f.balanceOnly||+f.reserveMl<0)continue
  const info=stationIdentity970(f)
  if(!groups.has(info.key))groups.set(info.key,{...info,items:[],coords:[],fuels:new Map(),visits:0,cents:0,ml:0,invalid:0,latest:null})
  const g=groups.get(info.key)
  g.items.push([id,f]);g.visits++
  if(info.coord)g.coords.push(info.coord)
  if(!g.latest||+f.timestamp>+g.latest[1].timestamp)g.latest=[id,f]
  const l=Number(f.litersMilli),c=Number(f.totalCents),fuel=text970(f.fuelType)||'Ohne Angabe'
  if(f.litersMilli==null||text970(f.litersMilli)===''||f.totalCents==null||text970(f.totalCents)===''||!Number.isFinite(l)||!Number.isFinite(c)||l<=0||c<0){g.invalid++;continue}
  g.cents+=c;g.ml+=l
  if(!g.fuels.has(fuel))g.fuels.set(fuel,{fuel,cents:0,ml:0,count:0,min:Infinity,max:-Infinity,last:null})
  const x=g.fuels.get(fuel),price=c*10/l
  x.cents+=c;x.ml+=l;x.count++;x.min=Math.min(x.min,price);x.max=Math.max(x.max,price)
  if(!x.last||+f.timestamp>+x.last.time)x.last={time:f.timestamp,price}
 }
 for(const g of groups.values()){
  const first=g.coords[0]
  g.conflict=!!first&&g.coords.some(c=>dist970(first,c)>200)
  g.coord=first&&!g.conflict?first:null
  g.confirmed=g.complete||!!g.coord
  g.items.sort((a,b)=>+b[1].timestamp-+a[1].timestamp||a[0].localeCompare(b[0]))
 }
 return [...groups.values()]
}
function stationFavorites970(){
 const pref='tf970:favorites:'+dav+':'+folder
 let values=[]
 try{const x=JSON.parse(localStorage.getItem(pref)||'[]');if(Array.isArray(x))values=x.filter(k=>typeof k==='string')}catch{}
 return {pref,values:new Set(values)}
}
function stationCsv970(groups){
 const quote=(v,isText=false)=>{let s=String(v??'');if(isText&&(/^[\s\u0000-\u0020]*[=+@-]/.test(s)||/^[\t\r\n]/.test(s)))s="'"+s;return '"'+s.replaceAll('"','""')+'"'}
 const dec=(v,p)=>Number.isFinite(v)?v.toFixed(p).replace('.',','):''
 const head=['Tankstelle','Straße','PLZ','Ort','Standortstatus','Kraftstoff','Käufe','Liter','Kosten EUR','Ø EUR/l','Min EUR/l','Max EUR/l','Letzter Preis EUR/l','Letzter Kauf','Käufe Gruppe gesamt','Ungültige Einträge']
 const data=groups.flatMap(g=>{
  const fuels=[...g.fuels.values()]
  if(!fuels.length)return [[g.name,g.street,g.postal,g.city,g.confirmed?'Zuordenbar':'Nicht eindeutig','','','','','','','','','',g.visits,g.invalid].map((v,i)=>quote(v,i<6)).join(';')]
  return fuels.map(x=>[g.name,g.street,g.postal,g.city,g.confirmed?'Zuordenbar':'Nicht eindeutig',x.fuel,x.count,dec(x.ml/1000,3),dec(x.cents/100,2),dec(x.cents*10/x.ml,3),dec(x.min,3),dec(x.max,3),dec(x.last.price,3),date960({timestamp:x.last.time}),g.visits,g.invalid].map((v,i)=>quote(v,i<6)).join(';'))
 })
 return '\ufeff'+[head.map(v=>quote(v)).join(';'),...data].join('\r\n')+'\r\n'
}
// Geocoding is opt-in, only on an explicit station selection. Never upload tank data.
const geocoder973=root.dataset.geocoder||''
const geoConsentKey973='tf973:geo:enabled:'+dav+':'+geocoder973
const geoCacheKey973='tf973:geo:cache:'+dav+':'+geocoder973
const mapPrefKey973='tf973:map:'+dav
function getPref973(key,fallback){try{return localStorage.getItem(key)??fallback}catch{return fallback}}
function setPref973(key,value){try{localStorage.setItem(key,value);return true}catch{return false}}
let geoEnabled973=!!geocoder973&&getPref973(geoConsentKey973,'0')==='1'
function mapPref973(){return getPref973(mapPrefKey973,'1')!=='0'}
function streetParts973(g){
 const m=text970(g.street).match(/^(.+?)\s+(\d+[\p{L}]?(?:\s*[-/]\s*\d+[\p{L}]?)?)$/u)
 return m&&g.complete?{street:m[1],house:m[2]}:null
}
const normStreet973=s=>normalize970(s).replace(/ß/g,'ss').replace(/str\.(?=\s|$)/g,'strasse').replace(/[^\p{L}\p{N}]/gu,'')
const normHouse973=s=>normalize970(s).replace(/\s/g,'')
const geoKey973=g=>JSON.stringify([g.street,g.postal,g.city].map(normalize970))
function readGeoCache973(){
 try{const x=JSON.parse(getPref973(geoCacheKey973,'{}'));return x&&typeof x==='object'&&!Array.isArray(x)?x:{}}catch{return {}}
}
function validGeo973(p){return p&&Number.isFinite(p.lat)&&Number.isFinite(p.lon)&&Math.abs(p.lat)<=85.05112878&&Math.abs(p.lon)<=180}
function cachedGeo973(g){
 if(g.coord||g.conflict||!streetParts973(g))return null
 const item=readGeoCache973()[geoKey973(g)]
 return item&&item.until>Date.now()&&validGeo973(item.pos)?item.pos:null
}
function matchGeo973(g,results){
 const part=streetParts973(g)
 if(!part||!Array.isArray(results))return null
 const candidates=results.flatMap(r=>{
  const a=r?.address||{},p={lat:Number(r?.lat),lon:Number(r?.lon)}
  if(r?.lat==null||r?.lon==null||!validGeo973(p))return []
  const road=[a.road,a.pedestrian,a.residential,a.street,a.square].some(v=>v&&normStreet973(v)===normStreet973(part.street))
  const house=normHouse973(a.house_number)===normHouse973(part.house)
  const postal=!g.postal||normalize970(a.postcode)===normalize970(g.postal)
  const city=!g.city||[a.city,a.town,a.village,a.municipality,a.hamlet,a.borough,a.city_district,a.suburb,a.county].some(v=>v&&normalize970(v)===normalize970(g.city))
  return road&&house&&postal&&(city||!!g.postal)?[{p,fuel:r.category==='amenity'&&r.type==='fuel'||r.class==='amenity'&&r.type==='fuel'}]:[]
 })
 if(!candidates.length||candidates.some(c=>dist970(c.p,candidates[0].p)>100))return null
 return (candidates.find(c=>c.fuel)||candidates[0]).p
}
async function locateAddress973(g,stillSelected){
 if(!geoEnabled973||!geocoder973||!streetParts973(g)||g.conflict)return {status:'disabled'}
 // Web Locks serialize requests across tabs; no unattended/background requests.
 if(!navigator.locks)return {status:'unavailable'}
 return navigator.locks.request('tf973:geocoding',async()=>{
  if(!geoEnabled973||!stillSelected())return {status:'cancelled'}
  const key=geoKey973(g),cache=readGeoCache973(),hit=cache[key]
  if(hit&&hit.until>Date.now())return validGeo973(hit.pos)?{status:'ok',pos:hit.pos}:{status:'no-match'}
  const rateKey='tf973:geo:last:'+geocoder973
  const backoffKey='tf973:geo:backoff:'+geocoder973
  if(Number(getPref973(backoffKey,'0'))>Date.now())return {status:'unavailable'}
  const pause=Math.max(0,1200-(Date.now()-Number(getPref973(rateKey,'0'))))
  if(pause>0)await new Promise(r=>setTimeout(r,Math.min(pause,1200)))
  if(!geoEnabled973||!stillSelected())return {status:'cancelled'}
  // If caching is unavailable, do not call the external service.
  if(!setPref973(rateKey,String(Date.now())))return {status:'unavailable'}
  const u=new URL(geocoder973)
  for(const [k,v] of Object.entries({format:'jsonv2',addressdetails:'1',limit:'5',street:g.street,postalcode:g.postal,city:g.city}))if(v)u.searchParams.set(k,v)
  const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),12000)
  try{
   const response=await fetch(u,{credentials:'omit',referrerPolicy:'strict-origin-when-cross-origin',signal:controller.signal,headers:{Accept:'application/json'}})
   if(!response.ok){if(response.status===429||response.status===503)setPref973(backoffKey,String(Date.now()+60000));return {status:'unavailable'}}
   const result=await response.json()
   const pos=matchGeo973(g,result)
   const next=readGeoCache973();next[key]={pos,until:Date.now()+(pos?90:1)*86400000}
   const compact=Object.fromEntries(Object.entries(next).filter(([,v])=>v?.until>Date.now()).sort((a,b)=>b[1].until-a[1].until).slice(0,500))
   setPref973(geoCacheKey973,JSON.stringify(compact))
   return pos?{status:'ok',pos}:{status:'no-match'}
  }catch{return {status:'unavailable'}}finally{clearTimeout(timeout)}
 })
}

// Leaflet 1.9.4 is bundled locally; capture it without leaving a new global L.
const leaflet971=window.L?.version==='1.9.4'?window.L.noConflict():null
let liveMap971=mapPref973(),map971=null,mapKey971='',mapView971=null,mapSelected971=()=>{},mapReset971=()=>{},mapEscape971=null,mapFullCleanup979=null
function removeMap971(remember=true){
 if(mapFullCleanup979){mapFullCleanup979();mapFullCleanup979=null}
 if(map971){
  if(remember){const c=map971.getCenter();mapView971={lat:c.lat,lng:c.lng,zoom:map971.getZoom()}}
  map971.remove();map971=null
 }
 if(mapEscape971){document.removeEventListener('keydown',mapEscape971);mapEscape971=null}
 mapSelected971=()=>{};mapReset971=()=>{}
}
function closeMap971(){
 removeMap971(false);mapKey971='';mapView971=null
}
function drawMap971(groups,selected,favorites,pick){
 const region=$('#stationPlot970'),mapped=groups.map((g,i)=>({g,i})).filter(x=>validGeo973(x.g.mapCoord))
 const unavailable=groups.filter(g=>g.mapCoord).length-mapped.length
 if(!region)return
 if(!liveMap971||!leaflet971){
  if(liveMap971&&!leaflet971)message('Die lokale Kartenbibliothek konnte nicht geladen werden.')
  if(!mapped.length)region.innerHTML='<p class="muted">Keine darstellbaren GPS-Koordinaten für diese Auswahl.</p>'
  return
 }
 const L=leaflet971
 region.innerHTML=`
 <div class="mapFrame971"><div class="mapTools971 row"><button id="mapFit971">Alle Standorte</button><button id="mapFull971" aria-pressed="false">Vollbild</button><button id="mapClose971">Straßenkarte aus</button></div><div class="osmMap971" id="osmMap971" aria-label="Interaktive Tankstellenkarte"></div><small id="osmStatus971" role="status">Straßenkarte wird geladen …</small></div>
 <small>${mapped.length} Kartenstandorte${unavailable?' · '+unavailable+' außerhalb der Kartengrenzen':''}. Zahl am Symbol = Käufe; in Gruppen = Tankstellen. Gold = Favorit, Grün = günstigster Ø beim gewählten Kraftstoff. Kartenabruf: IP-Adresse, Website-Herkunft und Kartenausschnitt gehen an OpenStreetMap.</small>`
 const map=L.map($('#osmMap971'),{minZoom:1,maxZoom:19,zoomSnap:1,zoomDelta:1,scrollWheelZoom:true,attributionControl:true,worldCopyJump:false,keyboard:true})
 map971=map
 map.attributionControl.setPrefix(false)
 const tiles=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{
  maxZoom:19,minZoom:1,noWrap:false,detectRetina:false,updateWhenIdle:true,keepBuffer:1,
  referrerPolicy:'strict-origin-when-cross-origin',
  attribution:'© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap-Mitwirkende</a>'
 }).addTo(map)
 const state=$('#osmStatus971');let errors=0,loaded=0
 tiles.on('loading',()=>{errors=loaded=0;state.textContent='Straßenkarte wird geladen …'})
 tiles.on('tileload',()=>loaded++)
 tiles.on('tileerror',()=>errors++)
 tiles.on('load',()=>{state.textContent=errors?loaded?'Einige Kartenkacheln fehlen. Standortmarker bleiben sichtbar.':'Straßenkarte nicht verfügbar. Internetverbindung oder Nextcloud-Sicherheitsrichtlinie prüfen.':'Straßenkarte geladen. Zum Zoomen Mausrad, + / − oder zwei Finger verwenden.'})
 const first=mapped[0]?.g.mapCoord.lon??0
 // Align longitudes across the antimeridian so nearby points remain nearby.
 const locations=mapped.map(x=>({...x,pos:[x.g.mapCoord.lat,first+(((x.g.mapCoord.lon-first+540)%360)-180)]}))
 const bounds=L.latLngBounds(locations.map(x=>x.pos))
 const signature=JSON.stringify(locations.map(x=>[x.g.key,x.pos]))
 function fit(){map.closePopup();if(!locations.length)map.setView([20,0],2,{animate:false});else if(locations.length===1)map.setView(locations[0].pos,15);else map.fitBounds(bounds,{padding:[38,38],maxZoom:16,animate:false})}
 function validView(v){return v&&Number.isFinite(v.lat)&&Number.isFinite(v.lng)&&Number.isFinite(v.zoom)}
 if(mapKey971===signature&&validView(mapView971))map.setView([mapView971.lat,mapView971.lng],mapView971.zoom,{animate:false})
 else fit()
 mapKey971=signature
 const layer=L.layerGroup().addTo(map)
 let selectedKey=selected?.key||'',clusters=[]
 function popup(items){
  const box=document.createElement('div');box.className='mapPopupBox973'
  if(items.length>1){const title=document.createElement('strong');title.textContent=items.length+' Tankstellen an diesem Punkt';box.append(title)}
  for(const {g} of items.slice(0,100)){
   const b=document.createElement(items.length>1?'button':'div');b.className='mapPopup971'
   const name=document.createElement('strong');name.textContent=g.name
   const address=document.createElement('span');address.textContent=g.address||'Keine vollständige Adresse'
   const info=document.createElement('span');info.textContent=g.visits+(g.visits===1?' Kauf':' Käufe')+(g.coord?'':' · Adresse (OSM)')
   b.append(name,address,info)
   if(items.length>1){b.type='button';b.onclick=()=>{pick(g);mark(g.key,true)}}
   box.append(b)
  }
  if(items.length>100){const p=document.createElement('small');p.textContent='Weitere Standorte über die Tankstellenliste auswählen.';box.append(p)}
  return box
 }
 function popupOptions(autoPan=false){const w=Math.max(100,Math.min(230,map.getSize().x-75));return {minWidth:w,maxWidth:w,maxHeight:210,autoPan}}
 function icon(items){
  const isSelected=items.some(x=>x.g.key===selectedKey),isFav=items.some(x=>favorites.has(x.g.key)),n=items.length>1?items.length:items[0].g.visits
  return L.divIcon({className:'tfPin971'+(items.length>1?' cluster971':' stationIcon974')+(items.length===1&&items[0].g.best974?' best974':'')+(isFav?' favorite971':'')+(isSelected?' active971':''),html:items.length>1?'<span>'+n+'</span>':stationIcon974+'<span class="pinCount974">'+n+'</span>',iconSize:items.length>1?[42,42]:[38,48],iconAnchor:items.length>1?[21,21]:[19,46]})
 }
 function label(marker,items){
  const el=marker.getElement()
  if(el)el.setAttribute('aria-label',items.length>1?items.length+' Tankstellen – zum Vergrößern auswählen':items[0].g.name+' · '+items[0].g.visits+' Käufe')
 }
 function rebuild(){
  if(map971!==map)return
  layer.clearLayers();clusters=[]
  const z=map.getZoom(),grid=new Map()
  for(const x of locations){
   const pixel=map.project(x.pos,z),key=Math.floor(pixel.x/52)+':'+Math.floor(pixel.y/52)
   if(!grid.has(key))grid.set(key,[])
   grid.get(key).push(x)
  }
  for(const items of grid.values()){
   const pos=[items.reduce((a,x)=>a+x.pos[0],0)/items.length,items.reduce((a,x)=>a+x.pos[1],0)/items.length]
   const marker=L.marker(pos,{icon:icon(items),keyboard:true,title:items.length>1?items.length+' Tankstellen':items[0].g.name,riseOnHover:true}).addTo(layer)
   label(marker,items)
   marker.on('click',()=>{
    if(items.length===1){pick(items[0].g);mark(items[0].g.key,false);marker.bindPopup(popup(items),popupOptions(true)).openPopup();return}
    const spread=items.some(x=>dist970(items[0].g.mapCoord,x.g.mapCoord)>1)
    if(spread&&map.getZoom()<18){map.setView(pos,Math.min(18,map.getZoom()+2));return}
    marker.bindPopup(popup(items),popupOptions(true)).openPopup()
   })
   clusters.push({marker,items})
  }
 }
 function mark(key,pan=true){
  selectedKey=key
  for(const {marker,items} of clusters){marker.setIcon(icon(items));label(marker,items)}
  const x=locations.find(x=>x.g.key===key)
  if(pan){
   map.closePopup()
   if(x){
    // Select the actual station even when its marker belongs to a cluster.
    map.setView(x.pos,Math.max(map.getZoom(),17),{animate:false})
    map.openPopup(popup([x]),x.pos,popupOptions())
   }
  }
 }
 mapSelected971=mark;mapReset971=fit
 map.on('zoomend',rebuild);rebuild()
 $('#mapFit971').onclick=()=>fit()
 const frame=region.querySelector('.mapFrame971'),fullButton=$('#mapFull971')
 let resize979=null,fullObserver979=null
 function layoutFull979(){
  if(!frame.classList.contains('mapFullscreen971'))return
  // Fixed descendants can be relative to a containing block in Nextcloud.
  // Measure their origin rather than assuming viewport coordinates.
  frame.style.top='0px';frame.style.left='0px';frame.style.width='1px';frame.style.height='1px'
  const origin=frame.getBoundingClientRect(),app=root.getBoundingClientRect()
  const viewport=window.visualViewport
  const vw=viewport?.width??window.innerWidth,vh=viewport?.height??window.innerHeight
  const vx=viewport?.offsetLeft??0,vy=viewport?.offsetTop??0
  const left=Math.max(vx,app.left),right=Math.min(vx+vw,app.right)
  let top=Math.max(vy,app.top),bottom=Math.min(vy+vh,app.bottom)
  // Never cover the visible Nextcloud navigation header.
  const header=document.querySelector('#header')
  if(header&&!root.contains(header)){
   const box=header.getBoundingClientRect()
   if(box.width>0&&box.height>0&&box.right>left&&box.left<right&&box.top<=top+2&&box.bottom>top&&box.bottom<bottom)top=box.bottom
  }
  frame.style.left=(left-origin.left)+'px';frame.style.top=(top-origin.top)+'px'
  frame.style.width=Math.max(1,right-left)+'px';frame.style.height=Math.max(1,bottom-top)+'px'
  if(map971===map)map.invalidateSize({pan:false})
 }
 function scheduleFull979(){
  if(resize979!==null)cancelAnimationFrame(resize979)
  resize979=requestAnimationFrame(()=>{resize979=null;layoutFull979()})
 }
 function full(on){
  if(on===frame.classList.contains('mapFullscreen971'))return
  frame.classList.toggle('mapFullscreen971',on)
  root.classList.toggle('mapOpen979',on)
  fullButton.textContent=on?'Vollbild verlassen':'Vollbild'
  fullButton.setAttribute('aria-pressed',String(on))
  if(on){
   layoutFull979()
   window.addEventListener('resize',scheduleFull979)
   window.visualViewport?.addEventListener('resize',scheduleFull979)
   window.visualViewport?.addEventListener('scroll',scheduleFull979)
   root.addEventListener('scroll',scheduleFull979)
   if(window.ResizeObserver){fullObserver979=new ResizeObserver(scheduleFull979);fullObserver979.observe(root);const header=document.querySelector('#header');if(header&&!root.contains(header))fullObserver979.observe(header)}
  }else{
   if(resize979!==null){cancelAnimationFrame(resize979);resize979=null}
   fullObserver979?.disconnect();fullObserver979=null
   window.removeEventListener('resize',scheduleFull979)
   window.visualViewport?.removeEventListener('resize',scheduleFull979)
   window.visualViewport?.removeEventListener('scroll',scheduleFull979)
   root.removeEventListener('scroll',scheduleFull979)
   for(const prop of ['top','left','width','height'])frame.style.removeProperty(prop)
   requestAnimationFrame(()=>{if(map971===map)map.invalidateSize({pan:false})})
  }
 }
 mapFullCleanup979=()=>full(false)
 fullButton.onclick=()=>full(!frame.classList.contains('mapFullscreen971'))
 mapEscape971=e=>{if(e.key==='Escape'&&frame.classList.contains('mapFullscreen971')){e.preventDefault();e.stopPropagation();full(false);fullButton.focus({preventScroll:true})}}
 document.addEventListener('keydown',mapEscape971)
 $('#mapClose971').onclick=()=>{liveMap971=false;setPref973(mapPrefKey973,'0');closeMap971();render()}
 const loadLink=document.createElement('a');loadLink.href='https://www.openstreetmap.org/fixthemap';loadLink.target='_blank';loadLink.rel='noopener noreferrer';loadLink.textContent='Kartenfehler melden';loadLink.className='mapReport971'
 region.append(loadLink)
}

// A station is derived from historical purchases; update only the six station fields
// in one immutable Sync-v1 revision, never delete or combine purchase records.
const stationFields974=['stationName','stationStreet','stationPostalCode','stationCity','stationLatitude','stationLongitude']
const stationIcon974='<svg viewBox="0 0 38 48" aria-hidden="true"><path class="pinBody974" d="M19 1C9 1 1 9 1 19c0 12 18 27 18 27s18-15 18-27C37 9 29 1 19 1Z"/><g fill="none" stroke="white" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M8 29h16M10 29V9h12v20M12.5 12h7v7h-7zM22 22h3v4c0 4 5 4 5 0V15l-4-4M27 12v5h3"/></g></svg>'
async function writeStations974(changes,expectedHead,expectedFolder){
 if(!writable||folder!==expectedFolder||head!==expectedHead)err('Stand geändert. Bitte schließen und aktualisieren.')
 const entries=Object.entries(changes)
 if(!entries.length||entries.length>500)err('Bitte 1 bis 500 Tankungen auswählen.')
 const encoded=Object.create(null)
 for(const [id,obj] of entries){
  if(!id.startsWith('f')||!rows[id]||rows[id].balanceOnly||+rows[id].reserveMl<0)err('Ungültige Tankung.')
  for(const k of Object.keys({...rows[id],...obj}))if(!stationFields974.includes(k)&&JSON.stringify(rows[id][k])!==JSON.stringify(obj[k]))err('Nur Standortdaten dürfen geändert werden.')
  const value=JSON.stringify(obj).replaceAll('/','\\/')
  if(enc(value).length>512*1024)err('Eintrag zu groß.')
  encoded[id]=value
 }
 if(!demo){
  const [h,t]=await pointer()
  if(h!==head||t!==tag)err('Inzwischen geändert. Bitte schließen und aktualisieren.')
  const bytes=enc(JSON.stringify({format:1,parent:head,changes:encoded}))
  if(bytes.length>8*mb)err('Zu viele Daten in einer Änderung. Bitte kleinere Auswahl verwenden.')
  const id=await hash(bytes)
  await immutable('r-'+id+'.bin',bytes,id)
  const response=await request('head.bin',enc(id),tag)
  if(response.status===412)err('Parallel geändert. Bitte schließen und aktualisieren.')
  if(!response.ok)err('Speicherfehler HTTP '+response.status+'. Bitte aktualisieren.')
  const [actual,newTag]=await pointer()
  if(actual!==id)err('Stand geändert. Vor erneutem Speichern aktualisieren.')
  head=actual;tag=newTag;rememberRevision(1,[recordRevision(actual,encoded)],true)
 }
 for(const [id,obj] of entries)rows[id]=obj
 void persistCache976()
}
function stationDialog974(source,all,merging){
 if(busy||!writable||!cloudWriteAllowed976())return
 const g=all.find(x=>x.key===source.key)
 if(!g)return
 const expectedHead=head,expectedFolder=folder
 const targets=all.filter(x=>x.key!==g.key&&x.confirmed&&!x.conflict)
 const label=x=>x.name+' · '+(x.address||'GPS vorhanden')+' · '+x.visits+' Käufe'
 const coord=g.coord||cachedGeo973(g)
 const selection=g.items.slice(0,500)
 const fields=merging?'<label class="wide">Zieltankstelle'+list('target',[['','Bitte auswählen'],...targets.map((x,i)=>[String(i),label(x)])],'')+'</label><div class="wide" id="targetPreview974"></div>':
  field('station','Tankstellenname',g.name==='Tankstelle ohne Namen'?'':g.name,'text','required maxlength="200"')+field('street','Straße und Hausnummer',g.street,'text','maxlength="200"')+field('postal','PLZ',g.postal,'text','maxlength="20"')+field('city','Ort',g.city,'text','maxlength="150"')+
  field('lat','Breitengrad',coord?.lat??'','number','min="-85.05112878" max="85.05112878" step="any"')+field('lon','Längengrad',coord?.lon??'','number','min="-180" max="180" step="any"')+
  (coord&&!g.coord?'<small class="wide">Adresssuche: Koordinaten vor dem Speichern auf der Karte prüfen.</small>':'')+
  '<div class="wide row"><button type="button" id="pickMap974" '+(!leaflet971?'disabled':'')+'>Position auf Karte festlegen</button><button type="button" id="clearGps974">GPS entfernen</button></div><div class="wide" id="picker974"></div>'
 const items=selection.map(([id,f])=>'<label class="stationCheck974"><input type="checkbox" data-fill974="'+esc(id)+'"><span>'+esc(date960(f))+' · '+esc(rows[f.vehicleId]?.name||'Fahrzeug')+'<small>'+esc(f.fuelType||'')+' · '+num(+f.litersMilli/1000,1)+' l · '+eur(+f.totalCents)+'</small></span></label>').join('')
 const body='<div class="wide"><strong>'+esc(label(g))+'</strong><p class="muted">Nur Standortdaten der ausgewählten historischen Tankungen ändern sich. Menge, Betrag, Datum und Beleg bleiben erhalten. Auch jetzt nicht sichtbare Tankungen dieser Gruppe sind aufgeführt.</p></div>'+fields+
 '<div class="wide row spread"><strong>Betroffene Tankungen</strong><button type="button" id="allFill974">Alle auswählen</button></div><div class="wide stationChecks974">'+items+'</div>'+
 (g.items.length>500?'<small class="wide">Erste 500 Tankungen. Weitere in einem zweiten Schritt bearbeiten.</small>':'')+
 '<div class="wide" id="changePreview974" role="status"></div><label class="wide stationCheck974"><input type="checkbox" name="confirm974" required>Ich bestätige, dass die ausgewählten Tankungen zum neuen Standort gehören.</label>'
 openDialog(merging?'Tankstellen zusammenführen':'Tankstelle bearbeiten',body,true)
 const controls=()=>[...form.querySelectorAll('[data-fill974]')]
 const getTarget=()=>form.elements.target?.value!==''?targets[Number(form.elements.target?.value)]:null
 const preview=()=>{
  const count=controls().filter(x=>x.checked).length
  $('#changePreview974').textContent=count+' von '+g.items.length+' Tankungen ausgewählt.'
  form.querySelector('[name=confirm974]').checked=false
  if(merging){const t=getTarget();$('#targetPreview974').textContent=t?'Neuer Standort: '+label(t)+(t.coord?' · Gespeicherte GPS-Daten':' · Keine GPS-Daten; vorhandene Koordinaten der Auswahl werden entfernt.'):'Bitte eine eindeutig zuordenbare Zieltankstelle auswählen.'}
 }
 form.addEventListener('change',e=>{if(e.target.name!=='confirm974')preview()},{signal:stationDialogSignal974()})
 $('#allFill974').onclick=()=>{const checks=controls(),all=checks.every(x=>x.checked);checks.forEach(x=>x.checked=!all);preview()}
 if(!merging){
  const lat=form.elements.lat,lon=form.elements.lon
  let picker=null,marker=null
  const clear=()=>{lat.value=lon.value='';if(marker){marker.remove();marker=null}preview()}
  $('#clearGps974').onclick=clear
  $('#pickMap974').onclick=()=>{
   if(picker)return
   const el=$('#picker974');el.innerHTML='<small>Klick auf die Karte setzt die Position. Kartenausschnitt wird an OpenStreetMap übertragen.</small><div class="osmMap971 pickerMap974" id="pickerMap974"></div>'
   picker=leaflet971.map($('#pickerMap974'),{scrollWheelZoom:true,minZoom:1,maxZoom:19})
   stationPicker974=picker
   picker.attributionControl.setPrefix(false)
   leaflet971.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,referrerPolicy:'strict-origin-when-cross-origin',attribution:'© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap-Mitwirkende</a>'}).addTo(picker)
   const pos=lat.value!==''&&lon.value!==''?{lat:+lat.value,lon:+lon.value}:null
   const center=validGeo973(pos)?[pos.lat,pos.lon]:map971?[map971.getCenter().lat,map971.getCenter().lng]:[20,0]
   picker.setView(center,validGeo973(pos)?17:map971?Math.max(3,Math.min(16,map971.getZoom())):2)
   const set=(p,write)=>{
    if(write){lat.value=p.lat.toFixed(7);lon.value=(((p.lng+180)%360+360)%360-180).toFixed(7);preview()}
    if(marker)marker.setLatLng(p);else marker=leaflet971.marker(p,{icon:leaflet971.divIcon({className:'tfPin971 stationIcon974 active971',html:stationIcon974,iconSize:[38,48],iconAnchor:[19,46]})}).addTo(picker)
   }
   if(validGeo973(pos))set(leaflet971.latLng(pos.lat,pos.lon),false)
   picker.on('click',e=>set(e.latlng,true))
   requestAnimationFrame(()=>picker?.invalidateSize())
  }
 }
 preview()
 submit=async a=>{
  const selectedIds=controls().filter(x=>x.checked).map(x=>x.dataset.fill974)
  if(!selectedIds.length||!a.confirm974)err('Tankungen auswählen und Zuordnung bestätigen.')
  let patch
  if(merging){
   const t=getTarget();if(!t)err('Zieltankstelle auswählen.')
   patch={stationName:t.name==='Tankstelle ohne Namen'?null:t.name,stationStreet:t.street||null,stationPostalCode:t.postal||null,stationCity:t.city||null,stationLatitude:t.coord?String(t.coord.lat):null,stationLongitude:t.coord?String(t.coord.lon):null}
  }else{
   if(!a.station.trim())err('Tankstellenname fehlt.')
   const has=a.lat!==''||a.lon!==''
   if(has&&(a.lat===''||a.lon===''||!validGeo973({lat:+a.lat,lon:+a.lon})))err('Beide GPS-Koordinaten vollständig und gültig eingeben.')
   // Changing the address must not silently retain old GPS.
   if(has&&g.coord&&[a.street,a.postal,a.city].map(normalize970).join('|')!==[g.street,g.postal,g.city].map(normalize970).join('|')&&+a.lat===g.coord.lat&&+a.lon===g.coord.lon)err('Adresse geändert. GPS neu auf der Karte festlegen oder entfernen.')
   patch={stationName:a.station.trim(),stationStreet:a.street.trim()||null,stationPostalCode:a.postal.trim()||null,stationCity:a.city.trim()||null,stationLatitude:has?String(+a.lat):null,stationLongitude:has?String(+a.lon):null}
   if(all.some(x=>x.key!==g.key&&x.key===stationIdentity970(patch).key))err('Dieser Standort existiert bereits. Bitte „Zusammenführen“ verwenden.')
   if(!stationIdentity970(patch).complete&&!has)err('Bitte vollständige Adresse oder GPS-Standort angeben.')
  }
  const changes=Object.fromEntries(selectedIds.map(id=>[id,{...rows[id],...patch}]))
  await writeStations974(changes,expectedHead,expectedFolder)
  const targetKey=stationIdentity970(patch).key
  const {pref,values}=stationFavorites970()
  if(values.has(g.key)){values.add(targetKey);if(selectedIds.length===g.items.length&&g.key!==targetKey)values.delete(g.key);setPref973(pref,JSON.stringify([...values]))}
  stationState970.selected=targetKey;stationState970.query=''
  modal.close();render();message(selectedIds.length+' Tankungen aktualisiert. Beim nächsten Android-Abgleich werden die Standortdaten übernommen.')
 }
}
let stationPicker974=null,stationDialogAbort974=null
function stationDialogSignal974(){stationDialogAbort974?.abort();stationDialogAbort974=new AbortController();return stationDialogAbort974.signal}
modal.addEventListener('close',()=>{if(!modal.open){stationPicker974?.remove();stationPicker974=null;$('#picker974')?.replaceChildren();stationDialogAbort974?.abort()}})
function historyChart974(g){
 const series=[...g.fuels.keys()].sort((a,b)=>a.localeCompare(b,'de'))
 if(!series.length)return ''
 return '<details class="priceHistory974" open><summary>Preisverlauf je Kraftstoff</summary><label>Kraftstoff'+list('chartFuel974',series.map(x=>[x,x]),series[0])+'</label><div id="pricePlot974"></div></details>'
}
function updateHistory974(g){
 const area=$('#pricePlot974'),select=$('[name=chartFuel974]');if(!area||!select)return
 const fuel=select.value
 const data=g.items.filter(([,f])=>(text970(f.fuelType)||'Ohne Angabe')===fuel&&Number.isFinite(+f.litersMilli)&&+f.litersMilli>0&&f.totalCents!=null&&text970(f.totalCents)!==''&&Number.isFinite(+f.totalCents)&&+f.totalCents>=0).slice(0,60).reverse().map(([,f])=>({day:date960(f),price:+f.totalCents*10/+f.litersMilli}))
 if(!data.length){area.textContent='Keine gültigen Preise.';return}
 if(data.length===1){area.innerHTML='<div class="row spread singlePrice974"><small>'+esc(data[0].day)+' · Ein Kauf</small><b>'+num(data[0].price,3)+' €/l</b></div><small>Ein Verlauf entsteht ab zwei Käufen.</small>';return}
 const min=Math.min(...data.map(x=>x.price)),max=Math.max(...data.map(x=>x.price)),pad=Math.max(.02,(max-min)*.12),lo=Math.max(0,min-pad),hi=max+pad
 const pts=data.map((x,i)=>[34+(data.length===1?.5:i/(data.length-1))*332,110-(x.price-lo)/(hi-lo)*92])
 area.innerHTML='<div class="priceChart974"><svg viewBox="0 0 382 132" role="img" aria-label="Historischer Preisverlauf in Euro pro Liter"><g class="chartGrid974"><path d="M34 18H366 M34 64H366 M34 110H366"/></g><g class="chartText974"><text x="0" y="21">'+num(hi,2)+'</text><text x="0" y="67">'+num((hi+lo)/2,2)+'</text><text x="0" y="113">'+num(lo,2)+'</text></g><polyline class="chartLine974" points="'+pts.map(x=>x.join(',')).join(' ')+'"/>'+pts.map((p,i)=>'<circle class="chartDot974" cx="'+p[0]+'" cy="'+p[1]+'" r="3"><title>'+esc(data[i].day)+' · '+num(data[i].price,3)+' €/l</title></circle>').join('')+'</svg><div class="row spread"><small>'+esc(data[0].day)+'</small><small>'+esc(data.at(-1).day)+'</small></div></div><small>Letzte '+data.length+' Käufe · historische Preise, keine Live-Preise</small><details><summary>Einzelwerte</summary><div class="priceValues974">'+data.map(x=>'<div class="row spread"><span>'+esc(x.day)+'</span><b>'+num(x.price,3)+' €/l</b></div>').join('')+'</div></details>'
}

function station970(fleet,entries){
 const s=stationState970
 const {pref,values:favorites}=stationFavorites970()
 s.vehicle=car
 const fuels=[...new Set(entries.filter(([,f])=>+f.reserveMl>=0).map(([,f])=>text970(f.fuelType)||'Ohne Angabe'))].sort((a,b)=>a.localeCompare(b,'de'))
 if(s.fuel&&!fuels.includes(s.fuel))s.fuel=''
 // Keep station identity and coordinates based on the complete record history,
 // then count only purchases matching the active filters.
 const base=stations970(entries),known=new Map(base.map(g=>[g.key,g]))
 const query=normalize970(s.query)
 const invalid=s.from&&s.to&&s.from>s.to
 const filtered=invalid?[]:entries.filter(([,f])=>{
  const d=date960(f)
  return +f.reserveMl>=0&&(!s.vehicle||f.vehicleId===s.vehicle)&&(!s.fuel||(text970(f.fuelType)||'Ohne Angabe')===s.fuel)&&(!s.from||d>=s.from)&&(!s.to||d<=s.to)&&(!query||normalize970([f.stationName,f.stationStreet,f.stationPostalCode,f.stationCity].join(' ')).includes(query))
 })
 const groups=stations970(filtered).map(g=>{
  const source=known.get(g.key)
  const r={...g,coord:source?.coord??null,conflict:source?.conflict??false,confirmed:source?.confirmed??g.confirmed};r.mapCoord=r.coord||cachedGeo973(r);return r
 }).filter(g=>!s.favorite||favorites.has(g.key))
 const avg=g=>g.ml?g.cents*10/g.ml:Infinity
 groups.sort((a,b)=>(s.sort==='price'&&s.fuel?avg(a)-avg(b):s.sort==='recent'?+b.latest[1].timestamp-+a.latest[1].timestamp:s.sort==='name'?a.name.localeCompare(b.name,'de'):s.sort==='cost'?b.cents-a.cents:b.visits-a.visits)||a.name.localeCompare(b.name,'de')||a.key.localeCompare(b.key))
 if(!groups.some(g=>g.key===s.selected))s.selected=groups[0]?.key||''
 let selected=groups.find(g=>g.key===s.selected)
 const visits=groups.reduce((n,g)=>n+g.visits,0),money=groups.reduce((n,g)=>n+g.cents,0),volume=groups.reduce((n,g)=>n+g.ml,0)
 if(s.fuel){const comparable=groups.filter(g=>Number.isFinite(avg(g)));if(comparable.length>1){const best=Math.min(...comparable.map(avg));comparable.forEach(g=>g.best974=avg(g)===best)}}
 const knownCount=groups.filter(g=>g.confirmed).length,gpsCount=groups.filter(g=>g.coord).length
 const bad=groups.reduce((n,g)=>n+g.invalid,0)
 const sel=(name,title,options,value)=>'<label>'+title+list(name,options,value)+'</label>'
 const box=(label,v)=>'<div class="box kpi960"><small>'+label+'</small><b class="value">'+v+'</b></div>'
 const groupsHtml=groups.map((g,i)=>{
  const single=g.fuels.size===1?[...g.fuels.values()][0]:null
  return `<article class="box stationCard970 ${g.key===s.selected?'selected970':''}"><button data-station970="${i}" class="stationOpen970" aria-pressed="${g.key===s.selected}">
  <strong>${esc(g.name)}${g.best974?' <span class="bestLabel974">Günstigster Ø</span>':''}</strong><small>${esc(g.address||'Keine vollständige Adresse')}</small>
  <span class="stationMeta970"><small>${g.visits} ${g.visits===1?'Kauf':'Käufe'} · ${eur(g.cents)}</small><b class="accent">${single?num(single.cents*10/single.ml,3)+' €/l':g.fuels.size>1?'Mehrere Kraftstoffe':'–'}</b></span>
  <small data-location973>${esc(g.conflict?'Widersprüchliche GPS-Daten':g.coord?'GPS vorhanden':g.mapCoord?'Adresse auf Karte':g.confirmed?'Adresse vorhanden · GPS fehlt':'Standort nicht eindeutig')}</small></button>
  <button class="star970" data-star970="${i}" aria-pressed="${favorites.has(g.key)}" aria-label="${favorites.has(g.key)?'Favorit entfernen':'Als Favorit markieren'} · ${esc(g.name)}">${favorites.has(g.key)?'★':'☆'}</button></article>`
 }).join('')
 view.innerHTML=`
 <div class="row spread"><h1>Tankstellen</h1><button id="stationCsv970" ${groups.length?'':'disabled'}>CSV exportieren</button></div>
 ${vehicleRail986(fleet)}
 <div class="statsFilters960 stationFilters970">
 ${sel('stationFuel970','Kraftstoff',[['','Alle Kraftstoffe'],...fuels.map(f=>[f,f])],s.fuel)}
 <label>Von<input type="date" id="stationFrom970" value="${esc(s.from)}"></label>
 <label>Bis<input type="date" id="stationTo970" value="${esc(s.to)}"></label>
 <label>Tankstelle / Ort<input type="search" id="stationQuery970" placeholder="Suchen …" value="${esc(s.query)}"></label>
 ${sel('stationSort970','Sortierung',[['visits','Häufigste Käufe'],['recent','Letzter Kauf'],['name','Name A–Z'],...(s.fuel?[['price','Ø Preis aufsteigend']]:[]),['cost','Ausgaben absteigend']],s.sort==='price'&&!s.fuel?'visits':s.sort)}
 <button id="stationFav970" aria-pressed="${s.favorite}">★ Nur Favoriten</button><button id="stationReset970">Zurücksetzen</button></div>
 ${invalid?'<p class="alert">Das Startdatum liegt nach dem Enddatum.</p>':''}
 <div class="grid statsKpis960 stationKpis970">${box('Zuordenbare Tankstellen',knownCount)}${box('Käufe',visits)}${box('Ausgaben',eur(money))}</div>
 <small>${groups.length-knownCount} nicht eindeutig zuordenbare Gruppen · ${gpsCount} mit GPS${bad?' · '+bad+' ungültige Preis-/Mengeneinträge ausgeschlossen':''}</small>
 <div class="stationPanels970"><section class="box stationList970"><h2>Besuchte Tankstellen</h2><small>Durchschnittspreise aus deinen Käufen, keine Live-Preise.</small><div class="stationCards970">${groupsHtml||'<p class="muted">Keine passenden Tankstellen.</p>'}</div></section>
 <div class="stationRight970"><section class="box stationMap970"><div class="row spread"><h2>Standorte</h2><small>Nord ↑</small></div><div id="stationPlot970"></div><div id="mapEnable971"></div><small id="stationSelection972" role="status"></small></section>
 <section class="box stationDetail970" id="stationDetail970"></section></div></div>`
 const find=i=>groups[Number(i)]
 function pick(g,focus=false){
  if(!g)return
  request973++;selected=g;s.selected=g.key
  view.querySelectorAll('[data-station970]').forEach((b,i)=>{const on=groups[i].key===g.key;b.setAttribute('aria-pressed',String(on));b.closest('.stationCard970').classList.toggle('selected970',on)})
  view.querySelectorAll('[data-pin970]').forEach(b=>b.setAttribute('aria-pressed',String(find(b.dataset.pin970)?.key===g.key)))
  mapSelected971(g.key,focus);detail();selectionStatus()
  if(focus&&liveMap971&&geoEnabled973&&!g.mapCoord&&streetParts973(g)&&!g.conflict)lookup(g)
 }
 function selectionStatus(){
  const g=selected
  $('#stationSelection972').textContent=!g?'':g.conflict?'Widersprüchliche GPS-Daten – bitte Tankungen prüfen.':g.mapCoord?(validGeo973(g.mapCoord)?g.coord?'':'Standort aus Adresse (OpenStreetMap), nur lokal gespeichert.':'Standort außerhalb der Straßenkartengrenzen.'):streetParts973(g)?(liveMap971&&geoEnabled973?'Kein GPS · Adresse kann beim Anklicken gesucht werden.':'Kein GPS · Adresssuche aktivieren, um den Standort zu finden.'):'Kein GPS und keine vollständige Adresse für '+g.name+'.'
 }
 const stationRegion=$('#stationPlot970')
 let request973=0
 async function lookup(g){
  const token=++request973,scope=folder
  const current=()=>stationRegion.isConnected&&tab===6&&scope===folder&&liveMap971&&geoEnabled973&&selected?.key===g.key&&token===request973
  if(!current())return
  $('#stationSelection972').textContent='Suche Adresse von '+g.name+' …'
  let result
  try{result=await locateAddress973(g,current)}catch{result={status:'unavailable'}}
  if(!current())return
  if(result.status==='ok'){
   g.mapCoord=result.pos
   const card=view.querySelectorAll('[data-location973]')[groups.indexOf(g)]
   if(card)card.textContent='Adresse auf Karte'
   removeMap971(false);drawMap971(groups,selected,favorites,x=>pick(x));mapSelected971(g.key,true);detail();selectionStatus()
  }else if(result.status!=='cancelled'){
   $('#stationSelection972').textContent=result.status==='no-match'?'Keine eindeutige Übereinstimmung für diese Adresse. Bitte Straße, Hausnummer und Ort prüfen.':'Adresssuche nicht verfügbar. Bitte später erneut versuchen.'
  }
 }
 function geoControl(){
  const area=$('#mapEnable971')
  area.replaceChildren()
  if(!geocoder973)return
  const details=document.createElement('details');details.className='geoSettings973'
  const summary=document.createElement('summary');summary.textContent=geoEnabled973?'Adresssuche aktiv – Einstellungen':'Adresssuche für Tankstellen ohne GPS';details.append(summary)
  // keep technical information collapsed; selection status offers the action
  const p=document.createElement('small');p.textContent='Beim Anklicken einer Tankstelle ohne GPS wird nur deren öffentliche Geschäftsadresse an den Geocoding-Dienst gesendet. Keine Privatadressen, keine Tankdaten. Nur für private Nutzung mit einzelnen manuellen Suchen (keine Serienabfragen); Treffer bleiben lokal gespeichert.';details.append(p)
  const a=document.createElement('a');a.textContent='Nominatim-Nutzungsregeln (max. 1 Anfrage/Sekunde)';a.href='https://operations.osmfoundation.org/policies/nominatim/';a.rel='noopener noreferrer';a.target='_blank';details.append(a)
  const provider=document.createElement('small');provider.textContent='Dienst: '+new URL(geocoder973).hostname;details.append(provider)
  const toggle=document.createElement('button');toggle.type='button';toggle.textContent=geoEnabled973?'Adresssuche deaktivieren':'Adresssuche aktivieren';toggle.onclick=()=>{
   const next=!geoEnabled973
   if(!setPref973(geoConsentKey973,next?'1':'0')){message('Adresssuche benötigt lokalen Browserspeicher.');return}
   geoEnabled973=next;request973++;geoControl();selectionStatus()
   if(next&&selected&&!selected.mapCoord&&streetParts973(selected)&&!selected.conflict)lookup(selected)
  };details.append(toggle);area.append(details)
  if(!geoEnabled973){const quick=document.createElement('button');quick.type='button';quick.textContent='Adresssuche einrichten';quick.onclick=()=>{details.open=true;toggle.focus({preventScroll:true})};area.prepend(quick)}
 }
 function detail(){
  const g=selected
  if(!g){$('#stationDetail970').innerHTML='<p class="muted">Wähle eine Tankstelle aus.</p>';return}
  const nav=(g.mapCoord||g.complete)?'<a class="routeLink974" href="https://www.google.com/maps/dir/?api=1&amp;destination='+encodeURIComponent(g.mapCoord?g.mapCoord.lat+','+g.mapCoord.lon:g.address)+'" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">Route in Google Maps ↗</a><small>Nur beim Öffnen wird der Zielstandort übermittelt.</small>':''
  const link=g.mapCoord?`<a class="stationLink970" href="https://www.openstreetmap.org/?mlat=${g.mapCoord.lat}&amp;mlon=${g.mapCoord.lon}#map=17/${g.mapCoord.lat}/${g.mapCoord.lon}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">In OpenStreetMap öffnen ↗</a><small>Beim Öffnen werden die Koordinaten an OpenStreetMap übermittelt.</small>`:''
  const frows=[...g.fuels.values()].sort((a,b)=>a.fuel.localeCompare(b.fuel,'de')).map(x=>`<tr><th scope="row">${esc(x.fuel)}</th><td>${x.count}</td><td>${num(x.cents*10/x.ml,3)}</td><td>${num(x.min,3)}</td><td>${num(x.max,3)}</td><td>${num(x.last.price,3)}</td></tr>`).join('')
  const list=g.items.slice(0,100).map(([id,f])=>{
   const l=+f.litersMilli,c=+f.totalCents,price=Number.isFinite(l)&&l>0&&Number.isFinite(c)&&c>=0?num(c*10/l,3)+' €/l':'–'
   return `<div class="entryCard977 editCard977"><button class="stationVisit970" data-edit="${esc(id)}"><span><strong>${esc(date960(f))} · ${esc(rows[f.vehicleId]?.name||'Fahrzeug')}</strong><small>${esc(f.fuelType||'Ohne Angabe')} · ${Number.isFinite(l)?num(l/1000,1)+' l':'–'}${f.receipt?' · Beleg':''}</small></span><span class="right"><b>${Number.isFinite(c)?eur(c):'–'}</b><small>${price}</small></span></button>${cardPen977(id,"Tankung")}</div>`
  }).join('')
  $('#stationDetail970').innerHTML=`<button type="button" class="cardPen977" id="editStation974" aria-label="Tankstelle bearbeiten" title="Tankstelle bearbeiten">${pen976}</button><h2>${esc(g.name)}</h2><p class="muted">${esc(g.address||'Keine vollständige Adresse')}</p>${g.coord?`<small>GPS: ${num(g.coord.lat,5)}, ${num(g.coord.lon,5)}</small>`:''}
  ${g.conflict?'<p class="alert">Abweichende Koordinaten (über 200 m). Kein Pin, bis die Daten korrigiert sind.</p>':!g.confirmed?'<p class="muted">Nur nach Name und vorhandenen Adressangaben gruppiert. Es können mehrere Standorte sein.</p>':''}
  ${link}${nav}<div class="row stationActions974"><button id="mergeStation974">Zusammenführen</button></div><div class="row spread space"><b>${g.visits} ${g.visits===1?'Kauf':'Käufe'}</b><b class="accent">${eur(g.cents)} · ${num(g.ml/1000,1)} l</b></div>
  <h2>Gezahlte Kraftstoffpreise</h2>${frows?'<div class="table960"><table><thead><tr><th>Kraftstoff</th><th>Käufe</th><th>Ø €/l</th><th>Min.</th><th>Max.</th><th>Zuletzt</th></tr></thead><tbody>'+frows+'</tbody></table></div>':'<p class="muted">Keine auswertbaren Preise.</p>'}
${historyChart974(g)}
  ${g.mapCoord?'<details class="nearby974"><summary>Besuchte Tankstellen im Umkreis</summary><div id="nearby974"></div></details>':''}
  <h2 class="space">Kaufhistorie</h2><div class="stationHistory970">${list}</div>${g.items.length>100?'<small>Die letzten 100 Käufe werden angezeigt. Über die Datumsfilter kannst du ältere Käufe auswählen.</small>':''}`
  if($('#editStation974'))$('#editStation974').onclick=()=>stationDialog974(g,base,false)
  if($('#mergeStation974')){$('#mergeStation974').disabled=!base.some(x=>x.key!==g.key&&x.confirmed&&!x.conflict);$('#mergeStation974').onclick=()=>stationDialog974(g,base,true)}
  if($('[name=chartFuel974]')){$('[name=chartFuel974]').onchange=()=>updateHistory974(g);updateHistory974(g)}
  if($('#nearby974')){
   const close=groups.filter(x=>x.key!==g.key&&x.mapCoord).map(x=>({x,d:dist970(g.mapCoord,x.mapCoord)})).filter(x=>x.d<=25000).sort((a,b)=>a.d-b.d)
   $('#nearby974').innerHTML='<small>Bis 25 km Luftlinie · nur bereits besuchte Tankstellen mit Standort.</small>'+ (close.length?close.map(({x,d})=>'<button class="stationNear974" data-near974="'+groups.indexOf(x)+'">'+esc(x.name)+' · '+num(d/1000,1)+' km</button>').join(''):'<p class="muted">Keine bekannten Standorte in diesem Umkreis.</p>')
   $('#nearby974').querySelectorAll('[data-near974]').forEach(b=>b.onclick=()=>pick(find(b.dataset.near974),true))
  }
 }
 // A local, north-oriented relative position diagram, not a basemap.
 const mapped=groups.map((g,i)=>({g,i})).filter(x=>x.g.coord).slice(0,200)
 if(mapped.length){
  const first=mapped[0].g.coord,lat=mapped.reduce((n,x)=>n+x.g.coord.lat,0)/mapped.length
  const scale=Math.max(.001,Math.cos(lat*Math.PI/180))
  const points=mapped.map(x=>({...x,px:(((x.g.coord.lon-first.lon+540)%360)-180)*scale,py:x.g.coord.lat}))
  const xs=points.map(p=>p.px),ys=points.map(p=>p.py)
  const minx=Math.min(...xs),maxx=Math.max(...xs),miny=Math.min(...ys),maxy=Math.max(...ys)
  const span=Math.max(maxx-minx,maxy-miny,.0002)
  const pins=points.map(p=>{
   const x=50+(p.px-(minx+maxx)/2)/span*76,y=50-(p.py-(miny+maxy)/2)/span*76
   return `<button data-pin970="${p.i}" class="stationPin970 stationIcon974${favorites.has(p.g.key)?' favorite971':''}${p.g.best974?' best974':''}" style="left:${x}%;top:${y}%" title="${esc(p.g.name)}" aria-label="${esc(p.g.name)} · Standort auswählen" aria-pressed="${p.g.key===s.selected}">${stationIcon974}<span class="pinCount974">${p.g.visits}</span></button>`
  }).join('')
  $('#stationPlot970').innerHTML=`<div class="localPlot970">${pins}</div><small>${mapped.length} GPS-Standorte${gpsCount>mapped.length?' von '+gpsCount+' (erste 200)':''} · Zahl = Käufe · Darstellung schematisch</small>`
 }else $('#stationPlot970').innerHTML='<p class="muted">Keine gespeicherten GPS-Koordinaten für diese Auswahl.</p>'
 if(liveMap971&&leaflet971&&groups.length){
  drawMap971(groups,selected,favorites,g=>pick(g));geoControl()
 }else{
  const area=$('#mapEnable971')
  area.innerHTML='<small>Lokale GPS-Übersicht ohne externe Standortabfrage.</small>'+ (groups.length&&leaflet971?'<button id="enableMap971">OpenStreetMap laden</button><small>Erst beim Laden werden IP-Adresse, Website-Herkunft und betrachteter Kartenausschnitt an OpenStreetMap übermittelt. Tankdaten bleiben lokal.</small>':'')
  if($('#enableMap971'))$('#enableMap971').onclick=()=>{liveMap971=true;setPref973(mapPrefKey973,'1');mapView971=null;mapKey971='';render()}
  if(liveMap971&&!$('#enableMap971')){const off=document.createElement('button');off.textContent='Straßenkarte aus';off.onclick=()=>{liveMap971=false;setPref973(mapPrefKey973,'0');closeMap971();render()};area.append(off)}
 }
 detail();selectionStatus()
 view.querySelectorAll('[data-station970]').forEach(b=>b.onclick=()=>pick(find(b.dataset.station970),true))
 view.querySelectorAll('[data-pin970]').forEach(b=>b.onclick=()=>pick(find(b.dataset.pin970)))
 view.querySelectorAll('[data-star970]').forEach(b=>b.onclick=()=>{
  const g=find(b.dataset.star970);if(!g)return
  if(favorites.has(g.key))favorites.delete(g.key);else favorites.add(g.key)
  try{localStorage.setItem(pref,JSON.stringify([...favorites]));message('');render()}catch{message('Favorit konnte nicht lokal gespeichert werden.')}
 })
 for(const [name,key] of [['stationFuel970','fuel'],['stationSort970','sort']])$('[name='+name+']').onchange=e=>{s[key]=e.target.value;if(!s.fuel&&s.sort==='price')s.sort='visits';saveStationPref970();render()}
 for(const [id,key] of [['stationFrom970','from'],['stationTo970','to']])$('#'+id).onchange=e=>{s[key]=e.target.value;saveStationPref970();render()}
 $('#stationFav970').onclick=()=>{s.favorite=!s.favorite;saveStationPref970();render()}
 $('#stationReset970').onclick=()=>{car='';Object.assign(s,{query:'',vehicle:'',fuel:'',from:'',to:'',sort:'visits',favorite:false,selected:''});saveStationPref970();render()}
 $('#stationCsv970').onclick=()=>save950(new Blob([stationCsv970(groups)],{type:'text/csv;charset=utf-8'}),'TankFuchs-Tankstellen.csv')
}

/* V9.7.5 – read-only tank analytics, separate WebDAV journal for hours/tours/service.
   Do not add unknown fields to the Android Sync-v1 schema. */
const quadPref975='tf975:quad:'+dav
const quadState975={vehicle:'',from:'',to:'',preset:'all'}
try{const p=JSON.parse(localStorage.getItem(quadPref975)||'{}');if(typeof p.vehicle==='string')quadState975.vehicle=p.vehicle;for(const k of ['from','to'])if(typeof p[k]==='string'&&(!p[k]||/^\d{4}-\d{2}-\d{2}$/.test(p[k])))quadState975[k]=p[k];if(['all','30','365','month','year','custom'].includes(p.preset))quadState975.preset=p.preset}catch{}
const quadTerrain975={EASY:'Leicht',MEDIUM:'Mittel',HARD:'Schwer',EXTREME:'Extrem'}
const quadRoute975={city:'Stadt',rural:'Landstraße',highway:'Autobahn',offroad:'Gelände'}
const quadStyle975={eco:'Sparsam',normal:'Normal',sport:'Sportlich'}
const quadTires975={summer:'Sommer',winter:'Winter',all:'Ganzjahr'}
const quadUnknown975='Ohne Angabe',quadMixed975='Gemischt / uneindeutig'
const own975=(obj,key)=>Object.hasOwn(obj,key)?obj[key]:null
function groups975(intervals,read){
 const result=new Map()
 for(const i of intervals){
  const values=i.legs.map(read)
  const key=values.some(x=>x==null)?quadUnknown975:values.includes(quadMixed975)||new Set(values).size!==1?quadMixed975:values[0]
  const g=result.get(key)||{km:0,ml:0,n:0}
  g.km+=i.km;g.ml+=i.ml;g.n++;result.set(key,g)
 }
 return result
}
function terrainProfile991(f){
 const p=parseProfile991(f.driveProfile877)
 if(!p)return null
 const types=p.parts.map(([k])=>k).filter(k=>k!=='ROAD')
 if(types.includes('UNSPECIFIED'))return null
 return types.length>1?'Gemischt':types.length===1?quadTerrain975[types[0]]:null
}
function route975(f){
 const p=parseProfile991(f.driveProfile877)
 if(p)return p.offroad===0?'Straße':p.offroad===100?'Gelände':quadMixed975
 const land=own975(quadTerrain975,f.terrain),route=own975(quadRoute975,f.trip?.route)
 if(land&&route&&route!=='Gelände')return quadMixed975
 return land?'Gelände':route
}
function fuel975(raw){
 const s=text970(raw),key=s.toLowerCase().replace(/\s/g,'')
 return own975({superplus:'Super Plus (98)','superplus(98)':'Super Plus (98)',superplus98:'Super Plus (98)',super98:'Super Plus (98)',supere5:'Super E5',e5:'Super E5',supere10:'Super E10',e10:'Super E10',diesel:'Diesel',dieselsb:'Diesel'},key)||s||'Ohne Kraftstoffangabe'
}
function canisters975(vid,from,to){
 const by=new Map()
 const records=Object.entries(rows).filter(([id,f])=>id[0]==='f'&&f.vehicleId===vid&&Number(f.reserveMl)!==0).sort((a,b)=>+a[1].timestamp-+b[1].timestamp||a[0].localeCompare(b[0]))
 let bad=0
 for(const [id,f] of records){
  const d=date960(f);if(to&&d>to)continue
  const name=fuel975(f.fuelType),key=name.toLocaleLowerCase('de')
  const g=by.get(key)||{name,start:0,bought:0,used:0,correction:0,end:0,bad:0,events:[]};by.set(key,g)
  const ml=+f.reserveMl,l=+f.litersMilli
  if(!Number.isSafeInteger(ml)||!Number.isSafeInteger(l)||l<=0||Math.abs(ml)>l||(ml<0&&ml!==-l)||(f.balanceOnly&&Math.abs(ml)!==l)){g.bad++;bad++;continue}
  g.end+=ml
  if(g.end<0){g.bad++;bad++}
  if(from&&d<from){g.start+=ml;continue}
  if(f.balanceOnly)g.correction+=ml
  else if(ml>0)g.bought+=ml
  else g.used-=ml
  g.events.push({id,d,ml,balance:!!f.balanceOnly})
 }
 return {items:[...by.values()].sort((a,b)=>a.name.localeCompare(b.name,'de')),bad}
}
const quadFile975='TankFuchs-Quad-Web-v1.json'
let quadStore975={scope:null,state:'idle',tag:null,records:[],error:''}
function quadDate975(v){return typeof v==='string'&&/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(v)&&Number.isFinite(+new Date(v))&&day(+new Date(v))===v}
const quadNum975=(v,max)=>v===null||(typeof v==='number'&&Number.isFinite(v)&&v>=0&&v<=max)
function validQuad975(x){
 const keys=['id','vehicle','type','date','title','note','route','terrain','hours','km','fuel','counter','interval']
 if(!x||typeof x!=='object'||Object.keys(x).sort().join('|')!==keys.sort().join('|')||!/^q[0-9a-f-]{36}$/.test(x.id)||!/^v[a-z0-9-]{1,64}$/.test(x.vehicle)||!['tour','reading','service'].includes(x.type)||!quadDate975(x.date)||typeof x.title!=='string'||!x.title.trim()||x.title.length>150||typeof x.note!=='string'||x.note.length>2000)return false
 if(x.route!==null&&!own975(quadRoute975,x.route)||x.terrain!==null&&!own975(quadTerrain975,x.terrain))return false
 if(!quadNum975(x.hours,1000)||!quadNum975(x.km,100000)||!quadNum975(x.fuel,10000)||!quadNum975(x.counter,1000000)||!quadNum975(x.interval,100000)||x.hours===0||x.interval===0)return false
 if(x.type==='tour')return x.interval===null
 if(x.counter===null||x.hours!==null||x.km!==null||x.fuel!==null||x.route!==null||x.terrain!==null)return false
 return x.type==='service'||x.interval===null
}
async function quadRequest975(scope,value=null,etag=null){
 const parent=path(scope).split('/').slice(0,-1).join('/')
 const url=new URL(dav+(parent?parent+'/':'')+quadFile975,location.href)
 if(url.origin!==location.origin)err('Nextcloud-Adresse prüfen.')
 const token=document.head.dataset.requesttoken||window.OC?.requestToken
 if(!token)err('Anmeldung abgelaufen. Bitte neu laden.')
 const headers={requesttoken:token,'X-Requested-With':'XMLHttpRequest'}
 if(value!==null){
  if(!writable||!cloudWriteAllowed976()||folder!==scope)err('Lesemodus, ungeprüfter Stand oder Ordner gewechselt.')
  headers['Content-Type']='application/json';headers[etag?'If-Match':'If-None-Match']=etag||'*'
 }
 return fetch(url,{headers,method:value===null?'GET':'PUT',body:value,credentials:'same-origin',cache:'no-store',redirect:'error'})
}
async function readQuad975(scope){
 if(demo)return {tag:null,records:quadStore975.scope===scope?quadStore975.records:[]}
 const r=await quadRequest975(scope)
 if(r.status===404)return {tag:null,records:[]}
 if(!r.ok)err('Tourenjournal konnte nicht gelesen werden (HTTP '+r.status+').')
 const tag=r.headers.get('ETag')
 if(!/^"[^"]+"$/.test(tag))err('Tourenjournal ohne sichere Versionskennung.')
 if(+r.headers.get('Content-Length')>mb)err('Tourenjournal zu groß.')
 const b=new Uint8Array(await r.arrayBuffer());if(b.length>mb)err('Tourenjournal zu groß.')
 const x=JSON.parse(str(b))
 if(x?.format!==1||Object.keys(x).length!==2||!Array.isArray(x.records)||x.records.length>2000||!x.records.every(validQuad975)||new Set(x.records.map(x=>x.id)).size!==x.records.length)err('Unbekanntes oder ungültiges Tourenjournal. Keine Änderung möglich.')
 return {tag,records:x.records}
}
function loadQuad975(force=false){
 const scope=folder
 if(!force&&quadStore975.scope===scope&&quadStore975.state!=='idle')return
 const store={scope,state:'loading',tag:null,records:demo&&quadStore975.scope===scope?quadStore975.records:[],error:''};quadStore975=store
 readQuad975(scope).then(x=>{Object.assign(store,x,{state:'ready'});if(quadStore975===store&&folder===scope&&tab===7&&!modal.open)render()}).catch(e=>{store.state='error';store.error=e.message;if(quadStore975===store&&folder===scope&&tab===7&&!modal.open)render()})
}
async function writeQuad975(next,expected){
 if(!writable||folder!==expected.scope||quadStore975!==expected||expected.state!=='ready')err('Journal oder Ordner geändert. Bitte neu laden.')
 if(!Array.isArray(next)||next.length>2000||!next.every(validQuad975)||new Set(next.map(x=>x.id)).size!==next.length)err('Journal ungültig oder voll.')
 const body=JSON.stringify({format:1,records:next})
 if(enc(body).length>mb)err('Tourenjournal zu groß. Bitte exportieren und Einträge aufteilen.')
 if(!demo){
  const response=await quadRequest975(expected.scope,body,expected.tag)
  if(response.status===412)err('Journal wurde parallel geändert. Bitte schließen, Journal aktualisieren und erneut prüfen.')
  if(!response.ok)err('Speichern fehlgeschlagen (HTTP '+response.status+').')
  const check=await readQuad975(expected.scope)
  if(JSON.stringify(check.records)!==JSON.stringify(next))err('Stand wurde zwischenzeitlich geändert. Bitte Journal aktualisieren.')
  Object.assign(expected,check)
 }else expected.records=next
 modal.close();render();message('Tourenjournal gespeichert. Tankbuch und Android-Sync unverändert.')
}
const quadTypes975={tour:'Tour',reading:'Betriebsstundenstand',service:'Wartung'}
function editQuad975(vid,type,old=null){
 if(quadStore975.state!=='ready'||!rows[vid]||!writable||!cloudWriteAllowed976())return
 const store=quadStore975,x=old||{date:day(Date.now()),title:type==='reading'?'Betriebsstundenstand':'',note:'',route:null,terrain:null,hours:null,km:null,fuel:null,counter:null,interval:null}
 const n=(name,label,upper,step='0.1')=>field(name,label,x[name]??'','number','min="0" max="'+upper+'" step="'+step+'"')
 let body=field('title','Bezeichnung',x.title,'text','required maxlength="150"')+field('date','Datum und Uhrzeit',x.date,'datetime-local','required')
 if(type==='tour')body+=n('hours','Fahrdauer (h)',1000,'0.01')+n('km','Gefahrene Strecke (km)',100000)+n('fuel','Gemessener Verbrauch (Liter)',10000,'0.001')+'<label>Streckenprofil'+list('route',[['','Keine Angabe'],...Object.entries(quadRoute975)],x.route||'')+'</label><label>Gelände'+list('terrain',[['','Keine Angabe'],...Object.entries(quadTerrain975)],x.terrain||'')+'</label><small class="wide">Liter nur eintragen, wenn sie auf dieser Tour tatsächlich verbraucht wurden; nicht die gesamte Tankmenge schätzen.</small>'
 body+=n('counter',type==='tour'?'Betriebsstundenstand am Ende (optional)':'Betriebsstundenstand',1000000,'0.01')
 if(type==='service')body+=n('interval','Serviceintervall in Stunden (optional)',100000,'0.01')
 body+='<label class="wide">Notizen<textarea name="note" maxlength="2000" rows="3">'+esc(x.note)+'</textarea></label><small class="wide">Separates Nextcloud-Journal. Android-Tankbuch bleibt unverändert.</small>'
 if(old)body+='<button type="button" class="wide" id="deleteQuad975">Journaleintrag löschen</button>'
 openDialog(quadTypes975[type]+(old?' bearbeiten':' erfassen'),body,true)
 const numeric=(a,k)=>a[k]===undefined||a[k]===''?null:Number(a[k])
 submit=async a=>{
  const record={id:old?.id||'q'+crypto.randomUUID(),vehicle:vid,type,date:a.date,title:a.title.trim(),note:a.note.trim(),route:type==='tour'?(a.route||null):null,terrain:type==='tour'?(a.terrain||null):null,hours:type==='tour'?numeric(a,'hours'):null,km:type==='tour'?numeric(a,'km'):null,fuel:type==='tour'?numeric(a,'fuel'):null,counter:numeric(a,'counter'),interval:type==='service'?numeric(a,'interval'):null}
  if(!validQuad975(record))err('Bitte Datum, Bezeichnung und gültige Betriebsstunden prüfen. Fahrdauer und Serviceintervall müssen positiv sein.')
  const next=old?store.records.map(r=>r.id===old.id?record:r):[...store.records,record]
  await writeQuad975(next,store)
 }
 if(old)$('#deleteQuad975').onclick=()=>{if(confirm('Diesen Journaleintrag löschen? Tankbuch bleibt unverändert.'))run(()=>writeQuad975(store.records.filter(r=>r.id!==old.id),store))}
}
function quadTable975(headers,data){
 return '<div class="table960"><table><thead><tr>'+headers.map(t=>'<th scope="col">'+esc(t)+'</th>').join('')+'</tr></thead><tbody>'+data.map(r=>'<tr>'+r.map(v=>'<td>'+esc(v??'–')+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'
}
function quadBars975(title,groups,order){
 const data=[...groups].sort(([a],[b])=>{const x=order.indexOf(a),y=order.indexOf(b);return (x<0?99:x)-(y<0?99:y)||a.localeCompare(b,'de')})
 const max=Math.max(1,...data.map(([,x])=>x.ml/x.km/10))
 return '<section class="box quadSection975"><h2>'+esc(title)+'</h2>'+(data.length?'<div class="quadBars975">'+data.map(([label,x])=>'<div class="quadBar975"><div class="row spread"><strong>'+esc(label)+'</strong><b>'+num(x.ml/x.km/10,2)+' l/100 km</b></div><div class="quadTrack975"><span style="width:'+Math.min(100,x.ml/x.km/10/max*100)+'%"></span></div><small>'+num(x.km,0)+' km · '+num(x.ml/1000,1)+' l · '+x.n+' Intervalle</small></div>').join('')+'</div>':'<p class="muted">Noch keine abgeschlossenen Volltankintervalle.</p>')+'</section>'
}
function quadJournal975(vid,inside){
 const store=quadStore975
 const area=$('#quadJournal975')
 if(store.scope!==folder||store.state==='idle'||store.state==='loading'){area.innerHTML='<p class="muted">Tourenjournal wird geladen …</p>';return}
 if(store.state==='error'){area.innerHTML='<p class="alert">'+esc(store.error)+'</p><button id="reloadJournal975">Erneut laden</button>';$('#reloadJournal975').onclick=()=>{loadQuad975(true);quadJournal975(vid,inside)};return}
 const all=store.records.filter(x=>x.vehicle===vid).sort((a,b)=>a.date.localeCompare(b.date)||a.id.localeCompare(b.id))
 const selected=all.filter(x=>inside(x.date.slice(0,10)))
 const tours=selected.filter(x=>x.type==='tour')
 const paired=tours.filter(x=>x.hours>0&&x.fuel!==null)
 const hours=tours.reduce((n,x)=>n+(x.hours??0),0),km=tours.reduce((n,x)=>n+(x.km??0),0),pairH=paired.reduce((n,x)=>n+x.hours,0),pairL=paired.reduce((n,x)=>n+x.fuel,0)
 const rideGroups=new Map()
 for(const t of paired){const r=route975({terrain:t.terrain,trip:{route:t.route}}),key=r===null?quadUnknown975:r===quadMixed975?r:r==='Gelände'?'Gelände':'Straße';const x=rideGroups.get(key)||{hours:0,fuel:0,count:0};x.hours+=t.hours;x.fuel+=t.fuel;x.count++;rideGroups.set(key,x)}
 const readings=all.filter(x=>x.counter!==null),last=readings.at(-1)
 const invalidCounter=readings.some((x,i)=>i>0&&(x.counter<readings[i-1].counter||(x.date===readings[i-1].date&&x.counter!==readings[i-1].counter)))
 const serviceBy=new Map()
 for(const x of all.filter(x=>x.type==='service'))serviceBy.set(normalize970(x.title),x)
 const active=[...serviceBy.values()].filter(x=>x.interval!==null)
 const card=(title,val)=>'<div class="box kpi960"><small>'+title+'</small><b class="value">'+val+'</b></div>'
 const action=writable?'<div class="row quadActions975"><button id="addTour975" class="cta">+ Tour</button><button id="addHours975">+ Betriebsstunden</button><button id="addService975">+ Wartung</button></div>':'<small>Zum Erfassen oben den Lesemodus entsperren.</small>'
 area.innerHTML='<div class="row spread"><h2>Touren &amp; Betriebsstunden</h2><button id="reloadJournal975">Journal aktualisieren</button></div><small>Eigenständiges Nextcloud-Journal · auch auf anderen Browsern verfügbar, nicht im Android-Tankbuch.</small>'+action+
 '<div class="grid quadKpis975">'+card('Touren',tours.length)+card('Dokumentierte Fahrdauer',tours.some(x=>x.hours!==null)?num(hours,2)+' h':'–')+card('Dokumentierte Strecke',tours.some(x=>x.km!==null)?num(km,1)+' km':'–')+card('Gemessener Ø l/h',pairH>0?num(pairL/pairH,2)+' l/h':'–')+'</div><small>l/h nur aus '+paired.length+' Tour(en) mit gemessenen Litern und Fahrdauer. Keine Hochrechnung aus Tankkäufen.</small>'+
 (rideGroups.size>0?'<details><summary>Gemessener Tourenverbrauch nach Straßen-/Geländebetrieb</summary>'+quadTable975(['Profil','Touren','Fahrdauer h','Verbraucht l','Ø l/h'],[...rideGroups].map(([key,x])=>[key,x.count,num(x.hours,2),num(x.fuel,1),num(x.fuel/x.hours,2)]))+'</details>':'')+
 '<div class="box quadService975"><div class="row spread"><h2>Betriebsstunden &amp; Service</h2><b class="accent">'+(last?num(last.counter,2)+' h':'–')+'</b></div><small>'+(last?'Letzter dokumentierter Zählerstand: '+esc(last.date.replace('T',' ')):'Noch kein Zählerstand. Wartungen benötigen einen echten Betriebsstundenzähler.')+' · unabhängig vom Zeitraumfilter</small>'+
 (invalidCounter?'<p class="alert">Widersprüchliche Zählerstände. Bitte Journal korrigieren; keine Fälligkeitsberechnung.</p>':'')+
 (active.length?quadTable975(['Wartung','Zuletzt (h)','Intervall (h)','Fällig bei (h)','Status'],active.map(x=>{const due=x.counter+x.interval,remaining=last&&!invalidCounter?due-last.counter:null;return [x.title,num(x.counter,2),num(x.interval,2),num(due,2),remaining===null?'Nicht berechenbar':remaining===0?'Fällig':remaining<0?'Fällig · '+num(-remaining,2)+' h überfällig':num(remaining,2)+' h verbleiben']})):'<p class="muted">Keine Wartungsintervalle erfasst.</p>')+'</div>'+
 '<h2>Journal im Zeitraum</h2>'+ (selected.length?'<div class="quadJournalList975">'+selected.slice().reverse().slice(0,200).map(x=>'<button class="quadJournalItem975" data-quadentry975="'+esc(x.id)+'" '+(writable?'':'disabled')+'><span><strong>'+esc(x.title)+'</strong><small>'+esc(x.date.replace('T',' '))+' · '+quadTypes975[x.type]+(x.route?' · '+esc(own975(quadRoute975,x.route)):'')+(x.terrain?' · '+esc(own975(quadTerrain975,x.terrain)):'')+'</small>'+(x.note?'<small>'+esc(x.note)+'</small>':'')+'</span><span class="right">'+(x.counter!==null?'<b>'+num(x.counter,2)+' h Stand</b>':'')+(x.hours!==null?'<small>'+num(x.hours,2)+' h Fahrt</small>':'')+(x.km!==null?'<small>'+num(x.km,1)+' km</small>':'')+(x.fuel!==null?'<small>'+num(x.fuel,1)+' l verbraucht</small>':'')+'</span><span class="cardPenIcon977" aria-hidden="true">'+pen976+'</span></button>').join('')+'</div>':'<p class="muted">Keine Journaleinträge im Zeitraum.</p>')+
 (selected.length>200?'<small>Die letzten 200 Einträge werden angezeigt. Den Zeitraum eingrenzen.</small>':'')+'<button id="quadExport975">Journal als CSV exportieren</button>'
 $('#reloadJournal975').onclick=()=>{loadQuad975(true);quadJournal975(vid,inside)}
 area.querySelectorAll('[data-quadentry975]').forEach(b=>b.onclick=()=>{const x=selected.find(x=>x.id===b.dataset.quadentry975);if(x)editQuad975(vid,x.type,x)})
 if(writable){
  $('#addTour975').onclick=()=>editQuad975(vid,'tour')
  $('#addHours975').onclick=()=>editQuad975(vid,'reading')
  $('#addService975').onclick=()=>editQuad975(vid,'service')

 }
 $('#quadExport975').onclick=()=>{
  const quote=(v,text=false)=>{let s=String(v??'');if(text&&/^[\s\u0000-\u0020]*[=+@-]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"'}
  const dec=n=>n===null?'':String(n).replace('.',',')
  const records=[['Datum','Fahrzeug','Art','Bezeichnung','Streckenprofil','Gelände','Fahrdauer h','Strecke km','Verbrauch l','Betriebsstundenstand','Serviceintervall h','Notiz'].map(x=>quote(x)).join(';'),...selected.map(x=>[x.date,rows[vid].name,quadTypes975[x.type],x.title,own975(quadRoute975,x.route)||'',own975(quadTerrain975,x.terrain)||'',dec(x.hours),dec(x.km),dec(x.fuel),dec(x.counter),dec(x.interval),x.note].map((x,i)=>quote(x,i<6||i===11)).join(';'))]
  save950(new Blob(['\ufeff'+records.join('\r\n')+'\r\n'],{type:'text/csv;charset=utf-8'}),'TankFuchs-Tourenjournal.csv')
 }
}
function quadPage975(fleet,entries){
 fleet=eligibleOffroad987(fleet)
 const s=quadState975
 if(!fleet.length){view.innerHTML='<h1>Quad &amp; Motorrad</h1><p class="box">Kein Fahrzeug mit aktivierter Geländefunktion. Aktiviere „Fahrprofil Offroad“ in der Fahrzeugbearbeitung.</p>';return}
 if(car&&fleet.some(([id])=>id===car))s.vehicle=car
 if(!fleet.some(([id])=>id===s.vehicle))s.vehicle=fleet.find(([,v])=>v.offroad&&!v.archived)?.[0]||fleet.find(([,v])=>!v.archived)?.[0]||fleet[0][0]
 const vid=s.vehicle,v=rows[vid]
 if(s.preset!=='custom'){[s.from,s.to]=range960(['all','30','365','month','year'].includes(s.preset)?s.preset:'all')}
 try{localStorage.setItem(quadPref975,JSON.stringify(s))}catch{}
 const inside=d=>(!s.from||d>=s.from)&&(!s.to||d<=s.to)
 view.innerHTML='<div class="row spread"><h1>Quad &amp; Motorrad</h1><div class="row"><button data-tab="1">Statistik Pro</button>'+exportMenu997([['recap','Rückblick als Bild'],['pdf','PDF-Bericht']])+'</div></div>'+vehicleRail986(fleet,vid,false)+'<div class="statsFilters960 quadFilters975 vehicleDates986"><label>Von<input id="quadFrom975" type="date" value="'+esc(s.from)+'"></label><label>Bis<input id="quadTo975" type="date" value="'+esc(s.to)+'"></label><label>Zeitraum'+list('preset975',[['all','Gesamt'],['30','30 Tage'],['365','365 Tage'],['month','Dieser Monat'],['year','Dieses Jahr'],['custom','Benutzerdefiniert']],s.preset)+'</label></div><div id="quadBody975"></div>'
 bindExport997('recap',()=>openRecap880(vid))
 $('#quadBody975').insertAdjacentHTML('beforebegin',milestones880(vid,v,fills()))
 bindExport997('pdf',()=>openPdfReport996(vid,s.from,s.to))
 $('[name=preset975]').onchange=e=>{s.preset=e.target.value;render()}
 $('#quadFrom975').onchange=e=>{s.from=e.target.value;s.preset='custom';render()}
 $('#quadTo975').onchange=e=>{s.to=e.target.value;s.preset='custom';render()}
 const body=$('#quadBody975')
 if(s.from&&s.to&&s.from>s.to){body.innerHTML='<p class="alert">Das Startdatum liegt nach dem Enddatum.</p>';return}
 const result=analyze960([[vid,v]],entries,s.from,s.to,vid,'month'),intervals=result.quadIntervals,x=result.total
 const route=groups975(intervals,route975),compare=groups975(intervals,f=>{const t=route975(f);return t===null?null:t===quadMixed975?t:t==='Gelände'?'Gelände':'Straße'})
 const terrain=groups975(intervals,f=>terrainProfile991(f)||own975(quadTerrain975,f.terrain)||(['Straße','Stadt','Landstraße','Autobahn'].includes(route975(f))?'Straße (nicht zutreffend)':null)),style=groups975(intervals,f=>own975(quadStyle975,f.trip?.style)),tires=groups975(intervals,f=>own975(quadTires975,f.trip?.tires))
 const stock=canisters975(vid,s.from,s.to),validStock=stock.bad===0
 const card=(t,val)=>'<div class="box kpi960"><small>'+esc(t)+'</small><b class="value">'+val+'</b></div>'
 body.innerHTML=offroadPanel987(fleet,entries,s.from,s.to,vid)+'<div class="grid quadKpis975">'+card('Ø Verbrauch',x.km?num(x.q/x.km/10,2)+' l/100 km':'–')+card('Ausgewertete Strecke',x.n?num(x.km,0)+' km':'–')+card('Volltankintervalle',x.n)+card('Kraftstoffausgaben',x.events&&x.invalidPurchase===0?eur(x.c):'–')+'</div><small>Verbrauch nur aus vollständigen Volltankintervallen; Einordnung nach Ende des Intervalls. Gemischt oder fehlende Angaben bleiben getrennt. Keine Ableitung von Betriebsstunden aus Kilometern.</small>'+
 '<div class="quadGrid975">'+quadBars975('Bisheriges Streckenprofil: Straße / Gelände',compare,['Straße','Gelände',quadMixed975,quadUnknown975])+quadBars975('Geländeschwierigkeit',terrain,[...Object.values(quadTerrain975),'Straße (nicht zutreffend)',quadMixed975,quadUnknown975])+quadBars975('Streckenprofil',route,[...Object.values(quadRoute975),quadMixed975,quadUnknown975])+quadBars975('Fahrweise',style,[...Object.values(quadStyle975),quadMixed975,quadUnknown975])+'</div>'+
 '<details class="box quadSection975"><summary>Bereifung und Volltankintervalle</summary>'+quadBars975('Bereifung',tires,[...Object.values(quadTires975),quadMixed975,quadUnknown975])+(intervals.length?quadTable975(['Von','Bis','km','Verbrauch l','l/100 km'],intervals.slice(-100).reverse().map(i=>[i.from,i.to,num(i.km,0),num(i.ml/1000,1),num(i.ml/i.km/10,2)])):'<p>Keine vollständigen Intervalle.</p>')+(intervals.length>100?'<small>Letzte 100 Intervalle.</small>':'')+'<small>'+result.issues.length+' Prüfhinweise · '+result.open+' offene Tankvorgänge · '+result.unanchored+' Teilbetankungen ohne Start-Volltank</small></details>'+
 '<section class="box quadSection975"><div class="row spread"><h2>Kanisterbestand</h2><b class="value accent">'+(validStock&&stock.items.length?num(stock.items.reduce((n,g)=>n+g.end,0)/1000,1)+' l':'–')+'</b></div><small>Bestand '+(s.to?'bis '+esc(s.to):'aus der gesamten Historie')+' · getrennt je Kraftstoff. Bestandskorrekturen sind keine Käufe oder Tankungen.</small>'+
 (stock.items.length?quadTable975(['Kraftstoff','Anfang l','Zugang l','Entnahme l','Korrekturen l','Bestand l'],stock.items.map(g=>[g.name,num(g.start/1000,1),num(g.bought/1000,1),num(g.used/1000,1),num(g.correction/1000,1),g.bad?'Prüfen':num(g.end/1000,1)])):'<p class="muted">Keine Kanisterbuchungen vorhanden.</p>')+
 (stock.bad?'<p class="alert">Unplausible oder negative Bestände. Bitte Android-Kanisterbuchungen prüfen.</p>':'')+
 (stock.items.some(g=>g.events.length)?'<details><summary>Bewegungen im Zeitraum</summary><div class="quadJournalList975">'+stock.items.flatMap(g=>g.events.map(e=>({g,e}))).sort((a,b)=>b.e.d.localeCompare(a.e.d)).slice(0,100).map(({g,e})=>'<div class="row spread quadMove975"><span>'+esc(e.d)+' · '+esc(g.name)+'<small>'+(e.balance?'Bestandskorrektur':e.ml>0?'Kanisterkauf':'Aus Kanister')+'</small></span><b>'+ (e.ml>0?'+':'')+num(e.ml/1000,1)+' l</b></div>').join('')+'</div><small>Letzte 100 Bewegungen.</small></details>':'')+'</section>'+
 '<section class="box quadSection975" id="quadJournal975"></section>'
 loadQuad975();quadJournal975(vid,inside)
}

function render(){
 renderContent986()
 view.querySelectorAll('[data-image]').forEach(x=>photo(x.dataset.image,x))
 const rail=view.querySelector('.vehicleRail986'),active=rail?.querySelector('[aria-pressed=true]')
 if(active){const r=rail.getBoundingClientRect(),b=active.getBoundingClientRect();if(b.right>r.right)rail.scrollLeft+=b.right-r.right+4;else if(b.left<r.left)rail.scrollLeft+=b.left-r.left-4}
}
function renderContent986(){
 if(tab===6)removeMap971();else closeMap971()
 observer?.disconnect();waiting=[]
 view.style.paddingBottom=""

 urls.forEach(u=>URL.revokeObjectURL(u));urls=[]
 const names=['Tankbuch','Statistik','Fahrzeuge','Belege','Übersicht','Synchronisation','Tankstellen','Quad & Motorrad']
 $('.tabs').innerHTML=names.map((s,i)=>'<button data-tab="'+i+'" class="'+(i===tab?'on':'')+'">'+s+'</button>').join('')
 const tabs=$('.tabs')
 tabs.prepend(tabs.querySelector('[data-tab="4"]'))
 tabs.insertBefore(tabs.querySelector('[data-tab="6"]'),tabs.querySelector('[data-tab="5"]'))
 tabs.insertBefore(tabs.querySelector('[data-tab="7"]'),tabs.querySelector('[data-tab="2"]'))
 const activeTab=tabs.querySelector('.on')
 if(activeTab)tabs.scrollLeft+=activeTab.getBoundingClientRect().left-tabs.getBoundingClientRect().left-12
 const support982=ready?supportVisit982():null
 if(tab===5){syncPanel();return}
 if(!ready){view.innerHTML='<div class="box startup976">'+(startup976||checking976?'<strong>TankFuchs wird geladen …</strong><small>Cloud-Stand wird geprüft. Beim ersten Start kann der Verlauf etwas Zeit benötigen.</small>':'<strong>Kein bestätigter Cloud-Stand</strong><small>Synchronisationsordner und Verbindung prüfen oder „Aktualisieren“ wählen.</small>')+'</div>';return}
 const fleet=cars(),entries=fills()
 const drive981=driving981(fleet,entries)
 if(!fleet.some(([id])=>id===car))car=''
 if(tab===3){receiptPage(fleet,entries);return}
 if(tab===6){station970(fleet,entries);return}
 if(tab===7){quadPage975(fleet,entries);return}
 if(tab===1&&!classic){
  stats910()
  return
 }
 let csvItems950=null
 let html='<div class="row spread"><h1>'+names[tab]+'</h1><div class="row"><button class="cta" data-new="'+(tab===2||!fleet.some(([,v])=>!v.archived)?'v">+ Fahrzeug':'f">+ Tankung')+'</button>'+(tab===0||tab===1?exportMenu997(tab===0?[['recap','Rückblick als Bild'],['pdf','PDF-Bericht',!fleet.length],['csv','CSV-Export']]:[['recap','Rückblick als Bild'],['pdf','PDF-Bericht',!fleet.length]]):'')+'</div></div>'
 if(tab===4)html+=supportBanner982(support982)
 if(tab===4)html+=dashboard(fleet,entries);else if(tab===2){
  html+=garage(fleet,entries)
 }else{
  const years=[...new Set(entries.map(([,f])=>day(f.timestamp).slice(0,4)))]
  if(!years.includes(year))year=''
  html+=vehicleRail986(fleet)+'<div class="row filters">'+list('Zeitraum',[['','Alle Jahre'],...years.map(y=>[y,y])],year)+'<input type="search" placeholder="Tankstelle, Ort, Notiz …" aria-label="Suche" value="'+esc(term)+'"></div>'
  if(month)html+='<button data-reset="1">'+month+' · Zurück zur Statistik</button>'
  const items=entries.filter(([,f])=>day(f.timestamp).startsWith(month)&&(!car||car===f.vehicleId)&&day(f.timestamp).startsWith(year)&&(tab!==3||f.receipt)&&[station(f),f.stationCity,f.trip?.note].join(' ').toLowerCase().includes(term.toLowerCase()))
  if(tab===0)csvItems950=items
  let cents=0,ml=0,months=new Map()
  for(const [,f] of items){
   if(+f.reserveMl<0)continue
   const m=day(f.timestamp).slice(0,7)
   cents+=+f.totalCents;ml+=+f.litersMilli
   months.set(m,(months.get(m)||0)+ +f.totalCents)
  }
  html+='<div class="grid">'+kpi('Ausgaben',eur(cents),'accent')+kpi('Gekauft',num(ml/1000,1)+' l')+kpi('Erfasste Strecke',recorded981(items,drive981))+kpi('Ø Kaufpreis',ml?num(cents*10/ml,3)+' €/l':'–','ok')+'</div>'
  if(tab===1){
   const max=Math.max(1,...months.values())
   html+='<div class="box"><h2>Monatliche Ausgaben</h2><small>Monate mit Käufen · einschließlich Kanisterkäufen</small><div class="chart">'+[...months].reverse().map(([m,c])=>'<button data-month="'+m+'" class="bar"><small>'+eur(c)+'</small><div class="post" data-height="'+Math.max(1,Math.round(155*c/max))+'"></div>'+m.slice(5)+'/'+m.slice(2,4)+'</button>').join('')+'</div></div>'
   html+='<div class="box space"><h2>Kosten nach Fahrzeug</h2>'+fleet.filter(([k])=>!car||car===k).map(([k,v])=>{
    const cost=items.reduce((sum,[,f])=>sum+(f.vehicleId===k?+f.totalCents:0),0)
    return '<div class="space"><div class="row spread"><span>'+esc(v.name)+'</span><b>'+eur(cost)+'</b></div><meter min="0" max="'+Math.max(cents,1)+'" value="'+cost+'"></meter></div>'
   }).join('')+'</div>'
  }else{
   html+='<div class="box"><h2>'+(tab===3?'Mit Beleg':'Tankvorgänge')+' · '+items.length+'</h2>'+items.map(([k,f])=>entry981(k,f,drive981)).join('')+'</div>'
  }
  if(!items.length)html+='<p class="space muted">Keine passenden Einträge.</p>'
 }
 if(!writable)html=html.replace(/<button class="cta" data-new=.*?<\/button>/,'').replaceAll('>Bearbeiten</button>','>Ansehen</button>')
 

 view.innerHTML=html
 if(tab===0||tab===1)bindExport997('recap',()=>openRecap880(car))
 if(tab===0||tab===1)bindExport997('pdf',()=>openPdfReport996(car,...bookPdfRange997(year,month)))
 if(csvItems950){const button=view.querySelector('[data-export997=csv]');if(button)button.disabled=!csvItems950.length;bindExport997('csv',()=>exportCsv950(csvItems950))}

 const reset913=view.querySelector('[data-reset]')

 if(reset913&&back913)
  reset913.textContent=month+' · Zurück zur Übersicht'

 if(tab===4)mark913()

 if(tab===2)
  view.querySelectorAll('.grid .box').forEach(box=>{

   const editButton=box.querySelector('button[data-cardedit977]')

   if(!editButton)return

   box.style.cursor='pointer'

   box.onclick=e=>{

    if(!e.target.closest('button,a,input')&&!busy)
     edit(editButton.dataset.cardedit977)

   }
  })



 if(tab===1){

  const back=document.createElement('button')

  back.textContent='Statistik Pro'

  back.onclick=()=>{
   classic=false
   render()
  }

  view.prepend(back)
 }
 view.querySelectorAll('[data-height]').forEach(x=>x.style.height=x.dataset.height+'px')
}
const pen976='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 4 5 5M4 20l5-1 12-12-5-5L4 14z"/></svg>'
const cardPen977=(id,label)=>'<button type="button" class="cardPen977" data-cardedit977="'+esc(id)+'" aria-label="'+esc(label)+' bearbeiten" title="'+esc(label)+' bearbeiten">'+pen976+'</button>'
function field(name,title,v='',type='text',extra=''){
 return '<label>'+title+'<input name="'+name+'" type="'+type+'" value="'+esc(v)+'" '+extra+'></label>'
}
// Android FuelTypes.standard, verified against TankFuchs V8.5.5 FuelTypeSelector.kt.
const standardFuel978=Object.freeze(["Super E5","Super E10","Super Plus (98)","Premium-Benzin (100/102)","Diesel","Premium-Diesel","Diesel B10","HVO100 (XTL)","LPG (Autogas)","E85"])
function fuelSelector978(current,optional){
 const value=typeof current==='string'?current:''
 const seen=new Set(standardFuel978)
 // Existing fuelType values are already synced with vehicles and fill-ups.
 const custom=[]
 for(const x of Object.values(rows)){
  const name=x.fuelType
  if(typeof name==='string'&&name.trim()&&!seen.has(name)){seen.add(name);custom.push(name)}
 }
 if(value.trim()&&!seen.has(value)){seen.add(value);custom.push(value)}
 custom.sort((a,b)=>a.localeCompare(b,'de'))
 let other='__tf_other_978__'
 while(seen.has(other))other+='_'
 const title=optional?'Kraftstoffart (optional)':'Kraftstoffart'
 const options=[['',optional?'Keine Angabe':'Bitte auswählen'],...standardFuel978.map(x=>[x,x])]
 return '<label>'+title+'<select name="fuel" aria-label="'+title+'" data-other978="'+other+'"'+(optional?'':' required')+'>'+options.map(([k,t])=>option(k,t,value)).join('')+(custom.length?'<optgroup label="Bereits verwendete Kraftstoffarten">'+custom.map(x=>option(x,x,value)).join('')+'</optgroup>':'')+option(other,'Andere Kraftstoffart eingeben',value)+'</select></label>'+
 '<label class="wide fuelCustom978" hidden>Eigene Kraftstoffart<input name="fuelCustom978" maxlength="60" type="text" disabled></label>'
}
function setupFuel978(){
 const select=form.elements.fuel,custom=form.elements.fuelCustom978
 if(!select||!custom)return null
 const other=select.dataset.other978
 const update=(focus=false)=>{
  const active=select.value===other
  custom.closest('label').hidden=!active;custom.disabled=!active;custom.required=active
  if(active&&focus)custom.focus()
 }
 select.onchange=()=>update(true)
 update()
 return {
  value:()=>select.value===other?custom.value.trim():select.value,
  set(value){
   if(!Array.from(select.options).some(o=>o.value===value)){
    const o=new Option(value,value);select.add(o,select.options[select.options.length-1])
   }
   select.value=value;update()
  },
  resolve(a){
   return a.fuel===other?String(a.fuelCustom978??'').trim():String(a.fuel??'')
  },
  isCustom:()=>select.value===other
 }
}
const yn=(name,title,v)=>'<label>'+title+list(name,[['0','Nein'],['1','Ja']],v?'1':'0')+'</label>'
function openDialog(title,body,save){
 $('dialog h2').textContent=title;$('#error').textContent=''
 form.innerHTML=body+'<button class="wide cta" type="submit">'+(save?'Speichern':'Öffnen')+'</button>'
 modal.style.setProperty('display','block','important')
 modal.showModal()
}
let submit
function offroadPanel987(fleet,entries,from,to,vehicle){
 if(!eligibleOffroad987(fleet).some(([id])=>!vehicle||id===vehicle))return ''
 const x=usage987(fleet,entries,from,to,vehicle,date960),total=x.road+x.terrain+x.unknown
 const parts=[['Straße',x.road,'road'],['Gelände',x.terrain,'terrain'],['Ohne Angabe',x.unknown,'unknown']]
 const labels=['0 % · Straße','Über 0–25 % Gelände','Über 25–75 % Gelände','Über 75 bis unter 100 % Gelände','100 % · Gelände']
 return '<section class="box statBox960"><h2>Fahrprofil Offroad &amp; Motorlaufzeit</h2>'+ (total?'<div class="usageBar987" role="img" aria-label="'+esc(parts.map(([name,km])=>name+' '+num(km/total*100,1)+' %').join(', '))+'">'+parts.map(([name,km,cls])=>'<span class="'+cls+'" style="width:'+km/total*100+'%"></span>').join('')+'</div>':'<p>Keine auswertbare Strecke.</p>')+
 '<div class="usageGrid987">'+parts.map(([name,km])=>'<div><small>'+name+'</small><b>'+num(km,1)+' km'+(total?' · '+num(km/total*100,1)+' %':'')+'</b></div>').join('')+'</div>'+
 (total&&Object.keys(x.profileKm).length?'<h3>Strecke nach Fahrprofil</h3>'+quadTable975(['Fahrprofil','Strecke km','Anteil'],Object.entries(profileTypes991).filter(([k])=>x.profileKm[k]>0).map(([k,t])=>[t,num(x.profileKm[k],1),num(x.profileKm[k]/total*100,1)+' %'])):'')+
 '<div class="usageGrid987"><div><small>Erfasste Motorlaufzeit</small><b>'+(x.minutes?num(x.minutes/60,2)+' h':'–')+'</b></div><div><small>Ø Verbrauch</small><b>'+(x.hmin?num(x.hml*60/x.hmin/1000,2)+' l/h':'–')+'</b></div><div><small>Ø Kraftstoffkosten</small><b>'+(x.cmin?num(x.cents*60/x.cmin/100,2)+' €/h':'–')+'</b></div></div>'+
 '<small>'+x.hcount+' Volltankintervalle mit vollständiger Motorlaufzeit. Ohne Angabe bleibt unbekannt; Verbrauch und Kosten beziehen sich auf ganze Intervalle.</small>'+
 '<h3>Verbrauch nach Geländeanteil</h3>'+ (x.buckets.some(b=>b.count)?quadTable975(['Geländeanteil','Ø l/100 km','Strecke km','Intervalle'],x.buckets.flatMap((b,i)=>b.count?[[labels[i],num(b.ml/b.km/10,2),num(b.km,1),b.count]]:[])):'<p>Noch keine vollständigen Intervalle mit Geländeanteil.</p>')+'</section>'
}
function driveEditor991(){
 return '<fieldset class="wide offroadEditor987 profile988" id="driveEditor991"><legend>Fahrprofil Offroad · seit der letzten Tankung</legend>'+
 '<input name="driveProfile877" type="hidden"><input name="profileChanged991" type="hidden">'+
 '<div class="driveHeads991">'+[0,1].map(i=>'<div class="driveWheel991" tabindex="0" role="group" aria-label="Fahrprofil '+(i?'rechts':'links')+'" data-wheel991="'+i+'"><div class="driveStack991"><button type="button" data-prev991></button><strong data-active991></strong><button type="button" data-next991></button></div></div>').join('')+
 '<strong data-left991>–</strong><strong data-right991>–</strong></div>'+
 '<div class="profileBar988"><span data-roadbar988></span><span data-trailbar988></span></div>'+
 '<input type="range" min="0" max="100" step="5" aria-label="Rechter Streckenanteil in Prozent" value="50">'+
 '<div class="profileTicks989" aria-hidden="true">'+Array.from({length:21},(_,i)=>'<span'+(i%5===0?' class="major989"':'')+'></span>').join('')+'</div><small class="usageRoad987"></small><div class="profileLinks988"><button type="button" data-clear991>Keine Angabe</button></div></fieldset>'
}
function setupDrive991(initial,active,old,legacyTerrain){
 const el=form.querySelector('#driveEditor991'),input=form.elements.driveProfile877,dirty=form.elements.profileChanged991,range=el.querySelector('[type=range]')
 let left='ROAD',right='EASY',pct=null,changed=!old,legacy=false
 const wheels=[...el.querySelectorAll('[data-wheel991]')]
 const reset=p=>{legacy=!!p&&!selectableProfile992(p);if(legacy)p=null;left=p?.left||'ROAD';right=p?.right||'EASY';pct=p?.p??null;changed=!old;refresh()}
 function refresh(){
  const show=active(),p=profile991(left,right,pct)
  el.hidden=!show;input.disabled=dirty.disabled=!show;dirty.value=changed?'1':'0';input.value=p?.encoded||''
  wheels.forEach((w,i)=>{
   const kind=i?right:left,other=i?left:right
   w.style.setProperty('--wheel-color991',profileColors991[kind])
   w.querySelector('[data-prev991]').textContent=profileTypes991[cycleProfile991(kind,other,-1)]
   w.querySelector('[data-active991]').textContent=profileTypes991[kind]
   w.querySelector('[data-next991]').textContent=profileTypes991[cycleProfile991(kind,other,1)]
   w.setAttribute('aria-label',(i?'Rechts: ':'Links: ')+profileTypes991[kind]);w.querySelectorAll('button').forEach(b=>b.disabled=!writable||!show)
  })
  el.querySelector('[data-left991]').textContent=pct===null?'–':(100-pct)+' %';el.querySelector('[data-left991]').style.color=profileColors991[left]
  el.querySelector('[data-right991]').textContent=pct===null?'–':pct+' %';el.querySelector('[data-right991]').style.color=profileColors991[right]
  const l=el.querySelector('[data-roadbar988]'),r=el.querySelector('[data-trailbar988]')
  l.style.width=(pct===null?0:100-pct)+'%';r.style.width=(pct??0)+'%';l.style.background=profileColors991[left];r.style.background=profileColors991[right]
  range.disabled=!writable||!show;if(pct!==null)range.value=pct
  el.querySelector('[data-clear991]').hidden=!writable||pct===null
  el.querySelector('.usageRoad987').textContent=pct===null?(legacy&&!changed?'Älteres Fahrprofil bleibt erhalten, solange du es nicht neu erfasst.':'Streckenanteil nicht erfasst. Regler bewegen.'):p.parts.map(([k])=>profileDisplay988('100',k).hint).map((t,i)=>p.parts[i][0]==='ROAD'?'Straße: befestigte Straßen.':t).join(' · ')
 }
 const move=(i,step)=>{if(!active()||!writable)return;if(i)right=cycleProfile991(right,left,step);else left=cycleProfile991(left,right,step);changed=true;refresh()}
 wheels.forEach((w,i)=>{
  let origin=null,residual=0,suppressClick=false
  w.addEventListener('wheel',e=>{if(!active()||!writable)return;e.preventDefault();residual+=e.deltaY;while(Math.abs(residual)>=26){const d=Math.sign(residual);move(i,d);residual-=d*26}},{passive:false})
  w.addEventListener('pointerdown',e=>{if(!writable)return;origin=e.clientY;suppressClick=false})
  w.addEventListener('pointermove',e=>{if(origin===null)return;const d=e.clientY-origin;if(Math.abs(d)>=24){suppressClick=true;const steps=Math.trunc(d/24);for(let n=0;n<Math.min(10,Math.abs(steps));n++)move(i,-Math.sign(steps));origin+=steps*24;if(!w.hasPointerCapture(e.pointerId))w.setPointerCapture(e.pointerId)}})
  const stop=()=>{origin=null};w.addEventListener('pointerup',stop);w.addEventListener('pointercancel',stop);w.addEventListener('pointerleave',stop)
  w.querySelector('[data-prev991]').onclick=()=>{if(!suppressClick)move(i,-1);suppressClick=false}
  w.querySelector('[data-next991]').onclick=()=>{if(!suppressClick)move(i,1);suppressClick=false}
  w.addEventListener('keydown',e=>{if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();move(i,e.key==='ArrowUp'?-1:1)}})
 })
 const change=()=>{if(writable){pct=+range.value;changed=true;refresh()}}
 range.oninput=change;range.onchange=change;range.onclick=change
 el.querySelector('[data-clear991]').onclick=()=>{if(writable){pct=null;changed=true;refresh()}}
 reset(initial);return {refresh,reset}
}
function edit(key){
 const isCar=key[0]==='v',old=rows[key],v=old||{},locked=old&&(Number(v.reserveMl||0)!==0||v.balanceOnly)
 const mediaKey=isCar?'photo':'receipt',pic=v[mediaKey]
 const defaultCar=car&&!rows[car]?.archived?car:cars().find(([,x])=>!x.archived)?.[0]
 const history970=!isCar&&writable&&!(+v.reserveMl<0)?stations970(fills()).filter(g=>g.confirmed&&!g.conflict).sort((a,b)=>a.name.localeCompare(b.name,'de')):[]
 let chosenStation970=null
 let body=''
 if(isCar){
  body=field('name','Fahrzeugname',v.name,'text','required maxlength="100"')+fuelSelector978(old?v.fuelType:'Super E5',false)+yn('offroad','Fahrprofil Offroad',v.offroad)+yn('canister','Kanister',v.canister)+field('note','Notiz',v.vehicleNote,'text','maxlength="2000"')+'<label>Status'+list('archived',[['0',v.archived?'Wiederherstellen':'Aktiv'],['1',v.archived?'Archiviert':'Archivieren']],v.archived?'1':'0')+'</label>'
  const counter=meter880(serviceBook812(v.service812),fills(),key)
  if(counter.gap)body+='<label><input type="checkbox" name="reset880"> Stand trotz fehlender Laufzeiten bestätigen</label>'
  body+=field('counter880','Betriebsstunden bei letzter Tankung (h)',counter.minutes==null?'':(counter.minutes/60).toFixed(2),'number','min="0" max="10000000" step="0.01"')+'<div class="wide muted">'+(counter.gap?'Laufzeiten fehlen. Bitte Stand prüfen. ':'')+'Optionaler Startwert oder Korrektur. Laufzeiten ab der nächsten Tankung werden addiert.</div>'
  body+=field('capacity','Tankvolumen (l)',v.capacityMl==null?'':v.capacityMl/1000,'number','min="0.001" max="10000" step="0.001"')+field('warning','Reservewarnung (l)',v.warningMl==null?'':v.warningMl/1000,'number','min="0" max="10000" step="0.001"')+field('startKm','Start-Kilometerstand',v.startKm??'','number','min="0" max="99999999" step="1"')+field('startAt','Startdatum und Uhrzeit',v.startAt==null?'':day(v.startAt),'datetime-local')
 }else{
  body=(locked?'<div class="wide">'+esc(rows[v.vehicleId].name)+' · '+esc(v.fuelType)+'</div>':'<label class="wide">Fahrzeug'+list('vehicle',cars().filter(([k,x])=>!x.archived||k===v.vehicleId).map(([k,x])=>[k,x.name]),v.vehicleId||defaultCar)+'</label>')
  if(locked)body+='<div class="wide muted">Kanisterbuchung · '+num(v.litersMilli/1000,1)+' l · '+eur(+v.totalCents)+'<br>Menge und Bestandsdaten bitte am Handy ändern.</div>'
  else body+=field('date','Datum und Uhrzeit',day(v.timestamp||Date.now()),'datetime-local','required')+field('km','Kilometerstand',v.odometerKm,'number','min="0" max="99999999" required')+field('volume','Liter',old?v.litersMilli/1000:'','number','min="0.001" max="9999" step="0.001" required')+field('amount','Gesamtpreis (€)',old?v.totalCents/100:'','number','min="0.01" max="99999" step="0.01" required')+yn('full','Vollgetankt',v.fullTank)+yn('gap','Tanklücke davor',v.missingBefore)+fuelSelector978(old?(v.fuelType??''):(rows[defaultCar]?.fuelType??''),true)
  if(!v.balanceOnly&&!(Number(v.reserveMl)>0&&Number(v.reserveMl)===Number(v.litersMilli))){
   const opts=(name,label,options,value)=>'<label>'+label+list(name,[['','Keine Angabe'],...Object.entries(options)],value||'')+'</label>'
   const t=v.trip||{},sw={on:'An',off:'Aus'}
   body+=driveEditor991()+'<div class="wide" id="hours987"><span data-meter880></span><label>Angabe'+list('mode880',[['duration','Laufzeit seit letzter Tankung'],['total','Neuer Zählerstand']],'duration')+'</label>'+field('engineHours','Betriebsstunden (h)',v.engineMinutes==null?'':(Number(v.engineMinutes)/60).toFixed(2),'number','min="0.01" max="10000" step="0.01"')+'</div>'
   body+=opts('route','Streckenprofil',quadRoute975,t.route)+opts('style','Fahrstil',quadStyle975,t.style)+opts('tires','Reifen',quadTires975,t.tires)+opts('ac','Klimaanlage',sw,t.ac)+opts('trailer','Anhänger',sw,t.trailer)+opts('heater','Heizung',sw,t.heater)
   for(const [name,label,min,max] of [['temp','Temperatur (°C)',-100,100],['consumption','Bordcomputer (l/100 km)',0,999.9],['speed','Ø Geschwindigkeit (km/h)',0,500]])body+=field(name,label,t[name]==null?'':Number(t[name])/10,'number','min="'+min+'" max="'+max+'" step="0.1"')
   body+='<label class="wide">Fahrtnotiz<textarea name="tripNote" maxlength="2000" rows="2">'+esc(t.note??'')+'</textarea></label>'
  }
  if(history970.length&&!(+v.reserveMl<0))body+='<label class="wide">Besuchte Tankstelle übernehmen'+list('stationPick970',[['','Manuell eingeben'],...history970.map((g,i)=>[String(i),g.name+' · '+(g.address||'GPS vorhanden')])],'')+'</label>'
  body+=field('station','Tankstelle',v.stationName,'text','maxlength="200"')+field('street','Straße und Hausnummer',v.stationStreet,'text','maxlength="200"')+field('postal','Postleitzahl',v.stationPostalCode,'text','maxlength="20"')+field('city','Ort',v.stationCity,'text','maxlength="150"')
  if(+v.reserveMl<0)body+='<small class="wide muted">Kanisterentnahme – keine Tankstelle zuordnen.</small>'
  else body+=field('lat','Breitengrad',v.stationLatitude??'','number','min="-90" max="90" step="any"')+field('lon','Längengrad',v.stationLongitude??'','number','min="-180" max="180" step="any"')+'<small class="wide muted">Bei einer geänderten Adresse ohne neue Koordinaten wird der alte GPS-Standort verworfen.</small>'
 }
 if(pic&&!isCar)body+='<img class="wide receipt" alt="Bild" id="preview">'+yn('remove','Bild entfernen',false)
 if(isCar&&pic)body+=yn('remove','Foto entfernen',false)
 if(isCar&&old)body+='<small class="wide">Archivierte Fahrzeuge bleiben mit allen Tankungen im Archiv. Du kannst sie dort jederzeit wiederherstellen.</small>'
 if(isCar&&old&&writable)body+='<button type="button" class="wide deleteFamily990" id="deleteFamily990">Fahrzeug und Tankbucheinträge löschen</button>'

 body+='<label class="wide">'+(isCar?'Fahrzeugfoto':'Beleg')+' · JPG, PNG, WebP bis 10 MB<input type="file" name="file" accept="image/jpeg,image/png,image/webp"></label>'
 openDialog((isCar?'Fahrzeug':'Tankung')+(old?' bearbeiten':' hinzufügen'),body,true)
 const deleteButton=form.querySelector('#deleteFamily990')
 if(deleteButton){
  const expectedHead=head,expectedFolder=folder
  deleteButton.onclick=()=>{const count=Object.keys(rows).filter(id=>id.startsWith('f')&&rows[id].vehicleId===key).length
   if(confirm('„'+v.name+'“ und '+count+' zugehörige Tankbucheinträge wirklich löschen? Die Sync-Historie bleibt erhalten.'))run(()=>deleteFamily990(key,expectedHead,expectedFolder))}
 }

 const fuel=setupFuel978()
 if(!isCar&&form.elements.driveProfile877){
  const currentId=()=>locked?v.vehicleId:form.elements.vehicle.value
  const active=()=>rows[currentId()]?.offroad===true||v.offroadPercent!=null||v.engineMinutes!=null||v.terrain!=null||v.driveProfile877!=null
  const initial=()=>old?rowProfile991(v):lastProfile991(fills(),currentId(),rows[currentId()])
  const editor=setupDrive991(initial(),active,!!old,v.terrain)
  const hours=()=>{
   editor.refresh()
   const id=currentId(),book=serviceBook812(rows[id]?.service812),m=meter880(book,fills(),id)
   const visible=active()||m.minutes!=null
   form.querySelector('#hours987').hidden=!visible
   form.elements.engineHours.disabled=!visible
   form.elements.mode880.disabled=!!old||m.gap||m.minutes==null||book.hoursAt==null
   form.elements.mode880.value='duration'
   form.querySelector('[data-meter880]').textContent=m.minutes==null?'Startwert in der Fahrzeugverwaltung eintragen.':'Stand: '+num(m.minutes/60,2)+' h'+(m.gap||book.hoursAt==null?' · bitte in der Fahrzeugverwaltung bestätigen':'')
  }
  form.elements.mode880.onchange=()=>{form.elements.engineHours.value='';form.elements.engineHours.max=form.elements.mode880.value==='total'?10000000:10000}
  form.elements.vehicle?.addEventListener('change',()=>{if(!old)form.elements.engineHours.value=''})
  form.elements.vehicle?.addEventListener('change',()=>{if(!old)editor.reset(initial());hours()});hours()
 }
 if(!isCar&&!locked&&!old){let last=rows[defaultCar]?.fuelType??'';form.elements.vehicle.onchange=()=>{if(fuel&&!fuel.isCustom()&&fuel.value()===last)fuel.set(rows[form.elements.vehicle.value]?.fuelType??'');last=rows[form.elements.vehicle.value]?.fuelType??''}}
 if(form.querySelector('[name=stationPick970]'))form.querySelector('[name=stationPick970]').onchange=e=>{
  chosenStation970=e.target.value===''?null:history970[Number(e.target.value)]
  if(!chosenStation970)return
  const f=chosenStation970.latest[1]
  for(const [name,key] of [['station','stationName'],['street','stationStreet'],['postal','stationPostalCode'],['city','stationCity']])form.querySelector('[name='+name+']').value=text970(f[key]);form.elements.lat.value=chosenStation970.coord?.lat??'';form.elements.lon.value=chosenStation970.coord?.lon??''
 }
 if(!isCar&&+v.reserveMl<0)for(const k of ['station','street','postal','city'])form.querySelector('[name='+k+']')?.closest('label')?.remove()
 if(!writable){
  form.querySelectorAll('input,select,textarea').forEach(el=>el.disabled=true)
  form.querySelector('[type=submit]').remove()
  $('dialog h2').textContent=isCar?'Fahrzeug · Lesemodus':'Tankung · Lesemodus'
 }
 const prepare=isCar?vehiclePhoto(pic):null
 if(pic&&!isCar){
  const img=$('#preview'),box=document.createElement('div')
  box.className='wide zoom'
  img.replaceWith(box)
  const tools=document.createElement('div')
  tools.className='row wide'
  box.before(tools)
  box.append(img)
  for(const n of [100,150,200,300]){
   const b=document.createElement('button')
   b.type='button'
   b.textContent=n+' %'
   b.onclick=()=>{img.style.width=n+'%'}
   tools.append(b)
  }
  photo(pic,img)
 }
 submit=async a=>{
  if(fuel){
   const selected=fuel.resolve(a)
   if(fuel.isCustom()&&(!selected||selected.length>60))err('Bitte eine eigene Kraftstoffart mit maximal 60 Zeichen eingeben.')
   a.fuel=selected
  }
  const id=old?key:key+crypto.randomUUID()
  let obj
  if(isCar){
   if(!a.name.trim()||!a.fuel.trim())err('Name und Kraftstoff fehlen.')
   obj={name:a.name.trim(),fuelType:a.fuel,photo:null,offroad:false,canister:false,startKm:null,startAt:null,capacityMl:null,warningMl:null,vehicleNote:null,archived:false,...v}
    if(a.warning!==''&&(a.capacity===''||+a.warning>=+a.capacity))err('Reservewarnung muss kleiner als der Tankinhalt sein.')
   const book=serviceBook812(v.service812),counter=meter880(book,fills(),key)
   const value=a.counter880===''?null:Math.round(Number(a.counter880)*60)
   if(value!==counter.minutes||(book.hoursAt==null||a.reset880==="on")&&value!=null){
    obj.service812=JSON.stringify({...book,hours:value,hoursAt:value==null?null:counter.last})
    serviceBook812(obj.service812)
   }
   const optional=(k,f)=>a[k]===''?null:String(f(+a[k]))
   Object.assign(obj,{capacityMl:optional('capacity',x=>Math.round(x*1000)),warningMl:optional('warning',x=>Math.round(x*1000)),startKm:optional('startKm',x=>x),startAt:a.startAt?(v.startAt!=null&&day(v.startAt)===a.startAt?v.startAt:String(+new Date(a.startAt))):null})
  Object.assign(obj,{name:a.name.trim(),fuelType:a.fuel,offroad:a.offroad==='1',canister:a.canister==='1',archived:a.archived==='1',vehicleNote:a.note.trim()||null})
  }else{
   obj=old?{...v}:{vehicleId:a.vehicle,timestamp:'',odometerKm:'',litersMilli:'',totalCents:'',balanceOnly:false,terrain:null,reserveMl:'0',fullTank:false,missingBefore:false,stationName:null,stationLatitude:null,stationLongitude:null,receipt:null,unitPriceMilli:null,fuelType:rows[a.vehicle].fuelType,stationStreet:null,stationPostalCode:null,stationCity:null,trip:null}
   if(!locked){
    const stamp=old&&day(v.timestamp)===a.date?v.timestamp:String(+new Date(a.date))
    if(!Number.isFinite(+stamp)||+stamp<0||+stamp>253402300799999)err('Datum prüfen.')
    const litersMilli=String(Math.round(+a.volume*1000)),totalCents=String(Math.round(+a.amount*100))
    if(litersMilli!==v.litersMilli||totalCents!==v.totalCents)obj.unitPriceMilli=String(Math.round(+totalCents*10000/+litersMilli))
    if(!rows[a.vehicle]||a.vehicle[0]!=='v')err('Fahrzeug prüfen.')
    Object.assign(obj,{vehicleId:a.vehicle,fuelType:a.fuel||null,timestamp:stamp,odometerKm:String(+a.km),litersMilli,totalCents,fullTank:a.full==='1',missingBefore:a.gap==='1'})
   }
   if(a.route!==undefined){const t={...v.trip};for(const k of ['route','style','tires','ac','trailer','heater'])t[k]=a[k]||null;for(const k of ['temp','consumption','speed'])t[k]=a[k]===''?null:String(Math.round(+a[k]*10));t.note=a.tripNote.trim()||null;obj.trip=Object.values(t).some(x=>x!=null)?t:null}
   if(a.driveProfile877!==undefined&&a.profileChanged991==='1'){
    if(a.driveProfile877===''){delete obj.driveProfile877;delete obj.offroadPercent;obj.terrain=null}
    else {const p=parseProfile991(a.driveProfile877);if(!p)err('Fahrprofil prüfen.');obj.driveProfile877=p.encoded;obj.offroadPercent=String(p.offroad);obj.terrain=p.terrain}
   }
   if(a.engineHours!==undefined){if(a.engineHours==='')delete obj.engineMinutes;else{let m=Math.round(Number(a.engineHours)*60)
    if(a.mode880==='total'){
     const book=serviceBook812(rows[obj.vehicleId].service812),meter=meter880(book,fills(),obj.vehicleId)
     if(old||book.hoursAt==null||meter.minutes==null||meter.gap||+obj.timestamp<=Math.max(meter.last,meter.anchor))err('Bitte zuerst den Zählerstand prüfen oder Laufzeit eingeben.')
     m-=meter.minutes
    }
    if(!Number.isSafeInteger(m)||m<1||m>600000)err('Motorlaufzeit prüfen.');obj.engineMinutes=String(m)}}
   if(!(Number(v.reserveMl)<0)){
    for(const [key,value] of [['stationName',a.station],['stationStreet',a.street],['stationPostalCode',a.postal],['stationCity',a.city]])obj[key]=value.trim()||null
    if(old&&['stationName','stationStreet','stationPostalCode','stationCity'].some(k=>text970(obj[k])!==text970(v[k]))){obj.stationLatitude=null;obj.stationLongitude=null}
    if((a.lat==='')!==(a.lon===''))err('Bitte beide GPS-Koordinaten oder keine eingeben.')
    if(a.lat!==String(v.stationLatitude??'')||a.lon!==String(v.stationLongitude??'')){obj.stationLatitude=a.lat===''?null:String(+a.lat);obj.stationLongitude=a.lon===''?null:String(+a.lon);chosenStation970=null}
    if(chosenStation970&&['stationName','stationStreet','stationPostalCode','stationCity'].every(k=>text970(obj[k])===text970(chosenStation970.latest[1][k]))){obj.stationLatitude=chosenStation970.coord?String(chosenStation970.coord.lat):null;obj.stationLongitude=chosenStation970.coord?String(chosenStation970.coord.lon):null}
   }
  }
  let media
  if(a.remove==='1')obj[mediaKey]=null
  if(isCar){
   const image=await prepare()
   if(image)a.file=image
  }
  if(a.file.size){
   if(a.file.size>10*mb||!['image/jpeg','image/webp','image/png'].includes(a.file.type))err('Bitte ein Bild bis 10 MB wählen.')
   const bitmap=await createImageBitmap(a.file);bitmap.close()
   const b=new Uint8Array(await a.file.arrayBuffer()),h=await hash(b)
   obj[mediaKey]=h;media={b,h}
  }
  await write(id,obj,media)
 }
}
form.onsubmit=e=>{e.preventDefault();if(!form.querySelector('[type=submit]:not([hidden])'))return;const a=Object.fromEntries(new FormData(form));run(()=>submit(a))}
modal.oncancel=e=>{if(busy)e.preventDefault()}
function hideClosed(){
 if(!modal.open)modal.style.setProperty('display','none','important')
}
hideClosed()
modal.addEventListener('close',hideClosed)
modal.querySelector('#tf9-dismiss').addEventListener('click',e=>{
 e.preventDefault()
 e.stopPropagation()
 if(!busy){modal.close();hideClosed()}
},true)
modal.addEventListener('keydown',e=>{
 if(e.key==='Escape'){
  e.preventDefault()
  e.stopPropagation()
  if(!busy){modal.close();hideClosed()}
 }
},true)
function mode(active){
 writable=active
 root.dataset.editable979=active?'1':'0'
 $('#lock').textContent=active?'Bearbeiten aktiv · Sperren':'Lesemodus · Bearbeiten aktivieren'
 $('#lock').classList.toggle('cta',active)
}
$('#lock').onclick=()=>{
 if(writable){mode(false);render();return}
 if(ensureEditing976())render()
}
$('#refresh').onclick=()=>run(async()=>{await load();if(tab===7){loadQuad975(true);render()}})
function about984(){
 const external=(url,label,primary=false)=>'<a class="aboutLink984'+(primary?' aboutPrimary984':'')+'" href="'+url+'" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">'+label+'</a>'
 const logo984=root.dataset.foxLogo?'<img class="aboutLogo984" src="'+esc(root.dataset.foxLogo)+'" alt="">':logo
 const phone984=root.dataset.androidPreview?'<figure class="phonePreview984"><img loading="lazy" src="'+esc(root.dataset.androidPreview)+'" alt="Illustrative Android-Tankbuchansicht mit Beispieldaten"><figcaption>Android-Illustration · Beispieldaten</figcaption></figure>':''
 const web984=root.dataset.preview?'<details class="aboutWeb984"><summary>Web-App ansehen</summary><figure><img loading="lazy" src="'+esc(root.dataset.preview)+'" alt="Web-Übersicht mit Beispieldaten"><figcaption>Web-Übersicht · Beispieldaten</figcaption></figure></details>':''
 return '<section class="about984"><div class="aboutHero984">'+logo984+'<div><h3>Tank<span class="accent">Fuchs</span></h3><small>Version '+esc(appVersion992)+' · Android &amp; Nextcloud</small></div></div><p>Dein digitales Tankbuch für Auto, Quad und Motorrad. Ohne Abo, mit optionaler Synchronisierung in deiner eigenen Nextcloud.</p><div class="aboutAndroid984">'+phone984+'<div><h3>TankFuchs für Android</h3><p>Unterwegs Tankungen, Kilometerstände und Belege erfassen. Verbrauch und Kosten auswerten – auch offline.</p>'+external('https://github.com/napoweb/TankFuchs-Releases/releases/latest','Android-App herunterladen',true)+'<small>Öffnet die aktuelle APK-Veröffentlichung bei GitHub.</small><h3>So verbindest du beide Apps</h3><ol><li>Android-App installieren und Nextcloud-Verbindung einrichten.</li><li>In Android die Synchronisierung starten.</li><li>TankFuchs im Browser aktualisieren.</li></ol></div></div>'+web984+'<div class="aboutPanel984"><h3>Projekt &amp; Hilfe</h3><p>Support · <a href="mailto:'+supportMail9111+'">'+supportMail9111+'</a></p><div class="row">'+external('https://github.com/napoweb/TankFuchs-Nextcloud','GitHub &amp; Quellcode')+'<button type="button" id="feedback812">Feedback</button>'+'</div><small>Keine Zugangsdaten oder privaten Belege in öffentlichen Fehlermeldungen veröffentlichen.</small></div><div class="aboutPanel984"><h3>TankFuchs unterstützen</h3>'+supportOptions982()+'</div><small>AGPL-3.0-or-later · Freiwillige Unterstützung ohne Freischaltung von Funktionen.</small></section>'
}
$('#settings').onclick=()=>{
 const fields='<div class="wide settingsGroup976"><h3>Darstellung</h3></div><label class="wide">Design'+list('design979',themes.map((name,i)=>[String(i),name]),theme979).replace('aria-label="design979"','aria-label="Design"')+'</label><div class="wide settingsGroup976"><h3>Synchronisation</h3></div>'+field('folder','Synchronisationsordner',folder,'text','required')+
 '<label>Automatisch aktualisieren'+list('interval976',[['15','Alle 15 Sekunden'],['30','Alle 30 Sekunden'],['60','Jede Minute'],['120','Alle 2 Minuten'],['300','Alle 5 Minuten'],['0','Nur manuell']],String(startConfig976.interval))+'</label>'+
 '<small class="wide">Geprüft wird nur der Cloud-Stand; bei Änderungen werden neue Revisionen geladen. Android muss seine Daten selbst synchronisieren.</small><div class="wide settingsGroup976"><h3>Start &amp; Vorschauen</h3></div>'+
 yn('fast976','Schnellstart (Browser)',startConfig976.fast)+yn('thumb976','Tab-Bildvorschau',enabled)+
 '<small class="wide">Schnellstart speichert den letzten geprüften Datenstand lokal in diesem Browser, ohne Fotos. Beim Öffnen wird im Hintergrund geprüft. Tab-Bildvorschau speichert verkleinerte Bilder bis zum Schließen des Tabs. Auf gemeinsam genutzten Geräten beide Optionen deaktivieren.</small>'+
  '<button class="wide" type="button" id="clearCache976">Lokalen Zwischenspeicher leeren</button>'
 const body='<nav class="wide settingsNav984" aria-label="Einstellungsbereiche"><button type="button" id="settingsGeneral984" aria-pressed="true" aria-controls="settingsFields984">Einstellungen</button><button type="button" id="settingsAbout984" aria-pressed="false" aria-controls="aboutPanel984">Über TankFuchs</button></nav><div class="wide form settingsFields984" id="settingsFields984">'+fields+'</div><div class="wide" id="aboutPanel984" hidden>'+about984()+'</div>'
 openDialog('Einstellungen',body,true)
 const showAbout984=show=>{
  $('#settingsFields984').hidden=show;$('#aboutPanel984').hidden=!show
  $('#settingsGeneral984').setAttribute('aria-pressed',String(!show))
  $('#settingsAbout984').setAttribute('aria-pressed',String(show))
  form.querySelector(':scope > [type=submit]').hidden=show
  modal.scrollTop=0
 }
 $('#feedback812').onclick=()=>{modal.close();feedback812()}
 $('#settingsGeneral984').onclick=()=>showAbout984(false)
 $('#settingsAbout984').onclick=()=>showAbout984(true)
 $('#clearCache976').onclick=()=>run(async()=>{const ok=await clearCache976();thumbs.clear();previewSetting976(false);form.elements.thumb976.value='0';$('#error').textContent=ok?'Lokale Vorschauen und Datenstand gelöscht. Nextcloud-Daten unverändert.':'Browser-Speicher konnte nicht sicher gelöscht werden.'})
 submit=async a=>{
  const scope=a.folder.trim();path(scope)
  if(!demo&&scope!==folder){
   const prev={folder,rows,head,tag,loadedFolder,ready,checked,verified:cloudVerified976,diag:{...diag}}
   mode(false);folder=scope;cloudVerified976=false
   try{await readStand({scope})}catch(e){folder=prev.folder;rows=prev.rows;head=prev.head;tag=prev.tag;loadedFolder=prev.loadedFolder;ready=prev.ready;checked=prev.checked;cloudVerified976=prev.verified;Object.assign(diag,prev.diag);render();throw e}
   try{localStorage.setItem('tf9:'+dav,folder)}catch{}
  }
  setTheme979(a.design979)
  startConfig976={fast:a.fast976==='1',interval:Number(a.interval976)}
  try{localStorage.setItem(startPref976,JSON.stringify(startConfig976))}catch{}
  if(enabled!==(a.thumb976==='1'))previewSetting976(a.thumb976==='1')
  if(!startConfig976.fast){if(!await clearCache976())message('Browser-Speicher konnte nicht sicher gelöscht werden.')}else void persistCache976()
  schedule976();modal.close();render()
 }
}
root.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b||busy)return
 if(b.dataset.support982){
  const action=b.dataset.support982
  if(action==='open'){const choices=b.closest('.support982').querySelector('.supportChoices982');choices.hidden=!choices.hidden;b.setAttribute('aria-expanded',String(!choices.hidden));return}
  const state=supportState982()
  if(state){if(action==='later')state.until=supportDay982()+30;else if(action==='hide')state.hidden=true;else return
   if(supportSave982(state))b.closest('.support982').remove();else message('Einstellung konnte nicht lokal gespeichert werden.')}
  return
 }
 if(b.hasAttribute('data-vehicle986')&&view.contains(b)){selectVehicle986(b.dataset.vehicle986,e.detail===0);return}
 if(tab===2){
  if(b.dataset.service812){serviceDialog812(b.dataset.service812);return}
  if(b.dataset.garage){garageFilter=b.dataset.garage;if(car&&garageFilter!=='all'&&!!rows[car]?.archived!==(garageFilter==='archive'))car='';render();return}
  if(b.dataset.book){car=b.dataset.book;term=year=month='';tab=0;render();return}
  if(b.dataset.zoomcar){
   const v=rows[b.dataset.zoomcar]
   openDialog(v.name,'<div class="wide zoom"><img id="preview" alt="Fahrzeugfoto"></div><button type="button" class="wide" id="zoom920">Vergrößern</button>',false)
   form.querySelector('[type=submit]').remove()
   const img=$('#preview')
   $('#zoom920').onclick=e=>{
    const large=img.style.width!=='200%'
    img.style.width=large?'200%':'100%'
    e.currentTarget.textContent=large?'Einpassen':'Vergrößern'
   }
   submit=async()=>{}
   photo(v.photo,img)
   return
  }
 }
 if(tab===4&&(b.dataset.tab||b.dataset.month)){
  term=year=month=''
 }
 if(b.dataset.month){
  month=b.dataset.month
  tab=0
  render()
 }
 if(b.dataset.reset){
  month=''
  tab=1
  render()
 }
 if(b.dataset.tab)month=''
 if(b.dataset.tab){tab=+b.dataset.tab;render()}
 if(b.dataset.cardedit977){if(writable&&cloudWriteAllowed976())edit(b.dataset.cardedit977);return}
 if(b.dataset.new||b.dataset.edit)edit(b.dataset.new||b.dataset.edit)
})
view.onchange=e=>{if(e.target.name==='Fahrzeug')car=e.target.value;else if(e.target.name==='Zeitraum'){year=e.target.value;month=''}else return;render()}
view.oninput=e=>{
 if(e.target.type!=='search')return
 if(tab===3)receipts.term=e.target.value;else if(tab===6)stationState970.query=e.target.value;else term=e.target.value;const pos=e.target.selectionStart;render()
 const input=$('[type=search]');input.focus();input.setSelectionRange(pos,pos)
}
if(demo){
 const vehicle=(name,fuelType,offroad)=>({name,fuelType,photo:null,offroad,canister:offroad,startKm:null,startAt:null,capacityMl:null,warningMl:null,vehicleNote:null,archived:false})
 rows.v1=vehicle('Reise-Quad','Super E5',true)
 rows.v2=vehicle('Familienauto','Diesel',false)
 for(let i=0;i<24;i++){
  const vehicleId=i%2?'v2':'v1'
  rows['f'+(i+1)]={vehicleId,timestamp:String(+new Date(2026,11-Math.floor(i/2),22-i%2*10,14)),odometerKm:String(i%2?103400-i*284:13000-i*93),litersMilli:String((i%2?52000:16000)+i*111),totalCents:String((i%2?8820:3100)+i*35),reserveMl:'0',fullTank:true,stationName:['Tankpunkt Nord','Beispiel-Tankstelle','Tankpunkt Süd','Autohof West'][i%4],fuelType:rows[vehicleId].fuelType}
 }
}else try{folder=localStorage.getItem('tf9:'+dav)||folder}catch{}
let month='',polling=false

const themes=[
 'Carbon Orange',
 'Eisblau',
 'Wald',
 'Abendrot'
]

const pref='tf901:'+dav
let theme979='0'
try{const saved=localStorage.getItem(pref);if(['0','1','2','3'].includes(saved))theme979=saved}catch{}
function setTheme979(value){
 if(!['0','1','2','3'].includes(value))return
 theme979=value;root.dataset.skin=value
 try{localStorage.setItem(pref,value)}catch{}
}
root.dataset.skin=theme979

const info=document.createElement('small')
$('.logo').append(info)
info.textContent=appVersion992

document.addEventListener("visibilitychange",()=>{if(ready&&!document.hidden){const s=supportVisit982();if(s&&!s.hidden&&s.days>=20&&supportDay982()>=s.until&&(tab===0||tab===4)&&!modal.open&&!root.querySelector(".reportDialog997[open]")&&!view.querySelector(".support982"))render()}})
function idle(){
 return !demo&&!busy&&!modal.open&&!root.querySelector(".viewer930,.mapFullscreen971,.reportDialog997[open]")&&!document.hidden&&
 !document.activeElement?.matches('input,textarea,select')
}
async function poll(force=false){
 if(polling||!idle()||(!force&&!startConfig976.interval)||(!force&&Date.now()-lastPoll976<Math.min(5000,startConfig976.interval*1000)))return
 polling=true;checking976=true;lastPoll976=Date.now()
 const scope=folder,before=head,controller=new AbortController()
 const timeout=setTimeout(()=>controller.abort(),30000)
 background976=controller
 const guard=()=>idle()&&head===before&&folder===scope&&!controller.signal.aborted
 syncStatus()
 try{
  const prefetched=await pointer(controller.signal,scope)
  if(!guard())return
  await readStand({scope,signal:controller.signal,guard,prefetched})
 }catch(e){
  if(guard()){await denied976(e,scope);failed940(e)}
 }finally{
  clearTimeout(timeout);if(background976===controller)background976=null
  polling=false;checking976=false;startup976=false;syncStatus()
  if(tab===5&&!modal.open)syncPanel()
  if(!ready&&!modal.open&&scope===folder)render()
 }
}
let timer976=null
function schedule976(){
 if(timer976!==null)clearInterval(timer976)
 timer976=startConfig976.interval>0?setInterval(()=>poll(),startConfig976.interval*1000):null
}
render();syncStatus()
if(demo){await run(load);startup976=false;syncStatus()}
else{
 const restored=await restoreCache976()
 if(restored){render();syncStatus();void poll(true)}
 else{await run(load);startup976=false;syncStatus();if(!ready)render()}
}
schedule976()
document.addEventListener('visibilitychange',()=>poll())
window.addEventListener('focus',()=>poll())
window.addEventListener('online',()=>poll(true))
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start()
})()
