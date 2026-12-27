// Print-only report renderer. No remote resources, no database writes.
function reportEscape996(value){return String(value??'–').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')}
function reportNumber996(value,digits=2){return value==null||!Number.isFinite(value)?'–':value.toLocaleString('de-DE',{minimumFractionDigits:digits,maximumFractionDigits:digits})}
function reportTable996(headers,rows){
 const e=reportEscape996
 return rows.length?'<table><thead><tr>'+headers.map(v=>'<th scope="col">'+e(v)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(v=>'<td>'+e(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table>':'<p class="muted">Keine auswertbaren Daten.</p>'
}
function reportChart996(title,points,unit){
 const e=reportEscape996,n=reportNumber996
 if(!points.some(([,v])=>Number.isFinite(v)))return '<h3>'+e(title)+'</h3><p class="muted">Keine auswertbaren Werte.</p>'
 let html='<h3>'+e(title)+'</h3>'
 for(let i=0;i<points.length;i+=12){
  const chunk=points.slice(i,i+12),max=Math.max(.01,...chunk.map(([,v])=>Number.isFinite(v)?v:0))
  const width=660/chunk.length
  html+='<figure><svg viewBox="0 0 680 145" role="img" aria-label="'+e(title)+'" xmlns="http://www.w3.org/2000/svg"><line x1="10" x2="670" y1="110" y2="110" stroke="#71808b"/><text x="10" y="12" font-size="10">Max. '+e(n(max)+' '+unit)+'</text>'+
   chunk.map(([label,value],j)=>{
    const x=10+j*width,h=Number.isFinite(value)?Math.max(0,value/max*84):0
    return (Number.isFinite(value)?'<rect x="'+(x+4)+'" y="'+(110-h)+'" width="'+(width-8)+'" height="'+h+'" fill="#ce672b"/>':'')+
    '<text x="'+(x+width/2)+'" y="123" text-anchor="middle" font-size="9">'+e(n(value,1))+'</text><text x="'+(x+width/2)+'" y="137" text-anchor="middle" font-size="9">'+e(label)+'</text>'
   }).join('')+'</svg></figure>'
 }
 return html
}
function reportDocument996({version,logo,created,period,vehicles,sections}){
 const e=reportEscape996
 // Only a URL explicitly validated by the caller is allowed here.
 return '<!doctype html><html lang="de"><head><meta charset="utf-8"><title>TankFuchs – Fahrzeugbericht</title><style>'+
 '@page{size:A4;margin:15mm 13mm 18mm}*{box-sizing:border-box}body{font:11px system-ui,Arial,sans-serif;color:#172c39;background:white;margin:0}header{display:flex;align-items:center;gap:12px;border-bottom:3px solid #ce672b;padding:0 0 10px;margin-bottom:16px}header img{width:48px;height:48px;object-fit:contain}header h1{font-size:24px;color:#ce672b;margin:0}h2{font-size:18px;border-bottom:1px solid #aeb8bf;padding-bottom:5px;margin:17px 0 9px}h3{font-size:13px;margin:16px 0 6px}h2,h3{break-after:avoid}p{margin:6px 0;overflow-wrap:anywhere}.meta{color:#52616a}.muted{color:#52616a}.kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin:10px 0}.kpis div{border:1px solid #cad4d9;border-radius:6px;padding:8px;break-inside:avoid}.kpis small{display:block;color:#52616a}.kpis b{font-size:14px}table{width:100%;border-collapse:collapse;table-layout:auto;margin:8px 0}thead{display:table-header-group}th{text-align:left;background:#e8edf0;font-weight:600}th,td{padding:6px 7px;border-bottom:1px solid #d5dfe3;overflow-wrap:anywhere}tr,figure{break-inside:avoid}figure{margin:8px 0}figure svg{width:100%;height:auto}footer{margin-top:20px;padding-top:8px;border-top:1px solid #b5c0c6;color:#52616a;font-size:10px}.printbar{margin:10px 0}.printbar button{padding:8px 12px}@media print{.printbar{display:none}body{-webkit-print-color-adjust:exact;print-color-adjust:exact}}'+
 '</style></head><body><header>'+(logo?'<img alt="TankFuchs Logo" src="'+e(logo)+'">':'')+'<div><h1>TankFuchs</h1><b>Fahrzeug- und Kraftstoffbericht</b><p class="meta">Nextcloud '+e(version)+' · Erstellt '+e(created)+' · Stefan Sührer</p></div></header>'+
 '<p><b>Zeitraum:</b> '+e(period)+'</p><p><b>Fahrzeuge:</b> '+vehicles.map(e).join(' · ')+'</p>'+
 '<p class="muted">Käufe nach Kaufdatum, Verbrauch und Strecke nach Ende vollständiger Volltankintervalle. Kanisterentnahmen sind keine neuen Käufe. Fehlende Werte bleiben unbekannt.</p>'+
 '<main>'+sections.join('')+'</main><footer>Erstellt mit TankFuchs Nextcloud '+e(version)+' · '+e(created)+'</footer></body></html>'
}
if(typeof module!=='undefined')module.exports={reportEscape996,reportNumber996,reportTable996,reportChart996,reportDocument996}
