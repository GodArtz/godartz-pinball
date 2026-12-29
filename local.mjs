import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
import http from 'node:http'
import worker from './dist/server/index.js'
const db=new DatabaseSync(process.env.DB_PATH||'arcade.sqlite')
if(!db.prepare("SELECT 1 FROM sqlite_master WHERE name='pilots'").get())db.exec(readFileSync('drizzle/0001.sql','utf8'))
if(!db.prepare("SELECT 1 FROM sqlite_master WHERE name='identities'").get())db.exec(readFileSync('drizzle/0002.sql','utf8'))
const DB={prepare(sql){let s=db.prepare(sql);return {bind(...a){return {first:()=>s.get(...a),all:()=>({results:s.all(...a)}),run:()=>({meta:s.run(...a)})}}}}}
http.createServer(async(req,res)=>{
 try{let body='';req.setEncoding('utf8');for await(let c of req)body+=c
 let r=await worker.fetch(new Request('http://localhost'+req.url,{headers:req.headers,method:req.method,body:body||undefined}),{DB})
 res.writeHead(r.status,Object.fromEntries(r.headers));res.end(Buffer.from(await r.arrayBuffer()))}catch{res.writeHead(500);res.end()}
}).listen(8344,'127.0.0.1',()=>console.log('http://127.0.0.1:8344/'))
