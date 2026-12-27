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
assert.match(css,/button:focus-visible\{outline:none;outline-offset:0;border-color:var\(--t\);text-decoration:underline;/)
assert.match(css,/button\[aria-pressed=false\]:hover\{border-color:var\(--b\)/)
assert.ok(main.includes('if(keyboardFocus)button?.focus'))
assert.ok(read('appinfo/info.xml').includes('<author>Stefan Sührer</author>'))
console.log('Fahrzeugauswahl: genau eine aktive Auswahl, separater Hover und Tastaturfokus; Autor korrekt')
// The overview uses large cards, not the compact vehicle rail.
assert.match(css,/\.car904:hover\{\s*border-color:var\(--a\);\s*outline:none;\s*outline-offset:0;/)
assert.match(css,/\.car904:focus-visible\{\s*border-color:var\(--t\);\s*outline:none;/)
assert.match(css,/\.entry981\{--entry-accent999:var\(--a\);[^}]*background:radial-gradient\(ellipse 56px 48% at 56px 50%,/)
assert.match(css,/\.entry981\.can981\{--entry-accent999:#49b6a0\}/)
assert.match(main,/entries\.slice\(0,5\)\.map\(\(\[k,f\]\)=>entry981/)
assert.match(main,/items\.map\(\(\[k,f\]\)=>entry981/)
console.log('Übersicht: einzelner Rahmen, weicher Farbverlauf für beide Listen')
