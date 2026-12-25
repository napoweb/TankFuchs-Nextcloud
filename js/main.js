(()=>{
'use strict'
const start=async()=>{
const root=document.getElementById('tf9')
if(!root)return
const demo=root.dataset.demo==='1',dav=root.dataset.dav
const $=q=>root.querySelector(q),esc=x=>String(x??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
const dt=x=>new Date(+x),day=x=>{let d=dt(x);return new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,16)}
const num=(n,p=2)=>n.toLocaleString('de-DE',{minimumFractionDigits:p,maximumFractionDigits:p}),eur=n=>num(n/100)+' €'
const err=m=>{throw Error(m)},enc=s=>new TextEncoder().encode(s),str=b=>new TextDecoder('utf-8',{fatal:true}).decode(b)
const hash=async b=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',b)),v=>v.toString(16).padStart(2,'0')).join('')
const hex=/^[0-9a-f]{64}$/,mb=1048576
let writable=false
let folder='TankFuchs/Sicherungen/Sync-v1',head='',tag='',rows={},tab=0,car='',year='',term='',busy=false,ready=false,checked='',urls=[],memory=new Map()
const logo='<svg viewBox="0 0 64 64" aria-hidden="true"><path fill="#f66b1b" d="M5 4l16 11h22L59 4l-1 22 5 17-31 18L1 43l5-17z"/><path fill="#612910" d="M10 12l8 5-8 4zm44 0-8 5 8 4z"/><path fill="#fff3de" d="M1 43q12-15 31 12 18-27 31-12L32 61z"/><g fill="#211915"><circle cx="20" cy="33" r="3"/><circle cx="44" cy="33" r="3"/><path d="M26 54q6-4 12 0l-6 7z"/></g></svg>'
const icon='<span class="icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M2 21h14M5 21V3h9v18M5 10h9m0 3h2q2 0 2 2v2a2 2 0 004 0V8l-4-4m1 2v4h3"/></svg></span>'
root.innerHTML='<div class="wrap"><div class="row spread"><div class="row logo">'+logo+'<span>Tank<span class="accent">Fuchs</span></span></div><div class="row"><small id="status" role="status"></small><button id="lock">Lesemodus · Bearbeiten aktivieren</button><button id="refresh">Aktualisieren</button><button id="settings">Ordner</button></div></div><div class="row tabs"></div><div class="alert" id="notice" role="alert"></div><div id="view"></div></div><dialog><div class="row spread"><h2></h2><button type="button" id="tf9-dismiss" aria-label="Schließen">✕</button></div><form class="form"></form><div class="alert" id="error" role="alert"></div></dialog>'
const modal=$('dialog'),form=$('form'),status=$('#status'),view=$('#view')
function message(t){$('#notice').textContent=t}
function syncStatus(){status.textContent=demo?'Demo · nur im Arbeitsspeicher':checked?'Stand '+checked:'Nicht verbunden'}
async function run(fn){
 if(busy)return
 busy=true;message('');$('#error').textContent='';status.textContent='Bitte warten …'
 root.querySelectorAll('button').forEach(b=>b.disabled=true)
 try{await fn()}catch(e){(modal.open?$('#error'):$('#notice')).textContent=e.message}
 finally{busy=false;root.querySelectorAll('button').forEach(b=>b.disabled=false);syncStatus()}
}
function path(s){
 const parts=s.trim().replace(/^\/+|\/+$/g,'').split('/')
 if(parts.some(x=>!x||x==='.'||x==='..'||/[\\\x00-\x1f]/.test(x))||parts.at(-1)!=='Sync-v1')err('Bitte den vollständigen Ordner bis einschließlich Sync-v1 angeben.')
 return parts.map(encodeURIComponent).join('/')
}
async function request(name,data,etag){
 if(data&&!writable)err('Lesemodus aktiv.')
 const url=new URL(dav+path(folder)+'/'+name,location.href)
 if(url.origin!==location.origin)err('Nextcloud-Adresse prüfen.')
 const token=document.head.dataset.requesttoken||window.OC?.requestToken
 if(!token)err('Anmeldung abgelaufen. Bitte die Seite neu laden.')
 const headers={requesttoken:token,'X-Requested-With':'XMLHttpRequest'}
 if(data){headers['Content-Type']='application/octet-stream';headers[etag?'If-Match':'If-None-Match']=etag||'*'}
 return fetch(url,{headers,method:data?'PUT':'GET',body:data,credentials:'same-origin',cache:'no-store',redirect:'error'})
}
async function read(name,expected){
 let r=await request(name)
 if(!r.ok)err(r.status===404?'Abgleich nicht gefunden oder unvollständig. In Android zuerst „Abgleich einrichten“ und den Ordner prüfen.':'Lesefehler HTTP '+r.status)
 const limit=name==='head.bin'?64:32*mb
 if(+r.headers.get('Content-Length')>limit)err('Datei zu groß.')
 const b=new Uint8Array(await r.arrayBuffer())
 if(b.length>limit||expected&&await hash(b)!==expected)err('Ungültige Datei oder Prüfsumme.')
 return [b,r.headers.get('ETag')]
}
async function pointer(){
 const [b,t]=await read('head.bin'),h=str(b)
 if(!hex.test(h)||!/^"[^"]+"$/.test(t))err('Ungültiger Stand oder fehlendes ETag.')
 return [h,t]
}
async function load(){
 if(demo){ready=true;render();return}
 if(!window.isSecureContext||!crypto.subtle)err('Bitte Nextcloud über HTTPS öffnen.')
 const [h,t]=await pointer(),seen=new Set(),next=Object.create(null)
 let id=h,total=0
 while(id){
  if(!hex.test(id)||seen.has(id)||seen.size>=20000)err('Ungültige oder zu lange Historie.')
  seen.add(id);status.textContent='Lese Stand '+seen.size+' …'
  const [b]=await read('r-'+id+'.bin',id)
  if((total+=b.length)>512*mb)err('Historie zu groß.')
  const f=JSON.parse(str(b))
  if(f.format!==1||typeof f.parent!=='string'||!f.changes||typeof f.changes!=='object')err('Unbekanntes Sync-Format.')
  for(const [k,v] of Object.entries(f.changes)){
   if(!/^[vf][a-z0-9-]{1,64}$/.test(k)||v!==null&&typeof v!=='string')err('Datensatz ungültig.')
   if(!(k in next))next[k]=v===null?null:JSON.parse(v)
  }
  id=f.parent
 }
 for(const k of Object.keys(next))if(next[k]===null)delete next[k]
 for(const [k,v] of Object.entries(next)){
  if(k[0]==='f'&&(!Object.hasOwn(next,v.vehicleId)||!/^v/.test(v.vehicleId)||!Number.isFinite(+dt(v.timestamp))))err('Tankung ohne Fahrzeug oder Datum.')
  if(k[0]==='v'&&typeof v.name!=='string')err('Fahrzeug fehlt.')
 }
 rows=next;head=h;tag=t;ready=true;checked=new Date().toLocaleTimeString('de-DE');render()
}
async function immutable(name,b,h){
 const res=await request(name,b)
 if(!res.ok&&res.status!==412)err('Upload fehlgeschlagen (HTTP '+res.status+').')
 await read(name,h)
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
  head=actual;tag=newTag;checked=new Date().toLocaleTimeString('de-DE')
 }
 rows[key]=obj;modal.close();render()
}
async function photo(h,node){
 try{
  if(!hex.test(h))err('Bildverweis ungültig')
  const b=demo?memory.get(h):(await read('m-'+h+'.bin',h))[0]
  if(!node.isConnected)return
  const url=URL.createObjectURL(new Blob([b],{type:'image/jpeg'}))
  urls.push(url);node.src=url
 }catch{node.alt='Bild nicht verfügbar'}
}
function cars(){return Object.entries(rows).filter(([k])=>k[0]==='v').sort((a,b)=>a[1].name.localeCompare(b[1].name,'de'))}
function fills(){return Object.entries(rows).filter(([k,f])=>k[0]==='f'&&!f.balanceOnly).sort((a,b)=>b[1].timestamp-a[1].timestamp)}
const option=(id,label,sel)=>'<option value="'+esc(id)+'" '+(id===sel?'selected':'')+'>'+esc(label)+'</option>'
const list=(id,opts,sel)=>'<select aria-label="'+id+'" name="'+id+'">'+opts.map(([k,t])=>option(k,t,sel)).join('')+'</select>'
const station=f=>+f.reserveMl<0?'Aus Kanister':f.stationName||(+f.reserveMl?'Kanisterkauf':'Tankstelle unbekannt')
const kpi=(title,val,c='')=>'<div class="box kpi"><small>'+title+'</small><strong class="value '+c+'">'+val+'</strong></div>'
function render(){
 urls.forEach(u=>URL.revokeObjectURL(u));urls=[]
 const names=['Tankbuch','Statistik','Fahrzeuge','Belege']
 $('.tabs').innerHTML=names.map((s,i)=>'<button data-tab="'+i+'" class="'+(i===tab?'on':'')+'">'+s+'</button>').join('')
 if(!ready){view.innerHTML='<div class="box">Richte in TankFuchs auf Android unter Synchronisation den Abgleich ein. Öffne anschließend hier den passenden Ordner.</div>';return}
 const fleet=cars(),entries=fills()
 if(!rows[car])car=''
 let html='<div class="row spread"><h1>'+names[tab]+'</h1><button class="cta" data-new="'+(tab===2||!fleet.some(([,v])=>!v.archived)?'v">+ Fahrzeug':'f">+ Tankung')+'</button></div>'
 if(tab===2){
  html+='<div class="grid">'+fleet.map(([k,v])=>'<div class="box">'+(v.photo?'<img alt="Fahrzeugfoto" class="photo" data-image="'+esc(v.photo)+'">':'')+'<h2>'+esc(v.name)+'</h2><small>'+esc(v.fuelType)+(v.archived?' · Archiv':'')+' · '+entries.filter(([,f])=>f.vehicleId===k).length+' Einträge</small><p class="space">'+esc(v.vehicleNote)+'</p><button data-edit="'+k+'">Bearbeiten</button></div>').join('')+'</div>'
 }else{
  const years=[...new Set(entries.map(([,f])=>day(f.timestamp).slice(0,4)))]
  if(!years.includes(year))year=''
  html+='<div class="row filters">'+list('Fahrzeug',[['','Alle Fahrzeuge'],...fleet.map(([k,v])=>[k,v.name+(v.archived?' · Archiv':'')])],car)+list('Zeitraum',[['','Alle Jahre'],...years.map(y=>[y,y])],year)+'<input type="search" placeholder="Tankstelle, Ort, Notiz …" aria-label="Suche" value="'+esc(term)+'"></div>'
  const items=entries.filter(([,f])=>(!car||car===f.vehicleId)&&day(f.timestamp).startsWith(year)&&(tab!==3||f.receipt)&&[station(f),f.stationCity,f.trip?.note].join(' ').toLowerCase().includes(term.toLowerCase()))
  let cents=0,ml=0,months=new Map()
  for(const [,f] of items){
   if(+f.reserveMl<0)continue
   const m=day(f.timestamp).slice(0,7)
   cents+=+f.totalCents;ml+=+f.litersMilli
   months.set(m,(months.get(m)||0)+ +f.totalCents)
  }
  html+='<div class="grid">'+kpi('Ausgaben',eur(cents),'accent')+kpi('Gekauft',num(ml/1000,3)+' l')+kpi('Ø Kaufpreis',ml?num(cents*10/ml,3)+' €/l':'–','ok')+'</div>'
  if(tab===1){
   const max=Math.max(1,...months.values())
   html+='<div class="box"><h2>Monatliche Ausgaben</h2><small>Monate mit Käufen · einschließlich Kanisterkäufen</small><div class="chart">'+[...months].reverse().map(([m,c])=>'<div class="bar"><small>'+eur(c)+'</small><div class="post" data-height="'+Math.max(1,Math.round(155*c/max))+'"></div>'+m.slice(5)+'/'+m.slice(2,4)+'</div>').join('')+'</div></div>'
   html+='<div class="box space"><h2>Kosten nach Fahrzeug</h2>'+fleet.filter(([k])=>!car||car===k).map(([k,v])=>{
    const cost=items.reduce((sum,[,f])=>sum+(f.vehicleId===k?+f.totalCents:0),0)
    return '<div class="space"><div class="row spread"><span>'+esc(v.name)+'</span><b>'+eur(cost)+'</b></div><meter min="0" max="'+Math.max(cents,1)+'" value="'+cost+'"></meter></div>'
   }).join('')+'</div>'
  }else{
   html+='<div class="box"><h2>'+(tab===3?'Mit Beleg':'Tankvorgänge')+' · '+items.length+'</h2>'+items.map(([k,f])=>'<button class="item" data-edit="'+k+'">'+icon+'<span>'+esc(station(f))+'<small>'+dt(f.timestamp).toLocaleDateString('de-DE')+' · '+esc(rows[f.vehicleId].name)+'</small></span><span class="extra">'+num(+f.odometerKm,0)+' km<small>'+esc(f.fuelType)+'</small></span><span class="right">'+eur(+f.totalCents)+'<small>'+(f.receipt?'▧ · ':'')+num(+f.litersMilli/1000,3)+' l</small></span></button>').join('')+'</div>'
  }
  if(!items.length)html+='<p class="space muted">Keine passenden Einträge.</p>'
 }
 if(!writable)html=html.replace(/<button class="cta" data-new=.*?<\/button>/,'').replaceAll('>Bearbeiten</button>','>Ansehen</button>')
 view.innerHTML=html
 view.querySelectorAll('[data-height]').forEach(x=>x.style.height=x.dataset.height+'px')
 view.querySelectorAll('[data-image]').forEach(x=>photo(x.dataset.image,x))
}
function field(name,title,v='',type='text',extra=''){
 return '<label>'+title+'<input name="'+name+'" type="'+type+'" value="'+esc(v)+'" '+extra+'></label>'
}
const yn=(name,title,v)=>'<label>'+title+list(name,[['0','Nein'],['1','Ja']],v?'1':'0')+'</label>'
function openDialog(title,body,save){
 $('dialog h2').textContent=title;$('#error').textContent=''
 form.innerHTML=body+'<button class="wide cta" type="submit">'+(save?'Speichern':'Öffnen')+'</button>'
 modal.style.setProperty('display','block','important')
 modal.showModal()
}
let submit
function edit(key){
 const isCar=key[0]==='v',old=rows[key],v=old||{},locked=old&&+v.reserveMl!==0
 const mediaKey=isCar?'photo':'receipt',pic=v[mediaKey]
 const defaultCar=car&&!rows[car]?.archived?car:cars().find(([,x])=>!x.archived)?.[0]
 let body=''
 if(isCar){
  body=field('name','Fahrzeugname',v.name,'text','required maxlength="100"')+field('fuel','Kraftstoff',v.fuelType||'Super E5','text','required maxlength="60"')+yn('offroad','Gelände',v.offroad)+yn('canister','Kanister',v.canister)+field('note','Notiz',v.vehicleNote,'text','maxlength="2000"')+yn('archived','Archiviert',v.archived)
 }else{
  body=(old?'<div class="wide">'+esc(rows[v.vehicleId].name)+' · '+esc(v.fuelType)+'</div>':'<label class="wide">Fahrzeug'+list('vehicle',cars().filter(([,x])=>!x.archived).map(([k,x])=>[k,x.name]),defaultCar)+'</label>')
  if(locked)body+='<div class="wide muted">Kanisterbuchung · '+num(v.litersMilli/1000,3)+' l · '+eur(+v.totalCents)+'<br>Menge und Bestandsdaten bitte am Handy ändern.</div>'
  else body+=field('date','Datum und Uhrzeit',day(v.timestamp||Date.now()),'datetime-local','required')+field('km','Kilometerstand',v.odometerKm,'number','min="0" max="99999999" required')+field('volume','Liter',old?v.litersMilli/1000:'','number','min="0.001" max="9999" step="0.001" required')+field('amount','Gesamtpreis (€)',old?v.totalCents/100:'','number','min="0.01" max="99999" step="0.01" required')+yn('full','Vollgetankt',v.fullTank)+yn('gap','Tanklücke davor',v.missingBefore)
  body+=field('station','Tankstelle',v.stationName,'text','maxlength="200"')+field('city','Ort',v.stationCity,'text','maxlength="150"')
 }
 if(pic)body+='<img class="wide receipt" alt="Bild" id="preview">'+yn('remove','Bild entfernen',false)
 body+='<label class="wide">'+(isCar?'Fahrzeugfoto':'Beleg')+' · JPG, PNG, WebP bis 10 MB<input type="file" name="file" accept="image/jpeg,image/png,image/webp"></label>'
 openDialog((isCar?'Fahrzeug':'Tankung')+(old?' bearbeiten':' hinzufügen'),body,true)
 if(!writable){
  form.querySelectorAll('input,select').forEach(el=>el.disabled=true)
  form.querySelector('[type=submit]').remove()
  form.querySelector('[type=file]').closest('label').remove()
  form.querySelector('[name=remove]')?.closest('label').remove()
  $('dialog h2').textContent=isCar?'Fahrzeug · Lesemodus':'Tankung · Lesemodus'
 }
 if(pic)photo(pic,$('#preview'))
 submit=async a=>{
  const id=old?key:key+crypto.randomUUID()
  let obj
  if(isCar){
   if(!a.name.trim()||!a.fuel.trim())err('Name und Kraftstoff fehlen.')
   obj={name:a.name.trim(),fuelType:a.fuel.trim(),photo:null,offroad:false,canister:false,startKm:null,startAt:null,capacityMl:null,warningMl:null,vehicleNote:null,archived:false,...v}
   Object.assign(obj,{name:a.name.trim(),fuelType:a.fuel.trim(),offroad:a.offroad==='1',canister:a.canister==='1',archived:a.archived==='1',vehicleNote:a.note.trim()||null})
  }else{
   obj=old?{...v}:{vehicleId:a.vehicle,timestamp:'',odometerKm:'',litersMilli:'',totalCents:'',balanceOnly:false,terrain:null,reserveMl:'0',fullTank:false,missingBefore:false,stationName:null,stationLatitude:null,stationLongitude:null,receipt:null,unitPriceMilli:null,fuelType:rows[a.vehicle].fuelType,stationStreet:null,stationPostalCode:null,stationCity:null,trip:null}
   if(!locked){
    const stamp=old&&day(v.timestamp)===a.date?v.timestamp:String(+new Date(a.date))
    if(!Number.isFinite(+stamp)||+stamp<0||+stamp>253402300799999)err('Datum prüfen.')
    const litersMilli=String(Math.round(+a.volume*1000)),totalCents=String(Math.round(+a.amount*100))
    if(litersMilli!==v.litersMilli||totalCents!==v.totalCents)obj.unitPriceMilli=String(Math.round(+totalCents*10000/+litersMilli))
    Object.assign(obj,{timestamp:stamp,odometerKm:String(+a.km),litersMilli,totalCents,fullTank:a.full==='1',missingBefore:a.gap==='1'})
   }
   obj.stationName=a.station.trim()||null;obj.stationCity=a.city.trim()||null
   if(old&&(obj.stationName!==v.stationName||obj.stationCity!==v.stationCity)){
    obj.stationLatitude=null;obj.stationLongitude=null
   }
  }
  let media
  if(a.remove==='1')obj[mediaKey]=null
  if(a.file.size){
   if(a.file.size>10*mb||!['image/jpeg','image/webp','image/png'].includes(a.file.type))err('Bitte ein Bild bis 10 MB wählen.')
   const bitmap=await createImageBitmap(a.file);bitmap.close()
   const b=new Uint8Array(await a.file.arrayBuffer()),h=await hash(b)
   obj[mediaKey]=h;media={b,h}
  }
  await write(id,obj,media)
 }
}
form.onsubmit=e=>{e.preventDefault();const a=Object.fromEntries(new FormData(form));run(()=>submit(a))}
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
 $('#lock').textContent=active?'Bearbeiten aktiv · Sperren':'Lesemodus · Bearbeiten aktivieren'
 $('#lock').classList.toggle('cta',active)
}
$('#lock').onclick=()=>{
 if(writable){mode(false);render();return}
 if(!ready){message('Zuerst den Synchronisationsordner laden.');return}
 if(confirm('Änderungen werden direkt in '+folder+' gespeichert und beim nächsten Abgleich auf verbundene Geräte übertragen. Bearbeiten für diesen Tab aktivieren?')){mode(true);render()}
}
$('#refresh').onclick=()=>run(load)
$('#settings').onclick=()=>{
 openDialog('Synchronisationsordner',field('folder','Pfad in deinen Dateien',folder,'text','required')+'<p class="wide muted">Den gleichen Ordner wie auf Android verwenden. '+(demo?'Die Demo verbindet sich nicht mit Nextcloud.':'Änderungen werden sofort in Nextcloud gespeichert. Das Handy übernimmt sie beim nächsten Abgleich.')+'</p>',false)
 submit=async a=>{
  if(!demo){
   path(a.folder)
   mode(false)
   const prev=folder;folder=a.folder.trim()
   try{await load()}catch(e){folder=prev;throw e}
   try{localStorage.setItem('tf9:'+dav,folder)}catch{}
  }
  modal.close()
 }
}
root.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b||busy)return
 if(b.dataset.tab){tab=+b.dataset.tab;render()}
 if(b.dataset.new||b.dataset.edit)edit(b.dataset.new||b.dataset.edit)
})
view.onchange=e=>{if(e.target.name==='Fahrzeug')car=e.target.value;else if(e.target.name==='Zeitraum')year=e.target.value;else return;render()}
view.oninput=e=>{
 if(e.target.type!=='search')return
 term=e.target.value;const pos=e.target.selectionStart;render()
 const input=$('[type=search]');input.focus();input.setSelectionRange(pos,pos)
}
if(demo){
 const vehicle=(name,fuelType,offroad)=>({name,fuelType,photo:null,offroad,canister:offroad,startKm:null,startAt:null,capacityMl:null,warningMl:null,vehicleNote:null,archived:false})
 rows.v1=vehicle('Cfmoto Cforce 1000 Pro','Super E5',true)
 rows.v2=vehicle('Opel Insignia','Diesel',false)
 for(let i=0;i<24;i++){
  const vehicleId=i%2?'v2':'v1'
  rows['f'+(i+1)]={vehicleId,timestamp:String(+new Date(2026,11-Math.floor(i/2),22-i%2*10,14)),odometerKm:String(i%2?103400-i*284:13000-i*93),litersMilli:String((i%2?52000:16000)+i*111),totalCents:String((i%2?8820:3100)+i*35),reserveMl:'0',fullTank:true,stationName:['HEM Tankstelle','City Tank Lars Berkholz','Aral Tankstelle','Shell'][i%4],fuelType:rows[vehicleId].fuelType}
 }
}else try{folder=localStorage.getItem('tf9:'+dav)||folder}catch{}
render();await run(load)
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start()
})()
