
const loc17=(p,e)=>window.pt16?p:e
let source17;let view17='',overlay17=false,theme17,played17=false
function beep17(n,rate=1,delay=0,gain=.35){
 if(!ac||!clips['SOUND'+n+'.WAV']||!audioReady)return
 let a=ac.createBufferSource(),v=ac.createGain();a.buffer=clips['SOUND'+n+'.WAV'];a.playbackRate.value=rate;v.gain.value=gain;a.connect(v);v.connect(fxvol);a.start(ac.currentTime+delay);if(n===1)source17=a
}
function intro17(){
 if(started16||!audioReady||played17)return
 if(ac.state!=='running'){ac.resume().then(()=>{if(ac.state==='running')intro17()}).catch(()=>{});return}
 played17=true
 theme17=new Audio(URL.createObjectURL(new Blob([bin15[5]],{type:bin15[5][0]===79?'audio/ogg':'audio/mpeg'})))
 theme17.loop=true;let v=ac.createGain();v.gain.value=.45;ac.createMediaElementSource(theme17).connect(v);v.connect(songvol);theme17.play().catch(()=>{})
}
function stop17(){source17?.stop();if(theme17){theme17.pause();URL.revokeObjectURL(theme17.src);theme17=null}if(played17)for(let j=startup.length-1;j>=0;j--)if(/sound1[.]wav$/i.test(startup[j]))startup.splice(j,1)}
function init17(){
 const dock=$('dock'),s=[...dock.querySelectorAll('article section')],el=(id,tag,parent,txt='',fn)=>{let a=document.createElement(tag);a.id=id;a.textContent=txt;parent.append(a);if(fn)a.onclick=fn;return a}
 let l=el('marquee17','div',dock),art=el('poster17','canvas',l);art.width=182;art.height=129;art.getContext('2d').drawImage(cv,396,25,182,129,0,0,182,129)
 el('edition17','div',l,'GODARTZ   /   ARCADE     2.3').className='tag17'
 l.append(dock.querySelector('.display16'))
 let d=el('deck17','div',dock),title=el('heading17','h2',d),home=el('home17','div',d)
 function btn(id,root,label,fn){let b=el(id,'button',root,label,fn);b.className='big17';return b}
 let titles=[loc17('Solo','Solo'),loc17('Dupla local','Local duel'),loc17('Online','Online'),loc17('Contra bot','Bot duel')]
 for(let j of [0,3,1,2])btn('pick17'+j,home,titles[j],()=>{crew=j;page17('match')})
 let rest=el('rest17','div',d)
 btn('resume17',rest,loc17('Retornar','Resume'),()=>pause(false))
 btn('settings17',d,loc17('Opções','Options'),()=>page17('settings'))
 btn('quit17',d,loc17('Sair','Exit'),()=>page17('quit'))
 btn('leave17',d,loc17('Sair da partida','Leave match'),()=>location.reload())
 let match=el('match17','div',d),opts=el('opts17','div',d)
 match.append($('ai16'),s[1],s[2],$('keys16'),$('go16'))
 l.append(s[4]);opts.append(s[3],dock.querySelector('footer'))
 opts.querySelector('h3').textContent=loc17('Imagem e som','Video and audio')
 s[2].querySelector('h3').textContent=loc17('Modo de jogo','Game mode')
 d.append($('lang16'));el('nav17','button',d,loc17('Voltar','Back'),back17)
 $('dock').addEventListener('click',e=>{if(e.target.closest('button'))beep17(105,1.25,0,.22)},true)
 $('hangar').addEventListener('input',e=>{let f=e.target;if(f.id==='music16'||f.id==='sound16'){let v=$(f.id==='music16'?'musicLevel':'fxLevel');v.value=f.value;v.oninput();try{prefs['v16'+f.id.slice(0,-2)]=f.value}catch{}}
 if(started16&&f.id==='full16'){$('dynamic15').checked=f.checked;$('dynamic15').onchange()}
 if(f.id==='orb16')apply20()
 })
 $('pause16').onclick=()=>pause(true)
 for(let a of ['pointerdown','keydown'])document.addEventListener(a,intro17,{capture:true,once:true})
 if(ac){fxvol.gain.value=val16('sound')/100;songvol.gain.value=val16('music')/100;if(ac.state==='running')intro17()}
 document.documentElement.lang=window.pt16?'pt-BR':'en'
 page17('home')
}
function page17(v){if(v==='match'&&crew===2&&$('list18'))list18();if(v==='home'&&room18)leave18();
 view17=v;$('marquee17').classList.toggle('net17',crew===2&&v==='match');let match=v==='match',home=v==='home',rest=v==='pause'
 let vis={home17:home,match17:match,opts17:v==='settings',lang16:home,rest17:rest,settings17:home||rest,quit17:rest,leave17:v==='quit',nav17:!rest&&!home}
 for(let [k,x] of Object.entries(vis))$(k).hidden=!x
 $('heading17').textContent=home?loc17('Menu principal','Main menu'):rest?online16?loc17('Partida em curso','Match still live'):loc17('Pausa','Paused'):match?$('pick17'+crew).textContent:v==='quit'?loc17('Abandonar partida?','Leave match?'):loc17('Opções','Options')
 let d=$('deck17');d.classList.remove('enter17');void d.offsetWidth;d.classList.add('enter17');$('hangar').scrollTop=0
 refresh16()
 if(rest||home||v==='quit')$(rest?'resume17':home?'pick170':'nav17').focus({preventScroll:true})
 else document.activeElement?.blur()
}
function back17(){if(done16){$('hangar').hidden=true;$('final19').hidden=false;return}if(view17==='pause')pause(false);else if(view17!=='home')page17(started16?'pause':'home')}
function basePause19(p){
 if(!started16||done16)return
 overlay17=p;paused=p&&!online16;release();release16();msg.hidden=true
 if(p)rank19(true);if(!online16){prev=0;if(paused)song?.pause();else{ac?.resume();song?.play().catch(()=>{})}}
 $('hangar').hidden=!p;bar.inert=p;$('hud16').inert=p
 if(p)page17('pause');else{document.activeElement?.blur();view17=''}
}
function ui17(e,v){
 if(e.target.closest?.('#chat20,#audio20,#rank19,#skins20')){e.stopImmediatePropagation();if(v&&e.code==='Enter'&&e.target.id==='text20'){e.preventDefault();post20()}if(v&&e.code==='Escape')e.target.blur();return}if(done16||count19||frozen19){e.stopImmediatePropagation();if(done16&&e.code==='Escape'&&v&&!box.open)back17();return}if(box.open||e.ctrlKey||e.altKey||e.metaKey)return
 let k=e.code
 if(started16&&!done16&&['KeyP','Escape','F3'].includes(k)){
 e.stopImmediatePropagation();e.preventDefault();if(v&&!e.repeat){if(overlay17&&k==='Escape')back17();else pause(!overlay17)}return
 }
 if(started16&&!overlay17)return
 e.stopImmediatePropagation()
 if(!v||['TEXTAREA','INPUT'].includes(e.target.tagName)&&k!=='Escape')return
 if(k==='Escape'){e.preventDefault();back17();return}
 if(k==='Enter'&&e.target===document.body&&view17==='match'){e.preventDefault();$('go16').click();return}
 if(!['ArrowDown','ArrowUp'].includes(k)||e.target.tagName==='SELECT')return
 e.preventDefault();let a=[...$('deck17').querySelectorAll('button,select,input,textarea')].filter(x=>!x.disabled&&x.offsetWidth),i=a.indexOf(e.target);a[(i+(k==='ArrowDown'?1:-1)+a.length)%a.length]?.focus()
}
document.addEventListener('keydown',e=>ui17(e,true),true)
document.addEventListener('keyup',e=>ui17(e,false),true)
const glyph17=['M12 2L21 6V12Q20 19 12 22Q4 19 3 12V6Z M8 12L11 15L16 9','M3 6H20L16 2M21 18H4L8 22M7 10L4 14M13 10L10 14M19 10L16 14','M2 5H22V19H2ZM2 12H22M8 5V12M16 5V12M12 12V19','M5 10H19V21H5ZM8 10V7A4 4 0 0 1 16 7V10M12 14V17','M2 6H6Q9 6 12 12T18 18H22L19 15M22 18L19 21M2 18H6L9 15M15 8L18 6H22L19 3M22 6L19 9','M5 12A8 8 0 1 1 9 20M5 12V5M5 12L11 10M12 16V8L9 11M12 8L15 11','M16 10A7 7 0 1 1 6 10L9 8V6H13V8ZM11 6Q11 2 16 3M19 2V5M17 4H21','M3 20L9 7L13 17L21 3M14 6L21 3V10','M3 3L9 9M4 9H9V4M21 21L15 15M20 15H15V20M10 12A2 2 0 1 0 14 12A2 2 0 1 0 10 12','M10 8A4 4 0 1 0 18 8A4 4 0 1 0 10 8M3 15A4 4 0 1 0 11 15A4 4 0 1 0 3 15M15 18A3 3 0 1 0 21 18A3 3 0 1 0 15 18','M3 4H21V18H3ZM9 21H15M8 14V8L6 10M17 8H13V11H17V14H13','M3 18C-3 11 19 -2 21 6S7 24 3 18ZM9 12A3 3 0 1 0 15 12A3 3 0 1 0 9 12','M12 2V22M8 6L2 18H8ZM16 6L22 18H16Z','M6 21V3L2 7M6 3L10 7M18 3V21L14 17M18 21L22 17','M3 3L21 21M2 12Q5 7 7 7M10 6Q17 5 22 12L19 16M16 17Q8 21 2 12']
function slot17(id){let a=document.createElement('div');a.className='slot17';a.innerHTML='<div class=symbol17>'+('<svg viewBox="0 0 24 24"><path/></svg>').repeat(2)+'</div><div><small></small><b></b></div><em></em>';$('attacks17').append(a);return a}
function signal17(p,id){
 if(!id)return;if(p.pending||p.id||Math.max(...p.lock)>0){p.queued17??=id;return}
 p.pending=id;p.due=p.time+2
 beep17(108,p===solo16?1.18:.89);beep17(105,1.45,.24)
}
function badge17(p,txt){
 let a=p.badge??=slot17(),warn=p.pending,locked=Math.max(...p.lock),id=warn||(locked?3:p.id)||0
 let t=warn?p.due-p.time:locked?locked:p.until-p.age,total=warn?2:locked&&p.id!==3?3:p.until
 let name=eventNames[id]+(locked?' '+(p.lock[0]?'◀':'▶'):'')
 let key=txt+name+!!warn
 if(key!==p.key17){p.key17=key;a.classList.toggle('warn17',!!warn);a.style.setProperty('--ink',warn?'#ffbc56':id?'#ff669b':'#60ebdf')
 a.querySelectorAll('path').forEach(x=>x.setAttribute('d',glyph17[id]));a.querySelector('small').textContent=txt+' • '+(warn?loc17('A caminho','Incoming'):id?loc17('Em efeito','Active'):loc17('Defesa','Defense'))
 a.querySelector('b').textContent=id?name:loc17('Sem efeito','Clear');a.title=help16[id]||"";let hint=a.querySelector("i")||el18(a.querySelector("b").parentNode,"i");hint.textContent=a.title}
 let left=id?Math.max(0,t):0,stamp=id?left.toFixed(1)+'s':p.series!=null&&versus&&!training?Math.min(12,p.series)+'/12':''
 if(p.stamp!==stamp){a.querySelector('em').textContent=stamp;p.stamp=stamp}
 fx18(p);a.style.setProperty('--cut',id?Math.min(100,Math.max(0,100-100*left/total))+'%':'0%')
}
function setup17(){
 $('hangar').hidden=true;document.activeElement?.blur();stop17()
 $('pause16').hidden=false;$('pause16').textContent=online16?'☰ Menu':loc17('Ⅱ Pausa','Ⅱ Pause')
 $('attacks17').hidden=!versus&&style===0
 if(versus||style!==0)draw17()
}
function draw17(){
 badge17(solo16,crew===1?'J1':loc17('Você','You'))
 if(online16&&!room18)badge17(remote16,'Rival')
 else if(players16[1])badge17(players16[1],crew===3?'BOT':'J2')
}


let padRunning17=false
window.addEventListener('gamepadconnected',()=>{
 if(padRunning17)return
 padRunning17=true;let last=[]
 function update(){
 let p=Array.from(navigator.getGamepads()).find(g=>g?.mapping==='standard')
 if(!p){padRunning17=false;return}
 requestAnimationFrame(update)
 let b=p.buttons.map(v=>v.pressed)
 if(document.hidden||!ready||!document.hasFocus()){last=b;return}
 let press=n=>b[n]&&!last[n]
 if(started16&&!done16&&!box.open&&press(9))pause(!overlay17)
 else if(!started16||overlay17||box.open){
 let all=[...(box.open?box:$('dock')).querySelectorAll('button,input,select,textarea')].filter(x=>x.offsetWidth&&!x.disabled)
 let active=document.activeElement,i=all.indexOf(active),d=press(12)?-1:press(13)?1:0,x=press(14)?-1:press(15)?1:0
 if(d&&all.length)all[i<0?0:(i+d+all.length)%all.length].focus()
 else if(press(1)){if(box.open)box.close();else back17()}
 else if(press(0)&&i>=0&&active.tagName!=='SELECT')active.click()
 else if(x&&i>=0){
 if(active.type==='range'){if(x>0)active.stepUp();else active.stepDown()}
 else if(active.tagName==='SELECT')active.selectedIndex=(active.selectedIndex+x+active.length)%active.length
 else{all[(i+x+all.length)%all.length].focus();last=b;return}
 active.dispatchEvent(new Event('input',{bubbles:true}));active.dispatchEvent(new Event('change',{bubbles:true}))
 }
 }else if(!done16&&solo16){
 for(let [j,n] of [4,5,0].entries())if(!!b[n]!==!!last[n])command16(solo16,j,b[n])
 }
 last=b
 }
 requestAnimationFrame(update)
})

const bundle={rect:{},data:{},audio:{}}
let bin15=window.pack15,engine15
function restore15(b){
 let d=new DataView(b.buffer,b.byteOffset,b.byteLength),p=183+d.getUint16(181,true)
 for(let g=0;g<d.getUint16(175,true);g++){
 let n=b[p++]
 for(let j=0;j<n;j++){
 let k=b[p++],s=k===0||k===2?2:k===13?0:d.getUint32(p,true)
 if(k!==0&&k!==2&&k!==13)p+=4
 if(k===12&&s>14){
 let r=d.getUint16(p+4,true),a=p+14,l=(s-14)/2
 if(l>r&&r){let t=Uint8Array.from(b.subarray(a,a+2*l)),v=0
 for(let i=0;i<l;i++){
 let z=t[i]+256*t[l+i];v=(v+((z>>>1)^-(z&1)))&65535
 d.setUint16(a+i*2,v+(i>=r?d.getUint16(a+2*(i-r),true):0),true)
 }}
 }
 p+=s
 }}
 if(p!==b.length)throw Error('Dados incompletos')
 return b
}
async function loadCode(){
 const unpacked=await Promise.all(bin15.slice(0,4).map(window.open15))
 const js=document.createElement('script');js.textContent=new TextDecoder().decode(unpacked[0]);document.head.append(js);js.remove()
 engine15=await WebAssembly.compile(unpacked[1])
 bundle.data['PINBALL.DAT']=restore15(unpacked[2])
 let entries=JSON.parse(new TextDecoder().decode(unpacked[3]))
 for(let [i,[k,a]] of Object.entries(entries).entries())bundle.data[k]=new Uint8Array(a[2])
 window.idx15=entries
 bin15.fill(null,0,4)
}
function factory15(args){
 return PinballCore({pt16:window.pt16,...args,instantiateWasm(imports,cb){cb(new WebAssembly.Instance(engine15,imports),engine15)}})
}
function files15(m){for(let [k,v] of Object.entries(bundle.data))m.FS.writeFile('/'+k,v,{canOwn:true})}
async function effects15(){
 const decoded=await ac.decodeAudioData(bin15[4].slice().buffer),r=decoded.sampleRate
 for(let [k,[start,n]] of Object.entries(idx15)){
 const off=Math.round(start*r/11025),len=Math.round(n*r/11025)
 const fx=ac.createBuffer(1,len,r);fx.copyToChannel(decoded.getChannelData(0).subarray(off,off+len),0);clips[k]=fx
 }
 bin15[4]=null
}

let musicURL='',current15=0
function track(i){
 trackId=i
 const next=i&&$('dynamic15').checked?i:i?1:0
 if(next===current15&&song)return
 if(song){song.pause();song.removeAttribute('src');song.load();song=null;URL.revokeObjectURL(musicURL)}
 current15=0
 if(!audioReady||!playing||!next)return
 current15=next
 musicURL=URL.createObjectURL(new Blob([bin15[4+next]],{type:'audio/ogg'}))
 song=new Audio(musicURL);song.loop=true;ac.createMediaElementSource(song).connect(songvol);song.play().catch(()=>{})
}



