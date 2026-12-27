// Optical clip and electrical recording instruments
models.pulse=(e,open)=>{
 const a=1.04+(open?.46:0)+e*.69,b=-1.08-e*.82
 box(-.46,b,0,5.72,.7,2.85,blue,1,.345)
 box(-.46,b+.32,0,5.46,.21,2.65,navy,1)
 box(-.46,a,0,5.72,.67,2.85,white,0,.33)
 box(-.46,a-.31,0,5.42,.18,2.62,navy,0)
 mark(4,traceCard(-.68,a+.317,0,3.06,1.93,4,'PPG · DEMO',[2],-PI/2))
 disk(1.55,a+.347,0,.31,.085,blue,4)
 disk(1.55,a+.397,0,.148,.018,white,4)
 disk(1.55,a+.411,0,.115,.017,blue,4)
 for(let j=-1;j<=1;j++)box(-2.68+j*.178,a+.325,0,.08,.033,.76,metal,0)
 for(let s of [-1,1]){
  box(-2.68,.01,s*1.04,.77,1.94,.51,blue,0,.205)
  dial(-2.68,0,s*1.28,.39,.19,metal,0)
  dial(-2.68,0,s*1.39,.215,.05,navy,0)
  box(-.47,b-.02,s*1.411,3.2,.032,.02,0x609fea,1)
 }
 const finger=group()
 const body=box(1.29,0,0,5.32,1.24,1.82,skin,1,.62,finger)
 box(-.36,.595,0,1.37,.077,1.11,0xffdccc,1,.038,finger)
 const vessel=shaft(.63,-.035,0,.129,3.69,0xc44552,1,finger)
 if(open){
  glass(body,.36)
  board(-1.22,b+.51,.07,2.23,1.94)
  for(let i=0;i<3;i++)wire([[-2.34,b+.5,i*.12],[-2.69,0,i*.12],[-2.37,a-.42,i*.12]],.027,i===1?gold:navy,2)
 }else{
  vessel.visible=false
  mark(2,box(-1.65,b,.0,1,.2,.8,ink,2));mark(3,box(-.56,b,.0,.83,.2,.8,ink,3))
 }
 const h=a-.51,l=b+.5
 mark(0,box(.66,h,0,1,.17,1.05,ink,0))
 box(.66,l,0,1.05,.18,1.14,metal,1)
 const pd=mark(1,box(.66,l+.104,0,.74,.08,.79,0x332848,1))
 const stop=box(.66,.23,0,1.08,.09,1.43,ink,1)
 const ambient=light(wire([[2.4,.99,1.52],[1.6,.25,1],[.66,l+.16,0]],.047,gold,1),gold)
 const beams=[red,purple].map((c,i)=>{
  const x=.47+i*.38,led=disk(x,h-.1,0,.16,.14,c,0)
  const ray=glass(disk(x,(h+l)/2,0,.105,h-l-.21,c,1))
  const dot=light(ball(x,0,0,.27,.27,.27,c,1),c)
  return {led,ray,dot,c}
 })
 return {angles:[.30,-.43],move(t,f){
  stop.visible=f===3;ambient.visible=f===1
  const k=floor(t*2)%3
  beams.forEach(({led,ray,dot,c},i)=>{
   led.material.emissive.setHex(k===i?c:0)
   const end=f===3?.23:l+.105
   ray.scale.y=(h-.105-end)/(h-l-.21);ray.position.y=(h-.105+end)/2
   ray.material.opacity=k===i?.78:.014;dot.visible=k===i;dot.position.y=h-.15-frac(t*2)*(h-end-.19)
  })
  pd.material.emissive.setHex(f===1&&k===2?gold:k===2?0:beams[k].c).multiplyScalar(f===3?0:.42+.37*(wave('pulse',t)[k]||0))
  vessel.scale.x=1+.17*pleth(t);vessel.scale.z=vessel.scale.x
  finger.position.y=f===2?.103*sin(t*11):0
 }}
}
function electrode(x,y,z,c,part,p){
 const g=group(x,y,z,p)
 disk(0,0,0,.322,.083,snow,part,g)
 disk(0,.05,0,.216,.06,c,part,g)
 disk(0,.09,0,.124,.065,metal,part,g)
 return g
}
models.ecg=(e,open)=>{
 const y=.12+(open?.8:0)+e*.79,z=0
 box(-1.18,-.57,z,5.21,.92,3.91,navy,2,.34)
 box(-1.18,-.386,z,5.26,.52,3.98,blue,2,.24)
 board(-1.24,-.051+e*.62,.03,4.63,3.45)
 box(-1.18,y,0,5.25,.61,3.96,white,4,.3)
 mark(4,traceCard(-1.87,y+.302,-.51,3.04,2.01,4,'ECG  /  I   II   III',[0,1,2],-PI/2))
 box(.418,y+.31,-.52,1.07,.056,1.79,metal,4,.027)
 box(.41,y+.357,-.17,.9,.06,.11,ink,4)
 const paper=group(.40,y+.39,-.19)
 paper.rotation.x=-.62
 box(0,.485,0,.82,.98,.021,snow,4,.008,paper)
 for(let k=0;k<6;k++)box(0,.16+k*.13,.012,.72,.008,.006,0xffacb0,4,0,paper)
 for(let l=0;l<3;l++){
  const pts=Array.from({length:26},(_,i)=>[-.353+i*.028,.235+l*.246+.193*wave('ecg',i/25)[l],.022])
  wire(pts,.01,navy,4,paper)
 }
 for(let k=0;k<11;k++)for(let j=0;j<2;j++)box(-3.25+.41*k,y+.322,.96+.34*j,.32,.107,.212,k===10?blue:k===9&&j===1?aqua:metal,4,.046)
 wire([[1.21,-.65,.32],[1.91,-.64,.61],[2.28,-.57,.15],[2.47,-.55,-.15]],.102,navy,1)
 mark(1,box(2.45,-.487,0,.526,.32,1.57,steel,1,.125))
 const pads=[]
 for(let j=0;j<10;j++){
  const i=j%5,c=[red,gold,green,ink,blue,purple,aqua,red,blue,navy][j],s=j<5?-1:1
  const x=2.65+i*.68,z=s*(1.07+(4-i)*.287)
  const pad=electrode(x,-.81,z,c,0);pads.push(pad)
  wire([[2.45+(i-2)*.081,-.48,s*.48],[2.88+i*.36,-.366,s*.77],[x,-.6,z*.86],[x,-.71,z]],.027,c,1)
 }
 mark(0,pads[1])
 return {angles:[.628,-.29],move(t,f){
  pads[0].position.y=-.81+(f===2?.147*(sin(t*4)+1):0)
  pads[0].children[1].material.color.setHex(f===1?gold:red)
  pads[1].children[1].material.color.setHex(f===1?red:gold)
  light(pads[1].children[2],f===3?gold:blue,f===3?.55+.4*sin(51*t):.23*abs(ecgWave(t)))
 }}
}
models.patch=(e,open)=>{
 box(0,-.54,0,4.23,.68,2.7,blue,2,.324)
 board(0,(open?-.18:-.393)+e*.54,0,3.85,2.35)
 const y=.062+(open?1.174:0)+e*1.02
 box(0,y,0,4.26,.47,2.72,white,4,.23)
 mark(4,traceCard(-.23,y+.208,0,3.03,1.7,4,'ECG · 1',[2],-PI/2))
 disk(1.676,y+.24,0,.224,.083,blue,4)
 const pads=[]
 for(let s of [-1,1]){
  const x=s*3.21
  const lead=wire([[s*1.99,-.31,0],[s*2.85,-.52,-.91],[s*3.64,-.87,-.13],[x,-.978,1.34]],.066,s<0?red:navy,1)
  if(s>0)mark(1,lead)
  disk(x,-1.24,1.34,.808,.147,white,0)
  disk(x,-1.145,1.34,.535,.05,s<0?red:blue,0)
  pads.push(disk(x,-1.04,1.34,.325,.18,metal,0))
 }
 mark(0,pads[1])
 return {angles:[.465,-.39],move(t,f){
  pads[1].position.y=-1.04+(f===3?.546:0)
  pads.forEach((m,i)=>light(m,blue,abs(wave('patch',t,f)[i]||0)))
 }}
}
models.monitor=(e,open)=>{
 const z=open?1.49+e*1.25:.26
 box(.15,-2.076,-.219,4.46,.346,2.26,steel,4,.14)
 box(.15,-1.72,-.35,1.54,1.4,.86,navy,4,.23)
 box(.15,.528,-.527,6.01,4.13,1.24,blue,1,.39)
 boardFront(.15+(open?.83:0)+e*.7,.49,.14+e*.726,5.34,3.56,1,2)
 box(.15,.528,z,6.03,4.12,.33,white,4,.16)
 mark(4,traceCard(-.299,.561,z+.163,4.49,3.18,4,'ECG     PPG     RESP',[0,1,2]))
 dial(2.472,-.425,z+.248,.353,.2,navy,4)
 dial(2.472,-.425,z+.369,.25,.065,metal,4)
 for(let j=0;j<4;j++)box(2.456,.346+j*.379,z+.18,.55,.236,.12,j===3?aqua:steel,3,.053)
 mark(3,led(2.467,-1.064,z+.205,.079,aqua,3))
 const cable=wire([[-2.836,.95,-.446],[-3.7,.47,-.23],[-3.66,-.32,.66],[-4.28,-1.86,1.15]],.071,navy,0)
 for(let k=0;k<3;k++){
  const x=-4.25+k*.634
  electrode(x,-2.09,1.18+k*.43,[red,gold,green][k],0)
  between([-4.28,-1.86,1.15],[x,-1.96,1.18+k*.43],.046,navy,0)
 }
 wire([[-2.799,-.598,-.32],[-3.268,-.75,1.114],[-2.33,-1.37,1.75],[-1.59,-1.957,2.217]],.06,steel,0)
 const clip=mark(0,group(-1.25,-1.891,2.06))
 box(0,0,0,1.329,.279,.769,blue,0,.125,clip)
 box(0,.341,0,1.329,.262,.769,snow,0,.129,clip).rotation.z=.151
 led(.332,.171,.026,.095,red,0,clip)
 return {angles:[.226,-.57],move(t,f){
  clip.rotation.z=f===1?.211*sin(t*18):0
  light(anchors[3],f===3?gold:aqua,.64)
 }}
}
