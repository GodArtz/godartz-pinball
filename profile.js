const me24=window.pilot24, icons24=['🚀','🪐','👾','🛸','🤖','🌙','☀️','💎','🐉','🌋','🦊','⭐']
const level24=()=>Math.min(51,1+Math.floor(Math.sqrt(me24.total/250000)))
const drops24=[[3,4,8,8],[6,9,7,7],[10,2,3,3],[14,5,6,6],[19,8,2,2],[24,10,10,10],[30,3,4,4],[36,6,5,5],[43,1,1,1],[50,7,9,9]]
const ids24=['table20','orb16','trailPick21']
function need24(i,n){return drops24.find(v=>v[i+1]===n)?.[0]||1}
function locks24(){
 ids24.forEach((id,i)=>{
 for(let sel of new Set([$(id),$(['tablePick20','ballPick20','trailPick21'][i])])){
 for(let opt of sel.options){opt.dataset.title??=opt.text;let n=need24(i,+opt.value);opt.text=opt.dataset.title+(n>level24()?' · 🔒 '+n:'')}
 }
 })
}
function restrict24(){
 ids24.forEach((id,i)=>{let n=need24(i,+$(id).value)
 if(n>level24()){let old=+prefs[['table21','orb21','trail21'][i]]||0;$(id).value=need24(i,old)<=level24()?old:0
 if($('hub24'))preview24(n)}
 })
}
let current24=crypto.randomUUID(),last24='',chatTarget24='',refresh24=()=>{}
async function award24(root,score,mode){
 let line=el18(root,'p','Salvando…'),id=current24
 async function save24(){try{
 let v=await api18('award',{score,mode,match:id,owner:me24.id});me24.total=v.total;me24.games++;me24.best=Math.max(score,me24.best);locks24();rank19(true)
 line.textContent='Carreira · '+v.total.toLocaleString()+' pts  /  Nv. '+level24()
 }catch{line.replaceChildren();el18(line,'button','Tentar salvar novamente',save24)}}
 await save24()
}
function preview24(n){
 let d=$('hub24');if(!d.open)d.showModal()
 $('body24').replaceChildren();chatTarget24='';refresh24=()=>{}
 let p=$('body24'),add=el18
 let row=add(p,'div');row.className='tabs24'
 for(let [l] of drops24){let b=add(row,'button',(level24()<l?'🔒 ':'')+l,()=>preview24(l));b.classList.toggle('chosen24',n===l)}
 let [l,t,b,r]=drops24.find(v=>v[0]===n);p.classList.toggle('locked25',!open25(l))
 add(p,'h3',(level24()<l?'Desbloqueio no nível ':'Liberado · nível ')+l+' · '+((l-1)**2*250000).toLocaleString()+' pts')
 let view=add(p,'div');view.className='display24'
 let plate=add(view,'canvas');plate.width=365;plate.height=416
 let ctx=plate.getContext('2d'),im=ctx.createImageData(365,416),m=core,old=m.theme22||0,field=canvas21(365,416)
 floor22(field,t)
 try{surface22(m,t,field);let ptr=m._inspect14(23)>>2,A=m.HEAP32
 for(let i=0;i<365*416;i++){let v=A[ptr+Math.floor(i/365)*600+i%365];im.data.set([v>>16&255,v>>8&255,v&255,255],4*i)}ctx.putImageData(im,0,0)}
 finally{if(old)floor22(field,old);surface22(m,old,field);clear21=true}
 let info=add(view,'div');add(info,'b',boardNames21[t]);let ball=add(info,'canvas');ball.width=ball.height=144
 ball.getContext('2d').drawImage(art21[1],[157,414,672,930,1187][(b-1)%5]-89,(b>5?552:246)-89,178,178,0,0,144,144)
 add(info,'p',ballNames21[b]);let trail=add(info,'canvas');trail.width=180;trail.height=48
 path21(trail.getContext('2d'),Array.from({length:23},(_,i)=>[10+i*7,24+Math.sin(i*.24)*11]),r,1)
 add(info,'p',tracks21[r]);if([t,b,r].every((x,i)=>+$(ids24[i]).value===x))add(info,'b',T20('✓ Equipado','✓ Equipped'));else if(l<=level24())add(info,'button','Equipar conjunto',()=>{ids24.forEach((id,i)=>$(id).value=[t,b,r][i]);apply20();d.close()})
}
function hub24(){
 let add=el18,button=(p,s,f)=>add(p,'button',s,f),bar=add(document.body,'div');bar.id='nav24'
 let d=add(document.body,'dialog');d.id='hub24';let nav=add(d,'div');nav.className='tabs24'
 let p=add(d,'div');p.id='body24'
 let error=e=>{let v=add(p,'p',e.message);v.style.color='#ffada3'}
 let busy=false
 function open(){p.classList.remove('locked25');if(!d.open)d.showModal();p.replaceChildren();refresh24=()=>{};chatTarget24=''}
 function profile(){
 open();let head=add(p,'h2',icons24[me24.icon]+'  '+me24.name+' · '+(me24.account?'Conta':'Convidado'))
 let status=add(p,'div');status.className='medal24';add(status,'strong',medal21(status,me24.total))
 add(p,'p',me24.total.toLocaleString()+' pontos de carreira · '+me24.games+' partidas · Recorde '+me24.best.toLocaleString())
 let n=level24()
 if(n<51){let prog=add(p,'progress');prog.max=250000*(2*n-1);prog.value=me24.total-(n-1)**2*250000;add(p,'small','Faltam '+(n*n*250000-me24.total).toLocaleString()+' pts para o nível '+(n+1))}
 let nick=add(p,'input');nick.maxLength=20;nick.value=me24.name;nick.placeholder='Apelido'
 let icon=me24.icon,row=add(p,'div');row.className='tabs24'
 icons24.forEach((s,i)=>{let b=button(row,s,()=>{icon=i;[...row.children].forEach((v,j)=>v.classList.toggle('chosen24',i===j))});b.classList.toggle('chosen24',i===icon)})
 async function save(register){
 if(busy)return;busy=true
 try{let v=await api18('profile',{nick:nick.value,icon,register});Object.assign(me24,v);$('nick18').value=v.name;prefs.pilot18=v.name
 if(v.code){open();add(p,'h2','Guarde sua chave de acesso');add(p,'p','Ela só aparece agora. Quem tiver a chave pode entrar na sua conta. Salve no gerenciador de senhas.');let key=add(p,'input');key.readOnly=true;key.value=v.code;key.onclick=()=>key.select();button(p,'Copiar chave',async()=>{try{await navigator.clipboard.writeText(v.code);key.select()}catch{key.select()}});delete me24.code}
 else profile()
 }catch(e){error(e)}finally{busy=false}}
 button(p,'Salvar perfil',()=>save(false))
 if(started16||room18){add(p,'p','Volte ao menu fora da sala para trocar de conta.');return}
 if(!me24.account){
 add(p,'p','Jogue como convidado neste navegador ou crie uma conta para acessar seu progresso em outro aparelho.')
 button(p,'Criar conta com meu progresso',()=>save(true))
 let input=add(p,'input');input.type='password';input.placeholder='Já tenho uma chave de acesso';input.autocomplete='current-password'
 button(p,'Entrar',async()=>{try{await api18('login',{code:input.value});window.changing24=true;location.reload()}catch(e){error(e)}})
 }else button(p,'Sair da conta',async()=>{if(confirm('Guardou a chave para entrar novamente?')){await api18('logout');window.changing24=true;location.reload()}})
 }
 function chat(other='',label='Global'){
 open();chatTarget24=other;add(p,'h3',label);let log=add(p,'div');log.className='log24'
 let input=add(p,'input');input.maxLength=220;input.placeholder='Mensagem · Enter para enviar'
 let last=''
 async function refresh(){try{
 let v=await api18('social',{other});if(!log.isConnected)return
 let stamp=JSON.stringify(v.messages);if(stamp===last)return;last=stamp;log.replaceChildren()
 for(let [name,icon,body] of v.messages){let item=add(log,'p');add(item,'b',icons24[icon]+' '+name+'  ');item.append(document.createTextNode(body))}
 if(!v.messages.length)add(log,'p','Nenhuma mensagem ainda.');log.scrollTop=log.scrollHeight
 }catch(e){if(log.isConnected){error(e);refresh24=()=>{}}}}
 async function send(){if(!input.value.trim())return;try{await api18('message',{other,body:input.value});input.value='';refresh()}catch(e){error(e)}}
 button(p,'Enviar',send);input.onkeydown=e=>{if(e.key==='Enter')send()};refresh24=refresh;refresh()
 }
 function social(){
 open();add(p,'h3','Pilotos · amigos e pedidos');let list=add(p,'div')
 async function refresh(){try{let v=await api18('social');if(!list.isConnected)return;list.replaceChildren()
 let ids=room18?.members?.map(m=>m.uid)||[]
 for(let u of v.users.sort((a,b)=>ids.includes(b.id)-ids.includes(a.id))){
 let row=add(list,'div');row.className='person24';let other=u.id,friend=u.mine==='yes'&&u.theirs==='yes'
 let change=async opts=>{try{await api18('friend',{other,...opts});refresh()}catch(e){error(e)}}
 add(row,'b',icons24[u.icon]+' '+u.name+' · '+(ids.includes(other)?'Na sala':v.now-u.seen>20000?'Offline':u.playing?'Jogando':'Online')+' #'+u.id.slice(0,5))
 if(friend)button(row,'Conversar',()=>chat(other,'Privado · '+u.name))
 if(u.mine!=='blocked')button(row,friend?'Remover':u.mine?'Cancelar pedido':u.theirs?'Aceitar':'+ Amigo',()=>change({remove:!!u.mine}))
 button(row,u.mine==='blocked'?'Desbloquear':'Bloquear',()=>change(u.mine==='blocked'?{remove:true}:{block:true}))
 }
 if(!v.users.length)add(list,'p','Nenhum outro piloto online agora.')
 }catch(e){error(e)}}
 refresh24=refresh;refresh()
 }
 window.friends24=social;for(let [title,fn] of [['Perfil',profile],['Recompensas',()=>preview24(drops24.find(v=>v[0]>level24())?.[0]||50)],['Amigos',social],['Global',()=>chat()],['Fechar',()=>d.close()]])button(nav,title,fn)
 let launch=button(bar,'',profile);launch.title='Perfil, recompensas e chat'
 $('nick18').value=me24.name;$('nick18').readOnly=true;$('nick18').onclick=profile
 for(let ev of ['keydown','keyup'])window.addEventListener(ev,e=>{if(d.open)e.stopImmediatePropagation()},true)
 d.onclose=()=>{p.replaceChildren();refresh24=()=>{};if(started16)$('screen').focus()}
 setInterval(()=>{if(d.open&&!document.hidden)refresh24()},4000)
 setInterval(()=>{launch.textContent=icons24[me24.icon]+' '+me24.name+' · Nv. '+level24();bar.hidden=!!started16&&$('hangar').hidden},300)
 button($('cock23').querySelector('aside>section'),'Perfil · Amigos · Chat',profile)
 locks24()
}
function hubInit24(){
 const extra=['angle25','force25','collision25','luigi25','spread25','tempo25','stock25','balls25','multi18','special18','preset18','sharp','fxLevel','musicLevel','max18','rate16','power16','gravity16','clock16','ammo16','level16','look16','sound16','music16']
 let obj=JSON.parse(prefs.extras24||'{}')
 for(let id of extra){let e=$(id);if(!e||obj[id]==null)continue;if(e.type==='checkbox')e.checked=obj[id];else e.value=obj[id];if(['fxLevel','musicLevel','look16','sharp'].includes(id))e.dispatchEvent(new Event('input',{bubbles:true}))}
 let last=me24.prefs
 function persist(){
 if(room18?.setup||window.changing24||localStorage.owner24!==me24.id)return
 for(let id of extra){let e=$(id);if(e)obj[id]=e.type==='checkbox'?e.checked:e.value}
 prefs.extras24=JSON.stringify(obj)
 let settings=JSON.stringify(Object.fromEntries(Object.entries(localStorage).filter(([k])=>/^(v16[a-z]+|table21|orb21|trail21|hide23|lang16|full15|bindings|extras24)$/.test(k))))
 if(settings===last)return
 last=settings;fetch('/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'preferences',owner:me24.id,settings}),keepalive:true}).catch(()=>last='')
 }
 window.addEventListener('pagehide',persist);setInterval(persist,2000)
}
