const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm')
const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8')
const main=read('js/main994.js'),css=read('css/main901.css')
const source=main.slice(main.indexOf('function vehicleRail986('),main.indexOf('function selectVehicle986('))
const env={car:'',esc:s=>String(s)};vm.createContext(env);vm.runInContext(source,env)
const fleet=[['v1',{name:'Quad'}],['v2',{name:'Auto'}]]
for(const selected of ['', 'v1','v2']){
 const html=env.vehicleRail986(fleet,selected)
 assert.equal((html.match(/aria-pressed="true"/g)||[]).length,1)
 assert.ok(html.includes('data-vehicle986="'+selected+'" aria-pressed="true"'))
}
assert.match(css,/button:focus-visible\{outline:2px solid var\(--t\);outline-offset:-4px\}/)
assert.match(css,/button\[aria-pressed=false\]:hover\{border-color:var\(--b\)/)
assert.ok(main.includes('if(keyboardFocus)button?.focus'))
assert.ok(read('appinfo/info.xml').includes('<author>Stefan Sührer</author>'))
console.log('Fahrzeugauswahl: genau eine aktive Auswahl, separater Hover und Tastaturfokus; Autor korrekt')
