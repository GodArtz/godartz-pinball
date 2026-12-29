let mac25=/Mac|iPhone|iPad/.test(navigator.platform),last25=-100,luigi25=false,quit25=false,local25={},busy25=false
const pref25=id=>$(id).value, open25=l=>l<=level24()||!!(me24.unlocked&(1<<(drops24.find(d=>d[0]===l)?.[3]-1)))
function active25(i){[...$('hub24').firstChild.children].forEach((e,j)=>e.classList.toggle('chosen24',j===i))}
function mark25(sel,i){
 if(!sel)return
 let a=[...sel.options],value=sel.value
 for(let o of a){o.dataset.title??=o.text;let n=need24(i,+o.value),ok=open25(n)
 o.text=(ok?'':'🔒 ')+o.dataset.title+(ok?'':' · Nv. '+n);o.style.color=ok?'':'#959ab5'}
 let order=a.sort((a,b)=>need24(i,+a.value)-need24(i,+b.value))
 for(let o of order)sel.append(o)
 sel.value=value
}
function update25(){locks24();['tablePick20','ballPick20','trailPick21'].forEach((id,i)=>mark25(document.querySelector('[data-mirror="'+id+'"]'),i))}
function config25(){return (style===3||luigi25)?detail18()+' · '+val16('ammo')+' vidas · '+['↝','⚡','●↔●'].filter((_,i)=>flags25()&1<<i).join(' ')+(luigi25?' · '+$('spread25').value+' / '+$('tempo25').value:''):''}
async function flush25(){
 if(busy25)return
 busy25=true
 try{for(let k of Object.keys(prefs).filter(k=>k.startsWith('pending25.'+me24.id+'.'))){
 let req=JSON.parse(prefs[k]),v=await api18('award',req),before=level24()
 Object.assign(me24,v);prefs.removeItem(k);update25()
 let line=local25[k],newSet=drops24.filter(([l])=>l>before&&l<=level24()).map(d=>boardNames21[d[1]])
 delete local25[k];if(line)line.textContent=me24.name+' · +'+req.score.toLocaleString()+' · Σ '+v.total.toLocaleString()+' · Nv. '+level24()+(newSet.length?' · 🎁 '+newSet.join(', '):'')
 rank19(true)
 }}catch{for(let [k,v] of Object.entries(local25))if(prefs[k])v.textContent=T20('Pendente · tentando novamente','Pending · retrying')}finally{busy25=false}
}
function award24(root,score,mode){
 let k='pending25.'+me24.id+'.'+current24
 local25[k]=el18(root,'p',T20('Salvando…','Saving…'))
 prefs[k]=JSON.stringify({score:Math.max(0,Math.floor(score)),mode,match:current24,owner:me24.id,detail:config25(),quit:quit25,missions:game(core,3),hits:game(core,4)})
 return flush25()
}
function decorate25(e,u){
 if(!e)return
 let b=u.banner||0,n=u.tag||0,h=(b*137+204)%360,c=u.founder?'#ff454d':'hsl('+((n*137+167)%360)+' 95% 80%)'
 e.style.color=c;e.style.textShadow='0 0 '+(u.founder?10:2+n%7)+'px '+c
 e.style.background=u.founder?'linear-gradient(120deg,#240516,#861329,#260612)':(b%2?'repeating-linear-gradient('+(b*19%180)+'deg, transparent 0 8px,#ffffff0c 8px 10px),':'')+'linear-gradient('+b*21+'deg,hsl('+h+' 70% 23%),#101527)'
 e.style.borderLeft='3px solid '+c;e.style.padding='6px';e.style.borderRadius='5px'
 if(u.founder)e.prepend('♛ GODARTZ · ')
 if(u.portrait){let img=document.createElement('img');img.src=u.portrait;img.style='width:38px;height:38px;border-radius:50%;vertical-align:middle;margin-right:7px';e.prepend(img)}
 if(u.total!=null)e.append(' · Nv. '+Math.min(51,1+Math.floor(Math.sqrt(u.total/250000))))
}
function trophies25(){
 let out=[],data=[['total','Carreira',250000],['best','Recordista',100000],['games','Veterano',1],['hits','Impactos',50],['missions','Missões',1],['days','Presença',1],['bots','Versus bot',1],['chaos','Caos',1],['custom','Inventor',1],['luigi','Luigi',1],['net','Online',1],['netBest','Recorde online',100000]]
 for(let [k,title,base] of data)for(let i=0;i<10;i++){
 let target=base*[1,2,4,7,12,20,35,60,100,200][i]
 out.push({i,text:title+' '+(i+1)+' · '+['Comum','Incomum','Rara','Épica','Lendária'][i>>1]+' · '+target.toLocaleString(),ok:me24[k]>=target})}
 return out
}
function badges25(open,p){open();let list=trophies25();el18(p,'h2','🏆 '+list.filter(x=>x.ok).length+' / '+list.length);for(let t of list)el18(p,'div',(t.ok?'🏅 ':'🔒 ')+t.text).style.opacity=t.ok?1:.55}
function profile25(p){
 let a={portrait:me24.portrait,tag:me24.tag,banner:me24.banner},card=el18(p,'div'),draw=()=>{card.textContent=me24.name;decorate25(card,{...me24,...a})};draw()
 let file=el18(p,'input');file.type='file';file.accept='image/jpeg,image/png,image/webp'
 file.onchange=async()=>{if(!file.files[0])return;let im=await createImageBitmap(file.files[0]),g=canvas21(72,72),l=Math.min(im.width,im.height);g.drawImage(im,(im.width-l)/2,(im.height-l)/2,l,l,0,0,72,72);im.close();a.portrait=g.canvas.toDataURL('image/jpeg',.7);draw()}
 for(let k of ['tag','banner']){let s=el18(p,'select');for(let i=0;i<60;i++)if(i<50||me24.founder||me24.gifts&1<<(i-50))s.add(new Option((i>=50?'★ VIP ':k==='tag'?T20('Nome ','Name '):'Banner ')+(i+1),i));s.value=a[k];s.onchange=()=>{a[k]=+s.value;draw()}}
 for(let t of trophies25().filter(t=>t.ok).sort((a,b)=>b.i-a.i).slice(0,3))el18(p,'div','🏆 '+t.text)
 return a
}
function providers25(p){
 el18(p,'h3',T20('Criar conta ou entrar','Sign up or sign in'))
 for(let k of ['google','github','discord','facebook','x']){
 let b=el18(p,'button',k.toUpperCase(),()=>location.assign('/auth/'+k));b.disabled=!me24.providers.includes(k)}
 if(me24.providers.length<5)el18(p,'small',T20(' Opções apagadas aguardam ativação. A chave salva seu progresso.',' Dimmed providers are pending activation. Use an access key to save.'))
}
function gift25(row,u){
 let s=el18(row,'select');for(let i=1;i<=10;i++)s.add(new Option('VIP '+i,i))
 let b=el18(row,'button','🎁',async()=>{if(confirm(u.name+' · VIP '+s.value+'?')){await api18('gift',{other:u.id,n:+s.value});b.textContent='✓'}})
}
function redeem25(open,p){
 open();el18(p,'h2',T20('Resgatar código','Redeem code'))
 let input=el18(p,'input');input.type='password';input.placeholder='GODARTZ';input.autocomplete='off'
 let msg=el18(p,'div');msg.role='status'
 el18(p,'button',T20('Resgatar','Redeem'),async()=>{try{
 let v=await api18('redeem',{code:input.value});Object.assign(me24,v);update25();input.value='';msg.replaceChildren()
 if(v.n===12)msg.textContent='♛ GodArtz'
 for(let [,t,b,r] of drops24)if(v.n===11||v.n===r)el18(msg,'p','✓ '+[boardNames21[t],ballNames21[b],tracks21[r]].join(' · '))
 }catch(e){msg.textContent=e.message}})
}
function flags25(){return ['angle25','force25','collision25'].reduce((v,id,i)=>v|(+$(id).checked<<i),0)}
function setRules25(f,p,g){['angle25','force25','collision25'].forEach((id,i)=>$(id).checked=!!(f&1<<i));for(let e of [$('power16'),$('gravity16')])e.max=Math.max(50,p,g)}
function start25(){quit25=false;if(crew!==0)luigi25=false;luigi25=crew===0&&style===3&&$('luigi25').checked}
const val25=id=>+$(id).value
function rules25(){
 let grid=$('multi18').parentElement.parentElement
 for(let [id,pt,en] of [['angle25','Física sem sentido','Random direction'],['force25','Força sem sentido','Random force'],['collision25','Colisão entre bolas','Ball collisions'],['luigi25','Modo Luigi · assistir','Luigi · watch']]){
 let l=el18(grid,'label',T20(pt,en)),e=el18(l,'input');e.id=id;e.type='checkbox';e.checked=id==='collision25';e.onchange=()=>{style=3;sync()}}
 let b=el18(grid,'button',T20('Força colossal · 300','Colossal · 300'),()=>{style=3;$('luigi25').checked=false;sync();for(let e of fields.slice(0,2)){e.max=300;e.value=300}refresh16()})
 let budget=el18(grid,'strong')
 for(let [id,name] of [['spread25',T20('Impulso extra','Extra boost')],['tempo25',T20('Velocidade','Speed')]]){
 let l=el18(grid,'label',name);el18(l,'output');let e=el18(l,'input');Object.assign(e,{id,type:'range',min:0,max:500,value:100})}
 let fields=['power16','gravity16','spread25','tempo25'].map(id=>$(id))
 for(let [id,text] of [['balls25','Bolas simultâneas'],['stock25','Vidas']]){
 let l=el18(grid,'label',text);el18(l,'output');let e=el18(l,'input');Object.assign(e,{id,type:'range',min:0,max:500,value:id==='stock25'?150:50});fields.push(e)}
 let stored=JSON.parse(prefs.extras24||'{}')
 for(let e of [...fields,$('luigi25'),$('collision25'),$('angle25'),$('force25')]){
 if(stored[e.id]==null)continue
 if(e.type==='checkbox')e.checked=stored[e.id];else{if(+stored[e.id]>50)e.max=500;e.value=stored[e.id]}}
 if($('luigi25').checked||flags25()!==4)style=3
 function sync(changed){
 luigi25=crew===0&&style===3&&$('luigi25').checked
 $('luigi25').parentElement.hidden=!!crew
 $('multi18').parentElement.hidden=luigi25
 for(let e of fields.slice(2))e.parentElement.hidden=!luigi25
 budget.hidden=!luigi25;b.hidden=luigi25
 for(let e of fields.slice(0,2)){e.min=luigi25?0:1;e.max=luigi25?500:+e.value>50?300:50}
 let sum=()=>fields.reduce((v,e)=>v+Number(e.value),0)
 if(luigi25){for(let e of [changed,...fields].filter(Boolean))if(sum()>1250)e.value=Math.max(0,+e.value-(sum()-1250));$('multi18').value=Math.max(1,Math.ceil(val25('balls25')/50));$('ammo16').value=Math.max(1,Math.ceil(val25('stock25')/50));budget.textContent=sum()+' / 1250 · '+val18('multi')+' × '+val16('ammo')}
 refresh16();if(luigi25)$('stock16').hidden=true
 }
 for(let e of fields)e.addEventListener('input',()=>{style=3;sync(e)})
 $('style16').addEventListener('click',()=>{if(style!==3){$('luigi25').checked=false;setRules25(4,1,1)}sync()})
 window.syncRules25=()=>sync();$('crew16').addEventListener('click',sync.bind(null,null));sync()
}
function language25(lang){
 window.pt16=lang==='pt';localStorage.lang16=lang;history.replaceState(null,'','#'+lang)
 document.documentElement.lang=pt16?'pt-BR':'en'
 for(let p of new Set([core,...players16.map(p=>p.m)]))game(p,10,+pt16)
 let pairs=new Map(translations25.concat([['Perfil','Profile'],['Amigos','Friends'],['Recompensas','Rewards'],['Códigos','Codes'],['Desistir','Retire'],['Opções','Options'],['Menu principal','Main menu'],['Configurações','Settings'],['Mesa','Table'],['Bola','Ball'],['Rastro','Trail'],['Efeitos','SFX'],['Música','Music'],['Ver patentes','View ranks'],['Física sem sentido','Random direction'],['Força sem sentido','Random force'],['Colisão entre bolas','Ball collisions']]).map(([a,b])=>pt16?[b,a]:[a,b]))
 let it=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT)
 while(it.nextNode()){let n=it.currentNode,k=n.data.trim();if(!n.parentElement.closest('script,style,#log20,#friends25,.rows21,#party18')&&pairs.has(k))n.data=n.data.replace(k,pairs.get(k))}
 if(view17==='home'&&!room18)page17('home');refresh16();rank19(true)
}
function init25(){
 window.syncRules25?.();update25();flush25();setInterval(flush25,5000)
 let d=$('hub24'),tabs=d.firstChild
 tabs.addEventListener('click',e=>active25([...tabs.children].indexOf(e.target)))
 d.addEventListener('close',()=>active25(0));active25(0)
 let dock=el18(document.body,'details');dock.id='friends25';dock.open=innerWidth>=1600
 let header=el18(dock,'summary','Amigos'),list=el18(dock,'div')
 el18(dock,'button','＋ / Chat',()=>window.friends24())
 async function friends(){if(document.hidden)return;try{let v=await api18('social'),a=v.users.filter(u=>u.mine==='yes'&&u.theirs==='yes')
 list.replaceChildren();header.textContent=T20('Amigos','Friends')+' · '+a.filter(u=>v.now-u.seen<20000).length+'/'+a.length
 for(let u of a){let b=el18(list,'button',(v.now-u.seen<20000?'🟢 ':'○ ')+u.name,()=>dm25(u.id,u.name));decorate25(b,u)}
 }catch{header.textContent='Offline'}}
 friends();setInterval(friends,12000)
 let hud=el18(document.body,'div');hud.id='status25'
 let help=el18(document.body,'div');help.id='keys25'
 let pad=el18(document.body,'div');pad.id='touch25'
 let active=new Map()
 for(let j=0;j<2;j++)for(let i of [0,2,1]){
 let b=el18(pad,'button',['◀','▶','↑'][i]);b.dataset.player=j
 let press=down=>{if(!versus&&!training&&!style)input(codes[i],'pad'+i,down);else command16(players16[j],i,down)}
 b.onpointerdown=e=>{e.preventDefault();if(luigi25||paused||active.has(b))return;b.setPointerCapture(e.pointerId);active.set(b,e.pointerId);press(true)}
 b.onpointerup=b.onpointercancel=b.onlostpointercapture=e=>{if(active.get(b)===e.pointerId){active.delete(b);press(false)}}
 }
 el18(pad,'button','Ⅱ',()=>menuPause17(true))
 let typed=''
 window.addEventListener('keydown',e=>{
 if(!started16||paused||done16||d.open||e.repeat||e.target.closest('input,textarea,select')||e.ctrlKey||e.metaKey)return
 if(e.key.length===1)typed=(typed+e.key.toLowerCase()).slice(-6)
 if(typed==='saidai'){typed='';for(let p of players16)game(p.m,27)}
 },true)
 el18($('rest17'),'button',T20('Desistir','Retire'),async()=>{
 if(!confirm(T20('Encerrar e salvar o placar?','End and save score?')))return
 quit25=true
 if(room18){seq18++;await api18('leave').catch(()=>{});room18=null}
 results19([[me24.name,solo16.score]],T20('Desistiu','Retired'))
 })
 setInterval(()=>{
 if(!started16||done16||!solo16||document.hidden)return
 let n=core._lifeState(0),extra=core._lifeState(1)
 hud.textContent='● '+n+T20(' bolas',' balls')+'  +'+extra+' extra · '+game(core,26)+T20(' em jogo',' active')
 help.textContent=luigi25?'LUIGI · Ⅱ Esc':crew===1?'A D W  /  ← → ↑  · Esc':keys.slice(0,6).map(k=>k.replace('Key','').replace('Slash','/')).join('  ')+' · Esc · saidai'
 pad.classList.toggle('two',crew===1)
 if(luigi25&&!paused&&!core._lifeState(4)){let q=point(solo16);if(q&&q[0]>300&&q[1]>320&&q[3]<160)queue.push(2005)}
 },250)
}

