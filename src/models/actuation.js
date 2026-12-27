models.pump=(e,open)=>{
 const z=open?.467+e*.586:0
 box(0,0,-1.043,5.706,4.88,1.097,white,0,.424)
 bolts(0,0,-.47,5.087,4.226,0)
 dial(0,0,-.417,2.256,.199,navy,2)
 mark(2,ring(0,0,z+.099,2.067,2.23,.542,steel,2,assembly,-PI/2,PI))
 mark(0,dial(0,0,z/2+.129,.422,1.435+z,metal,0))
 const line=box(0,0,z+.846,.661,.111,.037,navy,0)
 anchors[2].userData.local=[2.133,0,.28]
 const spin=group(0,0,z)
 dial(0,0,-.131,1.34,.244,blue,1,spin)
 for(let i=0;i<3;i++){
  const a=i*TAU/3,x=1.337*cos(a),y=1.337*sin(a)
  box(x*.54,y*.54,.028,1.394,.721,.203,blue,1,.087,spin).rotation.z=a
  const roller=dial(x,y,.163,.551,.688,metal,1,spin)
  dial(x,y,.197,.226,.742,navy,1,spin)
  dial(x,y,.235,.107,.739,snow,1,spin)
  if(i===0)mark(1,roller)
 }
 const pts=[[-3.876,-1.89,z+.138],[-2.2,-1.89,z+.138]]
 for(let i=0;i<=36;i++)pts.push([1.89*cos(i*PI/36-PI/2),1.89*sin(i*PI/36-PI/2),z+.138])
 pts.push([-2.2,1.89,z+.138],[-3.876,1.89,z+.138])
 const path=new T.CatmullRomCurve3(pts.map(a=>new T.Vector3(...a)))
 const segments=128,sides=12
 const tube=mark(3,glass(mesh(new T.TubeGeometry(path,segments,.195,sides),cyan,0,0,0,3),.59))
 const pos=tube.geometry.attributes.position,initial=pos.array.slice()
 const centers=Array.from({length:segments+1},(_,i)=>path.getPointAt(i/segments))
 for(let k of [-1,1])shaft(-2.584,1.89*k,z+.138,.277,.552,blue,3)
 const markers=Array.from({length:17},()=>light(ball(0,0,0,.224,.224,.211,0x047690,4),0x03709f,.44))
 mark(4,shaft(-3.793,1.89,z+.138,.227,.192,navy,4))
 if(mode!==1)glass(box(0,0,.893+e*1.78,5.573,4.806,.32,blue,2,.156),.193)
 return {angles:[.174,-.314],move(t,f){
  line.rotation.z=f===1?0:t
  const theta=[1,2].includes(f)?0:t
  spin.rotation.z=theta
  // Narrow and displace the tube at its nearest point to a roller.
  function press(v){
   const a=Math.atan2(v.y,v.x)-theta
   return v.x<-.14?0:gauss(Math.atan2(sin(3*a),cos(3*a)),.614)
  }
  for(let j=0;j<=segments;j++){
   const v=centers[j],p=press(v)
   for(let i=0;i<=sides;i++){
    const k=(j*(sides+1)+i)*3
    pos.array[k]=v.x*(1+.05*p)+(initial[k]-v.x)*(1-.66*p)
    pos.array[k+1]=v.y*(1+.05*p)+(initial[k+1]-v.y)*(1-.66*p)
   }
  }
  pos.needsUpdate=true
  markers.forEach((m,i)=>{
   const v=path.getPointAt(frac(i/17+(f?0:t*.138)))
   m.visible=f!==3&&press(v)<.523;m.position.copy(v)
  })
 }}
}
models.ventilator=(e,open)=>{
 const z=open?.599+e*.728:0
 box(-2.19,-.074,-.398,4.34,4.213,2.043,white,4,.389)
 box(-2.19,-2.108,-.378,4.336,.392,2.103,blue,4,.183)
 vents(-3.598,1.296,.638,5,.801,.147,4)
 mark(4,traceCard(-1.748,1.183,.624,2.598,1.261,4,'P   /   Q   /   V',[0,1,2]))
 const wheel=group(-3.142,-.673,.729+z)
 dial(0,0,-.196,.929,.377,navy,0,wheel)
 mark(0,dial(0,0,.045,.231,.178,metal,0,wheel))
 for(let i=0;i<8;i++){
  const a=i*TAU/8
  box(.511*cos(a),.511*sin(a),0,.697,.263,.117,cyan,0,.057,wheel).rotation.z=a+.621
 }
 const cover=glass(dial(-3.142,-.673,.936+z,.981,.11,blue,0),open?.1:.64)
 const valves=[]
 for(let s of [-1,1]){
  const y=s*.779-.405
  const pipe=glass(wire([[-2.357,-.698,.736+z],[-1.89,y,.87+z],[-1.132,y,.855+z],[.782,y,.852+z],[1.981,y,.75],[2.841,s*.415-.32,.311]],.147,s===1?cyan:aqua,1),.53)
  const valve=box(-1.358,y,.89+z,.403,.461,.469,navy,1,.097)
  const latch=box(-1.358,y,1.15+z,.286,.062,.045,s===1?cyan:aqua,1)
  valves.push({latch,path:pipe.geometry.parameters.path,s})
  if(s===1)mark(1,valve)
  const sensor=shaft(.492,y,.851+z,.286,.626,steel,3)
  shaft(.492,y,.851+z,.309,.161,blue,3)
  if(s<0)mark(3,sensor)
 }
 wire([[.492,-1.178,.851+z],[.677,-1.783,.315],[.49,-1.395,-.196],[.342,.784,-.516],[-.19,.982,-.545]],.045,navy,3)
 const bag=mark(2,glass(ball(3.596,-.315,.322,2.37,3.178,2.033,0x52c2ee,2),.41))
 const inner=ball(3.596,-.315,.322,1.883,2.81,1.611,cyan,2)
 shaft(2.626,-.315,.325,.573,.678,navy,2)
 shaft(2.858,-.315,.323,.553,.183,white,2)
 const broken=glass(wire([[1.283,.369,.951],[1.334,1.081,1.238],[1.739,1.628,1.272]],.091,gold,1),.71)
 const leak=[0,1,2].map(()=>light(ball(0,0,0,.152,.152,.152,gold,1),gold))
 const narrow=shaft(1.681,.338,.923,.28,.269,gold,1)
 const dots=valves.map(({s})=>Array.from({length:8},()=>light(ball(0,0,0,.154,.154,.154,s===1?blue:aqua,1),s===1?blue:aqua)))
 return {angles:[.168,-.382],move(t,f){
  const v=ventState(t%8,f),k=.692+.306*v.bag
  wheel.rotation.z=-2.4*t
  bag.scale.set(1.177*k,1.589*k,1.019*k)
  inner.scale.set(.921*k,1.399*k,.769*k)
  broken.visible=f===1;narrow.visible=f===2
  leak.forEach((m,j)=>{m.visible=f===1&&v.s>0;m.position.copy(broken.geometry.parameters.path.getPointAt(frac(t+j/3)))})
  valves.forEach(({s,latch,path},i)=>{
   latch.rotation.z=s*v.s>0?0:PI/2
   dots[i].forEach((m,j)=>{
    const u=frac(j/8+s*(f===2?.282:.568)*t)
    m.position.copy(path.getPointAt(u));m.visible=s*v.s>0&&!(f===1&&s<0&&j%3===1)
   })
  })
 }}
}
