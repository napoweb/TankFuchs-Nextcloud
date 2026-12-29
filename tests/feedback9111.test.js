'use strict'
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const source=fs.readFileSync(require.resolve('../js/main994.js'),'utf8')
const code=source.slice(source.indexOf('const supportMail9111'),source.indexOf('function validateRows976'))
const elements={},$=id=>elements[id]??={value:'',focus(){},select(){}}
const kinds=['Fehler','Idee'].map(textContent=>({textContent,setAttribute(){}}))
let mail,git,shared,copied
const ctx={appVersion992:'9.11.1',modal:{},$,URLSearchParams,form:{querySelectorAll:()=>kinds,querySelector:()=>({remove(){}})},
 openDialog(title,html){assert(html.includes('napoweb.feedback@gmail.com'));assert(html.includes('maxlength="2000"'))},
 location:{set href(v){mail=new URL(v)}},window:{open(v){git=new URL(v)}},
 navigator:{userAgent:'Mozilla Linux Chrome/123.0',share(d){shared=d.text},clipboard:{writeText(v){copied=v}}}}
vm.runInNewContext(code+'\nfeedback812()',ctx)
assert($('#fbMail812').disabled)
$('#fbTitle812').value=' Ä & + '
$('#fbBody812').value='    '
$('#fbBody812').oninput()
assert($('#fbMail812').disabled)
$('#fbBody812').value='Test\n100% & mehr'
$('#fbBody812').oninput()
assert(!$('#fbMail812').disabled)
$('#fbMail812').onclick()
assert.equal(mail.pathname,'napoweb.feedback@gmail.com')
assert.equal(mail.searchParams.get('subject'),'[TankFuchs Nextcloud 9.11.1] Fehler: Ä & +')
assert.equal(mail.searchParams.get('body'),'Test\r\n100% & mehr\r\n\r\nTankFuchs Nextcloud 9.11.1')
kinds[1].onclick()
$('#fbDiag9111').checked=true
$('#fbDiag9111').onchange()
$('#fbGit812').onclick()
assert.equal(git.pathname,'/napoweb/TankFuchs-Nextcloud/issues/new')
assert.match(git.searchParams.get('title'),/Idee: Ä & \+/)
assert.match(git.searchParams.get('body'),/Chrome\/123 · Linux/)
$('#fbCopy812').onclick()
$('#fbShare9111').onclick()
assert.equal(copied,shared)
assert.equal(shared,git.searchParams.get('title')+'\n\n'+git.searchParams.get('body'))
delete ctx.navigator.clipboard
$('#fbCopy812').onclick()
assert.equal($('#fbManual9111').value,shared)
delete ctx.navigator.share
ctx.feedback812()
assert($('#fbShare9111').hidden)