const studio=id=>document.getElementById(id)
let depth,owners,atlas,plate,hero14,hd,compact,oldHead,skin=false,board=[],exclude=false,freeze=false,stepsDue=0,forceLab=false,showLab=false,trail=[],marker=0
const byKey=new Map(),byId=new Map(),hdEnabled=!!bundle.plate
try{board=JSON.parse(localStorage.god11||'[]');skin=localStorage.skin14!=='normal'}catch{skin=true}
function mixer(c,b){
 const f=c>>>24;if(f===255)return c;if(!f)return b
 let t=255-f
 return (0xff000000|(((c&255)*f+(b&255)*t)/255)|((((c>>8&255)*f+(b>>8&255)*t)/255)<<8)|((((c>>16&255)*f+(b>>16&255)*t)/255)<<16))
}
async function picture(data){
 const im=new Image();im.src='data:image/webp;base64,'+data;await im.decode()
 let can=document.createElement('canvas');can.width=im.width;can.height=im.height;let c=can.getContext('2d')
 c.drawImage(im,0,0);return {im,w:im.width,px:new Uint32Array(c.getImageData(0,0,im.width,im.height).data.buffer)}
}
async function visuals(){
 owners=core._inspect14(1)>>2;depth=core._inspect14(2)>>1
 for(let id=107;id<=540;id++){
 let p=core._artwork(id)>>2,m=core.HEAP32;if(!p||!m[p+1])continue
 let v={key:m[p+1],id,w:m[p+2],h:m[p+3],stride:m[p+4],rect:bundle.rect[id<115?114:id]}
 byKey.set(v.key,v);byId.set(id,v)
 }
}
function balls(){
 let n=core._inspect14(4)>>2,m=core.HEAP32,arr=[]
 for(;m[n];n+=4)arr.push([byKey.get(m[n]),m[n+1],m[n+2],m[n+3]])
 return arr
}
function visibleSprites(){
 let n=core._layers12()>>2,m=core.HEAP32,arr=[]
 for(;m[n];n+=3){let v=byKey.get(m[n]);if(v&&v.id>=115)arr.push([v,m[n+1],m[n+2]])}
 return arr
}

function paint(head,full=false){
 oldHead=head.slice()
 let [w,h,x,y,r,b]=head,S=skin&&hdEnabled?3:1
 if(cv.width!==w*S){cv.width=w*S;cv.height=h*S;full=true}
 if(full||cv.shifted||trail21||+prefs.orb21||clear21){x=y=0;r=w;b=h}
 let I=img

 if(head[10]||head[11]){
 ctx.fillRect(0,0,w*S,h*S);ctx.putImageData(I,head[10]*S,head[11]*S,0,0,head[12]*S,h*S);ctx.putImageData(I,0,0,head[12]*S,0,(w-head[12])*S,h*S);cv.shifted=true
 }else{if(r>x)ctx.putImageData(I,0,0,x*S,y*S,(r-x)*S,(b-y)*S);cv.shifted=false}

 if(solo16&&!versus)drawTrail21(solo16);clear21=false;if(showLab)inspect(head)
}

const overlay=studio('overlay'),og=overlay.getContext('2d'),mini=document.createElement('canvas')
mini.width=600;mini.height=416
let mg=mini.getContext('2d'),heat=mg.createImageData(365,416),pathCache,lastEdges=-1000,lastMask=-1
function labBind(){
 studio('openlab').onclick=()=>{
 if(!owners)visuals();showLab=!showLab;studio('lab').hidden=!showLab;overlay.hidden=!showLab;studio('openlab').setAttribute('aria-pressed',String(showLab))
 if(!showLab){freeze=false;trail=[];prev=0;stepsDue=0}
 refresh()
 }
 function refresh(){
 studio('freeze').textContent=freeze?'Retomar':'Congelar'
 studio('split').hidden=studio('mode').value!=='split'
 if(showLab&&oldHead)inspect(oldHead)
 }
 for(let i of ['mode','mask','split','path','edges','filter','layer'])studio(i).oninput=()=>{lastEdges=-1000;refresh()}
 studio('erase').onclick=()=>{trail=[];refresh()}
 studio('freeze').onclick=()=>{freeze=!freeze;prev=0;acc=0;refresh()}
 studio('tick').onclick=()=>{if(paused)pause(false);freeze=true;stepsDue++;prev=0;acc=0;refresh()}
 for(let el of document.querySelectorAll('#lab button, #lab select, #openlab'))el.addEventListener('click',()=>el.blur())
}
function which(id){return id===107?1:id<115?2:id<=260?3:id<=370?4:id<=428?5:id<=467?6:id>=473&&id<=480?7:8}
function inspect(head){
 let M=core.HEAP32,Z=new Uint16Array(M.buffer),p=core._inspect14(3)>>2,B=M[p]?M.slice(p,p+8):null
 let mask=Number(studio('mask').value)||(B?B[3]:1)
 let label=B?('X '+(B[6]/1000).toFixed(2)+'  Y '+(B[7]/1000).toFixed(2)+'  Z '+(B[4]/1000).toFixed(3)+'   ·   Grupo '+B[3]):'Sem bola ativa'
 studio('coords').textContent=label
 if(B&&(!trail.length||B[1]!==trail.at(-1)[1]||B[2]!==trail.at(-1)[2])){trail.push(B);if(trail.length>900)trail.shift()}
 og.resetTransform();og.clearRect(0,0,1200,832);og.scale(2,2)
 let mode=studio('mode').value
 if(mode==='split'){
 let xx=Math.floor(365*studio('split').value/100)
 mg.putImageData(img,0,0);if(xx)og.drawImage(mini,0,0,xx,416,0,0,xx,416);og.fillStyle='#61ffe4';og.fillRect(xx,0,1,416)
 }
 if(mode==='depth'||mode==='layers'){
 let out=new Uint32Array(heat.data.buffer),group=+studio('layer').value,hide=studio('filter').value==='hide',src=new Uint32Array(img.data.buffer)
 let idx=0
 for(let j=0;j<416;j++)for(let i=0;i<365;i++,idx++){
 let a=j*600+i,z=Z[depth+a]
 if(mode==='depth'){
 let u=z===65535?0:Math.max(16,Math.min(255,Math.round(348-z*.009)))
 out[idx]=0xff000000|u*65793
 }else{
 let key=M[owners+a],v=byKey.get(key),keep=which(v?v.id:107)===group
 out[idx]=(keep!==hide)?src[a]:0xff201712
 }
 }
 for(let [v,l,t,z] of balls())if(v)for(let j=0;j<v.h;j++)for(let i=0;i<v.w;i++){
 let x=l+i,y=t+j,a=y*600+x
 if(x<0||x>=365||y<0||y>=416||!M[(v.key>>2)+j*v.stride+i]||Z[depth+a]<=z)continue
 out[y*365+x]=mode==='depth'?0xff5cfbe7:((group===2)!==hide)?src[a]:0xff201712
 }
 mg.putImageData(heat,0,0);og.imageSmoothingEnabled=false;og.drawImage(mini,0,0,365,416,0,0,365,416)
 }
 if(studio('edges').checked){
 let now=performance.now()
 if(!pathCache||now-lastEdges>120||mask!==lastMask||freeze){
 pathCache=new Path2D();lastMask=mask;lastEdges=now
 for(let q=core._inspect14(0)>>2;M[q];q+=5)if(M[q]&mask){pathCache.moveTo(M[q+1],M[q+2]);pathCache.lineTo(M[q+3],M[q+4])}
 }
 og.strokeStyle='#57ffdfcc';og.lineWidth=.65;og.stroke(pathCache)
 }
 if(studio('path').checked){
 og.lineWidth=1.15
 for(let j=1;j<trail.length;j++){
 let a=trail[j-1],b=trail[j];if(Math.hypot(b[1]-a[1],b[2]-a[2])>28)continue
 og.strokeStyle=b[3]===4?'#f595ff':b[3]===2?'#ffd064':'#55edff'
 og.beginPath();og.moveTo(a[1],a[2]);og.lineTo(b[1],b[2]);og.stroke()
 }
 if(B){og.beginPath();og.arc(B[1],B[2],9,0,2*Math.PI);og.strokeStyle='#fff';og.stroke()}
 }
}


async function testTables(){
 pop('Teste de desempenho','<div id="counts">'+[1,2,4,6,12,25,50].map(n=>'<button>'+n+'</button>').join(' ')+'</div><p id="measure">Preparando…</p><div id="games"></div><p style="font-size:12px;color:#bbbecb">Mesas independentes, sem áudio. Física a 120 Hz. Miniaturas de 92 × 104 atualizadas até 30 vezes/s, em grupos alternados. P95 inclui simulação e envio ao canvas. A GPU e a partida em pausa ficam fora da medição.</p>')
 const out=studio('measure'),grid=studio('games'),buttons=[...studio('counts').children],ms=[]
 let n=0,last=0,due=0,samples=[],start=0,steps=0,phase=0,loading=false
 const live=()=>box.open&&grid.isConnected
 async function create(){
 const m=await factory15({effect(){},track(){},print(){}})
 files15(m)
 if(m._boot())throw Error('Erro de inicialização')
 const p=m._malloc(32),c=document.createElement('canvas')
 c.width=92;c.height=104;c.style.cssText='width:100%;position:static;height:auto;display:block'
 const g=c.getContext('2d',{alpha:false}),i=g.createImageData(92,104)
 function run(t,k=0,draw=true){
 m.HEAP32[p>>2]=k;m._thumbnail(draw?1:2)
 let a=m._pinball_step(t,p,k?1:0)
 if(draw){i.data.set(m.HEAPU8.subarray(a,a+38272));g.putImageData(i,0,0)}
 }
 for(let j=0;j<65;j++)run(12,0,false)
 run(1,2006,false)
 for(let j=0;j<(ms.length*17)%93;j++)run(12,0,false)
 run(1);ms.push({run,c})
 }
 async function choose(count){
 loading=true;buttons.forEach(b=>{b.disabled=true;b.style.color=+b.textContent===count?'#73ffe7':'white'})
 try{
 if(count<ms.length)ms.length=count
 while(ms.length<count&&live()){out.textContent='Preparando mesa '+(ms.length+1)+' de '+count+'…';await new Promise(r=>requestAnimationFrame(r));if(live())await create()}
 if(!live())return
 n=count;grid.style.cssText='display:grid;gap:2px;margin:auto;max-width:'+ (n===1?175:365)+'px;grid-template-columns:repeat('+Math.ceil(Math.sqrt(n))+',1fr)'
 grid.replaceChildren(...ms.map(m=>m.c))
 samples=[];last=due=start=steps=phase=0;out.textContent='Medindo…';loading=false
 }catch(e){out.textContent=e.message}
 finally{buttons.forEach(b=>b.disabled=false)}
 }
 buttons.forEach(b=>b.onclick=()=>choose(+b.textContent))
 function loop(t){
 if(!live())return
 requestAnimationFrame(loop)
 if(loading||document.hidden){last=0;return}
 if(!last)start=last=t
 due=Math.min(12,due+(t-last)*.12);last=t
 if(due<1)return
 let s=Math.floor(due);due-=s
 let a=performance.now()
 for(let j=0;j<n;j++)ms[j].run(s,0,((phase+j)&3)+s>=4)
 phase+=s;samples.push(performance.now()-a);steps+=s
 if(t-start>=1600){let sorted=samples.sort((a,b)=>a-b)
 out.textContent=n+' mesas • '+Math.round(steps*1000/(t-start))+' Hz de física • média '+(samples.reduce((a,b)=>a+b,0)/samples.length).toFixed(2)+' ms • P95 '+sorted[Math.ceil(.95*samples.length)-1].toFixed(2)+' ms'
 start=t;steps=0;samples=[]}
 }
 await choose(1);requestAnimationFrame(loop)
}

function ranking(){if(!started16||overlay17){rank19(true);$('rank19').scrollIntoView({block:'nearest'});$('rank19').querySelector('button').focus()}else ranksMenu18()}
function offer(list){
 let [id,value]=list.shift()
 pop('Salvar pontuação?','<p>Jogador '+id+' &nbsp; · &nbsp; <b>'+value.toLocaleString('pt-BR')+' pontos</b></p><p>Ranking local deste navegador</p><input id=nick maxlength=32 aria-label="Nome do jogador"><p><button id=yes>Sim</button> <button id=no>Não</button></p><small id=err></small>')
 $('nick').value=id===1?name18():prefs['nick'+id]||'Jogador '+id
 $('closeBox').hidden=true
 function next(){if(list.length)offer(list);else box.close()}
 $('no').onclick=next
 $('yes').onclick=()=>{
 let name=$('nick').value.trim()||'Jogador '+id
 try{save18(name,value);next()}catch{$('err').textContent='Não foi possível gravar neste navegador.'}
 }
}
function lives(head){
 let over=head[7],life=i=>core._lifeState(i),n=life(0),extra=life(1)
 let label=life(3)?'Demonstração':over?'Fim de jogo':'J'+(1+life(2))+' · '+n+(n===1?' bola':' bolas')+(extra?' + '+extra+' extra':'')
 if($('balls').textContent!==label)$('balls').textContent=label
 if(life(3)||life(5))exclude=true
 if(over&&lastScore&&!exclude)results19(Array.from(head.slice(13,13+head[17]),(v,i)=>[i+1,Math.max(0,v)]))
 lastScore=over?0:1
}

const startup=[];let core,ptr,ac,master,fxvol,songvol,song=null,trackId=0,playing=false,ready=false,voices=[],clips={},audioReady=false;

function effect(file){
 if(!ready){startup.push(file);return}
 const name=file.split('/').pop().toUpperCase();
 if(!playing||!audioReady||!clips[name])return;
 if(voices.length>=16)voices.shift().stop();
 const snd=ac.createBufferSource();snd.buffer=clips[name];snd.connect(fxvol);voices.push(snd);
 snd.onended=()=>{const i=voices.indexOf(snd);if(i>=0)voices.splice(i,1)};snd.start();
}
function packet(n){
 const events=queue.splice(0,512);
 core.HEAP32.set(events,ptr>>2);
 const start=core._pinball_step(n,ptr,events.length);
 if(!start)throw Error('Passo inválido');
 return core.HEAPU8.subarray(start,start+core._pinball_bytes())
}
async function prepare(){
 await loadCode();core=await factory15({track,effect});
 let audio=[];
 try{
 ac=new AudioContext();master=ac.createDynamicsCompressor();master.connect(ac.destination);
 fxvol=ac.createGain();songvol=ac.createGain();fxvol.connect(master);songvol.connect(master);
 for(let [k,v] of [['fxLevel',fxvol],['musicLevel',songvol]]){
  const field=$(k);field.oninput=()=>v.gain.value=+field.value/100;field.oninput()
 }
 }catch{}
 let failed=0;

 files15(core);if(ac)audio.push(effects15().catch(()=>failed++))
 if(core._boot())throw Error('Erro ao carregar a mesa');
 ptr=core._malloc(2048);labBind();studio("bench").onclick=testTables;
 const pic=packet(0);const meta=new Int32Array(pic.buffer,pic.byteOffset,18);
 cv.width=meta[0];cv.height=meta[1];const preview=ctx.createImageData(cv.width,cv.height);
 preview.data.set(pic.subarray(72));ctx.putImageData(preview,0,0);if(skin){img=preview;paint(meta,true);img=null;oldHead=null}
 queue.push(2009);msg.textContent='Preparando os sons…';
 await Promise.all(audio);audioReady=!!ac;ready=true;
 $('status').textContent=ac?(failed?failed+' sons indisponíveis':'2.3'):'Sem áudio';
 msg.textContent='Jogar · Clique ou pressione Enter';ready16();init17();init18();await load21();init20();init19();init21();cockpit23();
}
function begin(){
 if(!ready||playing)return;
 playing=true;cv.style.filter='none';if(ac)ac.resume().catch(()=>{});track(trackId);startup.splice(0).forEach(effect);msg.hidden=true;bar.inert=false;prev=0;requestAnimationFrame(frame);
}

