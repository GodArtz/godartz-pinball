import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
import worker from './dist/server/index.js'
const db=new DatabaseSync(':memory:')
db.exec(readFileSync('drizzle/0001.sql','utf8'))
db.exec("INSERT INTO pilots(id,name) VALUES('legacy','Before'); INSERT INTO matches VALUES('old','legacy','0-0-0-0',2000000,1)")
db.exec(readFileSync('drizzle/0002.sql','utf8'))
const DB={prepare(sql){let s=db.prepare(sql);return {bind(...a){return {first:()=>s.get(...a),all:()=>({results:s.all(...a)}),run:()=>({meta:s.run(...a)})}}}}}
function client(){
 let cookie=''
 return async(action,extra={})=>{
 let r=await worker.fetch(new Request('https://test.local/api',{method:'POST',headers:{'content-type':'application/json',cookie},body:JSON.stringify({action,...extra})}),{DB})
 cookie=r.headers.get('set-cookie')?.split(';')[0]||cookie
 let v=await r.json();if(v.error)throw Error(v.error);return v}
}
let a=client(),b=client(),c=client(),A=await a('me'),B=await b('me')
let match=crypto.randomUUID(),mode='2-3-0-0'
for(let id of [match,match,crypto.randomUUID()])await a('award',{owner:A.id,match:id,mode,score:2000000,detail:'300',quit:true,hits:40,missions:2})
await b('award',{owner:B.id,match,mode,score:123})
let {code}=await a('profile',{register:true,nick:'Estrela',icon:8})
await c('login',{code});let v=await c('me')
assert.equal(v.total,4000000);assert.equal(v.games,2);assert.equal(v.net,2);assert.equal(v.hits,80)
assert.equal((await b('me')).total,123)
assert.equal((await b('chart21',{mode:'all'})).rows[0][1],2000000)
assert.equal((await c('chart21',{mode})).rows[0][3],'300')
assert.equal((await c('chart21',{mode})).rows[0][4],1)
assert.equal(db.prepare('SELECT score FROM matches WHERE uid=?').get('legacy').score,2000000)
await assert.rejects(b('gift',{other:A.id,n:1}))
await assert.rejects(b('profile',{tag:52,banner:52}))
let r=await a('create',{limit:10}),id=r.id,s=await b('join',{id})
let start=await a('start',{id,key:r.key,setup:[3,0,1,300,300,5,0,4]})
let turn=start.turn;await new Promise(r=>setTimeout(r,3600))
await a('pulse',{turn,id,key:r.key,attack:3,mission:false})
assert.equal((await b('pulse',{turn,id,key:s.key})).events.length,0)
await a('pulse',{turn,id,key:r.key,attack:3,mission:true})
assert.equal((await b('pulse',{turn,id,key:s.key})).events.length,1)
console.log('OK • migration, isolated pilots, 2M x 2, duplicate, login, MAX, custom settings, retirement, permissions, missions')
