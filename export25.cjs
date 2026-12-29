const fs=require('fs'),z=require('zlib'),src=fs.readFileSync('game.js','utf8'),bin=i=>z.gunzipSync(fs.readFileSync('block'+i+'.bin'))
const restore=eval('('+src.slice(src.indexOf('function restore15'),src.indexOf('async function loadCode'))+')')
;(async()=>{
 let factory=eval(bin(0).toString()+';PinballCore')
 let m=await factory({instantiateWasm(imports,cb){cb(new WebAssembly.Instance(new WebAssembly.Module(bin(1)),imports))},effect(){},track(){},print(){}})
 m.FS.writeFile('/PINBALL.DAT',restore(bin(2)))
 for(let [k,a] of Object.entries(JSON.parse(bin(3))))m.FS.writeFile('/'+k,new Uint8Array(a[2]))
 if(m._boot())throw Error('boot')
 let A=m.HEAP32,ptr=m._malloc(100),cmd=(...a)=>m._game16(...a),step=(...ids)=>{A=m.HEAP32;A.set(ids,ptr>>2);return m._pinball_step(4,ptr,ids.length)>>2}
 cmd(18,5);cmd(25,4,100);step(2009,2001)
 let log=[],peak=0
 for(let i=0;i<175;i++){
 step(...(i===75?[32]:i===110?[-32]:[]))
 let n=cmd(26),p=m._inspect14(3)>>2
 if(n!==peak||i%30===0)log.push([i,n,A[p+6],A[p+7]])
 peak=n
 }
 console.log(log)
 let meta=[],dir='../work/layers25/'
 fs.mkdirSync(dir,{recursive:true})
 for(let i=0;i<1500;i++){
 let j=m._artwork(i)>>2;if(!j)break;if(!A[j+1])continue
 let [n,addr,w,h,stride,x,y,depth,ds]=A.slice(j,j+9),s=''
 while(m.HEAPU8[n])s+=String.fromCharCode(m.HEAPU8[n++])
 meta.push({i,s,w,h,stride,x:x-137,y:y-2,ds})
 fs.writeFileSync(dir+i+'.rgba',m.HEAPU8.slice(addr,addr+stride*h*4))
 if(depth)fs.writeFileSync(dir+i+'.z',m.HEAPU8.slice(depth,depth+ds*h*2))
 }
 fs.writeFileSync(dir+'map.json',JSON.stringify(meta));console.log(meta.length)
})().catch(e=>{console.error(e.message,e.stack.slice(-280));process.exitCode=1})