const prefs=(()=>{try{return window.localStorage}catch{return {}}})();
const $=id=>document.getElementById(id),cv=$('screen'),ctx=cv.getContext('2d',{alpha:false}),box=$('box'),msg=$('msg'),bar=$('bar');
let img,queue=[2009],busy=false,paused=false,ended=false,rebind=-1,active=new Map(),started=false,acc=0,prev=0,lastScore=0,records=JSON.parse(prefs.records||'[]');
const def=['KeyZ','Slash','Space','KeyX','Period','ArrowUp'],codes=[122,47,32,120,46,1073741906],names=['Esquerda','Direita','Mola','Empurrar à esquerda','Empurrar à direita','Empurrar de baixo'];
let keys=JSON.parse(prefs.bindings||'null')||def.slice();
function pop(s,html){release();$('title').textContent=s;$('info').innerHTML=html;box.showModal()}
$('closeBox').onclick=()=>box.close();box.onclose=()=>{$('closeBox').hidden=false;rebind=-1;prev=0};
function config(){pop('Controles','<div id=keys>'+names.map((n,i)=>'<div><button onclick="rebind='+i+';this.textContent=\'Pressione…\'"></button>'+n+'</div>').join('')+'</div><button onclick="keys=def.slice();save()">Restaurar padrão</button>');save()}
function save(){prefs.bindings=JSON.stringify(keys);document.querySelectorAll('#keys button').forEach((b,i)=>b.textContent=keys[i]);rebind=-1}
function release(){for(let v of active.values())queue.push(-v);active.clear()}
function pause(p){menuPause17(p)}
document.addEventListener?.('click',e=>{document.querySelectorAll('details').forEach(d=>{if(!d.contains(e.target))d.open=false})});
function act(k){
 document.querySelectorAll('details').forEach(d=>d.open=false);
 if(k==='F2'){if(solo16){curse(solo16,0);solo16.next=solo16.time+12;solo16.lock=[0,0]}freeze=false;stepsDue=0;trail=[];studio('freeze').textContent='Congelar';exclude=false;lastScore=0;pause(false);queue.push(2000+Number($('players').value))}
 if(k==='Launch')queue.push(2005);
 if(k==='Demo'){freeze=false;stepsDue=0;trail=[];studio('freeze').textContent='Congelar';exclude=true;lastScore=0;pause(false);queue.push(2006)}
 if(k==='F3')pause(!paused);
 if(k==='F4')(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{});
 if(k==='F5'||k==='F6'){queue.push(k==='F5'?2007:2008)}
 if(k==='F8')config();
 if(k==='F9')bar.style.display=bar.style.display==='none'?'flex':'none';
 if(k==='Scores')ranking();
 if(k==='F1')pop('Space Cadet','Segure Espaço para carregar a mola e solte para lançar. Use Z e / para rebater. X, ponto e seta para cima empurram a mesa. Cuidado com o tilt!<p>Use os botões esquerdo e direito do mouse para as palhetas e o do meio para a mola.</p>F2 reinicia. F3 pausa. F8 remapeia. F9 alterna o menu. Para mudar o número de jogadores, escolha em Opções e inicie outra partida.');
 if(k==='Escape')pop('Encerrar o jogo?','<button onclick="finish()">Encerrar</button>');
}
function finish(){ended=true;box.close();playing=false;if(ac)ac.close();bar.inert=true;msg.hidden=false;msg.textContent='Clique para reiniciar'}
for(let b of document.querySelectorAll('[data-k]'))b.onclick=()=>{b.blur();act(b.dataset.k)};
$('sharp').onchange=e=>cv.style.imageRendering=e.target.checked?'pixelated':'auto';
function input(key,id,down){if(!down){if(active.has(id)){queue.push(-active.get(id));active.delete(id)}return}
 if(!paused&&!active.has(id)){active.set(id,key);queue.push(key)}}
onkeydown=e=>{
 if(e.target.closest?.('#lab,#trainer16')&&e.target.tagName==='SELECT')return;if(!playing&&!started16&&!box.open)return;if(!playing&&!box.open){if(e.code==='Enter'||e.code==='Space'){e.preventDefault();if(ended)location.reload();else begin()}return}
 if(e.ctrlKey||e.altKey||e.metaKey)return;if(e.repeat){if(keys.includes(e.code)||/^F[1-9]$/.test(e.code))e.preventDefault();return}let k=e.code;
 if(box.open){if(rebind>=0&&k!=='Escape'&&!/^F\d+$/.test(k)){e.preventDefault();let j=keys.indexOf(k);if(j>=0)keys[j]=keys[rebind];keys[rebind]=k;save()}return}
 if(['F1','F2','F3','F4','F5','F6','F8','F9','Escape'].includes(k)){e.preventDefault();act(k);return}
 let i=keys.indexOf(k);if(i<0&&e.key==='/'&&keys[1]==='Slash')i=1;
 if(i>=0){e.preventDefault();input(codes[i],k,true)}else if(/^[a-z0-9]$/i.test(e.key))input(e.key.toLowerCase().charCodeAt(0),k,true)
};
onkeyup=e=>input(0,e.code,false);cv.oncontextmenu=e=>e.preventDefault();
cv.onmousedown=e=>{e.preventDefault();if((style!==0||training)&&e.button<=2){command16(solo16,[0,2,1][e.button],true);return}if(e.button<=4)input([122,32,47,120,46][e.button],'m'+e.button,true)};
onmouseup=e=>{if(started16&&!versus&&(style!==0||training)&&e.button<=2)command16(solo16,[0,2,1][e.button],false);input(0,'m'+e.button,false)};onblur=()=>{if(online16){release16();return}if(started&&!ended&&!done16){pause(true);if(ac)ac.suspend()}};msg.onclick=()=>{if(ended)location.reload();else if(!playing)begin();else pause(false)};
async function frame(t){
 if(ended||done16)return;requestAnimationFrame(frame);if(frozen19||count19){prev=0;return}if(document.hidden&&!online16)return;if(versus){if(!ending16)versusFrame(t);return}
 if(freeze&&!stepsDue&&!paused&&!box.open){prev=0;return}
 if(paused||box.open){prev=0;if(busy||cv.stopped)return;cv.stopped=true;queue.push(2020)}
 else if(cv.stopped){cv.stopped=false;queue.unshift(2021);prev=0}
 acc=Math.min(12,acc+(prev?Math.max(0,t-prev)*.12*(training?val16("rate"):val18("special")===2?.65:1):1));prev=t;
 if(busy||(!cv.stopped&&acc<1))return;busy=true;let steps=cv.stopped?0:Math.floor(acc);acc-=steps;if(freeze&&stepsDue&&!cv.stopped){stepsDue--;steps=1;prev=0;acc=0}
 try{if((training||style!==0)&&steps)evolve(solo16,steps/120);let buf=packet(steps),head=new Int32Array(buf.buffer,buf.byteOffset,18),[w,h,x,y,r,b,score,over,fx,music]=head;
 if(!img){$('players').value=String(head[17]);cv.width=w;cv.height=h;img=ctx.createImageData(w,h);started=true;if(!paused)msg.hidden=true}
 let data=buf.subarray(72);for(let j=y,p=0;j<b;j++,p+=(r-x)*4)img.data.set(data.subarray(p,p+(r-x)*4),(j*w+x)*4);
 if(style!==0||training){
 if(solo16.id!==10||solo16.time>=solo16.draw){solo16.draw=solo16.time+1/15;paint(head,true);cv.style.transform=solo16.id===12?'scaleX(-1)':'';decoys16(solo16)}
 $('read16').textContent=label16(solo16)|| (training?'Treino livre':'Caos em '+Math.max(0,Math.ceil(solo16.next-solo16.time))+'s')
 }else paint(head);lives(head);
 for(let [id,v] of [['sfx',fx],['bgm',music]])$(id).style.color=v?'white':'#93939d';
 }catch(e){ended=true;msg.hidden=false;msg.textContent='Falha na mesa • '+e.message;console.error(e)}finally{busy=false}}
try{$('dynamic15').checked=prefs.full15==='1'}catch{} $('dynamic15').onchange=()=>{track(trackId);try{prefs.full15=$('dynamic15').checked?'1':'0'}catch{}};let crew=0,style=0,duel=0,started16=false,training=false,versus=false,solo16,players16=[],timer16=0,done16=false,link16,pc16,host16=false,remote16={score:0,id:0,lock:[0,0],time:0,age:0,until:0},online16=false,seed16=1,waiting16=false,ending16=0
const val16=id=>+$(id+'16').value
const eventNames=['Livre','Teleporte','Bloqueio','Palheta travada','Botões trocados','Relançamento','Bola armadilha','Física torta','Bola nanica','Bolas gêmeas','15 FPS','Órbita móvel','Visão espelhada','Comando invertido','Cadê a bola?']
const help16=['','Muda a bola de setor.','Duas barreiras rebatem a bola.','Trava uma palheta por 2 a 5 s.','Troca esquerda e direita.','Devolve a bola à mola.','Pisca por 1 s. Se a rebater, a palheta trava por 3 s.','Desvia os rebotes.','Encolhe o desenho da bola.','5 ou 7 cópias ricocheteiam por 5 s sem pontuar.','Limita só o desenho da mesa por 5 s.','Seis obstáculos extras em movimento por 10 s.','Espelha a mesa e troca os lados.','Segure para baixar as palhetas.','Revela a bola no impacto por 0,3 s.']
function choice16(id,idx){[...$(id+'16').children].forEach((e,i)=>{e.setAttribute('aria-pressed',i===idx);e.onclick=()=>{if(id==='crew')crew=i;if(id==='style')style=i;if(id==='duel')duel=i;refresh16()}})}
function refresh16(){
 choice16('crew',crew);choice16('style',style);choice16('duel',duel)
 $('ai16').hidden=crew!==3;$('net16').hidden=crew!==2;$('vs16').hidden=!crew;$('minutes16').hidden=duel!==1||style===2
 $('stock16').hidden=crew!==0||style===2;$('practice16').hidden=style!==2
 $('rules16').textContent=style===2?'Treino livre sem vencedor.':(duel?'Maior placar no tempo escolhido. Reposição ilimitada.':'Uma bola por pessoa. Quem sobreviver vence.')+' Missões concluídas e séries de 12 impactos atacam o rival.'
 $('desc16').textContent=['Regras clássicas. Segure a mola e solte para lançar.','Um evento surpresa a cada 12 segundos de jogo.','Bolas infinitas, velocidade ajustável e exercícios. Escolha uma área com a bola na mola.'][style]
 $('keys16').textContent=crew===1?'J1 • A / D e W para lançar. J2 • ← / → e ↑ para lançar.':('Palhetas  '+keys.slice(0,2).join('  /  ')+'  ·  Mola  '+keys[2]).replaceAll('Key','').replace('Slash','/').replace('Space','Espaço')
 $('summary16').textContent=['SOLO','DUPLA','ONLINE','VS BOT'][crew]+'  ·  '+['NORMAL','CAOS','TREINO'][style]+'  ·  '+(style===2?'∞':crew?duel?val16('clock')+' MIN':'1 BOLA':val16('ammo')+' BOLA(S)')
 $('best16').textContent=(board[0]?.[1]||0).toLocaleString('pt-BR')
 for(let s of document.querySelectorAll('#dock input[type=range]'))s.previousElementSibling.textContent=s.value+(s.max==='100'?'%':'')
 document.body.classList.toggle('vivid16',$('look16').selectedIndex===1);document.body.classList.toggle('crt16',$('look16').selectedIndex===2)
 $('go16').disabled=!ready||waiting16||crew===2&&(!host16||link16?.readyState!=='open')
 $('go16').textContent=!ready?'PREPARANDO…':waiting16?'SINCRONIZANDO…':crew===2&&!host16?'AGUARDANDO ANFITRIÃO':'INICIAR PARTIDA   ▸'
 refresh18();if(ready){let g=$('preview16').getContext('2d');g.drawImage(cv,0,0,365,416,0,0,365,416);g.save();g.fillStyle=['#ddd','#ffbe57','#72faff'][$('orb16').selectedIndex];g.shadowColor=g.fillStyle;g.shadowBlur=7;g.beginPath();g.arc(324,372,5.6,0,7);g.fill();g.restore()}
}
function ready16(){
 $('lang16').value=window.pt16?'pt':'en'
 $('lang16').onchange=()=>{let lang=$('lang16').value;try{localStorage.lang16=lang}catch{};location.hash=lang;location.reload()}
 $('lang16').onkeydown=e=>e.stopPropagation()
 $('closeBox').textContent='OK'
 if($('miniShip16'))$('miniShip16').getContext('2d').drawImage(cv,450,61,134,85,0,0,134,85)

 $('full16').checked=$('dynamic15').checked
 for(let id of ['sound','music','look','orb','power','gravity','ammo','clock','rate','level'])if(prefs['v16'+id]){let el=$(id+'16');el.value=prefs['v16'+id];if(el.tagName==='SELECT'&&el.selectedIndex<0)el.selectedIndex=0}
 $('hangar').oninput=refresh16
 $('bind16').onclick=config;$('high16').onclick=ranking
 $('help16').onclick=()=>pop('Eventos',eventNames.slice(1).map((s,i)=>'<p><b>'+s+'</b> · '+help16[i+1]+'</p>').join(''))
 $('go16').onclick=async()=>{try{await ac?.resume();if(crew===2){waiting16=true;refresh16();sendNet16({setup:[style,duel,val16('clock'),val16('power'),val16('gravity'),val16('rate')]})}else await start16()}catch(e){pop('Erro ao iniciar',String(e))}}
 $('back16').onclick=()=>{if(playing&&!done16&&!confirm('Sair da partida e voltar ao menu?'))return;location.reload()}
 $('pause16').onclick=()=>act('F3')
 $('send16').onclick=()=>{for(let p of players16)p.q.push(2010+val16('drill'));if(!versus)queue.push(2010+val16('drill'))}
 let trial=0;$('curse16').onclick=()=>{trial=trial%14+1;for(let p of players16)curse(p,trial)}
 refresh16()
}
function game(m,c,a=0,b=0,d=0){return m._game16(c,a,b,d)}
function pilot(m,q,g){game(m,20,+$('table20').value,+$('orb16').value);game(m,18,val18('multi'));try{prefs.pilot18=name18()}catch{};
 let p={m,q,g,stock:training?3:versus?1:val16('ammo'),seed:seed16,held:[false,false],down:[false,false],lock:[0,0],ghosts:[],blocks:[],time:0,next:val18('special')===1?6:12,age:0,id:0,until:0,score:0,mission:0,hits:0,series:0,draw:0,ptr:m._malloc(2048),pixels:g.createImageData(600,416)}
 game(m,1,p.stock,val16('power'),val16('gravity'));game(m,2,+(training||versus&&duel),$('orb16').selectedIndex,seed16);return p
}
async function start16(){
 if(started16)return;started16=true;online16=crew===2;versus=crew!==0;training=style===2
 for(let id of ['sound','music','look','orb','power','gravity','ammo','clock','rate','level'])try{prefs['v16'+id]=$(id+'16').value}catch{}
 $('dynamic15').checked=$('full16').checked;$('dynamic15').onchange()
 for(let [a,b] of [['fxLevel','sound'],['musicLevel','music']]){$(a).value=val16(b);$(a).oninput()}
 seed16=online16?7613:Math.floor(Math.random()*2000000)+1
 timer16=val16('clock')*60
 solo16=pilot(core,queue,versus?$('left16').getContext('2d'):ctx);players16=[solo16]
 if(crew===1||crew===3){
 const other=await factory15({effect,track(){},print(){}});files15(other);if(other._boot())throw Error('Mesa 2')
 players16.push(pilot(other,[2009],$('right16').getContext('2d')))
 }
 $('hangar').hidden=true;$('hud16').hidden=false;$('trainer16').hidden=!training
 $('arena16').hidden=!versus;document.body.classList.toggle('dual16',versus)
 if(online16){$('right16').hidden=true;$('left16').style.maxWidth='100%';$('pause16').hidden=true}
 if(versus){started=true;msg.hidden=true}
 apply20();setup17();begin();exclude=false;beep17(1,1,0,.78);document.body.classList.add('match19');$('ask19').hidden=!room18
}
function roll(p){p.seed=(Math.imul(p.seed,1664525)+1013904223)>>>0;return p.seed/4294967296}
function point(p){
 let i=p.m._inspect14(3)>>2,M=p.m.HEAP32;return M[i]?[M[i+1],M[i+2],M[i+3],M[i+5]]:null
}
function curse(p,id){
 p.id=id;p.pending=0;p.age=0;p.until=id===11?10:id===3?2+Math.floor(roll(p)*4):id===6?7:5;p.blocks=[];p.ghosts=[];p.done=false
 game(p.m,5,id)
 if(id===3)p.lock[roll(p)<.5?0:1]=p.until
 if(id===2)p.blocks=[[136,247,12],[222,247,12]]
 if(id===11)for(let j=0;j<6;j++)p.blocks.push([107+j%3*63+roll(p)*10,159+Math.floor(j/3)*83+roll(p)*18,10])
 if(id===6||id===9){
 let [x,y]=point(p)||[181,144];if(id===6){x=180;y=136}
 let n=id===6?1:roll(p)<.5?5:7
 for(let j=0;j<n;j++)p.ghosts.push({x,y,dx:id===6?(roll(p)<.5?-41:41):Math.cos(j*6.283/n)*114,dy:id===6?10:Math.sin(j*6.283/n)*114})
 }
}
function flip16(p){
 for(let j=0;j<2;j++){
 let v=p.held[p.id===4||p.id===12?1-j:j]
 if(p.id===13)v=!v
 if(p.lock[j]>0)v=false
 if(v!==p.down[j]){p.q.push((v?1:-1)*(j?47:122));p.down[j]=v}
 }
}
function evolve(p,dt){
 if(versus&&!training){
 let a=point(p);if(a&&a[0]>308&&a[1]>330&&a[3]<100){p.wait=(p.wait||0)+dt;if(p.wait>7){p.q.push(-32,2005);p.wait=0}}
 else p.wait=0
 }
 if(crew===3&&p!==solo16)bot16(p,dt,val16("level"))
 p.time+=dt;p.age+=dt;p.lock=p.lock.map(t=>Math.max(0,t-dt))
 if(p.m._lifeState(4)||!point(p)){p.next=Math.max(p.time+2,p.next);return}if(p.id&&p.age>=p.until){curse(p,0);beep17(17,1.48,0,.25)}
 if((style===1||[1,3].includes(val18('special')))&&p.time>=p.next){let k=val18('special');p.next=p.time+(k===1?6:k===3?14:12);signal17(p,k===3?11:1+Math.floor(roll(p)*14))}
 if(!p.pending&&!p.id&&p.queued17&&Math.max(...p.lock)<=0){let n=p.queued17;p.queued17=null;signal17(p,n)}
 if(p.pending&&p.time>=p.due){let id=p.pending;p.pending=0;curse(p,id);beep17(13,p===solo16?.96:.77)}
 if(!versus)draw17()
 if(p.id===1||p.id===5){if(!p.done&&game(p.m,7,p.id===5?3:Math.floor(roll(p)*3))){p.done=true;p.until=p.age+1}}
 for(let [x,y,r] of p.blocks)game(p.m,8,x+(p.id===11?16*Math.sin(p.age*3+y):0),y,r+6)
 for(let b of p.ghosts){
 b.x+=b.dx*dt;b.y+=b.dy*dt;b.dy+=dt*104
 if(b.x<72||b.x>287){b.dx*=-1;b.x=Math.max(72,Math.min(287,b.x))}
 if(p.id===9){if(b.y<49||b.y>353){b.dy*=-.93;b.y=Math.max(49,Math.min(353,b.y))}}
 else if(b.y>351&&b.y<393&&Math.abs(b.x-182)<73&&Math.abs(b.x-182)>9){
 let j=b.x<182?0:1;if(p.down[j]){p.lock[j]=3;b.y=450;p.until=p.age+3;beep17(13,.71)}
 }
 }
 flip16(p)
}
let steel16
function decoys16(p){
 if(!p.id&&!p.ghosts.length)return
 let g=p.g
 if(!steel16){
 let m=core,k=m._artwork(114)>>2,M=m.HEAP32,s=M[k+1]>>2,w=M[k+2],h=M[k+3],st=M[k+4]
 steel16=document.createElement('canvas');steel16.width=w;steel16.height=h
 let c=steel16.getContext('2d'),im=c.createImageData(w,h),a=new Uint32Array(im.data.buffer)
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){let f=M[s+y*st+x];if(f)a[y*w+x]=0xff000000|(f&255)<<16|f&65280|(f>>16&255)}
 c.putImageData(im,0,0)
 }
 g.save()
 for(let [x,y,r] of p.blocks){
 let xx=x+(p.id===11?16*Math.sin(p.age*3+y):0);g.fillStyle='#321742';g.strokeStyle='#ff91ec';g.lineWidth=2;g.beginPath();g.arc(xx,y,r,0,7);g.fill();g.stroke();g.fillStyle='#fedaff';g.fillRect(xx-4,y-1,8,2)
 }
 for(let b of p.ghosts){if(p.id===6&&p.age<1&&p.age*10%2<1)continue;g.drawImage(steel16,b.x-7,b.y-7,14,14)}
 g.restore()
}
function label16(p){
 return (p.id?eventNames[p.id]+' '+Math.ceil(p.until-p.age)+'s ':'')+(p.lock[0]>0?'◀ travada ':p.lock[1]>0?'▶ travada ':'')
}

