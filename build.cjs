const fs=require('fs'),z=require('zlib'),read=f=>fs.readFileSync(f,'utf8'),write=fs.writeFileSync
let source=read('game.js'),html=read('ui.html'),[u,j]=JSON.parse(z.gunzipSync(fs.readFileSync('lang.bin')))
function swap(s,a){let p=0,r='';for(let [skip,len,v] of a){r+=s.slice(p,p+skip)+v;p+=skip+len}return r+s.slice(p)}
function patch(s){
return s.replace("el18(row,'b',m.score.toLocaleString())","row.prepend(document.createTextNode(icons24[m.icon||0]+' '));if(e.id==='party18'&&m.id!==v.self)el18(row,'button','Amigos',()=>window.friends24());el18(row,'b',m.score.toLocaleString())")
.replace("if(!v.cup)saveButton18", "if(!v.cup)saveButton18")
.replace("room18?.setup?240:700","room18?.setup?110:1200")
.replace("if(playing&&!c.dataset.play){c.open=false","if(playing&&!c.dataset.play){c.open=true")
.replace("cockpit23();hub24()","cockpit23();hub24()")
.replaceAll('score/10000','score/250000').replaceAll('record/10000','record/250000').replaceAll('i*i*10000','i*i*250000').replaceAll('10000*','250000*')
.replace('images21.map(b=>createImageBitmap','images21.map(b=>b&&createImageBitmap')
.replace('init20();init19();init21();cockpit23();','init20();init19();init21();hubInit24();cockpit23();hub24();')
.replace('if(!art21||!$(\'trailPick21\'))return',"$&;restrict24()")
.replace('if(web18)share21(root,n,score);',"if(n!=='J2'||crew!==1)award24(root,score,group18());")
.replace("else share21(panel,me.name,me.total,'cup')","else award24(panel,me.total,'cup')")
.replace("if(scope21==='all')el18(n,'small',modeName21(detail))","if(scope21==='all')el18(n,'small',modeName21(detail))")
.replace("let record=ranks18(group18())[0]?.[1]||0","let record=me24.total")
.replace("T('RECORDE LOCAL  ','LOCAL BEST  ')+record.toLocaleString()","T('RECORDE LOCAL  ','LOCAL BEST  ')+(ranks18(group18())[0]?.[1]||0).toLocaleString()")
.replace('if(started16)return;started16=true','if(started16)return;current24=crypto.randomUUID();started16=true')
.replace("if(playing&&!c.dataset.play){c.open=false","if(playing&&!c.dataset.play){c.open=true")
.replace("if(!$(\'hangar\').hidden&&scope21","if((!$('hangar').hidden||document.body.classList.contains('flight23'))&&scope21")
.replace('skin=false;prepare()',()=>read('profile.js')+'\nskin=false;prepare()').replaceAll('2.3\'','2.5\'')}
let blocks=[0,1,2,3,4,5,6,7,12,14].map(i=>fs.readFileSync('block'+i+'.bin').toString('base64'))
for(let [h,s] of [[html,source],[swap(html,u),swap(source,j)]]){
 let js=require('./patch25.cjs')(patch(s),read,u,j,html,source);new (require('vm').Script)(js)
 blocks.push(...[h.replace('ARCADE     2.3','ARCADE     2.5')+'<style>'+read('profile.css')+read('mobile25.css')+'</style>',js].map(x=>z.gzipSync(x).toString('base64')))
}
let page='<!doctype html><meta charset=utf-8><title>GodArtz Pinball</title><body style="background:#090d20;color:#76fff1;font:20px monospace;text-align:center;padding:12vh">GODARTZ / ARCADE · Conectando…<script>const assets24='+JSON.stringify(blocks)+';\n'+read('loader.js')+'</script>'
fs.mkdirSync('dist/server',{recursive:true})
fs.mkdirSync('dist/.openai',{recursive:true})
if(fs.existsSync('.openai/hosting.json'))fs.copyFileSync('.openai/hosting.json','dist/.openai/hosting.json')
fs.cpSync('drizzle','dist/drizzle',{recursive:true})
let worker='const GAME='+JSON.stringify(page)+';\n'+read('oauth25.js')+'\n'+read('server.js').replace('//ACCOUNT',()=>read('account25.js').replace('/*CODES*/',read('coupons.json'))).replace('//ROOMS',()=>read('rooms.js')).replace('Uint8Array.from(atob(GAME),x=>x.charCodeAt(0))','GAME').replace('charset=windows-1252','charset=utf-8')
write('dist/server/index.js',worker)
console.log('gzip',z.gzipSync(worker).length)

