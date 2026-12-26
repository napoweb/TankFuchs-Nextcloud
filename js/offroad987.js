// Distance-based usage, never infer an unknown percentage or runtime.
function eligibleOffroad987(fleet){return fleet.filter(([,v])=>v.offroad===true)}
function optionalInt987(v,min,max){return typeof v==='string'&&/^\d+$/.test(v)&&Number.isSafeInteger(+v)&&+v>=min&&+v<=max?+v:null}
function usage987(fleet,entries,from,to,vehicle,date){
 const known={road:0,terrain:0,unknown:0,minutes:0,hmin:0,hml:0,hcount:0,cmin:0,cents:0,buckets:Array.from({length:5},()=>({km:0,ml:0,count:0}))}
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
   if(good&&inside(f)){if(p===null)known.unknown+=km;else{known.terrain+=km*p/100;known.road+=km*(100-p)/100}known.minutes+=m||0}
   prev=n
   if(anchor===null){if(f.fullTank)reset(n);continue}
   legs.push({km,p,m});ml+=q;cost=cost===null||fc===null?null:cost+fc
   if(!f.fullTank||n<=anchor)continue
   if(inside(f)){
    const distance=n-anchor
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
// Presentation only: percentages and difficulty stay independent.
function profileDisplay988(raw,level,withDifficulty=true){
 const p=optionalInt987(String(raw??''),0,100),unknown=p===null,zero=p===0
 const colors={EASY:'#69bd90',MEDIUM:'#d9c268',HARD:'#efa45b',EXTREME:'#f18c86'}
 const hints={EASY:'Leicht: feste Feld- und Waldwege.',MEDIUM:'Mittel: Schotter, Sand und unebene Wege.',HARD:'Schwer: Schlamm, tiefe Spurrillen und steile Anstiege.',EXTREME:'Extrem: sehr anspruchsvolles Gelände mit großen Hindernissen.'}
 const hint=unknown?'Geländeanteil nicht erfasst. Regler bewegen, um die Strecke aufzuteilen.':zero?'Ausschließlich Straße.':!withDifficulty?'Fahrzeugvorgabe: '+p+' % Gelände.':hints[level]||'Optional: Schwierigkeit des Geländeanteils auswählen.'
 return {unknown,zero,road:unknown?'–':(100-p)+' %',trail:unknown?'–':p+' %',roadWidth:unknown?0:100-p,trailWidth:unknown?0:p,color:colors[level]||'#69bd90',hint}
}
if(typeof module!=='undefined')module.exports={eligibleOffroad987,optionalInt987,usage987,profileDisplay988}
