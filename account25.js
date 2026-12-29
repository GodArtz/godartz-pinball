const look25=({founder,gifts,tag,banner,portrait,unlocked})=>({founder,gifts,tag,banner,portrait,unlocked})
async function stats25(uid){
return first(`SELECT coalesce(sum(score),0) total,count(*) games,coalesce(max(score),0) best,coalesce(sum(hits),0) hits,coalesce(sum(missions),0) missions,
count(distinct mode) modes,count(distinct date(ts/1000,'unixepoch')) days,
count(case when mode LIKE '2-%' or mode='cup' then 1 end) net,
coalesce(max(case when mode LIKE '2-%' or mode='cup' then score end),0) netBest,
count(case when mode LIKE '3-%' then 1 end) bots,
count(case when mode LIKE '_-1-%' then 1 end) chaos,
count(case when mode LIKE '_-3-%' then 1 end) custom,
count(case when mode='luigi' then 1 end) luigi
FROM matches WHERE uid=?`,uid)}
if(act==='redeem'){
 const n=(/*CODES*/)[await hash(String(q.code).trim().toUpperCase())]
 if(!n)fail('Código inválido')
 if(n===12){
 if(!user.secret)fail('Crie a conta e guarde a chave primeiro')
 if(!user.founder&&(await first('SELECT 1 FROM pilots WHERE founder=1')))fail('Já utilizado')
 await run('UPDATE pilots SET founder=1 WHERE id=?',uid)
 }else await run('UPDATE pilots SET unlocked=unlocked | ? WHERE id=?',n===11?1023:1<<(n-1),uid)
 return {n,...look25(await first('SELECT * FROM pilots WHERE id=?',uid))}
}
if(act==='gift'){
 if(!user.founder||!Number.isInteger(q.n)||q.n<1||q.n>10||!await first('SELECT id FROM pilots WHERE id=?',other))fail('Sem permissão')
 await run('UPDATE pilots SET gifts=gifts | ? WHERE id=?',1<<(q.n-1),other);return {}
}
if(act==='profile'&&q.tag!=null){
 for(let k of [q.tag,q.banner])if(!Number.isInteger(k)||k<0||k>59||k>=50&&!user.founder&&!(user.gifts&(1<<(k-50))))fail('Visual bloqueado')
 let photo=q.portrait||''
 if(typeof photo!=='string'||photo.length>8500||photo&&!/^data:image\/jpeg;base64,[\w+/=]+$/.test(photo))fail('Foto inválida')
 await run('UPDATE pilots SET portrait=?,tag=?,banner=? WHERE id=?',photo,q.tag,q.banner,uid)
}
q.founder=user.founder;q.tag=user.tag;q.banner=user.banner

