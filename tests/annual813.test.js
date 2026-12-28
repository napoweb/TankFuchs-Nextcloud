const assert=require('node:assert/strict')
const {reportBuild998}=require('../js/report996.js')
const fleet=[['v1',{name:'Quad',fuelType:'E5'}]]
const fill=(id,date,km,cost,reserve=0,vehicleId='v1')=>[id,{vehicleId,timestamp:String(+new Date(date+'T12:00:00')),odometerKm:String(km),litersMilli:'10000',totalCents:String(cost),reserveMl:String(reserve),fullTank:true}]
const allEntries=[fill('a','2023-01-02',100,2000),fill('b','2024-01-02',200,1800),fill('c','2024-06-02',300,2200),fill('d','2024-07-02',400,0,-10000),fill('e','2024-08-02',500,6000,0,'v2')]
const config={fleet,allEntries,from:'2024-01-01',to:'2024-12-31',version:'9.10.1'}
const annual=reportBuild998(config)
assert.ok(annual.includes('Jahresrückblick 2024')&&annual.includes('+100,0 %'))
assert.ok(annual.includes('1,800')&&annual.includes('2,200')&&!annual.includes('6,000'))
assert.ok(!reportBuild998({...config,from:'2024-02-01'}).includes('Jahresrückblick'))
assert.ok(!reportBuild998({...config,charts:false}).includes('im Jahresvergleich'))
assert.ok(!reportBuild998({...config,allEntries:[]}).includes('NaN'))
console.log('Jahresvergleich, Fahrzeugfilter, Literpreis, Zeitraum, Diagramme und leere Werte OK')
