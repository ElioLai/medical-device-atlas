// Time, amplitude and geometry are illustrative. No patient units or thresholds.
const {sin,cos,PI,abs,exp,sqrt,min,max,floor}=Math,TAU=2*PI
const frac=x=>x-floor(x), clamp=(x,lo=0,hi=1)=>min(hi,max(lo,x)), gauss=(x,w)=>exp(-(x*x)/(w*w))
const span={pulse:3.45,patch:3.45,ecg:3.45,monitor:4.3,cuff:8,probe:7,infrared:7,chemistry:7,glucose:7,counter:6,pump:6,ventilator:8}
const swept=new Set(['cuff','probe','infrared','chemistry','glucose','counter','ventilator'])
const ecgWave=t=>{
 const p=frac(t)
 return .145*gauss(p-.16,.047)-.145*gauss(p-.31,.019)+.835*gauss(p-.36,.021)-.27*gauss(p-.406,.026)+.245*gauss(p-.66,.091)
}
const pleth=t=>gauss(frac(t)-.34,.113)+.3*gauss(frac(t)-.615,.087)-.24
function cuffState(u,f){
 const x=u*(f===2?1.45:1)
 const slow=.68-1.34*min(x,1)
 const envelope=.70*gauss(x-.54,.258)
 const bump=f===1?.64*gauss(u-.235,.047):0
 const a=envelope+bump
 return {slow,a,pulse:a*sin(13*TAU*u)}
}
function opticsState(u,f){
 const source=f===1?.64:1,atten=.12+.48*(1-exp(-max(0,u-.09)*3.2))
 const transmission=10**(-atten)
 const light=source*transmission*(f===2?.68:1)+(f===3?.119:0)
 return {source,atten,light,A:-Math.log10(light/source)}
}
function thermistorState(u,f){
 const target=u>=.1?1:0
 const tip=(f===2?.715:1)*(1-exp(-max(0,u-.1)*(f===1?3:7.9)))
 const ntc=exp(-1.42*tip)
 return {target,ntc,tip,read:-Math.log(ntc)/1.42+(f===3?.18:0)}
}
function ventState(t,f){
 // The two-cycle window starts with a relaxed bench bag.
 const cycles=t/4,p=frac(cycles),s=sin(TAU*p)
 const k=f===2?.52:1,loss=f===1?.31:0,bias=f===3?.077:0
 const excursion=(1-cos(p*TAU))/2
 const flow=k*s*(s<0?1-loss:1)+bias
 // Unit normalization makes the rise in one half-cycle 1.
 const volume=k*(excursion+loss*(floor(cycles)+(p>.5?1-excursion:0)))+PI*cycles*bias
 return {s,pressure:.50*sin(TAU*p-.44)+.095,flow,volume,bag:k*excursion*(1-loss)}
}
function eventSet(f){
 const times=[.102,.271,.448,f===1?.464:.585,.756,.896]
 const heights=[.53,.64,.49,.435,f===3?.115:.72,.49]
 function amplitude(u){
  let v=f===2?.48*gauss(u-.355,.009):0
  for(let k=0;k<times.length;k++)v+=heights[k]*gauss(u-times[k],.019)
  return v
 }
 const hits=[]
 let inEvent=false
 for(let i=0;i<=1200;i++){
  const u=i/1200,v=amplitude(u)
  if(v>.21){
   if(!inEvent)hits.push(u)
   else if(v>amplitude(hits.at(-1)))hits[hits.length-1]=u
  }
  inEvent=v>.21
 }
 return {times,amplitude,hits}
}
const passages=[0,1,2,3].map(eventSet)
function wave(id,t,f=0){
 const u=t/span[id]
 switch(id){
 case 'pulse':{
  const ambient=f===1?.48:.085,m=f===2?.222*sin(11*t)+.105*sin(17*t):0
  const ac=-pleth(t)
  const quantize=v=>Math.round(400*v)/400
  const r=quantize(ambient+(f===3?0:.69+.184*ac+m))
  const ir=quantize(ambient+(f===3?0:.82+.152*ac+.81*m))
  return [r-.795,ir-.795,f===3?NaN:(r-ambient-.69)*2.05]
 }
 case 'ecg':{
  const s=ecgWave(t)
  let ra=-.295*s,la=.34*s-.086*gauss(frac(t)-.63,.09),ll=.756*s+.082*gauss(frac(t)-.69,.09)
  if(f===1)[ra,la]=[la,ra]
  if(f===2)la+=.28*sin(t*3)
  if(f===3)ra+=.155*sin(t*51)
  const first=la-ra,second=ll-ra
  return [first,second,second-first]
 }
 case 'patch':{
  const s=ecgWave(t),r=.32*sin(t*39),a=s/2+([1,2].includes(f)?r:0)
  const b=f===3?NaN:-s/2+(f===1?r:f===2?.18*r:0)
  return [a,b,a-b]
 }
 case 'monitor':return [ecgWave(t),.8*pleth(t-(f===2?.54:.215))+(f===1?.24*sin(t*18)+.16*sin(t*27):0),
    f===3&&frac(t/2.35)<.28?NaN:.52*sin(2.51*t)+.061*sin(5.02*t)]
 case 'cuff':{
  const {slow,a,pulse}=cuffState(u,f)
  return [slow+.18*pulse+(f===3?.207:0),pulse,a*1.45-.46]
 }
 case 'probe':{
  const {target,ntc,read}=thermistorState(u,f)
  return [target*1.12-.6,ntc*1.52-.9,read*1.12-.6]
 }
 case 'infrared':{
  const target=.44,catchment=target-(f===1?.49:f===2?.685:0)
  const body=.23+.26*sin(TAU*u-.92)
  const raw=catchment-body
  return [target,raw,raw+(f===3?.23+.26*sin(TAU*u-2.04):body)]
 }
 case 'chemistry':{
  const o=opticsState(u,f)
  return [1.36*o.source-.75,o.light*1.60-.74,o.A*1.73-.63]
 }
 case 'glucose':{
  if(f===2&&((u>.21&&u<.34)||(u>.62&&u<.79)))return [NaN,NaN,NaN]
  const k=f===1?.6:1
  const current=(.095+(1-exp(-max(0,u-.07)*18))*(.53+.55*exp(-max(0,u-.07)*4.5)))*k
  const v=.87*current+(f===3?.175:0)
  return [1.56*current-.67,1.56*v-.67,1.56*v/.87/k-.67]
 }
 case 'counter':{
  const {times,hits,amplitude}=passages[f],pulse=a=>a.some(x=>abs(u-x)<.0055)?.62:-.49
  return [pulse(times),amplitude(u)*1.4-.51,pulse(hits)]
 }
 case 'pump':return [.51,f===1?-.5:.51,f?-.5:.31+.215*cos(t*3)]
 case 'ventilator':{
  const {pressure,flow,volume}=ventState(t,f)
  return [pressure,.71*flow,volume*.97-.64]
 }
 }
}
// Relative measurements for the independent bias / repeatability exercise.
function repeats(bias,spread){
 const readings=[-.95,.35,.8,-.45,.12,-.6,1.08,-.35].map(d=>bias+spread*d)
 const mean=readings.reduce((a,b)=>a+b)/readings.length
 return {readings,mean,sd:sqrt(readings.reduce((s,y)=>s+(y-mean)**2,0)/(readings.length-1))}
}
