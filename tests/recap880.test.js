'use strict'
const assert=require('node:assert/strict')
const {records880,meter880,paint880}=require('../js/report996.js')
const v={name:'Privatfahrzeug',offroad:true,fuelType:'Super'}
const fill=(id,date,km,more={})=>[id,{vehicleId:'v1',timestamp:String(+new Date(date+'T12:00:00')),odometerKm:String(km),litersMilli:'10000',reserveMl:'0',totalCents:'2000',fullTank:true,stationName:'Privatort',...more}]
const entries=[
 fill('a','2025-12-29',1000),fill('b','2026-01-02',9999,{reserveMl:'10000'}),
 fill('c','2026-01-03',1200,{offroadPercent:'80',engineMinutes:'60'}),
 fill('d','2026-01-04',1300,{missingBefore:true}),
 fill('e','2026-01-05',1500,{vehicleId:'v2'}),
 fill('f','2026-02-01',1550,{offroadPercent:'20',engineMinutes:'120'})]
const jan=records880('v1',v,entries,'2026-01-01','2026-01-31')
assert.deepEqual([jan.km,jan.trail,jan.hours,jan.next],[200,160,1,500])
const all=records880('v1',v,entries)
assert.deepEqual([all.km,all.trail,all.longest,all.hours],[450,210,250,3])
assert.equal(records880('v1',v,[]).km,null)
assert.equal(meter880({hours:60},entries,'v1').minutes,60)
const counter=meter880({hours:60,hoursAt:+entries[0][1].timestamp},entries,'v1')
assert.equal(counter.minutes,240)
assert.equal(counter.gap,true)
assert.equal(meter880({hours:30,hoursAt:counter.last},entries,'v1').gap,false)
for(const height of [1080,1350,1920]){
 const labels=[]
 const noop=()=>{}
 const canvas={getContext:()=>({createLinearGradient:()=>({addColorStop:noop}),beginPath:noop,arc:noop,stroke:noop,moveTo:noop,lineTo:noop,fillRect:noop,fill:noop,fillText:(s,x,y)=>{assert(y<height);labels.push(s)}})}
 assert.equal(paint880(canvas,jan,'Januar 2026',{height,km:true,hours:true,record:true,trail:true}),4)
 assert.equal(canvas.width,1080)
 assert.equal(canvas.height,height)
 assert.doesNotMatch(labels.join(' '),/Privat|€|NaN|Verbrauch/)
}
console.log('Rückblick, Monatswechsel, Tanklücken, Zähler und drei Bildformate OK')
const {reportBuild998}=require('../js/report996.js')
const config={fleet:[['v1',v]],allEntries:entries,from:'2026-01-01',to:'2026-01-31',version:'9.11.0'}
assert.match(reportBuild998({...config,records:true}),/Persönliche Rekorde/)
assert.doesNotMatch(reportBuild998(config),/Persönliche Rekorde/)
