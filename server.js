const token=()=>crypto.randomUUID().replaceAll('-',''),fail=s=>{throw Error(s)}
const hash=async s=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s))),x=>x.toString(16).padStart(2,'0')).join('')
function game(q,row){
 let rooms=new Map(),people=new Map(),invite=''
 if(row){let r=JSON.parse(row.body);r.users=new Map(r.users);rooms.set(r.id,r)}
 //ROOMS
 let result=api(q)
 return [result,rooms.values().next().value]
}
async function handle(req,db,headers,env){
 const q=await req.json(),act=q.action,now=Date.now(),stmt=(s,...a)=>db.prepare(s).bind(...a),first=(...a)=>stmt(...a).first(),run=(...a)=>stmt(...a).run(),rows=async(...a)=>(await stmt(...a).all()).results
 const ticket=await hash(req.headers.get('cookie')?.match(/(?:^|; *)pilot24=([a-f0-9]{64})/)?.[1]||'')
 let user=await first('SELECT p.* FROM pilots p JOIN tickets t ON t.uid=p.id WHERE t.key=? AND t.expires>?',ticket,now)
 async function issue(id){
 let s=token()+token();await run('INSERT INTO tickets VALUES(?,?,?)',await hash(s),id,now+2592000000)
 headers['Set-Cookie']='pilot24='+s+'; HttpOnly; Path=/; SameSite=Lax; Max-Age=2592000'+(req.url.startsWith('https:')?'; Secure':'')
 }
 if(act==='login'){
 let u=await first('SELECT id FROM pilots WHERE secret=?',await hash(String(q.code).trim()))
 if(!u)fail('Chave inválida')
 await issue(u.id);return {}
 }
 if(act==='logout'){await run('DELETE FROM tickets WHERE key=?',ticket);return {}}
 if(!user&&act==='me'){
 let id=token();await run('INSERT INTO pilots(id,name,seen) VALUES(?,?,?)',id,'Piloto-'+id.slice(0,5),now);await issue(id)
 user=await first('SELECT * FROM pilots WHERE id=?',id)
 }
 if(!user)fail('Sessão expirada. Atualize a página.')
 let uid=user.id,other=String(q.other||''),name=user.name
 //ACCOUNT
 q.uid=uid;q.name=name;if(act!=='profile')q.icon=user.icon
 if(act==='me'||act==='profile'){
 let code
 if(act==='profile'){
 name=String(q.nick||'').trim().replace(/[^\p{L}\p{N} _.-]/gu,'').slice(0,20)||name
 if(q.register&&!user.secret)code=token()+token()
 await run('UPDATE pilots SET name=?,icon=?,secret=coalesce(secret,?) WHERE id=?',name,Math.abs(q.icon|0)%12,code?await hash(code):null,uid)
 user=await first('SELECT * FROM pilots WHERE id=?',uid)
 }
 const a=await stats25(uid)
 return {...a,...look25(user),providers:available(env),id:uid,name,icon:user.icon,account:!!user.secret,code,prefs:user.prefs}
 }
 if(act==='preferences'){if(q.owner!==uid)fail('Sessão alterada')
 if(typeof q.settings!=='string'||q.settings.length>16000)fail('Tamanho')
 await run('UPDATE pilots SET prefs=? WHERE id=?',q.settings,uid);return {}
 }
 if(act==='presence'){
 await run('UPDATE pilots SET seen=?,playing=? WHERE id=?',now,+!!q.playing,uid)
 return first('SELECT count(*) here,coalesce(sum(playing),0) playing FROM pilots WHERE seen>?',now-20000)
 }
 if(act==='bye')return {}
 if(act==='award'||act==='save21'){if(q.owner!==uid)fail('Sessão alterada')
 if(!Number.isSafeInteger(q.score)||q.score<0||q.score>99999999999||!/^([0-3]-[0-3]-[012]-(0|1|3|5|10)|cup|luigi)$/.test(q.mode)||!/^[a-f0-9-]{36}$/.test(q.match||''))fail('Resultado inválido')
 let result=await run('INSERT OR IGNORE INTO matches(id,uid,mode,score,ts,detail,quit,missions,hits) VALUES(?,?,?,?,?,?,?,?,?)',uid+q.match,uid,q.mode,q.score,now,String(q.detail||'').slice(0,160),+!!q.quit,Math.max(0,q.missions|0),Math.max(0,q.hits|0))
 return {...await stats25(uid),added:!!result.meta.changes}
 }
 if(act==='chart21'){
 let global=q.mode==='all'
 let data=await rows('SELECT p.name,max(m.score) score,m.mode,m.detail,m.quit,p.id,p.founder,p.tag,p.banner,(SELECT sum(score) FROM matches WHERE uid=p.id) career FROM matches m JOIN pilots p ON p.id=m.uid WHERE (? OR m.mode=?) GROUP BY p.id ORDER BY score DESC,p.id LIMIT 100',+global,String(q.mode))
 return {rows:data.map(x=>[x.name,x.score,x.mode,x.detail,x.quit,x.founder,x.tag,x.banner,x.career])}
 }
 if(act==='social'||act==='message'||act==='friend'){
 let friend=async (a,b)=> (await first('SELECT status FROM links WHERE owner=? AND target=?',a,b))?.status
 if(act==='friend'){
 if(uid===other||!await first('SELECT id FROM pilots WHERE id=?',other))fail('Perfil inválido')
 if(q.block)await run("INSERT OR REPLACE INTO links VALUES(?,?,'blocked')",uid,other)
 else if(q.remove)await run('DELETE FROM links WHERE owner=? AND target=?',uid,other)
 else if(await friend(other,uid)!=='blocked')await run("INSERT OR REPLACE INTO links VALUES(?,?,'yes')",uid,other)
 return {}
 }
 let ch='global'
 if(other){
 if(await friend(uid,other)!=='yes'||await friend(other,uid)!=='yes')fail('A amizade precisa ser aceita')
 ch=[uid,other].sort().join(':')
 }
 if(act==='message'){
 let body=String(q.body||'').trim().slice(0,220)
 if(!body)fail('Mensagem vazia')
 let ok=await run('INSERT INTO messages(uid,ch,body,ts) SELECT ?,?,?,? WHERE NOT EXISTS(SELECT 1 FROM messages WHERE uid=? AND ts>?)',uid,ch,body,now,uid,now-1200)
 if(!ok.meta.changes)fail('Espere um instante')
 await run('DELETE FROM messages WHERE ch=? AND id NOT IN (SELECT id FROM messages WHERE ch=? ORDER BY id DESC LIMIT 60)',ch,ch)
 return {}
 }
 let users=await rows("SELECT p.id,p.name,p.icon,p.founder,p.tag,p.banner,p.gifts,p.portrait,(SELECT coalesce(sum(score),0) FROM matches WHERE uid=p.id) total,p.seen,p.playing,a.status mine,b.status theirs FROM pilots p LEFT JOIN links a ON a.owner=? AND a.target=p.id LEFT JOIN links b ON b.owner=p.id AND b.target=? WHERE p.id!=? AND (p.seen>? OR a.status IS NOT NULL OR b.status IS NOT NULL) AND coalesce(b.status,'')!='blocked' ORDER BY a.status DESC,b.status DESC,p.seen DESC LIMIT 100",uid,uid,uid,now-20000)
 let messages=await rows("SELECT p.name,p.icon,m.body,p.founder,p.tag,p.banner FROM messages m JOIN pilots p ON p.id=m.uid WHERE m.ch=? AND NOT EXISTS(SELECT 1 FROM links WHERE owner=? AND target=p.id AND status='blocked') ORDER BY m.id DESC LIMIT 50",ch,uid)
 return {users,messages:messages.reverse(),now}
 }
 if(act==='list')return (await rows('SELECT summary FROM rooms WHERE ts>? ORDER BY ts DESC LIMIT 60',now-35000)).map(r=>JSON.parse(r.summary))
 if(['create','join'].includes(act))q.pass=q.pass?await hash(String(q.pass)):'';if(act==='create')await run('DELETE FROM rooms WHERE ts<?',now-35000)
 for(let i=0;i<7;i++){
 let row=act==='create'?null:await first('SELECT * FROM rooms WHERE id=? AND ts>?',String(q.id),now-35000)
 if(!row&&act!=='create')fail('gone')
 let [v,r]=game(q,row)
 if(!r){if(row)await run('DELETE FROM rooms WHERE id=? AND rev=?',row.id,row.rev);return v}
 let summary=JSON.stringify({id:r.id,name:r.name,count:r.users.size,limit:r.limit,locked:!!r.pass,running:!!r.rules,cup:r.cup})
 let data=JSON.stringify({...r,users:[...r.users]})
 if(!row){await run('INSERT INTO rooms VALUES(?,0,?,?,?)',r.id,now,summary,data);return v}
 if((await run('UPDATE rooms SET rev=rev+1,ts=?,summary=?,body=? WHERE id=? AND rev=?',now,summary,data,r.id,row.rev)).meta.changes)return v
 }
 fail('busy')
}
export default {async fetch(req,env){
 let path=new URL(req.url).pathname
 if(path.startsWith('/auth/')&&req.method==='GET')return oauth25(req,env).catch(()=>new Response('Falha no login. Volte ao jogo e tente novamente.',{status:400}))
 if(path==='/'&&req.method==='GET')return new Response(Uint8Array.from(atob(GAME),x=>x.charCodeAt(0)),{headers:{'Content-Type':'text/html; charset=windows-1252','Referrer-Policy':'no-referrer','X-Frame-Options':'DENY'}})
 if(path!=='/api'||req.method!=='POST'||req.headers.get('content-type')!=='application/json'||Number(req.headers.get('content-length'))>42000||req.headers.get('sec-fetch-site')==='cross-site')return new Response('Invalid',{status:403})
 let headers={'Cache-Control':'no-store'}
 try{return Response.json(await handle(req,env.DB,headers,env),{headers})}catch(e){return Response.json({error:/SQL|D1|undefined/i.test(e.message)?'Servidor indisponível':e.message.slice(0,80)},{headers})}
}}

