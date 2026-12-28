const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const js=fs.readFileSync(require('node:path').join(__dirname,'../js/main994.js'),'utf8')
const validate=vm.runInNewContext(js.slice(js.indexOf('function serviceBook812'),js.indexOf('function serviceDialog812'))+'\nserviceBook812')
const plan={id:'a',kind:'plan',title:'Ölwechsel',date:'2027-01-15',km:10000,minutes:null,cost:null,shop:'',note:'',repeatMonths:12,repeatKm:10000,repeatMinutes:null}
const log={...plan,id:'b',kind:'log',date:'2026-12-28',repeatMonths:null,repeatKm:null,cost:12000,title:'<Ölwechsel>'}
const b={enabled:true,hours:120,entries:[plan,log]}
assert.equal(validate(JSON.stringify(b)).entries.length,2)
assert.equal(validate(null).enabled,false)
for(const invalid of [{...b,entries:[plan,plan]},{...b,entries:[{...plan,date:'2027-02-30'}]},{...b,entries:[{...plan,date:null,km:null,repeatMonths:null,repeatKm:null}]},{...b,entries:[{...plan,km:-1}]}])assert.throws(()=>validate(JSON.stringify(invalid)))
const {reportBuild998}=require('../js/report996.js')
const report=reportBuild998({fleet:[['v1',{name:'Quad',fuelType:'E5',service812:JSON.stringify(b)}]],allEntries:[],from:'2026-01-01',to:'2026-12-31',version:'9.10.0',charts:false})
assert.match(report,/Wartungsbuch/);assert.match(report,/&#60;Ölwechsel&#62;/);assert.match(report,/120,00/);assert.doesNotMatch(report,/2027-01-15/)
console.log('Wartungsbuch: Altdaten, Validierung, Duplikate, Datumsfilter und PDF OK')
