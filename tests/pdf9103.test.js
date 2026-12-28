const assert=require('node:assert/strict')
const {reportBuild998:build}=require('../js/report996.js')
const cars=[['q',{name:'Quad',fuelType:'Super E5',offroad:true,canister:true}],['a',{name:'Auto',fuelType:'Diesel'}]]
function fill(id,vehicleId,day,km,ml=10000,extra={}){
 return [id,{vehicleId,timestamp:String(+new Date(day+'T12:00:00')),fullTank:true,odometerKm:String(km),litersMilli:String(ml),totalCents:'2000',reserveMl:'0',stationName:'Test',stationStreet:'Musterweg',stationCity:'Privatort',stationPostalCode:'99999',...extra}]
}
const data=[fill('1','q','2026-11-02',10300),fill('2','q','2026-11-04',10400,10000,{offroadPercent:'80',driveProfile877:'ROAD|EASY|80',engineMinutes:'60'}),fill('3','q','2026-12-04',10500),fill('4','q','2026-12-05',10502,48510,{fuelType:'Diesel'}),fill('5','q','2026-12-06',10600),fill('6','q','2026-12-07',0,4000,{reserveMl:'4000'}),fill('7','a','2026-12-09',1000)]
const cfg={from:'2026-01-01',to:'2026-12-31',version:'9.10.3',fleet:cars.slice(0,1),allEntries:data}
for(const count of [1,2])for(const prior of [true,false]){
 const html=build({...cfg,fleet:cars.slice(0,count),allEntries:prior?[fill('p','q','2025-11-15',10200),...data]:data})
 assert.equal(html.includes('im Jahresvergleich'),prior)
 assert.equal(html.includes('<th scope="col">2025</th>'),prior)
 assert.equal(html.includes('Fahrzeugvergleich'),count===2)
 assert.equal((html.match(/<h3>Monatliche Kraftstoffkosten<\/h3>/g)||[]).length,count===1&&prior?0:count)
 assert.equal((html.match(/class="keep vehicleStart"/g)||[]).length,count)
 assert.match(html,/Monatlicher Durchschnittsverbrauch/)
 assert.match(html,/Dezember 2026/)
 assert.match(html,/Auffällige Volltankintervalle/)
 assert.match(html,/2\.425,50/)
 assert.match(html,/Kraftstoff prüfen/)
 assert.match(html,/Nur Kanister<\/td><td>–/)
 assert.match(html,/<svg role="img"/)
 assert.doesNotMatch(html,/NaN|Infinity|undefined/)
 assert.doesNotMatch(html.split('aria-label="Verbrauch je Volltankintervall"')[1].split('<\/figure>')[0],/2\.425,50/)
}
assert.match(build(cfg),/Musterweg/)
assert.doesNotMatch(build({...cfg,hideAddresses:true}),/Musterweg|Privatort|99999/)
assert.doesNotMatch(build({...cfg,charts:false}),/<svg|<figure/)
assert.doesNotMatch(build({...cfg,from:'2026-11-01'}),/Jahresrückblick|class="keep vehicleStart"/)
assert.doesNotMatch(build({...cfg,allEntries:[fill('p','a','2025-12-01',100),...data]}),/im Jahresvergleich/)
console.log('PDF 9.10.3: vier Vergleichsfälle, Datenschutz, Ausreißer, Kanister und Fahrprofil OK')