function duelStep(p,s){
 const m=p.m
 evolve(p,s/120)
 let q=p.q.splice(0,512);m.HEAP32.set(q,p.ptr>>2)
 let pos=m._pinball_step(s,p.ptr,q.length),[w,h,x,y,r,b,sc,over]=m.HEAP32.subarray(pos>>2,(pos>>2)+8)
 let a=pos+72,sz=(r-x)*4
 for(let j=y;j<b;j++,a+=sz)p.pixels.data.set(m.HEAPU8.subarray(a,a+sz),(j*w+x)*4)
 p.score=Math.max(sc,p.score);p.lost=duel?false:!!over||m._lifeState(0)===0&&!m._lifeState(1)
 impact16(p)
 if(p.id!==10||p.time>=p.draw){
 p.draw=p.time+1/15;p.g.canvas.style.transform=p.id===12?'scaleX(-1)':''
 p.g.putImageData(p.pixels,0,0);drawTrail21(p);decoys16(p)
 }
}
let tickNet16=0,startedClock16=false
function versusFrame(t){
 if(done16)return
 if(!online16&&(paused||box.open)){prev=0;return}
 let elapsed=prev?Math.max(0,t-prev)/1000:0;prev=t
 acc=Math.min(12,acc+elapsed*120*(training?val16('rate'):val18('special')===2?.65:1));let s=Math.floor(acc);acc-=s;if(!s)return
 for(let p of players16)if(!room18||(!p.lost&&(!duel||timer16>0)))duelStep(p,s);draw17()
 let a=solo16,b=online16?remote16:players16[1]
 if(a.time>=5||a.score||b.score)startedClock16=true
 if(room18&&duel===1)timer16=Math.max(0,(clock18-performance.now())/1000);else if(startedClock16&&!training&&duel===1)timer16=Math.max(0,timer16-elapsed)
 if(online16&&(t-tickNet16>=100||a.lost||!timer16&&!ending16)){
 tickNet16=t;sendNet16({score:a.score,lost:a.lost,time:timer16,hud:[a.id,a.pending||0,a.due||0,a.time,a.until,a.age,...a.lock,a.series]})
 }
 $('read16').textContent=(online16?'Você':'J1')+'  '+a.score.toLocaleString('pt-BR')+'   '+''
 $('readB16').textContent=(online16?'Rival':crew===3?'BOT · '+$('level16').selectedOptions[0].textContent:'J2')+'  '+b.score.toLocaleString('pt-BR')+'   '+''
 if(room18){$('read16').textContent=name18()+'  '+a.score.toLocaleString();$('readB16').textContent=a.lost?L18('Eliminado','Out'):room18.members.length+' '+L18('jogadores','players')} $('time16').textContent=paused?'PAUSA':training?'TREINO':duel===2?'VS HP':duel?Math.floor(timer16/60)+':'+String(Math.floor(timer16%60)).padStart(2,'0'):'VS'
 if(!training&&!room18){if(!duel&&(a.lost||b.lost))finish16(+!a.lost,+!b.lost)
 if(duel===2&&(a.hp<=0||b.hp<=0))finish16(a.hp,b.hp);if(duel===1&&timer16<=0){if(!online16)finish16(a.score,b.score);else if(!ending16){ending16=1;sendNet16({final:a.score});if(b.final!=null)finish16(a.score,b.final)}}
 }
}
function release16(){
 for(let p of players16){p.held=[false,false];flip16(p);if(p.pulling)p.q.push(-32);p.pulling=false}
}
function command16(p,i,v){
 if(!p)return
 if(i<2){p.held[i]=v;flip16(p)}
 else if(i===2&&v!==!!p.pulling){p.pulling=v;p.q.push(v?32:-32)}
 else if(i>2)p.q.push((v?1:-1)*codes[i])
}
document.addEventListener('keydown',e=>keys16fn(e,true),true)
document.addEventListener('keyup',e=>keys16fn(e,false),true)
function keys16fn(e,v){
 if(e.target.id==="lang16"||box.open||e.ctrlKey||e.altKey||e.metaKey)return
 if(!started16){
 e.stopImmediatePropagation()
 if(e.code==='Enter'&&v&&e.target===document.body&&!e.repeat)$('go16').click()
 return
 }
 if(!versus&&style===0&&!training)return
 let k=e.code
 if(versus&&['Escape','F3','F2','F8','F9','F5','F6','F1'].includes(k)){
 e.stopImmediatePropagation();e.preventDefault();if(v&&!e.repeat){if(k==='Escape')$('back16').click();if(k==='F3'&&!online16)act('F3');if(k==='F5'||k==='F6')act(k)}return
 }
 let i=crew===1?['KeyA','KeyD','KeyW','ArrowLeft','ArrowRight','ArrowUp'].indexOf(k):keys.indexOf(k)
 if(k==='Slash'&&i<0&&crew!==1)i=1
 if(i>=0||versus&&k!=='F4'){e.stopImmediatePropagation();e.preventDefault()
 if(!e.repeat&&i>=0&&(!paused||!v))command16(players16[crew===1&&i>2?1:0],crew===1?i%3:i,v)}
}
function sendNet16(msg){if(room18){if(msg.attack)pending18=msg.attack;return}if(link16?.readyState==='open')link16.send(JSON.stringify(msg))}
function channel16(ch){
 link16=ch;ch.onopen=()=>{$('peer16').textContent='Conectado';refresh16()}
 ch.onclose=()=>{if(ch!==link16)return;$('peer16').textContent='Desconectado';if(started16&&!done16&&online16)finish16(0,0,'Conexão encerrada');else refresh16()}
 ch.onmessage=async e=>{
 if(crew!==2||ch!==link16||typeof e.data!=='string'||e.data.length>512)return
 let v;try{v=JSON.parse(e.data)}catch{return}
 if(!v||typeof v!=='object')return
 if(!host16&&!started16&&Array.isArray(v.setup)){
 let [s,d,t,f,g,r]=v.setup;if(![0,1,2].includes(s)||![0,1].includes(d)||![1,3,5,10].includes(t)||![.5,.75,1].includes(r)||![f,g].every(n=>Number.isInteger(n)&&n>=1&&n<=10))return
 style=s;duel=d;crew=2;$('clock16').value=t;$('power16').value=f;$('gravity16').value=g;$('rate16').value=r
 waiting16=true;refresh16();sendNet16({ready:true});return
 }
 if(host16&&waiting16&&v.ready&&!started16){sendNet16({start:true});await start16();return}
 if(!host16&&waiting16&&v.start&&!started16){await start16();return}
 if(!online16||!started16||done16)return
 if(Number.isInteger(v.attack)&&v.attack>=1&&v.attack<=14&&(style===1||![1,5,10,12,14].includes(v.attack)))signal17(solo16,v.attack)
 if(Number.isSafeInteger(v.score)&&v.score>=0){if(Array.isArray(v.hud)&&v.hud.length===9&&v.hud.every(n=>Number.isFinite(n)&&n>=0)&&v.hud.slice(0,2).every(i=>Number.isInteger(i)&&i<=14)){
 let [id,pending,due,time,until,age,l,r,series]=v.hud;Object.assign(remote16,{id,pending,due,time,until,age,lock:[l,r],series})}remote16.score=v.score;remote16.lost=v.lost===true;if(!host16&&Number.isFinite(v.time)&&v.time>=0)timer16=v.time}
 if(Number.isSafeInteger(v.final)&&v.final>=0){remote16.final=remote16.score=v.final;timer16=0;if(ending16)finish16(solo16.score,v.final)}
 }
}
async function signal16fn(type){
 let input=$('signal16'),note=$('peer16')
 try{
 await ac?.resume()
 const read=()=>JSON.parse(atob(input.value.replace(/\s/g,'')))
 if(type===2){let a=read();if(!host16||a.type!=='answer')throw Error();await pc16.setRemoteDescription(a);note.textContent='Conectando…';return}
 let offer=type?read():null;if(type&&offer.type!=='offer')throw Error()
 link16=null;pc16?.close();host16=!type;waiting16=false;refresh16()
 const pc=pc16=new RTCPeerConnection({iceServers:[{urls:'stun:stun.l.google.com:19302'}]})
 note.textContent='Preparando código…'
 if(host16)channel16(pc.createDataChannel('cadet'));else{pc.ondatachannel=e=>channel16(e.channel);await pc.setRemoteDescription(offer)}
 await pc.setLocalDescription(await (type?pc.createAnswer():pc.createOffer()))
 await new Promise(ok=>{if(pc.iceGatheringState==='complete')return ok();pc.onicegatheringstatechange=()=>{if(pc.iceGatheringState==='complete')ok()};setTimeout(ok,5500)})
 if(pc!==pc16)return;input.value=btoa(JSON.stringify(pc.localDescription));input.select();note.textContent=type?'Envie a resposta':'Envie o convite'
 }catch(e){note.textContent=loc17('Confira a etapa e cole o código completo. ','Check step and paste full code. ')+e.name}
}
;['host16','join16','accept16'].forEach((id,i)=>$(id).onclick=()=>signal16fn(i))
$('copy16').onclick=async()=>{let t=$('signal16');t.select();try{await navigator.clipboard.writeText(t.value);$('peer16').textContent='Copiado'}catch{document.execCommand('copy')}}


function bot16(p,dt,level){
 let bot=p.brain??={prev:null,think:0,hold:[0,0],serve:0,aim:0,last:-1,seed:p.seed^719}
 let random=()=>{bot.seed=(Math.imul(bot.seed,1664525)+1013904223)>>>0;return bot.seed/4294967296}
 let a=point(p),last=bot.prev;bot.prev=a
 if(!a){bot.serve=0;bot.hold=[0,0];p.held=[false,false];command16(p,2,false);return}
 let [x,y,layer,speed]=a
 if(x>310&&y>=366&&speed<200){
 if(!bot.serve)bot.aim=[1.2,1.45,1.7][level]+random()*.38
 bot.serve+=dt
 let start=[.64,.38,.18][level]
 command16(p,2,bot.serve>start&&bot.serve<bot.aim)
 if(bot.serve>bot.aim+.5)bot.serve=0
 }else{bot.serve=0;command16(p,2,false)}
 let vx=last?(x-last[0])/dt:0,vy=last?(y-last[1])/dt:0
 bot.think-=dt
 if(bot.think<=0){
 bot.think=[.12,.065,.025][level]*(.85+.3*random())
 let look=[.004,.022,.041][level],px=x+look*vx,py=y+look*vy
 let j=px>=182?1:0
 if(layer===1&&px>=115&&px<=249&&py>=([365,359,355][level]+.46*(49-Math.min(49,Math.abs(px-182))))&&py<403&&vy>=-140&&p.time-bot.last>.17&&random()>[.35,.13,.025][level]){
 if(p.id===4||p.id===12){if(random()<[.13,.6,.92][level])j=1-j}
 bot.hold[j]=[.18,.135,.102][level]+random()*.035;bot.last=p.time
 }
 }
 for(let j=0;j<2;j++){
 const press=bot.hold[j]>0
 p.held[j]=p.id===13&&level!==0?!press:press
 bot.hold[j]-=dt
 }
}

let room18=null,pump18,pending18=0,go18=false,seq18=0,last18='',clock18=0
const web18=location.protocol.startsWith('http'),L18=loc17
function el18(parent,tag,text,click){
 let n=document.createElement(tag);n.textContent=text||'';if(click)n.onclick=click;parent.append(n);return n
}
function notice18(t){$('note18').textContent=t}
function roster18(v){
 const members=v.members,stamp=members.map(m=>[m.id,m.score,m.host,m.lost].join()).join('|')
 if(stamp===last18)return;last18=stamp
 for(let e of [$('party18'),$('live18')]){
 e.replaceChildren();el18(e,'strong',v.name+' · '+members.length+'/'+v.limit)
 for(let m of [...members].sort((a,b)=>b.score-a.score)){
 let row=el18(e,'div',(m.host?'★ ':'')+m.name+(m.id===v.self?' ◀':'')+(m.lost?' ×':''))
 el18(row,'b',m.score.toLocaleString());if(m.id===v.self)row.style.color='#74f8eb'
 }}
}
async function api18(action,extra={}){
 let r=await fetch('/api',{method:'POST',headers:{'Content-Type':'application/json'},signal:AbortSignal.timeout(6500),body:JSON.stringify({action,key:room18?.key,id:room18?.id,...extra})})
 let v=await r.json();if(v.error)throw Error(v.error);return v
}
function error18(e){
 let t=({password:L18('Senha incorreta.','Wrong password.'),duplicate:L18('Nome já usado.','Name taken.'),wait:L18('Aguarde mais um jogador.','Wait for another player.'),full:L18('Sala cheia ou em jogo.','Full or in game.'),gone:L18('Sala encerrada.','Room closed.'),rules:L18('Confira as regras.','Check settings.')})[e.message]||L18('Servidor indisponível.','Server unavailable.')
 notice18(t);if(started16)$('time16').textContent=t
}
async function list18(){
 if(!web18||room18)return
 try{
 let arr=await api18('list'),div=$('list18');div.replaceChildren()
 if(!arr.length)el18(div,'p',L18('Sem salas abertas.','No rooms available.'))
 for(let r of arr){
 let b=el18(div,'button',(r.cup?'🏆 ':'')+(r.locked?'🔒 ':'')+r.name+'  '+r.count+'/'+r.limit,()=>roomAction18('join',r.id))
 if(r.cup)b.className="cup19";b.disabled=r.running||r.count>=r.limit
 }
 }catch(e){error18(e)}
}
function name18(){return $('nick18').value.trim().slice(0,20)||L18('Piloto','Pilot')}
async function roomAction18(action,id){
 if(go18||room18&&action!=='start')return;if(ac)ac.resume().catch(()=>{})
 go18=true
 try{
 let v=await api18(action,{id:id||room18?.id,cup:$('cup19').checked,title:$('title18').value,name:name18(),pass:$('pass18').value,limit:val18('max'),setup:[style,duel,val16('clock'),val16('power'),val16('gravity'),val18('multi'),val18('special')]})
 if(action!=='start'){seq18++;room18=v;last18='';$('create18').hidden=true;$('joined18').hidden=false;refresh16();roster18(v);poll18(seq18)}
 notice18(L18('Sala conectada','Connected'))
 }catch(e){error18(e)}finally{go18=false}
}
function host18(){return room18?.members.some(m=>m.id===room18.self&&m.host)}
function leave18(){
 if(!room18)return
 chatReset20();api18('leave').catch(()=>{});room18=null;seq18++;clearTimeout(pump18);$('create18').hidden=false;$('joined18').hidden=true;refresh16();list18()
}
const val18=id=>+$(id+'18').value
function lobby18(){
 let net=$('net16')
 if(!web18){
 let hint=el18(net,'p',L18('Para salas de até 10, abra o endereço do servidor. Aqui o duelo direto usa dois códigos diferentes.','For rooms of up to 10 open the server URL. Direct duels need two different codes.'));net.prepend(hint)
 $('signal16').spellcheck=false;return
 }
 net.innerHTML='<h3>'+L18('Salas','Rooms')+'</h3><div id="create18"><input id="title18" maxlength="32"><input id="pass18" type="password" maxlength="64" autocomplete="off"><label>'+L18('Vagas','Capacity')+'<select id="max18">'+Array.from({length:9},(_,i)=>'<option>'+(10-i)+'</option>').join('')+'</select></label></div><div hidden id="joined18"><div id="party18"></div></div><p id="note18"></p>'
 $('title18').placeholder=L18('Nome da sala','Room name');$('pass18').placeholder=L18('Senha • vazio para pública','Password • blank for public')
 let c=$('create18'),j=$('joined18')
 el18(c,'button',L18('Criar sala','Create room'),()=>roomAction18('create'))
 el18(c,'button',L18('Atualizar','Refresh'),list18)
 let id=new URLSearchParams(location.search).get('room')
 if(id)el18(c,'button',L18('Entrar pelo convite','Join invitation'),()=>roomAction18('join',id))
 el18(c,'div').id='list18'
 el18(j,'button',L18('Copiar convite','Copy invite'),async()=>{let u=(room18.invite||location.origin)+'/?room='+room18.id;try{await navigator.clipboard.writeText(u);notice18(L18('Link copiado','Copied'))}catch{prompt('Link',u)}})
 el18(j,'button',L18('Sair da sala','Leave room'),leave18)
 $('style16').children[2].addEventListener('click',()=>{if(crew===2){style=0;notice18(L18('Treino disponível fora das salas.','Training is available outside rooms.'));refresh16()}})
 let original=$('go16').onclick;$('go16').onclick=()=>crew===2?roomAction18('start'):original()
 if(id){crew=2;page17('match')}
}
function goState18(){
 if(!web18||crew!==2)return
 let ok=style!==2&&host18()&&room18.members.length>=(room18.cup?3:2)&&!room18.setup
 $('go16').disabled=!ok;$('go16').textContent=ok?L18('Iniciar partida','Start match'):room18?L18('Aguardando','Waiting'):L18('Entre em uma sala','Join a room')
}

