models.chemistry=(e,open)=>{
 const zShift=e*.764
 box(-.24,-1.537,0,8.64,1.416,3.667,white,4,.44)
 box(-.24,-1.875,.05,8.553,.354,3.668,blue,4,.171)
 box(-.24,-.865,0,8.224,.187,3.361,navy,2,.092)
 const lid=group(-.77,-.751,-1.532)
 lid.rotation.x=open?-1.193-.24*e:0
 glass(box(0,1.115,1.459,7.425,2.319,3.029,0x87b0cc,2,.267,lid),open?.127:.554)
 box(0,2.222,2.781,3.062,.219,.294,blue,2,.107,lid)
 const cells=[],beams=[],lightPoints=[]
 for(let i=0;i<2;i++){
  const z=i?.807:-.807
  const src=shaft(-3.855,.053,z,.392,.844,steel,0)
  if(i)mark(0,src)
  shaft(-3.363,.053,z,.31,.171,navy,0)
  const filter=shaft(-2.356-zShift*.4,.053,z,.514,.12,blue,1)
  shaft(-2.27-zShift*.4,.053,z,.391,.066,cyan,1)
  if(i)mark(1,filter)
  box(-2.359-zShift*.4,-.541,z,.247,.527,.27,metal,1)
  const cuvette=glass(box(-.834,.184,z,1.019,2.016,1.056,0x95c8ff,2,.065),.246)
  box(-.834,1.191,z,1.046,.098,1.081,snow,2,.046)
  if(i)mark(2,cuvette)
  cells.push(glass(box(-.834,-.061,z,.887,1.336,.917,i?0x1380b5:0x89dbe6,2,.039),i?.77:.18))
  box(.764+zShift,-.034,z,.428,1.527,1.136,metal,3,.083)
  const diode=shaft(.513+zShift,.05,z,.318,.096,ink,3)
  if(i)mark(3,diode)
  const incident=light(glass(shaft(-2.341,.053,z,.085,1.82,gold,0)),gold)
  const output=light(glass(shaft(.023+zShift*.5,.053,z,.081,.892+zShift,gold,3)),gold)
  beams.push([incident,output,diode])
  for(let k=0;k<4;k++)lightPoints.push(light(ball(0,.056,z,.127,.127,.127,gold,1),gold))
 }
 const stain=box(-.317,.056,.808,.05,.392,.522,ink,2)
 const stray=light(wire([[-2.192,.083,.812],[-1.442,1.542,.816],[-.256,1.551,.815],[.489+zShift,.064,.814]],.026,gold,3),gold)
 box(2.947,.198,-.465,1.923,2.252,1.871,white,4,.199)
 mark(4,traceCard(2.948,.344,.485,1.459,1.342,4,'A',[2]))
 keyrow(2.515,-.535,.512,4,4)
 for(let j=0;j<3;j++)vents(-3.227+j*.855,-1.357,1.837,5,.338,.098,4)
 return {angles:[.366,-.436],move(t,f){
  const u=frac(t/7),{source,atten,light:power}=opticsState(u,f)
  cells[1].material.opacity=.177+atten
  stain.visible=f===2;stray.visible=f===3
  beams.forEach(([m,n,d],i)=>{
   m.material.opacity=source;n.material.opacity=i?power:source
   light(d,gold,i?power:source)
  })
  lightPoints.forEach((m,k)=>{const u=frac(t*.71+k/4);m.position.x=-3.281+u*(3.771+zShift);m.visible=k<4||m.position.x<-.32||k===5})
 }}
}
models.glucose=(e,open)=>{
 const body=group(1.327,0,0)
 const h=open?.79+e*.886:.145
 box(0,-.36,0,4.73,.848,3.272,blue,2,.413,body)
 board(0,.075+e*.283,0,4.173,2.834,2,3,body)
 box(0,h+.271,0,4.77,.674,3.286,white,4,.318,body)
 mark(4,traceCard(-.297,h+.599,0,2.605,2.154,4,'EC · DEMO',[0,2],-PI/2,body))
 for(let j=-1;j<=1;j++)disk(1.583,h+.62,j*.628,j===0?.285:.177,.102,j===0?blue:metal,4,body)
 box(-2.371,-.129,0,.145,.36,1.485,navy,1,.069,body)
 const strip=group(-2.691,-.139,0)
 mark(0,box(0,0,0,3.543,.123,1.13,snow,0,.043,strip))
 box(-1.225,.067,0,.825,.055,1.061,0x6ad0d9,0,.023,strip)
 for(let j=-1;j<=1;j++){
  const lane=box(.122,.071,j*.288,3.191,.034,.113,gold,1,.009,strip)
  if(!j)mark(1,lane)
  box(1.282,.073,j*.288,.812,.044,.212,0xc38731,1,.01,strip)
 }
 const drop=glass(ball(-1.299,.241,0,.6,.312,.68,0xb53251,0,strip),.91)
 const dots=Array.from({length:6},(_,k)=>light(ball(0,.145,(k%3-1)*.294,.136,.071,.127,cyan,1,strip),cyan))
 const offset=box(2.462,.286+e*.283,.665,.287,.102,.366,gold,2)
 return {angles:[.751,.293],move(t,f){
  const u=frac(t/7),w=wave('glucose',u*7,f)
  strip.position.x=-2.691-(Number.isFinite(w[0])?0:.486)
  offset.visible=f===3
  dots.forEach((m,k)=>{m.visible=Number.isFinite(w[0]);m.position.x=-1.115+frac(t*.736+k/6)*2.821})
  drop.material.color.setHex(f===1?purple:0xb53251)
 }}
}
models.counter=(e,open)=>{
 const cx=-.772
 box(0,-1.726,0,8.216,.604,2.631,blue,3,.245)
 box(0,-1.483,0,8.286,.397,2.627,white,3,.184)
 const wall=group(cx,.149,0)
 for(let s of [-1,1]){
  box(cx+2.411*s,-1.103,0,.311,.654,1.237,steel,0)
  const tube=glass(shaft(cx+1.387*s,.149,0,.947,2.541,cyan,0),open?.137:.523)
  if(s<0)mark(0,tube)
  const rim=ring(cx+s*2.692,.149,0,.735,.964,.237,blue,0);rim.rotation.y=PI/2
  let pad=box(cx+s*(1.369+e*.488),.967,0,.276,.969,.269,gold,2)
  if(s>0)mark(2,pad)
  wire([[cx+s*(1.369+e*.488),1.395,0],[cx+s*1.156,1.913,-.088],[cx+s*.241,2.027,-.061],[1.604+s*.312,1.767,-.123],[2.542,1.067,0]],.042,s===1?red:navy,2)
 }
 for(let s of [-1,1]){
  let b=box(0,s*(.684+e*.201),0,.249,.931,1.568,white,1,.054,wall)
  if(s===1)mark(1,b)
  box(0,s*(.248+e*.201),0,.33,.112,.838,steel,1,.049,wall)
 }
 box(2.958,.088,0,2.199,2.732,2.081,white,4,.218)
 mark(4,traceCard(2.954,.357,1.05,1.742,1.477,4,'Z · PULSE',[1,2]))
 keyrow(2.382,-.724,1.071,5,4)
 const detector=mark(3,led(3.574,-.822,1.079,.074,aqua,3))
 const particles=Array.from({length:6},(_,i)=>ball(0,.15,0,.284,.281,.288,i%2?warm:red,0))
 return {angles:[.203,-.285],move(t,f){
  const u=frac(t/6),seq=passages[f]
  particles.forEach((m,i)=>{
   const x=(u-seq.times[i])*8.674
   m.visible=abs(x)<2.661
   m.position.set(cx+x,.149+(f===1&&(i===2||i===3)?(i===2?.096:-.096):0),f===1&&(i===2||i===3)?(i===2?.112:-.112):0)
  })
  light(detector,f===2?gold:aqua,.23+2.3*seq.amplitude(u))
 }}
}
