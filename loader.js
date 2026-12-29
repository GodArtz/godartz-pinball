;(async()=>{
 const r=await fetch('/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'me'})})
 let me=window.pilot24=await r.json();if(!me.id)throw Error(me.error||'Servidor indisponível')
 let ls=localStorage,valid=k=>/^(v16[a-z]+|table21|orb21|trail21|hide23|lang16|full15|bindings|extras24)$/.test(k)
 if(ls.owner24!==me.id||me.prefs){
 for(let k of Object.keys(ls))if(valid(k))ls.removeItem(k)
 for(let [k,v] of Object.entries(JSON.parse(me.prefs||'{}')))if(valid(k)&&typeof v==='string')ls[k]=v
 ls.owner24=me.id
 }
 ls.pilot18=me.name
 let en=location.hash==='#en'||(location.hash!=='#pt'&&ls.lang16==='en')
 window.pt16=!en
 let data=assets24.map(b=>Uint8Array.from(atob(b),x=>x.charCodeAt(0)))
 window.pack15=data.slice(0,8);window.images21=[null,data[8],null,data[9]]
 window.open15=async b=>new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())
 let [html,js]=await Promise.all(data.slice(en?12:10,en?14:12).map(async b=>new TextDecoder().decode(await open15(b))))
 document.open();document.write(html);document.close()
 let el=document.createElement('script');el.textContent=js;document.body.append(el);el.remove()
})().catch(e=>document.body.textContent='Falha ao conectar · '+e.message+' · Recarregue para tentar novamente.')