let presets18=[['Normal','Normal',1,1,1,0],['Chuva de aço','Steel storm',6,4,3,0],['Supernova','Supernova',10,18,12,1],['Eco lunar','Lunar echo',3,7,1,2],['Tempestade','Tempest',4,12,15,3]]
function init18(){
 let name=el18($('marquee17'),'input');name.id='nick18';name.maxLength=20;name.placeholder=L18('Seu nome','Your name');name.value=prefs.pilot18||''
 name.oninput=()=>{try{prefs.pilot18=name.value}catch{}}
 $('marquee17').prepend(name)
 let grid=$('stock16').parentNode
 let m=el18(grid,'label',L18('Bolas simultâneas','Simultaneous balls'));m.innerHTML+='<output></output><input type="range" min="1" max="10" value="1" id="multi18">';$('stock16').after(m)
 let spec=el18(grid,'label',L18('Modificador','Modifier'))
 let opts=el18(spec,'select');opts.id='special18'
 ;[L18('Nenhum','None'),L18('Evento a cada 6 s','Event every 6s'),L18('Câmera lenta','Slow motion'),L18('Órbita a cada 14 s','Orbit every 14s')].forEach((n,i)=>opts.add(new Option(n,i)))
 let presets=el18(grid,'label',L18('Predefinição','Preset')),sel=el18(presets,'select');sel.id='preset18'
 sel.add(new Option(L18('Manual','Manual'),-1))
 presets18.forEach((a,i)=>sel.add(new Option(a[pt16?0:1],i)))
 $('power16').max=$('gravity16').max=50
 function set(i){
 if(i<0)return
 let [,,n,p,g,s]=presets18[i]
 $('multi18').value=n;$('power16').value=p;$('gravity16').value=g;opts.value=s;$('ammo16').value=3;sel.value=i
 }
 set(0)
 sel.oninput=()=>{set(+sel.value);style=+sel.value===0?0:3}
 for(let e of [$('multi18'),$('power16'),$('gravity16'),$('ammo16'),opts])e.oninput=()=>{sel.value=-1;if(style===0)style=3}
 el18($('style16'),'button',L18('Personalizado','Custom'))
 $('style16').addEventListener('click',e=>{if(e.target.closest('button')===$('style16').firstElementChild){set(0);refresh16()}})
 let a=el18(document.body,'div');a.id='live18';a.hidden=true
 let b=el18(document.body,'div');b.id='fx18'
 lobby18();refresh16();window.addEventListener('resize',()=>{for(let p of players16)p.xy18=null})
}
function refresh18(){
 if(!$('multi18'))return
 for(let e of document.querySelectorAll('#dock input[type=range]')){
 let q=100*(e.value-e.min)/(e.max-e.min);e.style.accentColor='hsl('+(178-q*1.78)+' 96% 63%)'
 }
 if(style===3){
 $('desc16').textContent=L18('Regras livres. A leva entra ao lançar.','Custom rules. The wave enters on launch.')
 $('summary16').textContent=L18('Personalizado','Custom')+' · '+val18('multi')+'× · '+val16('power')+' / '+val16('gravity')
 }
 $('stock16').firstChild.textContent=L18('Vidas por partida ','Lives per game ')
 $('best16').textContent=(ranks18(group18())[0]?.[1]||0).toLocaleString()
 if(crew&&duel===2&&style!==2){$('summary16').textContent=title18(group18());$('rules16').textContent=L18('100 PV • Missão: −22 no rival e +6 para você. 12 impactos: −8 no rival. Perder bola: −12.','100 HP • Mission: deal 22 and heal 6. 12 hits: deal 8. Drain: lose 12.')}goState18();if($('rank19'))rank19()
}
function group18(){return [crew,style,crew?duel:0,crew&&duel===1?val16('clock'):0].join('-')}
function title18(k){
 if(k==='legacy')return L18('Anteriores','Legacy')
 let [a,b,d,t]=k.split('-').map(Number)
 return [$('pick17'+a).textContent,$('style16').children[b].textContent,a?(d===2?'VS HP':d?t+' min':L18('Sobrevivência','Survival')):''].filter(Boolean).join(' · ')
}
function ranks18(g){
 try{return g==='legacy'?board:JSON.parse(prefs['rank18.'+g]||'[]')}catch{return []}
}
function detail18(){return $('preset18').selectedOptions[0].textContent+' · '+val18('multi')+'× · '+val16('power')+'/'+val16('gravity')+' · '+$('special18').selectedOptions[0].textContent+(crew?'':' · '+val16('ammo')+L18(' vidas',' lives'))}
function save18(n,s){
 let g=group18(),list=ranks18(g)
 list.push([n,s,detail18()]);prefs.setItem('rank18.'+g,JSON.stringify(list.sort((a,b)=>b[1]-a[1]).slice(0,50)))
}
function saveButton18(root,score,n=name18()){if(web18)share21(root,n,score);
 let b=el18(root,'button',L18('Salvar local','Save locally')+' · '+n+' · '+title18(group18()),()=>{try{save18(n,score);b.disabled=true;b.textContent='✓ '+n}catch{b.textContent=L18('Falha ao salvar','Save failed')}})
}
function ranksMenu18(){
 pop(L18('Recordes locais','Local records'),'<select id="mode18"></select><ol id="rows18"></ol>')
 let m=$('mode18')
 let keys=new Set([group18(),'0-0-0-0','0-1-0-0','0-2-0-0','0-3-0-0'])
 for(let k of Object.keys(prefs))if(/^rank18[.][0-3]-[0-3]-[012]-(0|1|3|5|10)$/.test(k))keys.add(k.slice(7))
 keys.add('legacy');for(let g of keys)m.add(new Option(title18(g),g))
 m.onchange=()=>{let r=$('rows18');r.replaceChildren();for(let [n,s,d] of ranks18(m.value))el18(r,'li',n+' · '+s.toLocaleString()+' · '+(d||'—'));if(!r.children.length)r.textContent=L18('Sem resultados','No results')};m.onchange()
}
function fx18(p){
 if(!p?.badge||p===remote16)return
 let id=p.pending||p.id||0,lock=p.lock[0]>0?1:p.lock[1]>0?2:0
 if(!p.fx18){
 p.fx18=el18($('fx18'),'div');p.fx18.className='field18'
 p.flash18=el18(p.fx18,'div');p.flash18.className='flash18'
 p.effect18=el18(p.fx18,'div');p.effect18.className='effect18'
 }
 if(!p.xy18||p.xy18.cw!==p.g.canvas.clientWidth||p.xy18.ch!==p.g.canvas.clientHeight){
 let c=p.g.canvas,r=c.getBoundingClientRect(),s=Math.min(r.width/c.width,r.height/c.height),w=s*365,h=s*416,x=r.left+(r.width-s*c.width)/2,y=r.top+(r.height-h)/2
 p.xy18={x,y,w,h,cw:c.clientWidth,ch:c.clientHeight};Object.assign(p.fx18.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'})
 let side=x>187&&(!versus||online16)
 p.badge.classList.toggle('side18',side)
 if(side)Object.assign(p.badge.style,{top:(y+h*.22)+'px',right:(innerWidth-x-12)+'px'})
 }
 let stamp=[id,lock,!!p.pending].join()
 if(stamp===p.last18)return;p.last18=stamp
 let fx=lock?3:p.id
 p.effect18.className='effect18 fx'+fx+(lock===2?' right18':'')
 p.effect18.textContent=['','◎','⊖   ⊖','×','⇄','↑','⚠','↯','◌','● ● ●','15 FPS','◎','↔','↓ ↓','?'][fx]||''
 if(false&&fx&&!p.pending){p.flash18.replaceChildren(p.badge.querySelector('.symbol17').cloneNode(true),document.createTextNode(eventNames[fx]+(lock===1?' ◀':lock===2?' ▶':'')));p.flash18.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,offset:.15},{opacity:1,offset:.7},{opacity:0,transform:'translateY(-9px)'}],1000)}
}

let frozen19=false,count19=0,cmd19='',watch19='',mission19=false,drain19=false,snap19,mark19='',tab19=Math.random().toString(36),key19='',lastVote19='',busy19=false
const make19=(id,parent=document.body,tag='div')=>{let n=el18(parent,tag);n.id=id;return n}
function oldRank19(force=false){
 let g=group18(),e=$('rank19')
 if(!force&&g===key19)return
 key19=g;e.replaceChildren();el18(e,'strong',L18('RECORDES LOCAIS','LOCAL BEST'));el18(e,'p',title18(g))
 let rows=ranks18(g).slice(0,5)
 if(!rows.length)el18(e,'p',L18('Sem partidas salvas','No scores yet'))
 rows.forEach(([n,s],i)=>el18(e,'div',(i+1)+'  '+n+' · '+s.toLocaleString()))
 el18(e,'button',L18('Ver outros modos','Other modes'),ranksMenu18)
}
async function oldPresence19(){
 let e=$('presence19')
 try{let v=web18?await api18('presence',{tab:tab19,playing:started16&&!done16&&!solo16?.lost}):null
 e.textContent=v?v.here+L18(' no servidor  /  ',' online  /  ')+v.playing+L18(' jogando',' playing'):'Offline'
 }catch{e.textContent='Offline'}
}
function init19(){
 el18($('duel16'),'button',L18('VS · Reator','VS · Reactor'))
 let ask=el18($('rest17'),'button',L18('Pedir pausa','Request pause'),()=>{cmd19='pause';menuPause17(false)});ask.id='ask19';ask.hidden=true
 $('leave17').onclick=()=>exit19(false)
 if(web18){
 let lab=el18($('create18'),'label',L18('🏆 Torneio · 3 a 10','🏆 Cup · 3 to 10'))
 let c=make19('cup19',lab,'input');c.type='checkbox';lab.prepend(c);$('create18').prepend(lab)
 c.onchange=()=>{if(c.checked&&val18('max')<3)$('max18').value=3;$('max18').lastElementChild.disabled=c.checked}
 }else{$('pick172').onclick=()=>pop('Multiplayer',L18('Abra JOGAR_REDE.cmd para acessar as salas.','Run JOGAR_REDE.cmd to access rooms.'))}
 for(let id of ['vote19','count19','final19','out19','tv19','hp19'])make19(id).hidden=true
 make19('rank19',$('hangar'));make19('presence19',$('hangar'))
 snap19=document.createElement('canvas');snap19.width=160;snap19.height=182
 refresh16();presence19();setInterval(presence19,6000)
 let a=JSON.parse(sessionStorage.pin19||'null');sessionStorage.removeItem('pin19')
 if(!a)return
 crew=a.crew;style=a.style;duel=a.duel
 for(let [k,v] of a.opts)$(k).value=v
 refresh16()
 if(a.key){room18={id:a.id,key:a.key,turn:a.turn,members:[]};$('create18').hidden=true;$('joined18').hidden=false;page17('match');poll18(++seq18)}
 else if(a.lobby)page17('match')
 else start16()
}
function restart19(extra={}){
 sessionStorage.pin19=JSON.stringify({crew,style,duel,opts:['power16','gravity16','clock16','ammo16','level16','rate16','multi18','special18'].map(k=>[k,$(k).value]),...extra});location.reload()
}
async function exit19(again){
 if(room18){seq18++;await api18('leave').catch(()=>{})}
 history.replaceState(null,'',location.pathname+location.hash)
 if(again)restart19({lobby:true});else location.reload()
}
function menuPause17(p){
 if(count19||frozen19||done16)return
 if(!p&&paused&&!online16&&overlay17){
 $('hangar').hidden=true;let e=$('count19');e.hidden=false;bar21(e,1000);count19=setTimeout(()=>{count19=0;e.hidden=true;basePause19(false)},1000);return}
basePause19(p)
}
function results19(list,heading=L18('Fim de partida','Game over'),v=null){
 done16=true;overlay17=true;release();release16();track(0);song?.pause();source17?.stop();msg.hidden=true
 for(let id of ['hangar','live18','tv19','vote19','hud16','attacks17','hp19','out19','fx18'])$(id).hidden=true
 let f=$('final19');f.hidden=false;f.replaceChildren();let panel=el18(f,'section')
 el18(panel,'h2',heading);el18(panel,'p',title18(group18()))
 for(let [n,s,detail] of list)el18(panel,'div',(typeof n==='number'?name18():n)+'   •   '+s.toLocaleString()+(detail||''))
 if(v?.cup)for(let text of v.history)el18(panel,'small',text)
 if(v){let me=v.members.find(m=>m.id===v.self);if(!v.cup)saveButton18(panel,me.score,me.name);else share21(panel,me.name,me.total,'cup')
 let again=el18(panel,'button','',()=>cmd19='again');again.id='again19'
 }else{saveButton18(panel,crew?solo16.score:list[0][1]);if(crew===1)saveButton18(panel,players16[1].score,'J2')}
 el18(panel,'button',L18('Jogar novamente','Play again'),()=>v?exit19(true):restart19())
 el18(panel,'button',L18('Opções','Options'),()=>{f.hidden=true;$('hangar').hidden=false;page17('settings')})
 el18(panel,'button',L18('Voltar ao menu','Main menu'),()=>exit19(false))
}
function finish16(a,b,reason=''){
 if(done16)return
 let n=crew===3?'BOT':'J2'
 results19(players16.map((p,i)=>[i?n:name18(),p.score,duel===2?' · '+p.hp+' HP':'']),reason||(a===b?L18('Empate','Tie'):(a>b?name18():n)+L18(' venceu',' wins')))
}
function notice19(id,n,out,damage){
 let e=$('out19');e.hidden=false;e.replaceChildren()
 el18(e,'b',(out?'↗ ':'↙ ')+n+' · '+eventNames[id]+(damage?'  −'+damage+' HP':''))
 el18(e,'div',help16[id]);clearTimeout(e.timer);e.timer=setTimeout(()=>e.hidden=true,3800)
}
function impact16(p){
 let hits=game(p.m,4),mission=game(p.m,3),win=mission>p.mission,diff=hits-p.hits
 p.hits=hits;p.mission=mission;p.hp??=100
 if(training)return
 let dead=!!p.m._lifeState(4)
 if(dead&&!p.dead19){
 p.series=0;p.lock=[0,0];p.queued17=0;curse(p,0)
 if(room18){drain19=true;pending18=0}else if(duel===2)p.hp=Math.max(0,p.hp-12)
 }
 p.dead19=dead
 if(duel===2&&!room18&&players16[1]){
 let h=$('hp19'),a=solo16.hp??100,b=players16[1].hp??100
 if(h.dataset.key!==a+'-'+b){h.hidden=false;h.dataset.key=a+'-'+b;h.innerHTML='J1 '+a+' <meter max=100 value='+a+'></meter> <meter max=100 value='+b+'></meter> '+b+(crew===3?' BOT':' J2')}
 }
 if(dead||p.lost||!point(p))return
 p.series+=Math.max(0,diff)
 if(!win&&p.series<12)return
 p.series=0
 if(p.time<(p.cool19||0))return;p.cool19=p.time+2
 let pool=style===1?[1,2,3,4,5,6,7,8,9,10,11,12,13,14]:[2,3,4,6,8,9,11,13],id=pool[Math.floor(roll(p)*pool.length)]
 if(room18){pending18=id;mission19=win;return}
 let target=players16[p===solo16?1:0],damage=duel===2?(win?22:8):0
 if(!target)return
 target.hp=Math.max(0,(target.hp??100)-damage);if(win&&damage)p.hp=Math.min(100,p.hp+6)
 signal17(target,id);notice19(id,p===solo16?(crew===3?'BOT':'J2'):'J1',p===solo16,damage)
}
function tv19(v,spec){
 let e=$('tv19');e.hidden=false;e.classList.toggle('spec19',spec)
 let targets=v.members.filter(m=>v.active.includes(m.id)&&m.id!==v.self),k=targets.map(m=>m.id).join()
 if(e.dataset.k!==k){
 e.dataset.k=k;e.replaceChildren();let sel=el18(e,'select')
 for(let m of targets)sel.add(new Option('▶ '+m.name,m.id))
 sel.value=v.watch;sel.onchange=()=>watch19=sel.value
 make19('pic19',e,'img');make19('tvmsg19',e);if(spec)el18(e,'button',L18('Sair','Leave'),()=>exit19(false))
 }
 if(v.pic)$('pic19').src=v.pic
 $('tvmsg19').textContent=v.history.at(-1)|| (spec?L18('Assistindo','Watching'):'')
 let l=$('live18');l.hidden=false
 let stamp=JSON.stringify(v.members)
 if(stamp===mark19)return;mark19=stamp;l.replaceChildren()
 el18(l,'strong',(v.cup?'🏆 ':'')+v.name)
 for(let m of v.members){
 let row=el18(l,'div',(v.self===m.id?'▸ ':'')+m.name+(m.lost?' ×':'')+(v.cup?' ★'+m.wins:''))
 el18(row,'b',m.score.toLocaleString())
 if(duel===2&&v.active.includes(m.id)){let meter=el18(row,'meter');meter.max=100;meter.value=m.hp;el18(row,'small',m.hp+' HP')}
 }
}
function vote19(v){
 let e=$('vote19'),a=v.members.filter(m=>v.active.includes(m.id)&&!m.lost),me=a.find(m=>m.id===v.self)
 if(v.frozen!==frozen19){
 if(v.frozen&&overlay17)basePause19(false)
 frozen19=v.frozen;prev=0;release16();if(frozen19)song?.pause();else song?.play().catch(()=>{})
 }
 let f=v.frozen?'resume':'yes',n=a.filter(m=>m[f]).length,t=Math.ceil(v.back/1000)
 let key=[v.frozen,v.ask,t,n,a.length,me?.[f]].join()
 if(key===lastVote19)return;lastVote19=key;e.hidden=!v.ask&&!v.frozen
 e.replaceChildren();if(e.hidden)return
 e.className=v.frozen?'freeze19':''
 if(t){bar21(e,v.back);return}el18(e,'strong',t?String(t):(v.frozen?L18('Retornar','Resume'):L18('Pausar?','Pause?'))+'  '+n+'/'+a.length)
 if(!t&&me){
 if(!me[f])el18(e,'button',v.frozen?L18('Retornar','Resume'):L18('Sim','Yes'),()=>cmd19=v.frozen?'resume':'pause')
 if(!v.frozen)el18(e,'button',L18('Não','No'),()=>cmd19='no')
 else el18(e,'button',L18('Sair','Leave'),()=>exit19(false))
 }
}
async function poll18(seq){
 if(seq!==seq18||!room18)return
 try{
 if(document.hidden&&started16&&!done16&&!frozen19&&!solo16?.lost){let t=performance.now();if(!prev)prev=t-16;for(let i=0;i<12&&prev<t-1;i++)versusFrame(Math.min(t,prev+95))}
 let q={turn:room18.turn,watch:watch19,since:chatSeq20},action=cmd19||'pulse';cmd19=''
 if(started16&&!done16&&!frozen19&&!solo16.lost19){
 Object.assign(q,{score:solo16.score,lost:solo16.lost,attack:pending18,mission:mission19,drain:drain19})
 pending18=0;mission19=drain19=false
 snap19.getContext('2d').drawImage($('left16'),0,0,365,416,0,0,160,182);q.pic=snap19.toDataURL('image/jpeg',.45)
 }
 let v=await api18(action,q)
 if(seq!==seq18)return
 if(room18.turn&&room18.turn!==v.turn){restart19({key:v.key,id:v.id,turn:v.turn});return}
 room18=v;chatUpdate20(v)
 if(!v.setup){roster18(v);refresh16();if(v.cup&&v.count<3)notice18(L18('Torneio • mínimo de 3 jogadores','Cup • 3 players minimum'))}
 else{
 let [s,d,t,f,g,n,k]=v.setup;style=s;duel=d
 clock18=performance.now()+t*60000-v.delay
 let active=v.active.includes(v.self),me=v.members.find(m=>m.id===v.self)
 if(!started16&&!done16){
 $('clock16').value=t;$('power16').value=f;$('gravity16').value=g;$('multi18').value=n;$('special18').value=k
 if(v.delay<0){roster18(v);refresh16();notice18(v.active.map(i=>v.members.find(m=>m.id===i)?.name).join(' × ')+' · '+Math.ceil(-v.delay/1000)+'s')}
 else if(active&&!v.finished)await start16()
 }
 if(v.finished){
 if(!done16){
 let winner=v.members.find(m=>m.id===v.winner),tie=!v.cup&&d===1&&v.members.filter(m=>m.score===winner?.score).length>1
 let order=v.members.slice().sort((a,b)=>Number(b.id===v.winner)-Number(a.id===v.winner)||b.wins-a.wins||b.score-a.score)
 results19(order.map(m=>[m.name,v.cup?m.wins:m.score,v.cup?(m.wins===1?L18(' vitória',' win'):L18(' vitórias',' wins')):d===2?' · '+m.hp+' HP':'']),tie?L18('Empate','Tie'):'🏆 '+(winner?.name||'—'),v)
 }
 $('again19').textContent=L18('Revanche','Rematch')+'  '+v.members.filter(m=>m.again).length+'/'+v.count;$('again19').disabled=me.again||v.count<(v.cup?3:2)
 }else if(v.delay>=0){
 if(!active){$('hangar').hidden=true;msg.hidden=true;bar.hidden=true;bar.inert=true}
 if(solo16){solo16.lost19=me.lost;if(me.lost)solo16.lost=true}
 tv19(v,!active||me.lost);vote19(v)
 for(let [id,name,out,hp] of v.events){notice19(id,name,out,hp);if(!out&&solo16)signal17(solo16,id)}
 }
 }
 }catch(e){console.error(e);if(e.message==='gone'){if(started16)finish16(0,0,L18('Sala encerrada','Room closed'));else location.replace(location.pathname);return}error18(e)}
 if(seq===seq18)pump18=setTimeout(()=>poll18(seq),room18?.setup?240:700)
}



