const assert=require('node:assert/strict')
const fs=require('node:fs'),vm=require('node:vm')
const js=fs.readFileSync(require('node:path').join(__dirname,'../js/main994.js'),'utf8')
const source=js.slice(js.indexOf('async function deleteFamily990('),js.indexOf('async function write(key,obj,media)'))
async function test(){
 let saved=null,headWritten=false,closed=false,notice=''
 const env={
  writable:true,cloudWriteAllowed976:()=>true,folder:'folder',head:'head',tag:'tag',demo:false,mb:1024*1024,
  rows:{v1:{name:'Quad'},v2:{name:'Auto'},f1:{vehicleId:'v1'},f2:{vehicleId:'v2'},f3:{vehicleId:'v1'}},car:'v1',
  err:m=>{throw Error(m)},pointer:async()=>headWritten?['new','newtag']:['head','tag'],
  enc:s=>Buffer.from(s),hash:async()=> 'new',
  immutable:async(n,b)=>{saved=JSON.parse(b.toString())},
  request:async()=>{headWritten=true;return {ok:true,status:200}},
  rememberRevision:()=>{},recordRevision:()=>({}),modal:{close:()=>{closed=true}},render:()=>{},
  persistCache976:async()=>{},message:m=>{notice=m}
 }
 vm.createContext(env);vm.runInContext(source,env)
 await env.deleteFamily990('v1','head','folder')
 assert.deepEqual(saved.changes,{v1:null,f1:null,f3:null})
 assert.deepEqual(saved.confirmedDeletes,['v1','f1','f3'])
 assert.deepEqual(Object.keys(env.rows),['v2','f2'])
 assert.equal(closed,true);assert.match(notice,/2 Tankbucheinträge/)
 await assert.rejects(env.deleteFamily990('v2','head','folder'),/Stand geändert/)
 console.log('Fahrzeugfamilie atomar gelöscht, Fremdfahrzeug erhalten, paralleler Stand abgelehnt')
}
test().catch(e=>{console.error(e);process.exit(1)})
