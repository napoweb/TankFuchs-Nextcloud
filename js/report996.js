// Print-only report renderer. No remote resources, no database writes.
function reportEscape996(value){return String(value??'–').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')}
function reportNumber996(value,digits=2){return value==null||!Number.isFinite(value)?'–':value.toLocaleString('de-DE',{minimumFractionDigits:digits,maximumFractionDigits:digits})}
function reportTable996(headers,rows,total=null){
 const e=reportEscape996,cells=(r,tag)=>r.map(v=>'<'+tag+'>'+e(v)+'</'+tag+'>').join('')
 return rows.length?'<table><thead><tr>'+headers.map(v=>'<th scope="col">'+e(v)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+cells(r,'td')+'</tr>').join('')+'</tbody>'+(total?'<tfoot><tr>'+cells(total,'td')+'</tr></tfoot>':'')+'</table>':'<p class="muted">Keine auswertbaren Daten.</p>'
}
function reportChart996(title,points,unit,{multipleColors=false}={}){
 const e=reportEscape996,n=reportNumber996
 const valid=points.filter(([,v])=>Number.isFinite(v)&&v>=0)
 if(!valid.length)return '<h3>'+e(title)+'</h3><p class="muted">Keine auswertbaren Werte.</p>'
 const max=Math.max(0,...valid.map(([,v])=>v))
 const raw=max>0?max/4:0.25,base=10**Math.floor(Math.log10(raw))
 const step=([1,2,2.5,5,10].find(v=>v*base>=raw)||10)*base,top=step*4
 const precision=unit==='€/l'?3:unit==='km'?1:2
 const axisPrecision=Math.min(5,Math.max(0,-Math.floor(Math.log10(step))+1))
 const palette=['#bd5a25','#267894','#538247','#8058a0','#ac7a20','#9f4f64']
 let html='<h3>'+e(title)+'</h3>'
 for(let i=0;i<points.length;i+=8){
  const chunk=points.slice(i,i+8)
  const ticks=Array.from({length:5},(_,j)=>'<span>'+e(n(j*step,axisPrecision))+'</span>').join('')
  html+='<figure class="reportChart" aria-label="'+e(title)+'"><div class="chartAxis"><span></span><div>'+ticks+'</div><span class="chartUnit">'+e(unit)+'</span></div>'+
   chunk.map(([label,value],j)=>{
    const known=Number.isFinite(value)&&value>=0,percent=known?Math.min(100,Math.max(0,value/top*100)):0,color=palette[multipleColors?(i+j)%palette.length:0]
    return '<div class="chartRow"><span class="chartLabel">'+e(label)+'</span><div class="chartTrack">'+(known?'<i style="width:'+percent+'%;background:'+color+'"></i>':'')+'</div><b class="chartValue">'+e(n(known?value:null,precision))+'</b></div>'
   }).join('')+'</figure>'
 }
 return html
}
function reportPhotoData997(value){return typeof value==='string'&&/^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(value)?value:null}
function reportVehicleHeader997(name,fuel,photo){
 const e=reportEscape996
 return '<div class="vehicleHeading">'+(typeof photo==='string'&&/^[a-f0-9]{64}$/.test(photo)?'<img alt="" data-report-photo="'+e(photo)+'" hidden>':'')+'<div><h2>'+e(name)+'</h2><p class="meta">'+e(fuel||'')+'</p></div></div>'
}
function reportDate997(value,fallback){
 return /^\d{4}-\d{2}-\d{2}$/.test(value)?value.slice(8,10)+'.'+value.slice(5,7)+'.'+value.slice(0,4):fallback
}
function reportDocument996({version,logo,created,period,vehicles,sections}){
 const e=reportEscape996
 // Only a URL explicitly validated by the caller is allowed here. The screen
 // preview is A4-width; the browser handles actual paper pagination.
 return '<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>TankFuchs – Fahrzeugbericht</title><style>'+
 '@page{size:A4;margin:15mm 13mm 18mm;@bottom-left{content:"TankFuchs · Fahrzeugbericht";font:9pt system-ui;color:#5a6870}@bottom-right{content:"Seite " counter(page) " / " counter(pages);font:9pt system-ui;color:#5a6870}}'+
 '*{box-sizing:border-box}html{background:#e5e9ec}body{font:10.5pt/1.45 system-ui,Arial,sans-serif;color:#172c39;margin:0}'+
 '.paper{width:210mm;max-width:100%;margin:16px auto 36px;background:white;padding:15mm 13mm 18mm;min-height:297mm;box-shadow:0 4px 24px #172c3922}'+
 'header{display:flex;align-items:center;gap:12px;border-bottom:3px solid #bd5a25;padding:0 0 12px;margin-bottom:16px}header img{width:48px;height:48px;object-fit:contain;flex:none}header h1{font-size:23pt;color:#bd5a25;margin:0;line-height:1.15}'+
 'h2{font-size:15pt;border-bottom:1px solid #aeb8bf;padding-bottom:5px;margin:17px 0 9px}h3{font-size:11.5pt;margin:16px 0 6px}h2,h3,.vehicleHeading{break-after:avoid;page-break-after:avoid}p{margin:6px 0;overflow-wrap:anywhere}.meta,.muted{color:#52616a;font-size:9pt}'+
 '.summary{border:1px solid #d5dfe3;border-left:3px solid #bd5a25;border-radius:4px;padding:8px 11px;margin:12px 0;break-inside:avoid}.summary p{margin:3px 0}'+
 '.vehicleHeading{display:flex;align-items:center;gap:14px;border-bottom:1px solid #aeb8bf;padding:6px 0;margin-top:18px;break-inside:avoid}.vehicleHeading img{width:120px;height:68px;object-fit:contain;flex:none}.vehicleHeading h2{border:0;padding:0;margin:0;overflow-wrap:anywhere}.vehicleHeading p{margin:3px 0}.vehicleHeading>div{min-width:0}'+
 '.kpis{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;margin:10px 0;break-inside:avoid}.kpis div{border:1px solid #d6dfe3;border-top:2px solid #bd5a25;border-radius:6px;padding:8px;break-inside:avoid;background:#f8fafb}.kpis small{display:block;color:#52616a;font-size:8.5pt}.kpis b{display:block;font-size:13pt;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}'+
 'table{width:100%;border-collapse:collapse;table-layout:auto;margin:8px 0;font-size:9pt}thead{display:table-header-group}tfoot{display:table-row-group;background:#f5ece6;font-weight:700}tfoot td{border-top:2px solid #bd5a25}th{text-align:left;background:#e8edf0;font-weight:600}th,td{padding:5px 6px;border-bottom:1px solid #d5dfe3;overflow-wrap:anywhere}tr,figure{break-inside:avoid;page-break-inside:avoid}'+
 'figure{margin:6px 0 12px;padding:9px 10px 8px;border:1px solid #d6dfe3;border-radius:6px;font-size:9pt}.chartAxis,.chartRow{display:grid;grid-template-columns:minmax(0,30%) minmax(0,1fr) minmax(0,19%);align-items:center;gap:7px}.chartAxis{font-size:8pt;color:#52616a;margin-bottom:5px}.chartAxis>div{display:flex;justify-content:space-between;font-variant-numeric:tabular-nums}.chartUnit,.chartValue{text-align:right;font-variant-numeric:tabular-nums}.chartRow{min-height:25px;padding:3px 0}.chartLabel{overflow-wrap:anywhere;line-height:1.2}.chartTrack{height:14px;border-left:1px solid #71808b;border-right:1px solid #d9e1e4;background:repeating-linear-gradient(to right,#dfe6e9 0,#dfe6e9 1px,transparent 1px,transparent 25%);overflow:hidden}.chartTrack i{display:block;height:100%;border-radius:0 3px 3px 0}'+
 'footer{margin-top:20px;padding-top:8px;border-top:1px solid #b5c0c6;color:#52616a;font-size:9pt;break-inside:avoid}.printbar{position:sticky;top:0;z-index:2;display:flex;justify-content:center;align-items:center;gap:12px;padding:12px;background:#172c39;color:white;box-shadow:0 2px 6px #0002}.printbar button{font:600 10pt system-ui;background:#ffab69;color:#362012;border:0;border-radius:8px;padding:9px 16px;cursor:pointer}.printbar button:disabled{opacity:.55;cursor:wait}.printbar small{font-size:9pt}'+
 '@media screen and (max-width:640px){.paper{padding:18px 12px;margin:0 auto 15px;min-height:0}.kpis{grid-template-columns:repeat(2,minmax(0,1fr))}th,td{padding:4px 2px;font-size:8pt}.chartAxis,.chartRow{grid-template-columns:minmax(0,31%) minmax(0,1fr) minmax(0,21%);gap:4px}.chartAxis{font-size:7pt}.chartAxis>div span:nth-child(even){visibility:hidden}.printbar{flex-wrap:wrap}.vehicleHeading img{width:85px;height:54px}}'+
 '@media print{html,body{background:white!important}.paper{width:auto;max-width:none;min-height:0;margin:0;padding:0;box-shadow:none}.printbar{display:none!important}body{-webkit-print-color-adjust:exact;print-color-adjust:exact}}'+
 '</style></head><body><article class="paper"><header>'+(logo?'<img alt="TankFuchs Logo" src="'+e(logo)+'">':'')+'<div><h1>TankFuchs</h1><b>Fahrzeug- und Kraftstoffbericht</b><p class="meta">Nextcloud '+e(version)+' · Erstellt '+e(created)+' · Stefan Sührer</p></div></header>'+
 '<div class="summary"><p><b>Zeitraum:</b> '+e(period)+'</p><p><b>Fahrzeuge:</b> '+vehicles.map(e).join(' · ')+'</p></div>'+
 '<p class="muted">Käufe nach Kaufdatum, Verbrauch und Strecke nach Ende vollständiger Volltankintervalle. Kanisterentnahmen sind keine neuen Käufe. Fehlende Werte bleiben unbekannt.</p>'+
 '<main>'+sections.join('')+'</main><footer>Erstellt mit TankFuchs Nextcloud '+e(version)+' · '+e(created)+'</footer></article></body></html>'
}
if(typeof module!=='undefined')module.exports={reportEscape996,reportNumber996,reportTable996,reportChart996,reportDocument996,reportPhotoData997,reportVehicleHeader997,reportDate997}