let personReady20,person20,chatSeq20=0,tab20=0,raw20,chatRoom20='',sent20=false
const T20=loc17
async function presence19(){
 await personReady20;let e=$('presence19');try{person20=prefs.person20||person20}catch{}
 try{
 let v=web18?await api18('presence',{tab:tab19,person:person20,playing:started16&&!done16&&!solo16?.lost}):null
 e.textContent=v?'● '+v.here+T20(' no jogo',' online')+'   /   '+v.playing+T20(' em partida',' playing'):'Offline'
 }catch{e.textContent='Offline'}
}

function chatReset20(){chatSeq20=0;chatRoom20='';delete $('chat20').dataset.lobby;delete $('chat20').dataset.play;$('log20').replaceChildren();$('text20').value='';$('chat20').hidden=true}
function chatUpdate20(v){
 if(chatRoom20!==v.id){chatReset20();chatRoom20=v.id}
 let c=$('chat20'),log=$('log20');c.hidden=false
 let playing=v.setup&&v.delay>=0
 if(playing&&!c.dataset.play){c.open=false;c.dataset.play=1}
 if(!playing&&!c.dataset.lobby){c.open=true;c.dataset.lobby=1;delete c.dataset.play}
 for(let [i,name,msg] of v.chat||[]){
 if(i<=chatSeq20)continue
 let r=el18(log,'div');el18(r,'b',name+'  ');r.append(document.createTextNode(msg))
 chatSeq20=i;if(log.children.length>50)log.firstChild.remove()
 if(!c.open)$('chTitle20').textContent='Chat ●'
 log.scrollTop=log.scrollHeight
 }
}
async function post20(){
 let input=$('text20'),body=input.value.trim()
 if(!body||!room18||sent20)return
 sent20=true;try{await api18('chat',{body});if(input.value.trim()===body)input.value='';$('error20').textContent=''}
 catch{$('error20').textContent=T20('Aguarde e tente de novo','Wait and retry')}finally{sent20=false}
}

