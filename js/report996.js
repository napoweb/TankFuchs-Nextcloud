// Print-only report renderer. No remote resources, no database writes.
function reportEscape996(value){return String(value??'–').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')}
function reportNumber996(value,digits=2){return value==null||!Number.isFinite(value)?'–':value.toLocaleString('de-DE',{minimumFractionDigits:digits,maximumFractionDigits:digits})}
function reportTable996(headers,rows,total=null,title=''){
 const e=reportEscape996,cells=(r,tag)=>r.map(v=>'<'+tag+'>'+e(v)+'</'+tag+'>').join('')
 const label=title?'<h3>'+e(title)+'</h3>':''
 const body=rows.length?'<table><thead><tr>'+headers.map(v=>'<th scope="col">'+e(v)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+cells(r,'td')+'</tr>').join('')+'</tbody>'+(total?'<tfoot><tr>'+cells(total,'td')+'</tr></tfoot>':'')+'</table>':'<p class="muted">Keine auswertbaren Daten.</p>'
 return rows.length<=7?'<section class="keep">'+label+body+'</section>':label+body
}
function reportChart996(title,points,unit,{multipleColors=false}={}){
 const e=reportEscape996,n=reportNumber996
 const valid=points.filter(([,v])=>Number.isFinite(v)&&v>=0)
 if(!valid.length)return '<h3>'+e(title)+'</h3><p class="muted">Keine auswertbaren Werte.</p>'
 const max=Math.max(0,...valid.map(([,v])=>v))
 const raw=max>0?max/4:0.25,base=10**Math.floor(Math.log10(raw))
 const step=([1,1.25,1.5,2,2.5,3,4,5,6,7.5,8,10].find(v=>v*base>=raw)||10)*base,top=step*4
 const precision=unit==='€/l'?3:unit==='km'?1:2
 const axisPrecision=[0,1,2,3,4,5].find(d=>Math.abs(step-Number(step.toFixed(d)))<1e-8)??5
 const palette=['#bd5a25','#267894','#538247','#8058a0','#ac7a20','#9f4f64']
 let html=''
 // Balance pages so nine intervals do not leave a single detached bar.
 const size=Math.ceil(points.length/Math.ceil(points.length/8))
 for(let i=0;i<points.length;i+=size){
  const chunk=points.slice(i,i+size)
  html+='<section class="keep"><h3>'+e(title)+(i?' · Fortsetzung':'')+'</h3>'
  const ticks=Array.from({length:5},(_,j)=>'<span>'+e(n(j*step,axisPrecision))+'</span>').join('')
  html+='<figure class="reportChart" aria-label="'+e(title)+'"><div class="chartAxis"><span></span><div>'+ticks+'</div><span class="chartUnit">'+e(unit)+'</span></div>'+
   chunk.map(([label,value,series],j)=>{
    const known=Number.isFinite(value)&&value>=0,percent=known?Math.min(100,Math.max(0,value/top*100)):0,color=palette[series??(multipleColors?(i+j)%palette.length:0)]
    return '<div class="chartRow"><span class="chartLabel">'+e(label)+'</span><div class="chartTrack">'+(known?'<i style="width:'+percent+'%;background:'+color+'"></i>':'')+'</div><b class="chartValue">'+e(n(known?value:null,precision))+'</b></div>'
   }).join('')+'</figure></section>'
 }
 return html
}
function reportPhotoData997(value){return typeof value==='string'&&/^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(value)?value:null}
function reportVehicleHeader997(name,fuel,photo,photoData=null){
 const e=reportEscape996
 return '<div class="vehicleHeading">'+(typeof photo==='string'&&/^[a-f0-9]{64}$/.test(photo)?'<img alt="" data-report-photo="'+e(photo)+'"'+(reportPhotoData997(photoData)?' src="'+e(photoData)+'"':' hidden')+'>':'')+'<div><h2>'+e(name)+'</h2><p class="meta">'+e(fuel||'')+'</p></div></div>'
}
function reportDate997(value,fallback){
 return /^\d{4}-\d{2}-\d{2}$/.test(value)?value.slice(8,10)+'.'+value.slice(5,7)+'.'+value.slice(0,4):fallback
}
function reportDocument996({platform="Nextcloud",version,logo,created,period,vehicles,sections}){
 const e=reportEscape996
 // Only a URL explicitly validated by the caller is allowed here. The screen
 // preview is A4-width; the browser handles actual paper pagination.
 return '<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>TankFuchs – Fahrzeugbericht</title><style>'+
 '@page{size:A4;margin:15mm 13mm 18mm;@bottom-center{content:"Seite " counter(page) " / " counter(pages);font:9pt system-ui;color:#5a6870}}'+
 '*{box-sizing:border-box}html{background:#e5e9ec}body{font:10.5pt/1.45 system-ui,Arial,sans-serif;color:#172c39;margin:0}'+
 '.paper{width:210mm;max-width:100%;margin:16px auto 36px;background:white;padding:15mm 13mm 18mm;min-height:297mm;box-shadow:0 4px 24px #172c3922}'+
 'header{display:flex;align-items:center;gap:12px;border-bottom:3px solid #bd5a25;padding:0 0 12px;margin-bottom:16px}header img{width:76px;height:76px;object-fit:contain;flex:none}header h1{font:italic 900 24pt/1.12 system-ui,Arial,sans-serif;letter-spacing:-.04em;color:#202831;margin:0 0 2px}header h1 span{color:#e46609}header .meta{margin:2px 0 0}'+
 'h2{font-size:15pt;border-bottom:1px solid #aeb8bf;padding-bottom:5px;margin:17px 0 9px}h3{font-size:11.5pt;margin:16px 0 6px}h2,h3,.vehicleHeading{break-after:avoid;page-break-after:avoid}p{margin:6px 0;overflow-wrap:anywhere}.meta,.muted{color:#52616a;font-size:9pt}'+
 '.summary{border:1px solid #d5dfe3;border-left:3px solid #bd5a25;border-radius:4px;padding:8px 11px;margin:12px 0;break-inside:avoid}.summary p{margin:3px 0}'+
 '.vehicleHeading{display:flex;align-items:center;gap:14px;border-bottom:1px solid #aeb8bf;padding:6px 0;margin-top:18px;break-inside:avoid}.vehicleHeading img{width:120px;height:68px;object-fit:contain;flex:none}.vehicleHeading h2{border:0;padding:0;margin:0;overflow-wrap:anywhere}.vehicleHeading p{margin:3px 0}.vehicleHeading>div{min-width:0}'+
 '.kpis{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;margin:10px 0;break-inside:avoid}.kpis div{border:1px solid #d6dfe3;border-top:2px solid #bd5a25;border-radius:6px;padding:8px;break-inside:avoid;background:#f8fafb}.kpis small{display:block;color:#52616a;font-size:8.5pt}.kpis b{display:block;font-size:13pt;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}'+
 'table{width:100%;border-collapse:collapse;table-layout:auto;margin:8px 0;font-size:9pt}thead{display:table-header-group}tfoot{display:table-row-group;background:#f5ece6;font-weight:700}tfoot td{border-top:2px solid #bd5a25}th{text-align:left;background:#e8edf0;font-weight:600}th,td{padding:5px 6px;border-bottom:1px solid #d5dfe3;overflow-wrap:anywhere}tr,figure{break-inside:avoid;page-break-inside:avoid}'+
 'figure{margin:6px 0 12px;padding:9px 10px 8px;border:1px solid #d6dfe3;border-radius:6px;font-size:9pt}.chartAxis,.chartRow{display:grid;grid-template-columns:minmax(0,30%) minmax(0,1fr) minmax(0,19%);align-items:center;gap:7px}.chartAxis{font-size:8pt;color:#52616a;margin-bottom:5px}.chartAxis>div{display:flex;justify-content:space-between;font-variant-numeric:tabular-nums}.chartUnit,.chartValue{text-align:right;font-variant-numeric:tabular-nums}.chartRow{min-height:25px;padding:3px 0}.chartLabel{overflow-wrap:anywhere;line-height:1.2}.chartTrack{height:14px;border-left:1px solid #71808b;border-right:1px solid #d9e1e4;background:repeating-linear-gradient(to right,#dfe6e9 0,#dfe6e9 1px,transparent 1px,transparent 25%);overflow:hidden}.chartTrack i{display:block;height:100%;border-radius:0 3px 3px 0}'+
 '.keep,thead,thead+tbody>tr:first-child{break-inside:avoid;page-break-inside:avoid}thead{break-after:avoid;page-break-after:avoid}tbody tr:first-child{break-before:avoid;page-break-before:avoid}.annual .kpis{grid-template-columns:repeat(4,minmax(0,1fr))}.profiles{display:flex;align-items:center;gap:16px}.profiles svg{flex:none}.profiles table{flex:1}.profiles td:not(:first-child),.profiles th:not(:first-child){text-align:right}td{font-variant-numeric:tabular-nums}th:first-child,td:first-child{max-width:76mm}'+
 '@media screen and (max-width:640px){.profiles{display:block}.annual .kpis{grid-template-columns:repeat(2,minmax(0,1fr))}}@media print{.vehicleStart{page-break-before:always;break-before:page}.kpis div{padding:5px}.vehicleHeading{margin-top:0}figure{padding:6px}.chartRow{min-height:21px;padding:1px 0}h3{margin:10px 0 4px}th,td{padding:4px}footer{break-before:avoid}.vehicleStart .vehicleHeading{padding-top:0}.keep>h3:first-child{margin-top:0}.keep{margin:9px 0}.keep .keep{margin:0}}'+
 'footer{margin-top:20px;padding-top:8px;border-top:1px solid #b5c0c6;color:#52616a;font-size:9pt;break-inside:avoid}.printbar{position:sticky;top:0;z-index:2;display:flex;justify-content:center;align-items:center;gap:12px;padding:12px;background:#172c39;color:white;box-shadow:0 2px 6px #0002}.printbar button{font:600 10pt system-ui;background:#ffab69;color:#362012;border:0;border-radius:8px;padding:9px 16px;cursor:pointer}.printbar button:disabled{opacity:.55;cursor:wait}.printbar small{font-size:9pt}'+
 '@media screen and (max-width:640px){.paper{padding:18px 12px;margin:0 auto 15px;min-height:0}.kpis{grid-template-columns:repeat(2,minmax(0,1fr))}th,td{padding:4px 2px;font-size:8pt}.chartAxis,.chartRow{grid-template-columns:minmax(0,31%) minmax(0,1fr) minmax(0,21%);gap:4px}.chartAxis{font-size:7pt}.chartAxis>div span:nth-child(even){visibility:hidden}.printbar{flex-wrap:wrap}.vehicleHeading img{width:85px;height:54px}}'+
 '@media print{html,body{background:white!important}.paper{width:auto;max-width:none;min-height:0;margin:0;padding:0;box-shadow:none}.printbar{display:none!important}body{-webkit-print-color-adjust:exact;print-color-adjust:exact}}'+
 '</style></head><body><article class="paper"><header>'+(logo?'<img alt="TankFuchs Logo" src="'+e(logo)+'">':'')+'<div><h1>Tank<span>Fuchs</span></h1><b>Fahrzeug- und Kraftstoffbericht</b><p class="meta">'+e(platform)+' '+e(version)+' · Erstellt '+e(created)+'</p></div></header>'+
 '<div class="summary"><p><b>Zeitraum:</b> '+e(period)+'</p><p><b>Fahrzeuge:</b> '+vehicles.map(e).join(' · ')+'</p></div>'+
 '<p class="muted">Käufe nach Kaufdatum. Erfasst sind gefahrene Kilometer zwischen Einträgen. Für den Verbrauch zählen nur vollständige Volltankintervalle, zugeordnet nach Enddatum. Kanisterentnahmen zählen nicht als Kauf. Strich = keine verlässliche Angabe.</p>'+
 '<main>'+sections.join('')+'</main><footer>Erstellt mit TankFuchs '+e(platform)+' '+e(version)+' · '+e(created)+'</footer></article></body></html>'
}

// Shared offline report engine: this exact file is bundled into Android.
const reportCalc998=(()=>{
 const day=x=>{const d=new Date(+x);return new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,16)}
 const date960=f=>day(f.timestamp).slice(0,10)
 const key960=(id,f,span)=>date960(f).slice(0,7)
 const quadTerrain975={EASY:'Leicht',MEDIUM:'Mittel',HARD:'Schwer',EXTREME:'Extrem'}
 const own975=(obj,key)=>Object.prototype.hasOwnProperty.call(obj,key)?obj[key]:null
 const text970=x=>String(x??'').trim()
// Distance-based usage, never infer an unknown percentage or runtime.
function eligibleOffroad987(fleet){return fleet.filter(([,v])=>v.offroad===true)}
function optionalInt987(v,min,max){return typeof v==='string'&&/^\d+$/.test(v)&&Number.isSafeInteger(+v)&&+v>=min&&+v<=max?+v:null}
const profileTypes991={ROAD:'Straße',EASY:'Gelände · Leicht',MEDIUM:'Gelände · Mittel',HARD:'Gelände · Schwer',EXTREME:'Gelände · Extrem',UNSPECIFIED:'Gelände · offen'}
const profileColors991={ROAD:'#75aee5',EASY:'#69bd90',MEDIUM:'#d9c268',HARD:'#efa45b',EXTREME:'#f18c86',UNSPECIFIED:'#8cbda6'}
function profile991(left,right,p){
 if(!Object.prototype.hasOwnProperty.call(profileTypes991,left)||!Object.prototype.hasOwnProperty.call(profileTypes991,right)||left===right||!Number.isInteger(p)||p<0||p>100)return null
 const parts=[[left,100-p],[right,p]].filter(([,n])=>n>0),terrain=parts.filter(([k])=>k!=='ROAD'),offroad=terrain.reduce((s,[,n])=>s+n,0)
 return {left,right,p,parts,offroad,terrain:terrain.length===1&&terrain[0][0]!=='UNSPECIFIED'?terrain[0][0]:null,encoded:left+'|'+right+'|'+p}
}
function parseProfile991(raw){
 if(typeof raw!=='string')return null
 const a=raw.split('|');if(a.length!==3||!/^\d+$/.test(a[2]))return null
 const p=profile991(a[0],a[1],+a[2]);return p?.encoded===raw?p:null
}
function rowProfile991(f){
 return parseProfile991(f.driveProfile877)||profile991('ROAD',Object.prototype.hasOwnProperty.call(profileTypes991,f.terrain)&&f.terrain!=='ROAD'?f.terrain:'UNSPECIFIED',optionalInt987(f.offroadPercent,0,100))
}
function validProfile991(f){
 if(f.driveProfile877==null)return true
 const p=parseProfile991(f.driveProfile877)
 return !!p&&!f.balanceOnly&&!(+f.reserveMl>0&&+f.reserveMl===+f.litersMilli)&&p.offroad===optionalInt987(f.offroadPercent,0,100)&&p.terrain===(f.terrain??null)
}
function selectableProfile992(p){return !!p&&p.left!=='UNSPECIFIED'&&p.right!=='UNSPECIFIED'}
function lastProfile991(entries,vid,vehicle){
 if(!vehicle?.offroad)return null
 return entries.filter(([,f])=>f.vehicleId===vid&&!f.balanceOnly&&!(+f.reserveMl>0&&+f.reserveMl===+f.litersMilli))
  .sort((a,b)=>+b[1].timestamp-+a[1].timestamp||b[0].localeCompare(a[0])).map(([,f])=>rowProfile991(f)).find(selectableProfile992)||null
}
function cycleProfile991(value,other,step){
 const a=Object.keys(profileTypes991).filter(k=>k!=='UNSPECIFIED'&&k!==other),index=a.indexOf(value)
 if(index<0)return step>=0?a[0]:a[a.length-1]
 return a[(index+step+a.length)%a.length]
}
function usage987(fleet,entries,from,to,vehicle,date){
 const known={road:0,terrain:0,unknown:0,profileKm:{},minutes:0,hmin:0,hml:0,hcount:0,cmin:0,cents:0,intervalCost:0,intervalCostKm:0,intervalCostCount:0,buckets:Array.from({length:5},()=>({km:0,ml:0,count:0}))}
 const inside=f=>(!from||date(f)>=from)&&(!to||date(f)<=to)
 const share=(c,m,t)=>Number((2n*BigInt(c)*BigInt(m)+BigInt(t))/(2n*BigInt(t)))
 for(const [vid] of eligibleOffroad987(fleet).filter(([id])=>!vehicle||id===vehicle)){
  const all=entries.filter(([,f])=>f.vehicleId===vid).sort((a,b)=>+a[1].timestamp-+b[1].timestamp||a[0].localeCompare(b[0]))
  const physical=[],stock=new Map()
  for(const [id,f] of all){
   const l=+f.litersMilli,r=Number(f.reserveMl||0),c=+f.totalCents
   const raw=String(f.fuelType||'').trim().toLowerCase(),alias=raw.replace(/ /g,'')
   const fuel=({superplus:'super plus (98)','superplus(98)':'super plus (98)',superplus98:'super plus (98)',super98:'super plus (98)',supere5:'super e5',e5:'super e5',supere10:'super e10',e10:'super e10',diesel:'diesel',dieselsb:'diesel'})[alias]||raw
   const s=stock.get(fuel)||{ml:0,c:0,bad:false}
   let cost=Number.isSafeInteger(c)&&c>=0?c:null
   if(r!==0){
    if(!Number.isSafeInteger(l)||l<=0||!Number.isSafeInteger(r)||Math.abs(r)>l||cost===null||s.bad){s.bad=true;cost=null}
    else if(r>0){const part=share(c,r,l);s.ml+=r;s.c+=part;cost=c-part}
    else if(s.ml>=-r){const remain=share(s.c,s.ml+r,s.ml);cost=s.c-remain;s.c=remain;s.ml+=r}
    else{s.bad=true;cost=null}
    stock.set(fuel,s)
   }
   if(!f.balanceOnly&&!(r>0&&r===l))physical.push({id,f,q:l-Math.max(0,r),cost})
  }
  let prev=null,anchor=null,legs=[],ml=0,cost=0
  const reset=(n=null)=>{anchor=n;legs=[];ml=0;cost=0}
  for(let i=0;i<physical.length;i++){
   const {f,q,cost:fc}=physical[i],t=+f.timestamp,n=+f.odometerKm
   if(!Number.isFinite(t)||f.odometerKm==null||f.odometerKm===''||!Number.isSafeInteger(n)||n<0||!Number.isSafeInteger(q)||q<=0||[physical[i-1],physical[i+1]].some(a=>a&&+a.f.timestamp===t)){prev=null;reset();continue}
   const good=prev!==null&&!f.missingBefore&&n>=prev&&n-prev<=2000
   if(!good)reset()
   const p=optionalInt987(f.offroadPercent,0,100),m=optionalInt987(f.engineMinutes,1,600000),km=good?n-prev:0
   if(good&&inside(f)){if(p===null)known.unknown+=km;else{known.terrain+=km*p/100;known.road+=km*(100-p)/100}const split=rowProfile991(f);if(split)for(const [k,n] of split.parts)known.profileKm[k]=(known.profileKm[k]||0)+km*n/100;known.minutes+=m||0}
   prev=n
   if(anchor===null){if(f.fullTank)reset(n);continue}
   legs.push({km,p,m});ml+=q;cost=cost===null||fc===null?null:cost+fc
   if(!f.fullTank||n<=anchor)continue
   if(inside(f)){
    const distance=n-anchor
    if(cost!==null){known.intervalCost+=cost;known.intervalCostKm+=distance;known.intervalCostCount++}
    if(legs.every(l=>l.m!==null)){const min=legs.reduce((s,l)=>s+l.m,0);known.hmin+=min;known.hml+=ml;known.hcount++;if(cost!==null){known.cmin+=min;known.cents+=cost}}
    if(legs.every(l=>!l.km||l.p!==null)){
     const pct=legs.reduce((s,l)=>s+l.km*(l.p||0),0)/distance
     const b=known.buckets[pct===0?0:pct<=25?1:pct<=75?2:pct<100?3:4];b.km+=distance;b.ml+=ml;b.count++
    }
   }
   reset(n)
  }
 }
 return known
}

function terrainProfile991(f){
 const p=parseProfile991(f.driveProfile877)
 if(!p)return null
 const types=p.parts.map(([k])=>k).filter(k=>k!=='ROAD')
 if(types.includes('UNSPECIFIED'))return null
 return types.length>1?'Gemischt':types.length===1?quadTerrain975[types[0]]:null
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

function fuel975(raw){
 const s=text970(raw),key=s.toLowerCase().replace(/\s/g,'')
 return own975({superplus:'Super Plus (98)','superplus(98)':'Super Plus (98)',superplus98:'Super Plus (98)',super98:'Super Plus (98)',supere5:'Super E5',e5:'Super E5',supere10:'Super E10',e10:'Super E10',diesel:'Diesel',dieselsb:'Diesel'},key)||s||'Ohne Kraftstoffangabe'
}
function canisters975(allEntries,vid,from,to){
 const by=new Map()
 const records=allEntries.filter(([id,f])=>f.vehicleId===vid&&Number(f.reserveMl)!==0).sort((a,b)=>+a[1].timestamp-+b[1].timestamp||a[0].localeCompare(b[0]))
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

return {analyze960,row960,empty960,usage987,date960,canisters975,profileTypes991,profileColors991}
})()

function month816(key){
 const [year,m]=key.split('-')
 return ['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'][Number(m)-1]+' '+year
}
function cards816(items){
 const e=reportEscape996
 return '<div class="kpis">'+items.map(([k,v])=>'<div><small>'+e(k)+'</small><b>'+e(v)+'</b></div>').join('')+'</div>'
}
function terrain816(u,charts,types,colors){
 const n=reportNumber996,known=u.road+u.terrain,total=known+u.unknown
 const segments=Object.keys(types).map(k=>[types[k],u.profileKm[k]||0,colors[k]])
 segments.push(['Ohne Angabe',u.unknown,'#9aa7ad'])
 const active=segments.filter(([,km])=>km>0)
 let offset=0
 const arcs=active.map(([,km,color])=>{
  const share=km/total*100
  const path='<circle cx="60" cy="60" r="48" stroke="'+color+'" pathLength="100" stroke-dasharray="'+share+' 100" stroke-dashoffset="'+(-offset)+'"/>'
  offset+=share
  return path
 }).join('')
 const ring=charts&&total?'<svg role="img" aria-label="Streckenanteile" viewBox="0 0 120 120" width="160" height="160"><g fill="none" stroke-width="18" transform="rotate(-90 60 60)">'+arcs+'</g><text x="60" y="59" font-size="12" font-weight="bold" text-anchor="middle">'+n(total,0)+'</text><text x="60" y="74" font-size="10" text-anchor="middle">km</text></svg>':''
 const rows=active.map(([label,km,color])=>'<tr><td><span style="color:'+color+'">●</span> '+reportEscape996(label)+'</td><td>'+n(km,1)+'</td><td>'+n(km/total*100,1)+' %</td></tr>').join('')
 const legend=total?'<div class="profiles">'+ring+'<table><thead><tr><th>Fahrprofil</th><th>km</th><th>Anteil gesamt</th></tr></thead><tbody>'+rows+'</tbody></table></div>':'<p>Keine Streckenangaben.</p>'
 const note=known?'<p>Gelände: <b>'+n(u.terrain,1)+' km</b> · '+n(100*u.terrain/known,1)+' % der Strecke mit Fahrprofil ('+n(known,1)+' km).</p>':''
 return '<section class="keep"><h3>Fahrprofil Offroad</h3>'+legend+note+
 cards816([['Erfasste Motorlaufzeit',u.minutes?n(u.minutes/60,1)+' h':'–'],['Ø Verbrauch pro Stunde',u.hmin?n(u.hml*60/u.hmin/1000)+' l/h':'–'],['Ø Kosten pro Stunde',u.cmin?n(u.cents*60/u.cmin/100)+' €/h':'–']])+
 '<p class="muted">Vollständige Intervalle mit Laufzeit: '+u.hcount+' · Grundlage für Verbrauch: '+n(u.hmin/60,1)+' h · für Kosten: '+n(u.cmin/60,1)+' h.</p></section>'
}
function annualReport813(fleet,entries,from,to,current,charts,entriesForCosts){
 const {usage987}=reportCalc998
 const {analyze960,row960,date960}=reportCalc998
 const today=date960({timestamp:Date.now()})
 if(!/^\d{4}-01-01$/.test(from)||!(to===from.slice(0,4)+'-12-31'||to===today))return {html:"",comparison:false}
 const y=Number(from.slice(0,4)),priorStart=(y-1)+'-01-01'
 const priorEnd=(y-1)+(to.endsWith('-02-29')?'-02-28':to.slice(4))
 const previous=analyze960(fleet,entries,priorStart,priorEnd,'','month')
 const logs=fleet.flatMap(([,v])=>v.service812?JSON.parse(v.service812).entries.filter(e=>e.kind==='log'):[])
 function costs(start,end){
  const rows=logs.filter(e=>e.date>=start&&e.date<=end)
  return rows.length&&rows.every(e=>e.cost!=null)?rows.reduce((s,e)=>s+e.cost,0)/100:null
 }
 const n=reportNumber996,t=reportTable996
 const metric=(name,a,b,d=2)=>[name,n(a,d),n(b,d),a==null||!b?'–':(a>b?'+':'')+n((a-b)/b*100,1)+' %']
 const a=row960('',current.total),b=row960('',previous.total)
 const annualCosts=costs(from,to),lastCosts=costs(priorStart,priorEnd)
 const rows=[metric('Kraftstoff (€)',a[1],b[1]),metric('Wartung (€)',annualCosts,lastCosts),
 metric('Erfasste Strecke (km)',current.total.drivenCount?current.total.driven:null,previous.total.drivenCount?previous.total.driven:null,0),
 metric('Ø Verbrauch (l/100 km)',a[2],b[2]),metric('Gekauft (l)',a[4],b[4],1)]
 const months=[...current.periods].filter(([,g])=>g.b&&!g.invalidPurchase).sort((a,b)=>a[1].c-b[1].c)
 const hasPrior=[...previous.periods.values()].some(g=>g.b&&!g.invalidPurchase)
 const compare=hasPrior||previous.total.n>0||lastCosts!=null||previous.total.drivenCount>0
 const showYearChart=charts&&hasPrior&&months.length>0
 let html='<h2>Jahresrückblick '+y+'</h2>'
 if(compare){
  html+='<p class="muted">Vergleich bis '+reportDate997(to,to)+' mit dem Vorjahreszeitraum bis '+reportDate997(priorEnd,priorEnd)+'.</p>'+t(['Kennzahl',String(y),String(y-1),'Änderung'],rows)
 }else{
  const value=(v,d,s)=>v==null?'–':n(v,d)+' '+s
  html+='<div class="annual">'+cards816([['Kraftstoffkosten',value(a[1],2,'€')],['Erfasste Strecke',value(current.total.drivenCount?current.total.driven:null,0,'km')],['Ø Verbrauch',value(a[2],2,'l/100 km')],['Gekauft',value(a[4],1,'l')]])+'</div>'
  if(annualCosts!=null)html+='<p>Wartungskosten: '+n(annualCosts)+' €</p>'
  else if(logs.some(e=>e.date>=from&&e.date<=to))html+='<p>Wartungskosten: – (unvollständig)</p>'
 }
 const runtime=usage987(fleet.map(([id,v])=>[id,{...v,offroad:true}]),entriesForCosts,from,to,'',date960)
 const costKm=current.total.n&&runtime.intervalCostCount===current.total.n&&runtime.intervalCostKm===current.total.km?runtime.intervalCost/current.total.km/100:null
 const extras=[]
 if(months.length&&a[1]!=null)extras.push('Ø '+n(a[1]/months.length)+' € je Monat mit Käufen')
 if(costKm!=null)extras.push(n(costKm,3)+' €/km (Volltankintervalle)')
 if(a[6]!=null)extras.push('Kraftstoffkäufe inkl. Kanister: '+a[6])
 if(extras.length)html+='<p>'+extras.join(' · ')+'</p>'
 if(months.length>1&&a[1]!=null&&months[0][1].c!==months[months.length-1][1].c){
  const show=([key,g])=>month816(key)+' ('+n(g.c/100)+' €)'
  html+='<p class="muted">Monate mit Käufen · Niedrigste Ausgaben: '+show(months[0])+' · Höchste: '+show(months[months.length-1])+'</p>'
 }
 const names=new Map(fleet.map(([id,v])=>[id,v.name]))
 const buys=entries.map(([,f])=>f).filter(f=>names.has(f.vehicleId)&&!f.balanceOnly&&+f.reserveMl>=0&&+f.reserveMl!==+f.litersMilli&&+f.litersMilli>0&&+f.totalCents>0&&date960(f)>=from&&date960(f)<=to)
 const rate=f=>+f.totalCents*10/+f.litersMilli
 buys.sort((a,b)=>rate(a)-rate(b)||+a.timestamp-+b.timestamp)
 if(buys.length)html+=t(['Tankung nach Literpreis','Datum','Fahrzeug','Tankstelle','€/l'],[buys[0],buys[buys.length-1]].map((f,i)=>[i?'Teuerste':'Günstigste',reportDate997(date960(f),''),names.get(f.vehicleId),f.stationName||'–',n(rate(f),3)]))
 if(showYearChart){
  const points=[]
  for(let m=1;m<=Number(to.slice(5,7));m++){
   const mm=String(m).padStart(2,'0')
   for(const [year,result] of [[y-1,previous],[y,current]]){
    const g=result.periods.get(year+'-'+mm)
    if(g&&g.b&&!g.invalidPurchase)points.push([month816(year+'-'+mm),g.c/100,year===y?0:1])
   }
  }
  html+=reportChart996('Kraftstoffkosten nach Monat im Jahresvergleich',points,'€',{multipleColors:true})
 }
 return {html,comparison:showYearChart}
}

function reportBuild998({fleet,allEntries,from='',to='',charts=true,details=true,special=true,photos=true,records=false,hideAddresses=false,photoData={},platform='Nextcloud',version,logo='',created}){
 const {analyze960,row960,empty960,usage987,date960,canisters975,profileTypes991,profileColors991}=reportCalc998
 const chosen=fleet.slice().sort((a,b)=>a[1].name.localeCompare(b[1].name,'de')||a[0].localeCompare(b[0]))
 const entries=allEntries.filter(([,f])=>!f.balanceOnly).map(([id,f])=>hideAddresses?[id,{...f,stationStreet:null,stationPostalCode:null,stationCity:null}]:[id,f])
 if(!chosen.length||from&&to&&from>to)throw Error('Ungültiger Berichtszeitraum oder Fahrzeugauswahl')
   const n=reportNumber996,t=reportTable996,chart=reportChart996,heading=s=>'<h3>'+reportEscape996(s)+'</h3>',esc=reportEscape996
   const sections=[]
   const selectedResult=analyze960(chosen,entries,from,to,'','month')
   const annual=annualReport813(chosen,entries,from,to,selectedResult,charts,allEntries)
   if(annual.html)sections.push(annual.html)
   const statRow=(name,x)=>{const a=row960(name,x);return [name,n(a[1]),n(a[2]),n(a[3],3),n(a[4],1),n(a[5],0),n(a[7],0)]}
   const statHead=['Fahrzeug','Kraftstoff €','Ø l/100 km','Ø €/l','Gekauft l','Ausgewertet km','Intervalle']
   if(chosen.length>1){
    sections.push('<h2>Fahrzeugvergleich</h2>'+t(statHead,chosen.map(([id,v])=>statRow(v.name,selectedResult.vehicles.get(id)||empty960())),statRow('Gesamt',selectedResult.total)))
    if(charts)sections.push(chart('Ausgaben nach Fahrzeug',chosen.map(([id,v])=>[v.name,row960('',selectedResult.vehicles.get(id)||empty960())[1]]),'€',{multipleColors:true}))
   }
   for(const [id,v] of chosen){
    const r=analyze960([[id,v]],entries,from,to,id,'month'),x=r.total,a=row960('',x)
    const u=usage987([[id,{...v,offroad:true}]],allEntries,from,to,id,date960)
    const intervalCost=x.n&&u.intervalCostCount===x.n&&u.intervalCostKm===x.km?u.intervalCost/x.km:null
    // Screen very large spikes only. Raw intervals remain in every metric.
    const rates=r.quadIntervals.map(i=>i.ml/i.km/10).sort((a,b)=>a-b)
    const threshold=rates.length<3?100:Math.min(250,Math.max(100,5*rates[Math.floor((rates.length-1)/2)]))
    const regular=[],spikes=[]
    for(const i of r.quadIntervals){
     const rate=i.ml/i.km/10,label=reportDate997(i.to,i.to)
     if(rate>threshold){
      spikes.push([label,n(i.km,0),n(i.ml/1000,2),n(rate)])
      r.issues.push({date:i.to,reason:'Auffälliger Verbrauch: '+n(rate)+' l/100 km auf '+n(i.km,0)+' km. Kilometerstand und Menge prüfen.'})
     }else regular.push([label,rate])
    }
    const fuelGroup=s=>/diesel/i.test(s)?'D':/^(super|benzin|e5|e10|normal)/i.test(s)?'B':''
    const expected=fuelGroup(v.fuelType||'')
    if(expected)for(const [,f] of entries){
     if(f.vehicleId!==id||+f.reserveMl===+f.litersMilli||!fuelGroup(f.fuelType||'')||fuelGroup(f.fuelType)===expected)continue
     const date=date960(f)
     if((!from||date>=from)&&(!to||date<=to))r.issues.push({date,reason:'Kraftstoff prüfen: '+f.fuelType+' bei Fahrzeug mit '+v.fuelType+'.'})
    }
    const kpis=[['Ausgaben',n(a[1])+' €'],['Gekauft',n(a[4],1)+' l'],['Ø Kaufpreis',n(a[3],3)+' €/l'],['Ø Verbrauch',n(a[2])+' l/100 km'],['Erfasste Strecke',n(x.drivenCount?x.driven:null,0)+' km'],['Ausgewertete Strecke',n(a[5],0)+' km'],['Ø Kosten',n(intervalCost)+' €/100 km'],['Volltankintervalle',String(x.n)],['Käufe',n(a[6],0)],['Tankvorgänge',String(r.entryCount)],['Offene Tankvorgänge',String(r.open)],['Prüfhinweise',String(r.issues.length)]]
    sections.push('<section class="keep'+(annual.html||chosen.length>1?' vehicleStart':'')+'">'+reportVehicleHeader997(v.name,v.fuelType,photos?v.photo:null,photos?photoData[v.photo]:null)+cards816(kpis)+'</section>')
    if(records)sections.push(recordsTable880(records880(id,v,entries,from,to)))
    const month=[...r.periods].sort(([a],[b])=>a.localeCompare(b))
    sections.push(t(['Monat',...statHead.slice(1)],month.map(([key,g])=>statRow(month816(key),g)),null,'Monatsübersicht'))
    if(charts){
     if(x.b&&(chosen.length>1||!annual.comparison))sections.push(chart('Monatliche Kraftstoffkosten',month.filter(([,g])=>g.b).map(([key,g])=>[month816(key),row960('',g)[1]]),'€'))
     const trend=month.filter(([,g])=>g.km).map(([key,g])=>[month816(key),row960('',g)[2]])
     if(trend.length>1)sections.push(chart('Monatlicher Durchschnittsverbrauch',trend,'l/100 km'))
     if(regular.length)sections.push(chart('Verbrauch je Volltankintervall',regular,'l/100 km'))
     if(spikes.length)sections.push('<section class="keep">'+heading('Auffällige Volltankintervalle')+'<p class="muted">Separat dargestellt, in allen Berechnungen enthalten. Prüfgrenze: '+n(threshold)+' l/100 km.</p>'+t(['Datum','km','Liter','l/100 km'],spikes)+'</section>')
     if(month.filter(([,g])=>g.l).length>1)sections.push(chart('Monatlicher Ø Kaufpreis',month.map(([key,g])=>[month816(key),row960('',g)[3]]),'€/l'))
    }
    const buy=(groups)=>[...groups].sort(([a],[b])=>a.localeCompare(b,'de')).map(([name,g])=>[name,n(g.c/100),n(g.l/1000,1),n(g.l?g.c*10/g.l:null,3),g.b])
    const head=['Name','Kosten €','Liter','Ø €/l','Käufe']
    sections.push(t(head,buy(r.fuels),null,'Kraftstoffe'),t(head,buy(r.stations),null,'Tankstellen'))
    if(special&&v.offroad){
     sections.push(terrain816(u,charts,profileTypes991,profileColors991)+
      t(['Geländeanteil','Ø l/100 km','km','Intervalle'],u.buckets.flatMap((b,i)=>b.count?[[['0 % Gelände','Über 0 bis 25 %','Über 25 bis 75 %','Über 75 bis unter 100 %','100 % Gelände'][i],n(b.ml/b.km/10),n(b.km,1),b.count]]:[])))

    }
    if(special&&v.canister){
     const stock=canisters975(allEntries,id,from,to)
     sections.push(t(['Kraftstoff','Anfang l','Zugang l','Entnahme l','Korrekturen l','Bestand l'],stock.items.map(g=>[g.name,n(g.start/1000,1),n(g.bought/1000,1),n(g.used/1000,1),n(g.correction/1000,1),g.bad?'Prüfen':n(g.end/1000,1)]),null,'Kanisterverwaltung'))
    }
    if(v.service812){
     const book=JSON.parse(v.service812)
     const logs=book.entries.filter(e=>e.kind==='log'&&(!from||e.date>=from)&&(!to||e.date<=to)).sort((a,b)=>a.date.localeCompare(b.date))
     if(logs.length)sections.push(heading('Wartungsbuch')+t(['Datum','Arbeit','km','h','Kosten €','Werkstatt','Notiz'],logs.map(e=>[reportDate997(e.date,e.date),e.title,n(e.km,0),n(e.minutes==null?null:e.minutes/60,1),n(e.cost==null?null:e.cost/100),e.shop,e.note]))+t(['Wartungskosten gesamt €','Einträge ohne Kostenangabe'],[[n(logs.reduce((sum,e)=>sum+(e.cost||0),0)/100),logs.filter(e=>e.cost==null).length]]))
    }
    if(details){
     const list=entries.filter(([,f])=>f.vehicleId===id&&(!from||date960(f)>=from)&&(!to||date960(f)<=to)).sort((a,b)=>+a[1].timestamp-+b[1].timestamp||+a[1].odometerKm-+b[1].odometerKm||+a[1].litersMilli-+b[1].litersMilli||+a[1].totalCents-+b[1].totalCents||String(a[1].stationName??'').localeCompare(String(b[1].stationName??''),'de')||a[0].localeCompare(b[0]))
     sections.push(t(['Datum','Tankstelle / Vorgang','km-Stand','Liter','Kosten €'],list.map(([,f])=>[reportDate997(date960(f),date960(f)),[f.stationName,+f.reserveMl<0?'Aus Kanister':+f.reserveMl>0&&+f.reserveMl===+f.litersMilli?'Nur Kanister':+f.reserveMl>0?'Tank + Kanister':f.fullTank?'Volltankung':'Teilbetankung'].filter(Boolean).join(' · '),n(+f.reserveMl===+f.litersMilli||f.odometerKm==null||f.odometerKm===''?null:+f.odometerKm,0),n(+f.litersMilli/1000,1),n(+f.totalCents/100)]),null,'Tankbuch · '+list.length+' Einträge'))
    }
    if(r.issues.length)sections.push(t(['Datum','Hinweis'],r.issues.map(i=>[reportDate997(i.date,i.date),i.reason]),null,'Datenqualität'))
   }

 return reportDocument996({platform,version,logo,created,period:reportDate997(from,'Beginn')+' – '+reportDate997(to,'Letzter Eintrag'),vehicles:chosen.map(([,v])=>v.name),sections})
}

if(typeof module!=='undefined')module.exports={reportEscape996,reportNumber996,reportTable996,reportChart996,reportDocument996,reportPhotoData997,reportVehicleHeader997,reportDate997,reportBuild998,reportCalc998}


// A reading is valid at the last recorded physical fill, not at every old fill.
function meter880(book,entries,id){
 const rows=entries.filter(([,f])=>f.vehicleId===id&&!f.balanceOnly&&!(+f.reserveMl>0&&+f.reserveMl===+f.litersMilli))
 const last=rows.reduce((t,[,f])=>Math.max(t,+f.timestamp),0)
 const anchor=book.hoursAt??last
 let minutes=book.hours??null,gap=false
 for(const [,f] of rows)if(+f.timestamp>anchor){
  if(!(Number(f.engineMinutes)>0))gap=true
  else if(minutes!=null)minutes+=Number(f.engineMinutes)
 }
 return {last,anchor,minutes,gap}
}
function records880(id,v,entries,from='',to=''){
 const {date960,analyze960}=reportCalc998
 const rows=entries.filter(([,f])=>f.vehicleId===id&&!f.balanceOnly&&!(+f.reserveMl>0&&+f.reserveMl===+f.litersMilli)).map(([,f])=>f).sort((a,b)=>+a.timestamp-+b.timestamp)
 let km=0,trail=0,known=0,hours=0,paired=0,pairedH=0,longest=0,when='',legs=0
 const months=new Map(),years=new Map()
 for(let i=0;i<rows.length;i++){
  const f=rows[i],prev=rows[i-1],d=date960(f),m=d.slice(0,7),y=d.slice(0,4)
  if(from&&d<from||to&&d>to)continue
  const rec=months.get(m)||{km:0,trail:0,known:0,hours:0}
  months.set(m,rec)
  const h=v.offroad?Number(f.engineMinutes||0)/60:0
  hours+=h;rec.hours+=h
  if(!prev||f.missingBefore||[f,prev].some(a=>a.odometerKm==null||a.odometerKm===''||+a.odometerKm<0)||+prev.timestamp===+f.timestamp||+rows[i-2]?.timestamp===+prev.timestamp||+rows[i+1]?.timestamp===+f.timestamp)continue
  const delta=Number(f.odometerKm)-Number(prev.odometerKm)
  if(!Number.isSafeInteger(delta)||delta<0||delta>2000)continue
  legs++;km+=delta;rec.km+=delta;years.set(y,(years.get(y)||0)+delta)
  if(delta>longest){longest=delta;when=d}
  if(h>0){paired+=delta;pairedH+=h}
  if(v.offroad&&f.offroadPercent!=null&&f.offroadPercent!==''&&+f.offroadPercent>=0&&+f.offroadPercent<=100){
   const t=delta*Number(f.offroadPercent)/100
   trail+=t;rec.trail+=t;known+=delta;rec.known+=delta
  }
 }
 const n=reportNumber996,stats=[]
 function best(label,rows,unit){
  const first=rows.sort((a,b)=>b[1]-a[1])[0]
  if(first&&first[1]>0)stats.push([label,first[0],n(first[1],1)+' '+unit])
 }
 best('Stärkstes Jahr',[...years],'km')
 best('Stärkster Monat',[...months].map(([m,r])=>[month816(m),r.km]),'km')
 if(longest)stats.push(['Längste Strecke zwischen Tankvorgängen',reportDate997(when,when),n(longest,0)+' km'])
 if(v.offroad){
  best('Meiste Geländekilometer',[...months].map(([m,r])=>[month816(m),r.trail]),'km')
  best('Höchster Geländeanteil mit Angabe',[...months].filter(([,r])=>r.known).map(([m,r])=>[month816(m),r.trail*100/r.known]),'%')
  best('Meiste Motorstunden',[...months].map(([m,r])=>[month816(m),r.hours]),'h')
 }
 const next=[100,500,1000,2500,5000,10000].find(x=>trail+1e-7<x)
 const result=analyze960([[id,v]],entries.filter(([,f])=>!f.balanceOnly),from,to,id,'month')
 return {km:legs?km:null,trail:known?trail:null,known,hours:hours||null,speed:pairedH?paired/pairedH:null,longest:longest||null,next,stats,cost:result.total.b&&!result.total.invalidPurchase?result.total.c/100:null,consumption:result.total.km?result.total.q/result.total.km/10:null}
}
function recordsTable880(data){
 return data.stats.length?reportTable996(['Rekorde','Zeitraum','Wert'],data.stats,null,'Persönliche Rekorde'):''
}
function milestones880(id,v,entries){
 const a=records880(id,v,entries),n=reportNumber996
 const book=JSON.parse(v.service812||'{}'),m=meter880(book,entries,id)
 const limits=(book.enabled?book.entries:[]).filter(e=>e.kind==='plan'&&e.minutes!=null).map(e=>e.minutes)
 const left=m.minutes==null||!limits.length?null:Math.min(...limits)-m.minutes
 const meter=m.minutes==null?'':(m.gap?'Mindestens ':'')+n(m.minutes/60,2)+' Betriebsstunden'+(left==null||m.gap?'':left<=0?' · Wartung fällig':' · noch '+n(left/60,2)+' h bis zur Wartung')
 return '<details class="box"><summary>Rekorde &amp; Meilensteine · alle Jahre</summary>'+
 (a.trail!=null?'<h3>'+n(a.trail,1)+' km im Gelände</h3>'+(a.next?'<progress max="'+a.next+'" value="'+a.trail+'"></progress> Ziel: '+n(a.next,0)+' km':'10.000 km erreicht'):'')+
 (meter?'<p>'+meter+'</p>':'')+(a.speed==null?'':'<p>Ø '+n(a.speed,1)+' km/h inkl. Standlauf · nur Abschnitte mit Laufzeit</p>')+
 (recordsTable880(a)||'Noch keine auswertbaren Strecken.')+'</details>'
}
function paint880(canvas,data,period,settings,image){
 const n=reportNumber996,h=canvas.height=+settings.height
 canvas.width=1080
 const c=canvas.getContext('2d'),accent=settings.theme==='sun'?'#ffb36b':'#86edfa'
 const grad=c.createLinearGradient(0,0,1080,h)
 grad.addColorStop(0,settings.theme==='sun'?'#512c30':'#153952');grad.addColorStop(1,'#081523')
 c.fillStyle=grad;c.fillRect(0,0,1080,h)
 function text(s,x,y,size,color='#fff',weight=700,width=950){
  c.font=weight+' '+size+'px sans-serif';c.fillStyle=color;c.fillText(s,x,y,width)
 }
 const tall=h===1920,top=h===1080?345:tall?850:545
 text('TANKFUCHS    /    MEIN RÜCKBLICK',64,tall?180:82,30,accent)
 text(period,60,tall?320:185,94)
 for(let j=0;j<3;j++){
  c.beginPath();c.moveTo(0,top+45)
  for(let x=0;x<=1080;x+=30)c.lineTo(x,top-75+Math.sin(x/135+j)*44+Math.sin(x/63+j)*20+j*38-(tall?145:0))
  c.lineTo(1080,top+50);c.lineTo(0,top+50);c.fillStyle=['#ffffff15','#ffffff1c','#071929'][j];c.fill()
 }
 c.fillStyle='#071929';c.fillRect(0,top+45,1080,h-top)
 if(settings.photo&&image){
  const k=Math.min(560/image.width,(top-(tall?335:190))/image.height)
  c.drawImage(image,(1080-image.width*k)/2,top-k*image.height,image.width*k,image.height*k)
 }
 const list=[]
 const add=(id,label,v,unit,d=1)=>{if(settings[id]&&v!=null)list.push([label,n(v,d)+' '+unit])}
 add('km','Gefahren',data.km,'km',0);add('trail','Gelände',data.trail,'km')
 add('hours','Motorlaufzeit',data.hours,'h');add('record','Längster Tankabschnitt',data.longest,'km',0)
 add('consumption','Verbrauch',data.consumption,'l/100 km',2);add('cost','Kraftstoff',data.cost,'€',2)
 if(settings.trail&&data.trail!=null){
  const y=top+105,r=61
  const seg=(start,end,color)=>{c.beginPath();c.arc(130,y,r,start-Math.PI/2,end-Math.PI/2);c.strokeStyle=color;c.lineWidth=19;c.stroke()}
  seg(0,2*Math.PI,'#375265');seg(0,data.known/data.km*2*Math.PI,'#75aee5');seg(0,data.trail/data.km*2*Math.PI,'#69dfae')
  text(n(data.trail/data.km*100,1)+' % Gelände',239,y-3,45,'#69dfae')
  text('Straße '+n(data.known-data.trail,1)+' km   /   Ohne Angabe '+n(Math.max(0,data.km-data.known),1)+' km',240,y+49,30,'#c7dce5',400,780)
 }
 const start=top+(settings.trail&&data.trail!=null?218:75),step=(h-start-102)/Math.max(1,Math.ceil(list.length/2))
 list.forEach(([label,value],i)=>{
  const x=65+i%2*495,y=start+Math.floor(i/2)*step
  text(label,x,y+29,31,accent,500,450);text(value,x,y+Math.min(96,step-10),Math.min(60,step*.46),'white',700,453)
 })
 if(settings.fox)c.drawImage(settings.fox,62,h-86,52,52)
 text('TankFuchs',settings.fox?122:65,h-47,34,'#ff9947');text('Mein Rückblick',735,h-47,28,'#b1c6d3',400)
 return list.length
}
function recap880(root,{fleet,allEntries,selected,photo,logo,android=false}){
 const doc=root.ownerDocument,now=new Date(),date=reportCalc998.date960
 const options=(list)=>list.map(([value,label])=>'<option value="'+reportEscape996(value)+'">'+reportEscape996(label)+'</option>').join('')
 const toggle=(id,label,on)=>'<label style="display:inline-flex;align-items:center;gap:6px;margin:6px"><input style="width:19px;height:19px" type="checkbox" name="'+id+'" '+(on?'checked':'')+'>'+label+'</label>'
 root.innerHTML='<form style="display:block;padding:12px"><b>Monats- und Jahresrückblick</b><div style="display:flex;flex-wrap:wrap;gap:8px;margin:14px 0">'+
 '<select aria-label="Fahrzeug" name="vehicle">'+options(fleet.map(([k,v])=>[k,v.name]))+'</select><select name="year" aria-label="Jahr"></select><select name="month" aria-label="Monat">'+options([['','Ganzes Jahr'],...Array.from({length:12},(_,i)=>[String(i+1).padStart(2,'0'),month816('2000-'+(i+1)).slice(0,-5)])])+'</select>'+
 '<select name="height" aria-label="Format">'+options([[1350,'Facebook · 4:5'],[1920,'Story · 9:16'],[1080,'Quadrat · 1:1']])+'</select><select name="theme" aria-label="Design">'+options([['blue','Polarnacht'],['sun','Abendrot']])+'</select></div>'+
 [['km','Kilometer',true],['trail','Gelände',true],['hours','Motorstunden',true],['record','Rekord',true],['photo','Eigenes Foto',false],['cost','Kosten',false],['consumption','Verbrauch',false]].map(v=>toggle(...v)).join('')+
 '<p style="font-size:13px">Ohne Fahrzeugnamen und Orte. Prüfe dein Foto auf sichtbare Kennzeichen.</p><canvas style="display:block;width:100%;max-width:380px;margin:auto"></canvas><p role="status"></p>'+
 (android?'':'<button type="button" data-save>PNG speichern</button> <button type="button" data-share>Teilen</button> <button type="button" data-close>Schließen</button>')+'</form>'
 const form=root.querySelector('form'),el=form.elements,canvas=form.querySelector('canvas'),status=form.querySelector('p[role]'),win=doc.defaultView
 form.onsubmit=e=>e.preventDefault()
 el.vehicle.value=fleet.some(([k])=>k===selected)?selected:fleet[0][0]
 const brand=logo?(async()=>{
  try{
   const url=new URL(logo,doc.location.href)
   if(url.origin!==doc.location.origin)return null
   const img=doc.createElement('img')
   img.src=url.href
   await img.decode()
   return img
  }catch{return null}
 })():null
 let seq=0,ready=false
 const save=root.querySelector('[data-save]'),share=root.querySelector('[data-share]')
 function allow(ok){ready=ok;if(save)save.disabled=share.disabled=!ok}
 async function draw(reset){
  const token=++seq,id=el.vehicle.value,v=fleet.find(([k])=>k===id)[1]
  allow(false);status.textContent=''
  if(reset){
   const years=new Set([String(now.getFullYear()),...allEntries.filter(([,f])=>f.vehicleId===id).map(([,f])=>date(f).slice(0,4))])
   el.year.innerHTML=options([...years].sort().reverse().map(y=>[y,y]))
   el.photo.checked=false
  }
  for(const field of ['trail','hours'])el[field].parentElement.style.display=v.offroad?'inline-flex':'none'
  el.photo.disabled=!v.photo
  const y=el.year.value,m=el.month.value,from=y+'-'+(m||'01')+'-01',to=y+'-'+(m||'12')+'-'+(m?new Date(+y,+m,0).getDate():31)
  const data=records880(id,v,allEntries,from,to)
  const settings=Object.fromEntries(Array.from(el).filter(e=>e.name).map(e=>[e.name,e.type==='checkbox'?e.checked:e.value]))
  const period=m?month816(y+'-'+m):'Mein Jahr '+y
  if(brand){settings.fox=await brand;if(seq!==token)return}
  const count=paint880(canvas,data,period,settings,null)
  if(!count){status.textContent='Keine Werte für diese Auswahl.';return}
  if(settings.photo&&v.photo){
   try{
    status.textContent='Foto wird geladen …'
    const img=doc.createElement('img'),src=reportPhotoData997(await photo(v.photo))
    if(!src)throw Error()
    img.src=src;await img.decode()
    if(seq!==token)return
    paint880(canvas,data,period,settings,img);status.textContent=''
   }catch{if(seq!==token)return;status.textContent='Foto nicht verfügbar. Bitte abwählen.';return}
  }
  allow(true)
 }
 form.onchange=e=>draw(e.target===el.vehicle)
 if(!android){
  root.querySelector('[data-close]').onclick=()=>root.close()
  const name=()=> 'TankFuchs-'+el.year.value+(el.month.value?'-'+el.month.value:'')+'.png'
  save.onclick=()=>{const a=doc.createElement('a');a.download=name();a.href=canvas.toDataURL();a.click()}
  share.onclick=()=>canvas.toBlob(async blob=>{
   try{
    const files=[new File([blob],name(),{type:'image/png'})]
    if(!win.navigator.canShare?.({files}))throw Error()
    await win.navigator.share({files})
   }catch(e){if(e.name!=='AbortError')status.textContent='Bitte PNG speichern und als Bild teilen.'}
  })
 }
 draw(true)
 return ()=>ready?canvas.toDataURL('image/png').split(',')[1]:''
}

// Lay out exact A4 pages in the preview, including browsers without margin boxes.
function paginate880(doc){
 const paper=doc.querySelector('.paper')
 if(!paper||paper.querySelector('.sheet880'))return
 const style=doc.createElement('style')
 style.textContent='@page{size:A4;margin:0;@top-left{content:none}@bottom-left{content:none}@bottom-right{content:none}@bottom-center{content:none}}.paper.paged880{padding:0;margin:0 auto;width:210mm;max-width:none}.sheet880{background:white;width:210mm;height:295mm;padding:13mm 14mm 17mm;position:relative;page-break-after:always;break-after:page}.sheet880:last-child{page-break-after:auto;break-after:auto}.sheet880 .chartRow,.sheet880 .chartAxis{grid-template-columns:minmax(0,30%) minmax(0,1fr) minmax(0,19%);gap:7px}.sheet880 .vehicleStart{break-before:auto;page-break-before:auto}.sheet880 .num880{position:absolute;bottom:6mm;left:0;right:0;text-align:center;color:#455866;font:9pt system-ui}.sheet880 .kpis{grid-template-columns:repeat(3,minmax(0,1fr))}.sheet880 .profiles{display:flex}.sheet880 table{font-size:9pt}.sheet880 th,.sheet880 td{padding:4px}.sheet880 .vehicleHeading img{width:120px;height:68px}.sheet880 .chartRow{min-height:21px;padding:1px 0}.sheet880 h3{margin:10px 0 4px}.sheet880 .keep{break-inside:auto;page-break-inside:auto}.sheet880 .kpis div{padding:5px}.sheet880 figure{padding:6px}.sheet880 .vehicleHeading{margin-top:0}.sheet880 .keep{margin:9px 0}.sheet880 .keep>h3:first-child{margin-top:0}.content880{display:flow-root}@media screen{.sheet880{margin-bottom:14px;box-shadow:0 2px 8px #0003}}'
 doc.head.append(style)
 const blocks=Array.from(paper.children).flatMap(el=>el.tagName==='MAIN'?Array.from(el.children):[el])
 const pages=[],stage=doc.createElement('article')
 stage.className='paper paged880';stage.style.cssText='position:absolute;left:-20000px;top:0;visibility:hidden'
 doc.body.append(stage)
 let body,limit
 function next(){
  const page=doc.createElement('div')
  page.className='sheet880';body=doc.createElement('div');body.className='content880'
  page.append(body);stage.append(page);pages.push(page);limit=page.getBoundingClientRect().height*262/295
 }
 const fits=()=>body.getBoundingClientRect().height<=limit
 try{
  next()
  const labels=[]
  for(const block of blocks){
   if(/^H[23]$/.test(block.tagName)){labels.push(block);continue}
   if(block.classList.contains('vehicleStart')&&body.childElementCount)next()
   const part=doc.createElement('div')
   part.style.display='flow-root'
   for(const heading of labels)part.append(heading.cloneNode(true))
   labels.length=0
   part.append(block.cloneNode(true))
   body.append(part)
   if(fits())continue
   if(block.tagName==='TABLE'&&block.tBodies.length){
    const table=part.lastElementChild,rows=Array.from(table.tBodies[0].rows)
    table.tBodies[0].replaceChildren()
    const foot=table.tFoot;foot?.remove()
    let current=table
    for(const [index,row] of rows.entries()){
     current.tBodies[0].append(row)
     if(index===rows.length-1&&foot)current.append(foot)
     if(fits())continue
     if(current.tBodies[0].rows.length===1){part.remove();next();body.append(part)}
     else{
      row.remove();if(foot?.isConnected)foot.remove()
      next();current=table.cloneNode(true);current.tBodies[0].replaceChildren(row)
      if(index===rows.length-1&&foot)current.append(foot)
      body.append(current)
     }
     if(!fits())throw Error('Table too tall')
    }
   }else{
    part.remove();if(body.childElementCount)next();body.append(part)
    if(!fits())throw Error('Section too tall')
   }
  }
  pages.forEach((page,i)=>{const label=doc.createElement('div');label.className='num880';label.textContent='Seite '+(i+1)+' von '+pages.length;page.append(label)})
  stage.removeAttribute('style');paper.replaceWith(stage)
 }catch{stage.remove();style.remove()}
}
if(typeof module!=='undefined')Object.assign(module.exports,{records880,meter880,paint880,milestones880})
