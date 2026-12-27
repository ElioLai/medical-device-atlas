function imagePanel(x,y,z,w,h,i,kind='right',tilt=0,p=assembly){
 const g=group(x,y,z,p);g.rotation.x=tilt
 box(0,0,-.105,w+.384,h+.39,.316,navy,i,.136,g)
 return flatDisplay(0,0,.048,w,h,i,imageDraw(kind),0,g)
}
function trolley(x,y,z,w,d,i){
 box(x,y,z,w,.238,d,white,i,.111)
 for(let s of [-1,1])for(let k of [-1,1]){
  dial(x+s*(w*.5-.302),y-.269,z+k*(d*.5-.153),.212,.186,navy,i)
  dial(x+s*(w*.5-.302),y-.269,z+k*(d*.5-.153)+.099,.093,.033,metal,i)
 }
}
models.ultrasound=(e,open)=>{
 trolley(-2.328,-2.47,0,3.31,2.043,3)
 box(-2.328,-1.45,0,2.785,1.93,1.836,white,3,.257)
 box(-2.328,-1.42,.936,2.434,1.255,.128,blue,3,.062)
 for(let j=0;j<2;j++)vents(-2.446,-1.307-j*.386,1.011,11,.231,.167,3)
 box(-2.35,.169,-.492,.634,2.031,.424,steel,3,.112)
 const pad=group(-2.35,-.128,.38)
 pad.rotation.x=.214
 box(0,0,0,3.963,.279,2.497,snow,3,.124,pad)
 box(0,.161,-.397,3.339,.091,1.05,steel,3,.043,pad)
 for(let a=0;a<9;a++)for(let j=0;j<2;j++)box(-1.415+a*.346,.224,-.624+j*.406,.242,.084,.215,j===1&&a===7?aqua:navy,3,.032,pad)
 for(let a=-2;a<=2;a++)disk(a*.617,.204,.558,a===0?.231:.14,.192,a===0?blue:metal,3,pad)
 const monitor=mark(4,imagePanel(-2.33,1.742,-.394,3.428,2.264,4,'right',-.11))
 const processor=boardFront(-2.28,-1.413,open?1.284+e*.973:.426,2.182,1.042,0,3)
 wire([[-.997,-.949,.216],[.103,-1.962,.29],[.485,.416,.012],[1.034,2.71,0],[2.23,2.702,0],[2.318,1.91,0]],.07,steel,0)
 const high=e*.664
 box(2.328,1.497+high,0,.918,1.674,1.033,white,0,.29)
 box(2.328,1.136+high,0,1.01,.336,1.095,blue,0,.112)
 box(2.328,.749+high,0,2.953,.641,1.102,white,0,.239)
 mark(1,box(2.328,.396,0,2.89,.224,1.079,navy,1,.094))
 const elements=[]
 for(let k=0;k<19;k++)elements.push(box(1.023+k*.145,.229,0,.111,.145,.92,metal,1,.025))
 mark(2,glass(box(2.325,-1.194,0,3.624,2.616,1.678,0x72cdeb,2,.213),.226))
 box(2.325,-2.565,0,3.731,.248,1.788,blue,2,.104)
 const surfaces=[.09,.153,.795].map(b=>glass(box(2.325,.092-b*2.57,.05,3.265,.052,1.29,cyan,2),.56))
 const inclusions=[dial(1.76,-1.024,.086,.412,.572,0x137fa1,2),dial(2.87,-1.531,.065,.314,.572,0x2eb4be,2)]
 const air=box(1.835,.129,.038,.776,.115,1.121,snow,2)
 const shadow=box(2.857,-.708,.062,.641,.158,1.177,ink,2)
 const beam=glass(box(0,-1.079,.546,.071,2.4,.063,gold,1),.72)
 const dot=light(ball(0,0,.555,.106,.163,.112,gold,1),gold)
 return {angles:[.196,-.324],move(t,f){
  const u=frac(t/4),k=frac(t*4),x=1.018+u*2.632
  air.visible=f===1;shadow.visible=f===2
  elements.forEach((m,i)=>light(m,gold,abs(i/18-u)<.054?1.12:0))
  const reach=f===1&&abs(u-.325)<.133?.14:f===2&&abs(u-.69)<.115?.82:2.404
  beam.position.set(x,.129-reach/2,.546);beam.scale.y=reach/2.4
  dot.position.set(x,.129-reach*(1-abs(k*2-1)),.55);light(dot,k<.5?gold:aqua,.71)
 }}
}
models.xray=(e,open)=>{
 const high=e*.515
 box(0,-2.676,0,7.95,.264,3.774,white,3,.129)
 box(-3.098,-2.394,0,1.261,.472,1.357,blue,1,.213)
 box(-3.095,.14,0,.886,5.312,.841,white,1,.225)
 box(-3.075,.109,.415,.203,4.722,.069,metal,1,.031)
 box(-1.689,2.021,-.23,3.532,.584,.673,blue,0,.181)
 const cx=-.338
 const shell=box(cx,2.097+high,0,2.517,1.106,1.419,white,0,.329)
 if(open)glass(shell,.294)
 mark(0,shaft(cx,2.111+high,0,.396,2.155,steel,0))
 for(let k=0;k<4;k++)shaft(cx-.874+k*.137,2.111+high,0,.444,.046,navy,0)
 shaft(.271,2.111+high,0,.441,.172,gold,0).rotation.z=1.313
 box(cx,1.428,0,1.074,.49,1.007,navy,1,.072)
 mark(1,box(cx,1.163,0,.633,.148,.626,blue,1,.046))
 for(let k of [-1,1])for(let j of [-1,1])between([cx+k*.192,1.119,j*.17],[cx+k*1.542,-1.753,j*1.397],.016,cyan,1)
 const target=mark(2,group(cx,-.462,0))
 glass(box(0,0,0,3.093,.238,2.721,0x4fb5de,2,.107,target),.28)
 disk(-.348,.164,-.13,.675,.087,steel,2,target)
 disk(.338,.267,-.042,.644,.14,navy,2,target)
 for(let k=0;k<6;k++)box(-.762+.298*k,.164,.883,.271,.05+.033*k,.296,metal,2,.018,target)
 box(cx,-1.949,0,3.847,.445,3.251,navy,3,.193)
 mark(3,box(cx,-1.709-e*.07,0,3.58,.128,3,blue,3,.049))
 if(open){
  glass(box(cx,-1.488+e*.325,0,3.535,.115,2.996,aqua,3),.419)
  for(let i=-7;i<=7;i++)box(cx+i*.219,-1.634,0,.012,.036,2.925,metal,3,0)
  for(let j=-6;j<=6;j++)box(cx,-1.634,j*.223,3.408,.036,.012,metal,3,0)
 }
 const bad=box(cx+.403,-1.466,0,.049,.121,2.983,gold,3)
 const dots=Array.from({length:15},(_,i)=>light(ball(0,0,0,.075,.119,.075,i<12?cyan:gold,3),i<12?cyan:gold))
 box(3.25,-2.226,0,1.191,.534,1.988,blue,4,.17)
 box(3.25,-1.03,0,.266,2.199,.42,metal,4)
 mark(4,imagePanel(3.25,.343,0,2.503,2.524,4,'right',-.133))
 return {angles:[.269,-.382],move(t,f){
  target.position.x=cx+(f===1?.165*sin(11*t):0)
  bad.visible=f===3
  dots.forEach((d,i)=>{
   const u=frac(t*1.28+i*.164)
   d.visible=i<12||f===2
   d.position.set(cx+cos(i*2.38)*(.175+1.217*u)+(i>=12?.4*u:0),1.068-2.643*u,sin(i*2.38)*(.135+1.22*u))
  })
 }}
}
function tableAndPhantom(cx,mri,e){
 const p=group(cx,0,0)
 box(0,-2.482,.362,5.636,.336,2.069,steel,1,.158,p)
 box(0,-1.798,2.16,1.505,1.646,2.32,white,1,.26,p)
 box(0,-1.304,1.121,1.804,.291,5.794,blue,1,.138,p)
 box(0,-1.113,1.057,1.649,.154,5.867,snow,1,.077,p)
 const core=group(0,-.249,.752,p)
 glass(dial(0,0,0,.78,1.66,cyan,1,core),.18)
 for(let [a,b,r] of targets.slice(1))dial(a*.018,-b*.018,0,r*.018,1.427,r>12?navy:r>7?aqua:metal,1,core)
 ring(0,0,.836,.715,.785,.062,white,1,core)
 return core
}
function processingConsole(x,z,e,layer,first=3){
 box(x,-2.464,z,2.102,.25,1.322,steel,layer,.117)
 box(x,-1.65,z,.473,1.543,.62,white,layer,.177)
 box(x,-.782,z,2.564,.233,1.473,navy,first,.106)
 const card=board(x,-.61,z+.11,2.142,1.049,first,first)
 const output=imagePanel(x,.99,z-.202,2.445,2.012,layer,'right',-.078)
 mark(layer,output)
}
models.ct=(e,open)=>{
 const x=-1.32
 ring(x,0,-.55,1.346,2.526,1.52,white,2)
 ring(x,0,.244,1.409,2.449,.18,navy,2)
 const spin=group(x,0,open?.496+e*1.103:.021)
 ring(0,0,0,1.412,2.327,.296,steel,2,spin)
 mark(0,box(0,1.963,.273,1.188,.733,.72,blue,0,.153,spin))
 box(0,1.52,.346,.663,.232,.583,ink,0,.072,spin)
 mark(2,ring(0,0,.239,1.655,2.191,.39,navy,2,spin,-2.363,1.58))
 const detectors=[]
 for(let j=-8;j<=8;j++){
  const a=j*.088
  const tile=box(sin(a)*1.96,-cos(a)*1.96,.459,.142,.431,.168,aqua,2,.039,spin)
  tile.rotation.z=a;detectors.push(tile)
  if(j%2===0)glass(between([0,1.424,.325],[1.748*sin(a),-1.748*cos(a),.325],.011,cyan,0,spin),.72)
 }
 mark(2,detectors[9])
 const shell=ring(x,0,1.089+e*2.267,1.309,2.568,.347,white,2)
 if(open)glass(shell,e?.232:.135)
 ring(x,0,1.29+e*2.267,1.257,1.333,.273,blue,2)
 const phantom=mark(1,tableAndPhantom(x,false,e))
 processingConsole(3.301,.053,e,4)
 return {angles:[.177,-.476],move(t,f){
  const views=f===1?24:96,theta=floor(frac(t/7)*views)*TAU/views
  // The detector direction is horizontal at theta=0, matching row 0.
  spin.rotation.z=-theta
  phantom.position.x=f===2&&theta>=PI/2?.117:0
  detectors.forEach((m,k)=>light(m,f===3&&k===13?gold:cyan,f===3&&k===13?1.18:.183))
 }}
}
models.mri=(e,open)=>{
 const x=-1.33
 const core=tableAndPhantom(x,true,e)
 const gap=open?1.147:.01,from=.568
 mark(0,ring(x,0,-.518,2.101,2.534,3.341,white,0,assembly,from,TAU-gap))
 anchors[0].userData.local=[-2.218,.675,1.152]
 ring(x,0,1.158,2.17,2.467,.111,blue,0,assembly,from,TAU-gap)
 for(let j=0;j<7;j++)ring(x,0,-2.069+j*.504,1.949,2.05,.149,metal,0)
 const grad=group(x,0,e*1.281)
 for(let j=0;j<5;j++)ring(0,0,-1.54+.612*j,1.648,1.849,.171,j%2?gold:0xe8883b,2,grad)
 mark(2,grad.children[4]).userData.local=[.67,1.62,.094]
 const rf=group(x,0,open?.476+e*2.337:.043)
 for(let j=0;j<2;j++)ring(0,0,j?1.011:-1.109,1.324,1.519,.145,aqua,1,rf)
 for(let j=0;j<12;j++){
  const a=TAU*j/12
  box(1.401*cos(a),1.401*sin(a),0,.101,.144,2.079,0x179389,1,.035,rf).rotation.z=a
 }
 mark(1,rf.children[1]).userData.local=[-1.225,.726,.098]
 const front=ring(x,0,1.324+e*3.294,1.26,2.463,.341,white,0)
 if(open)glass(front,.12)
 ring(x,0,1.494+e*3.294,1.223,1.276,.175,blue,1)
 processingConsole(3.333,.788,e,4)
 const noise=light(ball(2.45,-.484,1.211,.202,.202,.202,gold,3),gold)
 return {angles:[.197,-.671],move(t,f){
  core.position.x=f===2?.099*sin(t*7.14):0
  const p=frac(t/5)
  grad.children.forEach((m,i)=>light(m,gold,.106+.65*gauss(i/5-p,.13)))
  rf.children.forEach((m,i)=>light(m,cyan,.45*gauss(frac(t)-.27,.122)))
  noise.visible=f===3
 }}
}
