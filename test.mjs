import assert from 'node:assert/strict'
function client(){
 let cookie=''
 return async(action,extra={})=>{
 let r=await fetch('http://127.0.0.1:8344/api',{method:'POST',headers:{'content-type':'application/json',cookie},body:JSON.stringify({action,...extra})})
 cookie=r.headers.get('set-cookie')?.split(';')[0]||cookie
 let v=await r.json()
 if(v.error)throw Error(action+' '+v.error)
 return v}
}
let a=client(),b=client(),c=client(),A=await a('me'),B=await b('me')
assert.notEqual(A.id,B.id)
let {code}=await a('profile',{register:true,nick:'Estrela',icon:8})
await a('preferences',{owner:A.id,settings:'{"orb21":"0"}'})
let match=crypto.randomUUID(),mode='0-0-0-0'
for(let id of [match,match,crypto.randomUUID()])await a('award',{owner:A.id,match:id,mode,score:500000})
await c('login',{code})
let v=await c('me');assert.equal(v.total,1000000);assert.equal(v.games,2);assert.equal(v.icon,8);assert.equal(JSON.parse(v.prefs).orb21,'0')
assert.equal((await c('chart21',{mode})).rows[0][1],500000)
await a('friend',{other:B.id});await assert.rejects(a('message',{other:B.id,body:'test'}))
await b('friend',{other:A.id});await a('message',{other:B.id,body:'Privada'})
assert.equal((await b('social',{other:A.id})).messages.at(-1).body,'Privada')
assert(!(await b('social')).messages.some(x=>x.body==='Privada'))
let r=await a('create',{limit:10,pass:'test'}),id=r.id
await assert.rejects(b('join',{id,pass:'wrong'}))
let s=await b('join',{id,pass:'test'})
assert.equal(s.members.length,2)
await a('chat',{id,key:r.key,body:'Sala'})
let start=await a('start',{id,key:r.key,setup:[0,0,1,1,1,1,0]})
assert.equal(start.active.length,2)
let pulse=await b('pulse',{id,key:s.key})
assert.equal(pulse.chat[0][2],'Sala')
await b('chat',{id,key:s.key,body:'Durante'})
assert.equal((await a('pulse',{id,key:r.key})).chat.at(-1)[2],'Durante')
await b('friend',{other:A.id,block:true});await assert.rejects(a('social',{other:B.id}))
console.log('OK · sessions, progression, dedup, settings, rankings, friends, DM, private room, start, chat, block')
