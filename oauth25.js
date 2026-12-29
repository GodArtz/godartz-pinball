const providers={
 github:['https://github.com/login/oauth/authorize','https://github.com/login/oauth/access_token','https://api.github.com/user','read:user'],
 google:['https://accounts.google.com/o/oauth2/v2/auth','https://oauth2.googleapis.com/token','https://openidconnect.googleapis.com/v1/userinfo','openid profile'],
 discord:['https://discord.com/oauth2/authorize','https://discord.com/api/oauth2/token','https://discord.com/api/users/@me','identify'],
 facebook:['https://www.facebook.com/dialog/oauth','https://graph.facebook.com/oauth/access_token','https://graph.facebook.com/me','public_profile'],
 x:['https://x.com/i/oauth2/authorize','https://api.x.com/2/oauth2/token','https://api.x.com/2/users/me','users.read tweet.read']}
const available=env=>Object.keys(providers).filter(k=>env[k+'_ID']&&env[k+'_SECRET'])
async function oauth25(req,env){
 const u=new URL(req.url),k=u.pathname.split('/')[2],db=env.DB
 if(!available(env).includes(k))return new Response('Provedor inativo',{status:404})
 const [authorize,endpoint,info,scope]=providers[k],client_id=env[k+'_ID'],client_secret=env[k+'_SECRET'],redirect_uri=u.origin+'/auth/'+k+'/callback'
 const cookie=req.headers.get('cookie')||'',ticket=await hash(cookie.match(/(?:^|; *)pilot24=([a-f0-9]{64})/)?.[1]||'')
 let user=await db.prepare('SELECT p.id,p.secret FROM tickets t JOIN pilots p ON t.uid=p.id WHERE t.key=? AND t.expires>?').bind(ticket,Date.now()).first()
 if(!user||user.secret)return new Response('Abra o perfil de convidado novamente.',{status:403})
 const go=(location,c)=>new Response(null,{status:303,headers:{location,'Set-Cookie':c+'; Secure; HttpOnly; Path=/; SameSite=Lax','Cache-Control':'no-store'}})
 if(u.pathname==='/auth/'+k){
 let v=token()+token(),state=await hash(v+k+ticket),code_challenge=btoa(String.fromCharCode(...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(v))))).replaceAll('+','-').replaceAll('/','_').replaceAll('=','')
 return go(authorize+'?'+new URLSearchParams({client_id,redirect_uri,scope,response_type:'code',state,code_challenge,code_challenge_method:'S256'}),'flow25='+v+'; Max-Age=600')
 }
 let code=u.searchParams.get('code'),v=cookie.match(/(?:^|; *)flow25=([a-f0-9]{64})/)?.[1]
 if(!v||!code||await hash(v+k+ticket)!==u.searchParams.get('state'))throw Error()
 let headers={Accept:'application/json','User-Agent':'GodArtz-Pinball'}
 if(k==='x')headers.Authorization='Basic '+btoa(client_id+':'+client_secret)
 let auth=await fetch(endpoint,{method:'POST',headers,body:new URLSearchParams({client_id,...(k==='x'?{}:{client_secret}),code,code_verifier:v,redirect_uri,grant_type:'authorization_code'})})
 let access=(await auth.json()).access_token;if(!access)throw Error()
 let res=await fetch(info,{headers:{...headers,Authorization:'Bearer '+access}})
 if(!res.ok)throw Error()
 let data=await res.json(),sub=String(data.sub||data.id||data.data?.id||'')
 if(!sub)throw Error()
 let old=await db.prepare('SELECT uid FROM identities WHERE provider=? AND subject=?').bind(k,sub).first(),uid=old?.uid||user.id
 let jobs=[]
 if(!old)jobs.push(db.prepare('INSERT INTO identities VALUES(?,?,?)').bind(k,sub,uid),db.prepare('UPDATE pilots SET secret=? WHERE id=? AND secret IS NULL').bind(await hash(token()+token()),uid))
 else if(uid!==user.id){
 jobs.push(db.prepare('UPDATE matches SET uid=? WHERE uid=? AND EXISTS(SELECT 1 FROM pilots WHERE id=? AND secret IS NULL)').bind(uid,user.id,user.id),db.prepare('UPDATE pilots SET unlocked=unlocked | (SELECT unlocked FROM pilots WHERE id=?) WHERE id=?').bind(user.id,uid))
 }
 let s=token()+token()
 jobs.push(db.prepare('DELETE FROM tickets WHERE key=?').bind(ticket),db.prepare('INSERT INTO tickets VALUES(?,?,?)').bind(await hash(s),uid,Date.now()+2592000000))
 await db.batch(jobs)
 return go('/','pilot24='+s+'; Max-Age=2592000')
}
