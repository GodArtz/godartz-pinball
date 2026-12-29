const all=r=>[...r.users.values()],live=r=>all(r).filter(m=>r.active.includes(m.id)),alive=r=>live(r).filter(m=>!m.out)
function round(r,n){
 r.turn++;r.start=n+3500;r.end=false;r.pause=0;r.back=0;r.ask=0;r.until=0
 r.active=r.cup?r.queue.splice(0,2):all(r).map(m=>m.id)
 for(let m of all(r))Object.assign(m,{hp:100,out:false,score:0,yes:false,resume:false,again:false,events:[],pic:'',drain:0,sent:0,shield:0,seq:0})
}
function conclude(r,n){
 let order=live(r).sort((a,b)=>Number(a.out)-Number(b.out)||b.hp-a.hp||b.score-a.score)
 let w=order[0]
 if(r.cup&&w){for(let m of order)m.total=(m.total||0)+m.score;
 w.wins++;r.queue.push(w.id);r.history.push(order.map(m=>m.name+' : '+m.score).join('  /  ')+' > '+w.name)
 if(r.queue.length>1){round(r,n+2000);return}
 }
 r.winner=w?.id;r.end=true;r.pause=r.back=r.ask=0
}
function remove(r,p,n){
 r.users.delete(p.key);r.queue=r.queue.filter(i=>i!==p.id)
 if(!r.users.size)return rooms.delete(r.id)
 if(r.host===p.key)r.host=r.users.keys().next().value
 if(r.rules&&!r.end&&r.active.includes(p.id)&&alive(r).length<=1)conclude(r,n)
}
function api(q,n=Date.now()){
if(['save21','chart21'].includes(q.action))return chart(q)
 for(let [id,x] of people)if(n-x.t>18000)people.delete(id)
 for(let r of rooms.values())for(let m of all(r))if(n-m.seen>35000)remove(r,m,n)
 if(q.action==='bye'){people.delete(q.tab);return {}}
 if(q.action==='presence'){
 if(typeof q.tab==='string'&&q.tab.length<60&&people.size<2000)people.set(q.tab,{t:n,person:typeof q.person==='string'?q.person.slice(0,60):q.tab,playing:q.playing===true})
 let p=[...people.values()];return {here:new Set(p.map(x=>x.person)).size,playing:new Set(p.filter(x=>x.playing).map(x=>x.person)).size}
 }
 let summary=r=>({id:r.id,name:r.name,count:r.users.size,limit:r.limit,locked:!!r.pass,running:!!r.rules,cup:r.cup})
 if(q.action==='list')return [...rooms.values()].sort((a,b)=>b.cup-a.cup).map(summary)
 let r=rooms.get(q.id),p=r?.users.get(q.key)
 if(['join','create'].includes(q.action)){
 let name=String(q.name||'').trim().slice(0,20);if(!name)fail('name')
 if(q.action==='create'){
 if(rooms.size>=60)fail('full')
 r={id:token().slice(0,12),name:String(q.title||name).slice(0,32),cup:!!q.cup,pass:String(q.pass||'').slice(0,64),limit:Math.max(q.cup?3:2,Math.min(10,q.limit|0)),turn:0,active:[],queue:[],history:[],users:new Map()};rooms.set(r.id,r)
 }
 if(!r)fail('gone')
 if(r.pass!==String(q.pass||''))fail('password')
 if(r.rules||r.users.size>=r.limit)fail('full')
 if(all(r).some(m=>m.name.toLowerCase()===name.toLowerCase()))fail('duplicate')
 p={name,founder:q.founder,tag:q.tag,banner:q.banner,icon:q.icon,uid:q.uid,id:token().slice(0,9),key:token(),score:0,hp:100,wins:0,events:[]}
 r.users.set(p.key,p);r.host??=p.key
 }
 if(!r||!p||p.uid!==q.uid)fail('gone')
 p.seen=n
 r.chat??=[];r.msg??=0
 if(q.action==='chat'){
 let body=String(q.body||'').trim().replace(/\s+/g,' ').slice(0,220)
 if(!body||n-(p.post||0)<750)fail('slow')
 p.post=n;r.chat.push([++r.msg,p.name,body]);if(r.chat.length>50)r.chat.shift();return {ok:true}
 }
 if(q.action==='leave'){remove(r,p,n);return {}}
 const members=all(r)
 if(q.action==='start'&&!r.rules){
 if(p.key!==r.host||members.length<(r.cup?3:2))fail('wait')
 let a=q.setup
 if(!Array.isArray(a)||![7,8].includes(a.length)||a.length===8&&(a[7]<0||a[7]>7)||!a.every(Number.isInteger)||![0,1,3].includes(a[0])||![0,1,2].includes(a[1])||![1,3,5,10].includes(a[2])||a.slice(3,5).some(v=>v<1||v>300)||a[5]<1||a[5]>10||a[6]<0||a[6]>3)fail('rules')
 r.rules=a;r.queue=members.map(m=>m.id);round(r,n)
 }
 if(r.end&&q.action==='again'){
 p.again=true
 if(members.length>=(r.cup?3:2)&&members.every(m=>m.again)){
 r.queue=members.map(m=>m.id).reverse();r.history=[];members.forEach(m=>m.total=m.wins=0);round(r,n)
 }}
 if(r.rules&&!r.end&&q.turn===r.turn){
 let voters=alive(r),can=voters.includes(p),mode=r.rules[1]
 if(r.ask&&n>r.ask+15000){r.ask=0;members.forEach(m=>m.yes=false)}
 if(r.back&&n>=r.back){r.start+=r.back-r.pause;r.back=r.pause=0;members.forEach(m=>{m.resume=m.yes=false})}
 if(can&&q.action==='pause'&&!r.pause&&n>=r.start){r.ask ||= n;p.yes=true}
 if(can&&q.action==='no'&&r.ask){r.ask=0;members.forEach(m=>m.yes=false)}
 if(r.ask&&voters.every(m=>m.yes)){r.pause=n;r.ask=0}
 if(r.pause&&!r.back){
 if(can&&q.action==='resume')p.resume=true
 if(voters.every(m=>m.resume))r.back=n+1000
 }
 if(can&&n>=r.start&&!r.pause){
 if(Number.isSafeInteger(q.score)&&q.score>p.score)p.score=q.score
 if(typeof q.pic==='string'&&q.pic.length<33000&&/^data:image\/jpeg;base64,[\w+/=]+$/.test(q.pic))p.pic=q.pic
 if(!mode&&q.lost)p.out=true
 if(mode===2&&q.drain&&n-(p.drain||0)>1400){p.hp=Math.max(0,p.hp-12);p.drain=n;p.out=!p.hp}
 if(q.mission===true&&!p.out&&Number.isInteger(q.attack)&&q.attack>=1&&q.attack<=14&&n-p.sent>=2000&&(r.rules[0]===1||![1,5,10,12,14].includes(q.attack))){
 let targets=alive(r).filter(m=>m!==p);let t=targets[0]
 if(targets.length>1)t=targets[Math.floor(Math.random()*targets.length)]
 if(t){
 p.sent=n
 let hit=mode===2?(q.mission?22:8):0
 if(mode===2){if(q.mission)p.hp=Math.min(100,p.hp+6);t.hp=Math.max(0,t.hp-hit);t.out=!t.hp}
 p.events.push([q.attack,t.name,true,hit]);t.events.push([q.attack,p.name,false,hit])
 }}
 }
 if(!r.pause&&(alive(r).length<=1||(mode===1&&n>=r.start+r.rules[2]*60000+650)))conclude(r,n)
 }
 let watch=live(r).find(m=>m.id===q.watch&&m!==p)||live(r).find(m=>m!==p)
 return {...summary(r),chat:r.chat.filter(a=>a[0]>(q.since|0)),invite,key:p.key,self:p.id,setup:r.rules,turn:r.turn,delay:r.start?(r.pause||n)-r.start:0,finished:!!r.end,winner:r.winner,history:r.history,active:r.active,ask:!!r.ask,frozen:!!r.pause,back:r.back?Math.max(0,r.back-n):0,events:p.events.splice(0),watch:watch?.id,pic:q.hide?'':watch?.pic,members:members.map(m=>({id:m.id,founder:m.founder,tag:m.tag,banner:m.banner,icon:m.icon,uid:m.uid,name:m.name,host:m.key===r.host,score:m.score,hp:m.hp,lost:!!m.out,again:m.again,yes:m.yes,resume:m.resume,total:m.total||0,wins:m.wins}))}
}
