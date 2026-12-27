'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const base=path.join(__dirname,'..'),manifest=fs.readFileSync(path.join(base,'appinfo/info.xml'),'utf8')
const version=manifest.match(/<version>(\d+\.\d+\.\d+)<\/version>/)?.[1]
assert.ok(version,'Version im Manifest fehlt')
const target=path.join(base,'js/main994.js'),js=fs.readFileSync(target,'utf8')
const re=/^const bundledVersion994='\d+\.\d+\.\d+'$/gm
assert.equal([...js.matchAll(re)].length,1,'Versionsmarker fehlt oder ist nicht eindeutig')
const generated=js.replace(re,`const bundledVersion994='${version}'`)
if(process.argv.includes('--check'))assert.equal(js,generated,'Versionsmarker veraltet; node tests/stampVersion994.js ausführen')
else fs.writeFileSync(target,generated)
console.log('JavaScript-Version aus Manifest: '+version)
