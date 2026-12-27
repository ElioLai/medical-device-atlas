// Use only the public teaching functions, without a DOM.
const fs=require('node:fs'), assert=require('node:assert/strict')
const lessonFiles=fs.readdirSync('src/lessons').sort().map(f=>'lessons/'+f)
const code=['content.js','terms.js',...lessonFiles,'signals.js','imaging.js'].map(f=>fs.readFileSync('src/'+f,'utf8')).join('\n')
const {order,data,terms,span,wave,ventState,passages,repeats,getImages,dft2,plane,SIDE}=Function(code+';return {order,data,terms,span,wave,ventState,passages,repeats,getImages,dft2,plane,SIDE}')()
const refs=JSON.parse(fs.readFileSync('src/sources.json','utf8'))
let count=0
function ok(v,msg=''){assert(v,msg);count++}
function equal(a,b){ok(Math.abs(a-b)<1e-8,a+' != '+b)}
function checkLanguage(x){
 if(typeof x==='string'){ok(x.split('|').length===2&&x.split('|').every(y=>y.trim()),x)}
 else if(Array.isArray(x))x.forEach(checkLanguage)
}
const changed=(a,b)=>a.some((v,i)=>Number.isFinite(v)!==Number.isFinite(b[i])||Math.abs(v-b[i])>.001)
assert.equal(order.length,16)
for(let id of order){
 const d=data[id];ok(terms[id]?.length===2);checkLanguage(terms[id])
 ok(d.parts.length===5&&d.cases.length===3&&d.quiz.length===2&&d.waves.length===3)
 ok(data[d.match]&&d.match!==id)
 ok(d.refs.length&&d.refs.every(k=>refs[k]?.[2].startsWith('https:')))
 for(let k of ['title','tag','input','output','quality','check','chain','intro','physics','scope','waves','base','cases']){ok(d[k]);checkLanguage(d[k])}
 d.quiz.forEach(([f,q,a,b,i,r])=>{checkLanguage([q,a,b,r]);ok(f>0&&f<4&&(i===0||i===1))})
 if(d.group===1){
  let base=getImages(id,0)
  for(let f=0;f<4;f++){
   const x=getImages(id,f)
   for(let a of [x.left,x.right])ok(a.length===SIDE**2&&a.every(v=>v>=0&&v<=1)&&Math.max(...a)-Math.min(...a)>.30,id+' image '+f)
   if(f)ok(changed(x.right,base.right))
  }
 }else{
  const failures=[]
  let lo=0,hi=0
  for(let f=0;f<4;f++){
   let any=false
   for(let i=0;i<=600;i++){
    const t=span[id]*i/600,w=wave(id,t,f)
    ok(w.length===3&&w.every(v=>Number.isFinite(v)||Number.isNaN(v)&&['pulse','patch','glucose','monitor'].includes(id)&&f>0))
    for(let n of w)if(Number.isFinite(n)){lo=Math.min(lo,n);hi=Math.max(hi,n)}
    if(f&&changed(w,wave(id,t,0)))any=true
   }
   if(f&&!any)failures.push(f)
  }
  ok(!failures.length,id+' missing effect '+failures)
  ok(lo>=-1.28&&hi<=1.28,id+' '+lo+'...'+hi)
 }
}
for(let i=0;i<300;i++){
 const t=i/51
 const [a,b,c]=wave('ecg',t),sw=wave('ecg',t,1)
 equal(b-a,c);equal(sw[0],-a);equal(sw[1],c);equal(sw[2],b)
 equal(wave('ecg',t,2)[1],b);equal(wave('ecg',t,3)[2],c)
 equal(wave('pulse',t)[2],wave('pulse',t,1)[2])
 ok(wave('pulse',t)[0]<wave('pulse',t,1)[0]&&Number.isNaN(wave('pulse',t,3)[2]))
 equal(wave('patch',t)[2],wave('patch',t,1)[2])
 equal(wave('monitor',t)[0],wave('monitor',t,1)[0])
 equal(wave('monitor',t)[1],wave('monitor',t+.325,2)[1])
 equal(wave('cuff',t,3)[1],wave('cuff',t)[1])
 equal(wave('probe',t,3)[1],wave('probe',t)[1])
 equal(wave('infrared',t)[2],.44)
 equal(wave('chemistry',t)[2],wave('chemistry',t,1)[2])
 ok(wave('chemistry',t,2)[2]>wave('chemistry',t)[2])
 ok(wave('chemistry',t,3)[2]<wave('chemistry',t)[2])
 equal(wave('glucose',t)[2],wave('glucose',t,1)[2])
 ok(wave('pump',t,2)[1]>0&&wave('pump',t,3)[2]<0)
 equal(ventState(t,0).bag,ventState(t,0).volume)
 equal(ventState(t,3).bag,ventState(t,0).bag)
}
assert.deepEqual(passages.map(x=>x.hits.length),[6,5,7,5])
ok(ventState(8,3).volume>0&&ventState(8,1).volume>0&&ventState(8,0).volume===0)
const real=plane(),imag=plane()
real[55]=1;imag[918]=.87;real[1001]=.66
const r0=real.slice(),i0=imag.slice()
dft2(real,imag,false);dft2(real,imag,true)
for(let k=0;k<real.length;k++){equal(real[k],r0[k]);equal(imag[k],i0[k])}
const ct=getImages('ct',0).right
ok(ct[37*96+35]>.68&&ct[56*96+62]<.22&&ct[0]<.1)
// Check the proposed visual effects in the actual image arrays.
const ring=getImages('ct',3).right
for(let j=0;j<16;j++){
 const a=j*Math.PI/8
 let contrast=0
 for(let r of [26,27,27.5,28,29]){
  const k=Math.round(47.5+r*Math.sin(a))*SIDE+Math.round(47.5+r*Math.cos(a))
  contrast=Math.max(contrast,Math.abs(ct[k]-ring[k]))
 }
 ok(contrast>.08,'ring missing at segment '+j)
}
const x0=getImages('xray',0),x1=getImages('xray',1),x2=getImages('xray',2),x3=getImages('xray',3)
const mid=48*SIDE+48
ok(x0.left[mid]<x0.left[0]&&x0.right[mid]>x0.right[0])
ok(x2.right[mid]<x0.right[mid])
for(let j=0;j<SIDE;j++)ok(x3.left[j*SIDE+59]<x0.left[j*SIDE+59])
function variation(im){
 let v=0
 for(let i=1;i<im.length;i++)if(i%SIDE)v+=(im[i]-im[i-1])**2
 return v
}
ok(variation(x1.right)<variation(x0.right))
const m=getImages('mri',0)
ok(variation(getImages('mri',1).right)<variation(m.right))
ok(getImages('mri',3).left[59*SIDE+56]>.95)
ok(getImages('mri',2).right.some((x,i)=>m.right[i]<.01&&x>.12))
const us=getImages('ultrasound',0).right
ok(us[76*SIDE+31]>getImages('ultrasound',1).right[76*SIDE+31]+.22)
ok(us[76*SIDE+66]>getImages('ultrasound',2).right[76*SIDE+66]+.22)
const depth=(v,x)=>Array.from({length:36},(_,j)=>[v[(j+60)*SIDE+x],j+60]).sort((a,b)=>b[0]-a[0])[0][1]
ok(depth(getImages('ultrasound',3).right,41)>depth(us,41)+7)
equal(repeats(10,13).mean,10);equal(repeats(0,7).sd,repeats(16,7).sd)
console.log(JSON.stringify({devices:order.length,sources:Object.keys(refs).length,assertions:count,events:passages.map(x=>x.hits.length)}))