function init20(){
 let identify=()=>{try{person20=prefs.person20||crypto.getRandomValues(new Uint32Array(4)).join('-');prefs.person20=person20}catch{person20=tab19}};personReady20=(async()=>{if(navigator.locks){try{await navigator.locks.request('pinball-id',identify);return}catch{}}identify();await new Promise(r=>setTimeout(r,220))})()
 window.addEventListener('pagehide',()=>{if(web18)fetch('/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'bye',tab:tab19}),keepalive:true}).catch(()=>{})})
 window.addEventListener('pageshow',()=>{if($('presence19'))presence19()})
 let audio=make19('audio20')
 for(let [id,title] of [['sound16',T20('Efeitos','SFX')],['music16',T20('Música','Music')]]){
 let old=$(id),label=el18(audio,'label',title),slider=old.cloneNode();slider.id=id+'top';label.append(slider);let pct=el18(label,'output')
 let sync=()=>{slider.value=old.value;pct.textContent=old.value+'%'}
 sync();old.addEventListener('input',sync);slider.oninput=()=>{old.value=slider.value;old.dispatchEvent(new Event('input',{bubbles:true}))}
 }
 let chat=make19('chat20',document.body,'details');chat.hidden=true
 make19('chTitle20',chat,'summary').textContent='Chat';make19('log20',chat);let form=el18(chat,'footer'),input=make19('text20',form,'input')
 input.maxLength=220;input.placeholder=T20('Mensagem para a sala','Room message');input.autocomplete='off'
 el18(form,'button','➤',post20);make19('error20',chat)
 chat.ontoggle=()=>{if(chat.open){$('chTitle20').textContent='Chat';$('log20').scrollTop=$('log20').scrollHeight}}
 let skins=make19('skins20',$('hangar'))
 el18(skins,'strong','SKINS')
 let art=el18(skins,'section'),board=make19('board20',art,'canvas');board.width=142;board.height=162
 let g=board.getContext('2d');g.drawImage(cv,0,0,365,416,0,0,142,162);raw20=g.getImageData(0,0,142,162).data
 let ball=make19('ball20',art,'canvas');ball.width=ball.height=24
 let table=make19('table20',el18($('look16').parentNode.parentNode,'label',T20('Mesa','Table')),'select')
 $('look16').parentNode.firstChild.textContent=T20('Filtro','Filter')
 setupArt21(table,skins);apply20()
window.addEventListener('storage',e=>{if(e.key?.startsWith('rank18.'))rank19(true);if(e.key==='person20')presence19()})
}


let art21,trail21=0,clear21=false,scope21=web18?'all':'local',mode21='',serial21=0
const boardNames21=['Original','Neon Cyberpunk','Steampunk','Inferno','Abismo','Tóxica','Vaporwave','Dragão','Glacial','Doces','Templo']
const ballNames21=['Original','Neon','Plasma','Latão','Magma','Galáxia','Radioativa','Disco','Cristal','Ouro real','Circuito']
const tracks21=['Desligado','Neon laser','Plasma elétrico','Vapor e engrenagens','Fogo e magma','Poeira estelar','Ácido','Arco-íris','Gelo e cristal','Ouro e faíscas','Matrix']
async function load21(){
 art21=await Promise.all(images21.map(b=>createImageBitmap(new Blob([b],{type:'image/webp'}))))
 window.images21=[]
}
function canvas21(w,h){let c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d')}
function setupArt21(table,skins){
 let en=!pt16
 for(let [old,id,title,labels,pref] of [[table,'tablePick20',T20('Mesa','Table'),en?'Original|Neon Cyberpunk|Steampunk|Inferno|Abyss|Toxic|Vaporwave|Dragon|Glacier|Candy|Temple'.split('|'):boardNames21,'table21'],[$('orb16'),'ballPick20',T20('Bola','Ball'),en?'Original|Neon|Plasma|Brass|Magma|Galaxy|Radioactive|Disco|Crystal|Royal gold|Circuit'.split('|'):ballNames21,'orb21'],[null,'trailPick21',T20('Rastro','Trail'),en?'Off|Neon laser|Electric plasma|Steam and gears|Fire and magma|Stardust|Acid|Rainbow|Ice crystals|Gold sparks|Matrix'.split('|'):tracks21,'trail21']]){
 let sel=make19(id,el18(skins,'label',title),'select');old?.replaceChildren()
 labels.forEach((name,i)=>{sel.add(new Option(name,i));old?.add(new Option(name,i))})
 sel.selectedIndex=Math.min(10,Math.max(0,prefs[pref]|0))
 if(old){old.value=sel.value;old.onchange=apply20}
 sel.onchange=()=>{if(old)old.value=sel.value;apply20()}
 }
 let demo=make19('demo21',skins,'canvas');demo.width=180;demo.height=54
}
function apply20(){
 if(!art21||!$('trailPick21'))return
 let a=+$('table20').value,b=+$('orb16').value
 $('tablePick20').value=a;$('ballPick20').value=b
 trail21=+$('trailPick21').value;clear21=true
 try{prefs.table21=a;prefs.orb21=b;prefs.trail21=trail21}catch{}
 let field=canvas21(365,416),ball=canvas21(48,48)
 if(a)floor22(field,a)
 if(b){
 let u=[157,414,672,930,1187][(b-1)%5],v=b>5?552:246
 ball.drawImage(art21[1],u-89,v-89,178,178,0,0,48,48)
 }else{
 let grad=ball.createRadialGradient(16,11,1,24,22,25);grad.addColorStop(0,'white');grad.addColorStop(.59,'#394862');grad.addColorStop(1,'#eef6ff');ball.fillStyle=grad;ball.fillRect(0,0,48,48)
 }
 let orb=new Uint8Array(48*48*4+4);orb.set(ball.getImageData(0,0,48,48).data);let rim=orbRims22[b];orb.set([rim>>16,rim>>8&255,rim&255,255],48*48*4)
 for(let m of new Set([core,...players16.map(p=>p.m)])){
 let ptr=m.sheet21??=m._malloc(orb.length)
 m.HEAPU8.set(orb,ptr);game(m,22,0,ptr);game(m,20,a,b);surface22(m,a,field)
 }
 let preview=$('board20').getContext('2d'),im=preview.createImageData(142,162)
 let obj={p:core._inspect14(23)>>2,stride:600},A=core.HEAP32
 for(let i=0;i<raw20.length;i+=4){let j=i/4,v=A[obj.p+Math.floor(j%142*365/142)+Math.floor(Math.floor(j/142)*416/162)*obj.stride];im.data.set([v>>16&255,v>>8&255,v&255,255],i)}
 preview.putImageData(im,0,0)
 let face=$('ball20');face.width=face.height=48;face.getContext('2d').drawImage(ball.canvas,0,0)
 let d=$('demo21');d.hidden=!trail21
 if(trail21){let g=d.getContext('2d');g.clearRect(0,0,180,54);path21(g,Array.from({length:23},(_,i)=>[10+i*7,34+Math.sin(i*.23)*11]),trail21,1);g.save();g.beginPath();g.arc(164,24,10,0,7);g.clip();g.drawImage(ball.canvas,154,14,20,20);g.restore()}
}
function path21(g,pts,id,time){
 let c=['','#ff49f6','#9c91ff','#eeba73','#ff6019','#d585ff','#98ff22','#ff80ff','#a4edff','#ffda58','#00ffac'][id]
 g.save();g.globalCompositeOperation='lighter';g.lineCap='round';g.font='bold 6px monospace'
 for(let i=1;i<pts.length;i++){
 let [x,y]=pts[i],[u,v]=pts[i-1],alpha=i/pts.length,phase=i*17+Math.floor(time*15),dx=Math.sin(phase)*4,dy=Math.cos(phase)*4
 let line=(color,w,k=0,j=0)=>{g.strokeStyle=color;g.lineWidth=w;g.beginPath();g.moveTo(u,v+k);if(j)g.lineTo((u+x)*.5+dx,(y+v)*.5+dy*j);g.lineTo(x,y+k);g.stroke()}
 g.globalAlpha=.11*alpha;line(c,7);g.globalAlpha=.78*alpha
 if(id===1){line(c,1.5,-1.4);line('#2cfbff',1.5,1.4)}
 else if(id===2){line(c,1.6,0,1.3);line('#79faff',.7,0,-.8)}
 else if(id===7){for(let j=0;j<6;j++)line('hsl('+j*55+' 100% 55%)',1.2,j-2.5)}
 else if(id===10){line(c,1);if(i%3===0){g.fillStyle=i%2?c:'#4ceeff';g.fillText(i%2,x+dx,y+dy*2)}}
 else{
 g.fillStyle=c;g.strokeStyle=c;g.lineWidth=.9
 if(id===4||id===9){line(id===4?'#ff7823':c,1.9);g.fillStyle='#ffe080';g.fillRect(x+dx,y+dy,1.4,id===4?3:1.2)}
 else if(id===6||id===3){g.beginPath();g.arc(x,y+dy,1.4+alpha*1.6,0,7);g.globalAlpha*=.4;g.fill();if(i%4===0){g.stroke();if(id===3){g.font='10px sans-serif';g.globalAlpha=alpha;g.fillText('⚙',x-4,y+dy+3)}}}
 else{line(c,2);if(i%3===0){g.fillStyle='#defcff';g.font='8px monospace';g.fillText(id===8?'◆':'✦',x+dx,y+dy)}}
 }
 }
 g.restore()
}
function drawTrail21(p){
 let m=p.m,now=performance.now(),q=m._inspect14(22)>>2,A=m.HEAP32
 let old=p.traces22??new Map(),next=p.traces22=new Map()
 if(p.id===14||m._lifeState(4)||(!trail21&&!+prefs.orb21))return
 let args=m._inspect14(26)>>2,Z=new Uint16Array(A.buffer,m._inspect14(2),600*416)
 let cut=canvas=>{canvas.beginPath();canvas.rect(0,0,365,416)
 for(let j=q;A[j];j+=6){let x=A[j+1],y=A[j+2],r=A[j+4]*(p.id===8?.25:.5)
 canvas.moveTo(x+r,y);canvas.arc(x,y,r,0,Math.PI*2)}
 canvas.clip('evenodd')}
 let g=p.g
 g.save()
 if(!versus&&oldHead)g.translate(oldHead[10],oldHead[11])
 cut(g)
 for(let j=q;A[j];j+=6){
 let id=A[j],x=A[j+1],y=A[j+2],z=A[j+3],r=A[j+4]*(p.id===8?.25:.5),layer=A[j+5]
 let pts=old.get(id)||[],last=pts.at(-1)
 if(last&&(Math.hypot(x-last[0],y-last[1])>46||layer!==last[4]||now-last[2]>230))pts=[]
 if(!pts.length||x!==last[0]||y!==last[1])pts.push([x,y,now,z,layer])
 while(pts.length&&(pts.length>24||now-pts[0][2]>220))pts.shift()
 next.set(id,pts)
 if(trail21&&pts.length>1){
 let mask=new Uint8Array(A.buffer,m._inspect14(24),365*416),l=365,t=416,h=0,b=0
 for(let i=0;i<pts.length;i++){
 let [u,v,,d]=pts[i];l=Math.min(l,u);t=Math.min(t,v);h=Math.max(h,u);b=Math.max(b,v)
 if(!i)continue
 let prev=pts[i-1];A.set([prev[0],prev[1],u,v,prev[3],d],args);m._inspect14(25)
 }
 g.save();g.beginPath()
 for(let v=Math.max(0,t-12);v<=Math.min(b+12,415);v++){
 let end=Math.min(365,h+13),row=v*365
 for(let i=Math.max(0,l-12);i<end;){if(!mask[row+i]){i++;continue}let start=i++;while(i<end&&mask[row+i])i++;g.rect(start,v,i-start,1)}
 }
 g.clip();path21(g,pts,trail21,now/1000);g.restore()
 }
 let tone=orbRims22[+$('orb16').value]
 if(tone&&x>=0&&x<365&&y>=0&&y<416&&Z[y*600+x]>z){
 g.save();g.beginPath()
 for(let v=Math.max(0,Math.floor(y-r-4));v<=Math.min(415,y+r+4);v++){
 let end=Math.min(365,Math.ceil(x+r+5))
 for(let i=Math.max(0,Math.floor(x-r-4));i<end;){if(Z[v*600+i]<=z){i++;continue}let start=i++;while(i<end&&Z[v*600+i]>z)i++;g.rect(start,v,i-start,1)}
 }
 g.clip();g.beginPath();g.arc(x+.5,y+.5,r+.45,0,7)
 g.shadowColor=g.strokeStyle='#'+tone.toString(16).padStart(6,'0');g.shadowBlur=3;g.lineWidth=1.12;g.stroke()
 g.restore()
 }
 }
 g.restore()
}
function bar21(el,ms){
 el.replaceChildren();let bar=el18(el,'div');bar.className='progress21'
 let fill=el18(bar,'div'),start=performance.now()
 function update(t){
 let pct=Math.max(0,Math.min(100,100*(1-(ms-(t-start))/1000)))
 fill.style.width=pct+'%'
 if(pct<100&&bar.isConnected&&!el.hidden)requestAnimationFrame(update)
 }
 update(start)
}


function modeName21(g){return g==='cup'?T20('Torneio','Cup'):title18(g)}
function medal21(parent,score){
 let level=Math.min(51,1+Math.floor(Math.sqrt(score/10000))),i=level-1
 let c=el18(parent,'canvas');c.width=100;c.height=78
 let names=T20('Bronze|Prata|Ouro|Platina|Diamante|Esmeralda|Rubi|Safira|Ametista|Cósmico|Celestial|Divino','Bronze|Silver|Gold|Platinum|Diamond|Emerald|Ruby|Sapphire|Amethyst|Cosmic|Celestial|Divine').split('|')
 c.title=level+' · '+(i<48?names[i>>2]+' '+['I','II','III','IV'][i%4]:[T20('Lenda do Pinball','Pinball legend'),T20('Imperador supremo','Supreme emperor'),'Evie óóÓÓÓó'][i-48])
 let ctx=c.getContext('2d')
 if(i===50)ctx.drawImage(art21[3],473,628,206,171,3,0,94,78)
 else ctx.drawImage(art21[3],38+108.5*(i%10),118+103*Math.floor(i/10),100,78,0,0,100,78)
 return c.title
}
function share21(root,name,score,mode=group18()){
 let b=el18(root,'button',T20('Publicar no global','Post to global')+' · '+name,async()=>{
 b.disabled=true
 try{await api18('save21',{name,score,mode});b.textContent='✓ '+T20('Publicado','Posted');rank19(true)}
 catch{b.disabled=false;b.textContent=T20('Tentar publicar novamente','Retry posting')}
 })
}
function rank19(force=false){
 let g=group18(),e=$('rank19');if(!force&&g===key19)return
 if(g!==key19){mode21=g;tab20=style}
 key19=g;e.replaceChildren()
 el18(e,'strong',T20('CLASSIFICAÇÃO','RANKINGS'))
 let nav=el18(e,'section');nav.className='scope21'
 for(let [v,l] of [['all','Global'],['mode',T20('Modos','Modes')],['local','Local']]){
 let b=el18(nav,'button',l,()=>{scope21=v;rank19(true)});b.disabled=!web18&&v!=='local';b.setAttribute('aria-pressed',v===scope21)
 }
 if(!web18)el18(e,'small',T20('Global via JOGAR.cmd','Global via JOGAR.cmd'))
 let sel
 if(scope21!=='all'){
 let tabs=el18(e,'nav')
 ;[T20('Normal','Normal'),T20('Caos','Chaos'),T20('Treino','Practice'),'Custom',scope21==='mode'?T20('Torneio','Cup'):T20('Anteriores','Legacy')].forEach((name,i)=>{
 let b=el18(tabs,'button',name,()=>{tab20=i;mode21='';rank19(true)});b.setAttribute('aria-pressed',i===tab20)})
 sel=el18(e,'select')
 let ks=tab20===4?[scope21==='mode'?'cup':'legacy']:['0-'+tab20+'-0-0']
 if(tab20!==4)for(let a of [2,3,1])for(let d of [0,2,1])for(let t of d===1?[1,3,5,10]:[0])if(a!==2||tab20!==2)ks.push([a,tab20,d,t].join('-'))
 for(let k of ks)sel.add(new Option(modeName21(k),k))
 if(ks.includes(mode21))sel.value=mode21
 sel.onchange=()=>{mode21=sel.value;render()}
 }
 let rows=el18(e,'section');rows.className='rows21'
 async function render(){
 let seq=++serial21,mode=sel?.value||'all'
 try{
 let list=scope21==='local'?ranks18(mode):(await api18('chart21',{mode})).rows
 if(seq!==serial21)return
 let scroll=rows.scrollTop;rows.replaceChildren()
 if(!list.length)el18(rows,'p',T20('Sem pontuações salvas','No scores yet'))
 list.forEach(([name,score,detail],i)=>{
 let row=el18(rows,'div');let medal=medal21(row,score)
 let n=el18(row,'span',(i+1)+'. '+name);el18(n,'small',medal);el18(n,'b',score.toLocaleString())
 if(scope21==='all')el18(n,'small',modeName21(detail))
 row.title=medal+' · '+(scope21==='local'?detail||'':modeName21(detail))})
 rows.scrollTop=scroll
 }catch{rows.textContent=T20('Servidor indisponível','Server unavailable')}
 }
 e.reload21=render;render()
}
function init21(){setInterval(()=>{if(!$('hangar').hidden&&scope21!=='local'&&!document.hidden)$('rank19').reload21?.()},10000)}


// Skin the original surface and each moving sprite independently.
const palettes22=[null,
[0x070f2e,0x342266,0xfd39d9,0x2ff7ff,0xffbcfe],
[0x180f13,0x553924,0xc48146,0xffcf75,0xffe8ab],
[0x160d19,0x51211f,0xe9410e,0xff9a20,0xffed8b],
[0x041e37,0x105982,0x20c0da,0x7ffbff,0xff9996],
[0x0f180e,0x485126,0x9ee900,0x4bff74,0xffea60],
[0x190e40,0x473488,0xff41ab,0x38ecff,0xffda8b],
[0x181225,0x564334,0xcd8739,0xce6aff,0xffdd88],
[0x0c2140,0x39628d,0x97daff,0xe7ffff,0x7fcaff],
[0x541f42,0xc86080,0xff96b0,0xffefc1,0x91fff3],
[0x101e15,0x424b24,0xb48c35,0xffc04e,0xb8ed73]]
const orbRims22=[0,0xff6cff,0x78ecff,0xffbe69,0xff6329,0xc994ff,0x8aff46,0xffbcff,0x9ffeff,0xffdf63,0x24ffce]
function blend22(a,b,k){
 k=Math.max(0,Math.min(256,k|0))
 return ((((a&0xff00ff)*(256-k)+(b&0xff00ff)*k)>>>8)&0xff00ff)|((((a&65280)*(256-k)+(b&65280)*k)>>>8)&65280)
}
function asset22(m,id){
 let k=m._artwork(id)>>2,A=m.HEAP32
 if(!k||!A[k+1])return
 let p=A[k+1]>>2,w=A[k+2],h=A[k+3],stride=A[k+4]
 if(!w||!h||stride<w||stride*h>200000)return
 let cache=m.orig22??=new Map()
 if(!cache.has(p))cache.set(p,A.slice(p,p+h*stride))
 return {w,h,stride,p,raw:cache.get(p)}
}
function surface22(m,theme,field){
 if(m.theme22===theme)return
 m.theme22=theme
 let palette=palettes22[theme],tex=field.getImageData(0,0,365,416).data
 let plugs=new Uint8Array(365*470)
 for(let [x,y,w,h] of [[122,47,10,8],[247,232,12,12],[214,86,9,8],[211,45,8,8],[139,52,9,8],[268,202,9,10],[195,50,9,6],[178,47,9,7],[161,50,9,6],[168,167,10,9],[168,156,10,9],[168,147,10,8],[66,313,11,11],[49,280,11,11],[284,280,11,11],[247,145,8,7],[73,118,7,6],[90,280,11,11],[264,280,11,11],[206,111,9,7],[222,111,9,8],[214,122,9,7],[162,225,10,10],[139,241,11,10],[132,268,11,10],[145,295,11,11],[177,307,11,11],[209,295,11,11],[223,269,11,10],[215,241,11,10],[192,225,11,10],[142,190,10,12],[146,201,10,12],[152,213,10,12],[240,173,10,9],[235,186,10,9],[235,202,10,9],[241,215,10,10],[177,263,11,10],[157,72,9,7],[146,77,9,7],[137,81,9,7],[125,84,9,7],[83,44,8,7],[104,30,8,6],[118,35,9,6],[106,218,10,10],[105,229,10,10],[104,240,10,9],[97,102,9,8],[96,112,9,8],[98,121,9,7],[222,86,9,7],[226,93,10,7],[230,101,9,8],[223,146,9,9],[177,223,10,9],[205,232,10,10],[221,254,11,10],[217,283,11,10],[194,303,11,12],[159,302,11,12],[136,282,11,11],[133,253,11,10],[149,231,11,10],[172,236,10,10],[192,239,10,10],[204,254,11,10],[206,271,11,10],[193,287,12,11],[171,291,11,11],[151,279,12,11],[147,261,11,10],[155,245,10,10],[53,181,8,7],[69,185,8,7],[85,188,8,7],[287,65,10,9],[267,45,11,8],[240,29,11,7],[212,20,11,6],[187,15,10,7],[67,72,7,8],[77,53,11,9],[137,21,11,6],[168,15,10,7],[282,205,9,10],[42,252,10,11],[59,158,10,8],[225,210,13,11],[211,192,11,11],[255,145,12,11],[216,101,10,9],[198,39,11,7],[104,56,10,9],[139,90,11,10],[112,94,10,9],[148,114,13,9],[75,87,11,10],[106,111,13,9],[147,156,13,9],[178,152,11,11],[60,169,12,12],[153,193,12,10],[114,203,11,12],[117,232,12,11]])for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(((i+.5-x)/w-.5)**2+((j+.5-y)/h-.5)**2<.246)plugs[j*365+i]=1
 for(let id=107;id<=540;id++){
 if(id===108)id=115
 if(id===261)id=355
 let obj=asset22(m,id);if(!obj)continue
 let {p,w,h,raw,stride}=obj,A=m.HEAP32
 if(!theme){A.set(raw,p);continue}
 let [dark,base,hot,cold,gold]=palette
 let lamp=id>=115&&id<=260,bumper=id>=372&&id<=428,paddle=id>=355&&id<=370
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
 let i=y*stride+x,f=raw[i],rgb=f&0xffffff
 if(!rgb){A[p+i]=f;continue}
 let r=rgb>>16,g=rgb>>8&255,b=rgb&255,L=(r*3+g*5+b*2)/10,hi=Math.max(r,g,b),lo=Math.min(r,g,b),accent=r>b?hot:cold
 let steel=metal23[theme],led=lights23[theme],col=L<68?blend22(dark,base,L*3.65):L<170?blend22(base,accent,(L-68)*2.45):blend22(accent,0xffffff,(L-170)*2.5)
 if(id===107){

 let ring=Math.hypot(x-182,y-269),j=y*365+x,floor=b>g+6&&b>r+4&&r<74&&g<110&&b<144
 let ramp=x<163&&y>=131&&y<298&&b>r&&r>48&&r>g+6
 let socket=plugs[j]&&hi>24&&hi-lo>16&&(g>1.35*b||b>2.1*g&&b>2.2*r||r>1.4*g)
 let steelL=blend22(dark,steel,L*1.74)
 if(L>130)steelL=blend22(steelL,0xffffff,(L-130)*1.75)
 col=steelL
  if(floor&&y<416&&x>66&&x<282&&!ramp){
 let votes=0
 for(let o of [-stride-1,-stride,-stride+1,-1,1,stride-1,stride,stride+1]){
 let f2=raw[i+o],R=f2>>16&255,G=f2>>8&255,B=f2&255
 if(B>G+6&&B>R+4&&R<74&&G<110&&B<144)votes++}
 if(votes<5)floor=false
 }
 if(floor&&y<416&&x>66&&x<282&&!ramp){
 let t=j*4,ink=tex[t]<<16|tex[t+1]<<8|tex[t+2]
 col=blend22(ink,dark,Math.max(0,38-L)*4)
 if(L<20)col=blend22(dark,ink,L*8)
 }else if(ramp){
 let hue=theme===9?0xf46399:theme===8?0x66cafa:theme===6?hot:steel
 col=L<100?blend22(dark,hue,L*2):blend22(hue,0xfff8f4,(L-100)*1.75)
 if(theme===9&&y<185&&((x+y)>>3)%2===0)col=blend22(col,0xffedd6,95)
 }else if(hi-lo>20){
 let hue=r>b+12?(g>r*.65?gold:hot):g>r*1.2&&g>b?gold:cold
 if(r>g*1.45&&b<r*.57&&hi<135)hue=theme===9?0xdd3c6d:theme===3?0x9e311a:steel
 col=blend22(dark,hue,hi*1.22)
 if(hi>177)col=blend22(col,0xffffff,(hi-177)*2)
 }
 if(ring<51&&!socket){let t=j*4;col=tex[t]<<16|tex[t+1]<<8|tex[t+2]}
 if(socket)col=blend22(0x070d19,r>b?led:cold,Math.min(98,hi*.54))
  if(ring<52&&plugs[j]){
 let bulb=ring<10?led:ring<35?0xf29c36:0x338bc7
 col=blend22(0x0e0c1e,bulb,Math.min(146,hi*.79+20))
 }
 if(L<12&&ring>51)col=blend22(0,dark,L*12)
 }else if(lamp){
 let light=r>b?led:(theme===9?0x13dce8:cold)
 col=blend22(dark,light,hi*1.22)
 if(hi>145)col=blend22(col,0xffffff,Math.max(0,L-112)*1.74)
 if(L>216)col=0xfffef9
 }else if(bumper||paddle){
 let trim=theme===9?0xfff4da:steel
 if(hi-lo<40)col=blend22(dark,trim,L*1.26)
 else col=blend22(dark,r>b?hot:(theme===9?0x31a5ba:cold),hi*1.24)
 if(L>190)col=blend22(col,0xffffff,(L-190)*3)
  if(bumper&&L>40){
 let u=(x+.5)/w-.5,v=((y+.5)/h-.345)*1.4,d=Math.hypot(u,v),theta=Math.atan2(v,u)
 if(d>.235&&d<.44){
 let facet=Math.cos(theta*(theme===2||theme===10?12:8))
 let band=theme===9?Math.cos(theta*6+d*14):facet
 let ink=theme===9?0xed4274:theme===4?0xec825f:theme===7?0x9155da:theme===10?0xe4ae37:hot
 col=blend22(ink,theme===9?0xfff0d6:trim,(band+1)*150)
 if(d>.397)col=blend22(dark,steel,150-v*155)
 if(v<-.12)col=blend22(col,0xffffff,52)
 }
 }
 if(paddle&&hi-lo<40)col=blend22(dark,theme===9?0xfff6ea:gold,L*1.42)
 }else if(hi-lo>42)col=blend22(dark,r>b?hot:cold,hi*1.2)
 else col=blend22(dark,steel,L*1.4)
 A[p+i]=(f&0xff000000)|col
 }
 if(id===107){
 let plate=A.slice(p,p+stride*416)
 for(let y=1;y<415;y++)for(let x=1;x<364;x++){
 let i=y*stride+x,v=plate[i],avg=blend22(blend22(plate[i-1],plate[i+1],128),blend22(plate[i-stride],plate[i+stride],128),128)
 if(!(v&0xffffff)||plugs[y*365+x])continue
 let l=q=>((q>>16&255)+2*(q>>8&255)+(q&255))>>2
 let edge=Math.abs(l(plate[i-1])-l(plate[i+1]))+Math.abs(l(plate[i-stride])-l(plate[i+stride]))
 let strength=edge<48&&Math.abs(l(avg)-l(v))>38?150:edge<85?78:32
 A[p+i]=(v&0xff000000)|blend22(v,avg,strength)
 }
 }
 }
 m._inspect14(23)
}




// Table-space material plates. All hardware and emitters retain DAT coordinates.
const metal23=[0,0x829ada,0xd3a469,0x978383,0x88bbcd,0xa7a36c,0x98a3d6,0xdca863,0xc4f3ff,0xffe3c0,0xa19a64]
const lights23=[0,0x49ffff,0xffbb34,0xff5915,0x00ebff,0xacff06,0xff4bd1,0xc576ff,0x63dcff,0xff477f,0xffb31d]
function floor22(g,k){
 let [dark,base,h,c,a]=palettes22[k],hex=v=>'#'+v.toString(16).padStart(6,'0')
 let seed=9146,rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const path=(s,col,w=0)=>{g[w?'strokeStyle':'fillStyle']=typeof col==='number'?hex(col):col;g.lineWidth=w||1;g[w?'stroke':'fill'](new Path2D(s))}
 const dot=(x,y,r,col,w=0)=>{g.beginPath();g.arc(x,y,r,0,Math.PI*2);g[w?'strokeStyle':'fillStyle']=typeof col==='number'?hex(col):col;g.lineWidth=w||1;w?g.stroke():g.fill()}
 let bg=g.createLinearGradient(0,0,0,416)
 let stops=[[],['#100f26','#282047','#130f33'],['#201913','#654627','#291d19'],['#201721','#542521','#2c1a1c'],['#094468','#127d93','#0a3446'],['#333313','#7cab22','#3a411b'],['#251345','#e375af','#2685aa','#432866'],['#30242b','#715546','#382634'],['#144778','#82cae9','#428ac0'],['#d96796','#ffb2a0','#ffcd8e'],['#192719','#646025','#2a3617']][k]
 stops.forEach((s,i)=>bg.addColorStop(i/(stops.length-1),s));g.fillStyle=bg;g.fillRect(0,0,365,416)
 if(k===6){
 g.save();g.beginPath();g.arc(180,119,60,0,7);g.clip()
 for(let y=55;y<180;y+=6){g.fillStyle=hex(blend22(0xffeb83,h,(y-55)*2));g.fillRect(100,y,160,5)}g.restore()
 for(let x of [121,237]){g.save();g.translate(x,135);path('M-4 52Q4 27 0 0Q10 26 2 52',dark);for(let i=0;i<9;i++){g.rotate(.72);path('M0 0 Q10 -13 24 -2 Q14 -7 0 2',dark)}g.restore()}
 }
 if(k===1||k===6){
 g.globalAlpha=.42
 for(let n=-9;n<=9;n++)path('M'+(182+n*8)+' 183L'+(182+n*33)+' 416',c,.6)
 for(let i=1;i<=16;i++)path('M0 '+(183+i*i)+'h365',c,.7)
 if(k===1)for(let i=0;i<26;i++){let x=rand()*365,y=rand()*416;path('M'+x+' '+y+'v15l9 9v22',i%2?h:c,1);dot(x,y,2,c,.8)}
 }
 if(k===2||k===10){
 for(let [x,y,r] of [[149,337,18],[185,355,21],[232,180,12],[131,184,14],[195,74,12],[208,134,7],[119,259,9],[236,331,24],[166,158,9]]){
 g.save();g.translate(x,y);dot(0,0,r,dark);dot(0,0,r-2,h,2);dot(0,0,r-5,base,3)
 for(let j=0;j<16;j++){g.rotate(Math.PI/8);g.fillStyle=hex(k===10?a:h);g.fillRect(-1.7,r-2,3.4,4);if(j%2===0)path(k===10?'M0 5h4v6h-4':'M0 2V'+(r-4),h,1.5)}
 dot(0,0,3,c,1);g.restore()}
 }
 if([3,7,8].includes(k)){
 for(let y=-1;y<430;y+=24)for(let x=-20;x<370;x+=32){
 let s='M'+(x+(y%48>0?0:3))+' '+y+(k===7?'h32v24h-32z':'l12 -6 14 6 4 14 -10 9 -14 -3z')
 if(k===3){g.globalAlpha=.42;path(s,h,3);path(s,0xff8c2e,.7)}
 else{g.globalAlpha=.3;path(s,k===8?c:dark,1);g.globalAlpha=.14;path(s,rand()>.5?dark:a)}
 }
 g.globalAlpha=1
 if(k===3||k===8)for(let i=0;i<12;i++){
 let x=rand()*365,y=rand()*360,s='M'+x+' '+y
 for(let j=0;j<7;j++)s+='l'+(rand()*28-14)+' '+rand()*18
 g.shadowColor=hex(h);g.shadowBlur=5;path(s,h,2);path(s,c,.75);g.shadowBlur=0}
 if(k===7){g.save();g.translate(181,198);path('M0 8L-12 -8 -29 -12 -39 -29 -19 -20 -7 -8 0 -13 7 -8 19 -20 39 -29 29 -12 12 -8Z',dark);path('M-36 -27L0 6 36 -27',a,1);g.restore()}
 }
 if([4,5,9].includes(k)){
 for(let i=0;i<(k===9?320:125);i++){let x=rand()*365,y=rand()*406,r=rand()*3+1
 if(k===9){g.save();g.translate(x,y);g.rotate(rand()*6);g.lineCap='round';path('M-2 0h4',[0xf14679,0xfff8db,0x57daba,0x955085][i%4],1.6);g.restore()}
 else{g.globalAlpha=.48;dot(x,y,r,c,.7);dot(x-1,y-1,.55,0xffffff)}}
 if(k===4)for(let [x,y] of [[151,183],[220,145],[192,319]]){g.save();g.translate(x,y);path('M-10 0Q-8 -18 7 -7L12 -12 10 -2 14 5 6 2Q-1 9 -10 0',c);path('M-5 3Q0 12 -12 17',c,1);g.restore()}
 if(k===5)for(let y of [157,318])for(let x=145;x<218;x+=12)path('M'+x+' '+y+'h7l-7 9h-7Z',dark)
 }
 g.globalAlpha=1
 if(k===9){
 for(let [x,y] of [[141,110],[195,163],[125,208],[227,209],[171,340],[198,326],[189,72]]){
 g.save();g.translate(x,y);g.rotate(.36);path('M0 0v17',0xa5484e,2);path('M0 0v17',0xffefd5,1)
 dot(0,0,6,0xa43861);dot(0,0,5,0xffeff0)
 for(let j=0;j<5;j++){g.rotate(1.257);path('M0 0Q0 -4 5 -1L4 2Q1 -2 0 0',0xff4873)}
 g.restore()}
 }
 let disc=g.createRadialGradient(182,269,0,182,269,52)
 ;[0xffffff,k===9?0x46d5ed:c,k===9?0x1684ae:base,dark].forEach((v,i)=>disc.addColorStop([0,.14,.56,1][i],hex(v)))
 dot(182,269,51,disc);for(let r of [20,35,51])dot(182,269,r,metal23[k],1)
 if(k===10||k===2){g.save();g.translate(182,269);dot(0,0,20,base);for(let i=0;i<16;i++){g.rotate(Math.PI/8);path('M-2 12h4v6h-4z',a,1)}dot(0,0,10,h);dot(0,0,8,dark,1);g.restore()}
}


function cockpit23(){
 const T=T20,gameCanvas=$('screen'),rank=$('rank19'),home=rank.parentElement
 const add=(p,t='div',s='',fn)=>el18(p,t,s,fn),button=(p,s,fn)=>add(p,'button',s,fn)
 let root=add(document.body);root.id='cock23';gameCanvas.tabIndex=0
 let left=add(root,'aside'),right=add(root,'aside'),quick=add(root);quick.className='quick'
 let card=add(left,'section'),badge=add(card),progress=add(card,'progress'),note=add(card,'small')
 badge.className='badge'
 let gallery=add(root,'dialog');gallery.id='gallery23'
 button(card,T('Ver patentes','View ranks'),()=>gallery.showModal())
 button(gallery,T('Fechar','Close'),()=>gallery.close());add(gallery,'h2',T('PATENTES DO PINBALL','PINBALL RANKS'))
 let grid=add(gallery)
 for(let i=0;i<51;i++){let item=add(grid);if(i===50)add(item,'b','51 · ???');else add(item,'small',medal21(item,i*i*10000))}
 let slot=add(left,'section'),stats=add(left,'section'),best=add(stats,'strong'),onlineBest=add(stats,'small'),presence=add(stats,'small')
 let compact=()=> (innerWidth-innerHeight*600/416)/2<260
 let opened=prefs.hide23==='0'||(!compact()&&prefs.hide23!=='1')
 function layout(){
 root.style.setProperty('--side',compact()?'min(300px,46vw)':Math.min(300,(innerWidth-innerHeight*600/416)/2-12)+'px')
 root.classList.toggle('closed',!opened)
 }
 function toggle(){opened=!opened;prefs.hide23=opened?'0':'1';layout()}
 let narrow=compact();window.addEventListener('resize',()=>{if(narrow!==compact()){narrow=compact();opened=prefs.hide23==='0'||(!narrow&&prefs.hide23!=='1')}layout()});layout()
 let action=add(right);action.className='duo'
 for(let row of [action,quick]){
 button(row,T('Ⅱ Pausa','Ⅱ Pause'),()=>$('pause16').click())
 button(row,row===quick?T('Mostrar · H','Show · H'):T('Ocultar · H','Hide · H'),toggle)
 }
 let mode=add(right,'section'),label=add(mode,'strong'),info=add(mode,'small')
 let skins=add(right,'section');add(skins,'strong','SKINS')
 let previews=add(skins);previews.className='previews'
 const images=['board20','ball20','demo21'].map(id=>{let c=add(previews,'canvas');c.width=$(id).width;c.height=$(id).height;return c})
 const pairs=[]
 function control(parent,id,title){
 let source=$(id),l=add(parent,'label',title),input=source.cloneNode(true);input.removeAttribute('id');l.append(input)
 input.oninput=()=>{if(input.type==='checkbox')source.checked=input.checked;else source.value=input.value
 source.dispatchEvent(new Event('input',{bubbles:true}));source.dispatchEvent(new Event('change',{bubbles:true}))
 if(id==='look16')refresh16();sync()}
 pairs.push([source,input])
 }
 control(skins,'tablePick20',T('Mesa','Table'));control(skins,'ballPick20',T('Bola','Ball'));control(skins,'trailPick21',T('Rastro','Trail'))
 let av=add(right,'section');add(av,'strong',T('SOM E IMAGEM','SOUND & VIDEO'))
 for(let [id,title] of [['sound16top',T('Efeitos','Effects')],['music16top',T('Música','Music')],['look16',T('Filtro','Filter')],['dynamic15',T('Trilha dinâmica','Dynamic score')],['sharp',T('Pixels nítidos','Sharp pixels')]])control(av,id,title)
 let tools=add(right);tools.className='duo'
 let games=add(right,'section');games.hidden=true
 button(tools,T('Jogo','Game'),()=>games.hidden=!games.hidden)
 for(let b of document.querySelectorAll('#bar details:first-child button'))button(games,b.firstChild.textContent,()=>{games.hidden=true;b.click()})
 for(let [title,sel] of [[T('Controles','Controls'),'[data-k=F8]'],[T('Inspeção','Inspect'),'#openlab'],[T('Ajuda','Help'),'[data-k=F1]']])button(tools,title,()=>document.querySelector('#bar '+sel).click())
 button(right,T('Menu principal','Main menu'),()=>$('back16').click())
  let fetched='',stamp=0
 function onlineRecord(){
 let mode=group18()
 if(!web18||mode===fetched&&Date.now()-stamp<15000)return
 stamp=Date.now();fetched=mode
 api18('chart21',{mode}).then(v=>{if(fetched===mode)onlineBest.textContent=T('Líder online · ','Online leader · ')+(v.rows.length?v.rows[0][0]+' / '+v.rows[0][1].toLocaleString():'—')}).catch(()=>onlineBest.textContent='Offline')
 }
 let visible=false,last='',prevSkin=''
 function sync(){
 let active=document.body.classList.contains('match19')&&$('hangar').hidden&&!done16&&!count19
 if(active!==visible){visible=active;document.body.classList.toggle('flight23',active)
 if(active){slot.append(rank);rank19(true)}else{home.append(rank);gallery.close()}}
 if(!active)return
 onlineRecord();label.textContent=modeName21(group18())
 info.textContent=[$('balls'),$('time16'),$('read16'),$('readB16')].map(e=>e.textContent).filter(Boolean).join(' · ')
 presence.textContent=$('presence19').textContent
 let record=ranks18(group18())[0]?.[1]||0,key=group18()+'/'+record+'/'+name18()
 if(last!==key){last=key;badge.replaceChildren();let title=medal21(badge,record),n=Math.min(50,Math.floor(Math.sqrt(record/10000)))
 add(badge,'b',name18()+'\n'+title);progress.max=10000*(2*n+1);progress.value=n===50?progress.max:record-10000*n*n
 note.textContent=n===50?title:record.toLocaleString()+' / '+(10000*(n+1)**2).toLocaleString()+' pts'
 best.textContent=T('RECORDE LOCAL  ','LOCAL BEST  ')+record.toLocaleString()}
 for(let [src,dst] of pairs){if(dst.type==='checkbox')dst.checked=src.checked;else if(dst.value!==src.value)dst.value=src.value}
 let skin=[prefs.table21,prefs.orb21,trail21].join()
 if(prevSkin!==skin){prevSkin=skin;images.forEach((c,i)=>{let src=$(['board20','ball20','demo21'][i]);c.hidden=src.hidden;c.getContext('2d').drawImage(src,0,0,c.width,c.height)})}
 }
 let observer=new MutationObserver(sync)
 observer.observe(document.body,{attributes:true,attributeFilter:['class']});observer.observe($('hangar'),{attributes:true,attributeFilter:['hidden']})
 setInterval(sync,400);sync()
 let tab=false
 window.addEventListener('pointerdown',()=>tab=false,true)
 root.addEventListener('click',e=>{if(!tab&&!gallery.open&&e.target.tagName!=='SELECT'&&visible)gameCanvas.focus({preventScroll:true})})
 root.addEventListener('change',()=>{if(!tab)gameCanvas.focus({preventScroll:true})})
 window.addEventListener('keydown',e=>{
 if(!visible)return
 if(e.key==='Tab'){tab=true;e.stopImmediatePropagation();return}
 if(gallery.open||tab&&e.target!==gameCanvas&&e.target!==document.body){e.stopImmediatePropagation();return}
 if(e.target.matches('input,textarea,select,[contenteditable=true]')&&!root.contains(e.target))return
 if(e.code==='KeyH'&&!e.altKey&&!e.ctrlKey&&!e.metaKey){e.stopImmediatePropagation();e.preventDefault();if(!e.repeat)toggle();gameCanvas.focus()}
 },true)
}



skin=false;prepare().catch(e=>{msg.textContent='Falha ao iniciar • '+e.message;console.error(e)})
