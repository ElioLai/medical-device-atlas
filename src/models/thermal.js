models.cuff=(e,open)=>{
 const y=.26+(open?.917:0)+e*.66
 box(-1.758,-.72,0,3.96,1.41,3.75,blue,2,.51)
 box(-1.758,-.634,0,4.05,1.076,3.821,white,1,.463)
 const motor=mark(1,shaft(-2.64,.154+e*.32,.294,.432,1.595,metal,1))
 shaft(-1.826,.154+e*.32,.294,.375,.39,navy,1)
 board(-1.157,.068+e*.498,-.791,2.067,1.201)
 const sensor=mark(2,box(-.716,.221+e*.366,.682,.82,.406,.72,navy,2))
 disk(-.716,.496+e*.366,.682,.21,.193,metal,2)
 box(-1.765,y,0,4.069,.49,3.84,white,4,.24)
 mark(4,traceCard(-1.775,y+.207,-.32,2.955,2.22,4,'CUFF   /   DEMO',[0,1,2],-PI/2))
 for(let k=0;k<3;k++)disk(-2.59+k*.807,y+.261,1.29,k===1?.339:.208,.107,k===1?blue:metal,4)
 const tube=wire([[.13,-.71,.706],[.539,-1.05,1.388],[1.691,-1.35,2.053],[3.026,-.934,1.959],[2.972,-.521,1.23]],.104,steel,1)
 const cuff=group(2.967,-.046,-.442)
 cuff.rotation.y=-.282
 ring(0,0,0,1.244,1.438,3.384,navy,0,cuff,.286,TAU-.113)
 const air=mark(0,ring(0,0,0,1.039,1.236,3.236,blue,0,cuff,.347,TAU-.195))
 air.userData.local=[-.963,.57,1.49]
 ring(0,0,.963,1.47,1.52,.526,steel,0,cuff,.639,TAU-.263)
 ring(0,0,-.961,1.47,1.52,.526,steel,0,cuff,.639,TAU-.263)
 box(-.389,1.398,.01,.723,.16,1.291,0x376d9f,0,.066,cuff).rotation.z=.258
 const leak=[0,1,2].map(()=>light(ball(0,0,0,.118,.118,.118,cyan,1),cyan))
 return {angles:[.379,-.445],move(t,f){
  const {slow,pulse}=cuffState(frac(t/8),f)
  air.scale.x=air.scale.y=.946-.063*slow-.035*pulse
  cuff.rotation.z=f===1?.14*gauss(frac(t/8)-.235,.061)*sin(t*14):0
  light(sensor,f===3?gold:cyan,.18+abs(pulse)*.37)
  leak.forEach((m,k)=>{const u=frac(t*1.6+k/3);m.visible=f===2;m.position.set(1.691+u*.28,-1.35+u,2.053+u*.3)})
 }}
}
models.probe=(e,open)=>{
 const d=open?.62+e*.74:0
 const target=box(-4.124,-.106,0,.404,2.036,2.183,warm,0,.18)
 const tip=mark(0,shaft(-3.261,0,0,.237,1.336,metal,0))
 ball(-3.88,0,0,.412,.465,.465,metal,0)
 shaft(-2.091,0,0,.229,1.326,white,0,assembly,.438)
 const resistance=mark(1,ball(-3.32,open?.198+d*.53:0,0,.517,.339,.326,gold,1))
 for(let s of [-1,1])wire([[-3.12,open?.21+d*.53:0,s*.064],[-2.043,open?.149+d*.58:0,s*.098],[-1.007,.035,s*.138]],.034,s===1?red:steel,2)
 if(open)glass(tip,.5)
 box(1.094,-.217-d*.495,0,5.525,.578,1.694,blue,2,.28)
 board(1,.007,0,4.839,1.312,2,3)
 box(1.106,.219+d,0,5.533,.488,1.739,white,4,.239)
 mark(4,traceCard(.771,.436+d,0,2.706,1.044,4,'NTC · DEMO',[2],-PI/2))
 disk(2.862,.469+d,0,.314,.073,blue,4)
 shaft(3.957,-.171-d*.46,0,.572,.531,navy,3)
 const dots=[0,1,2].map(()=>light(ball(0,0,0,.148,.148,.148,red,1),red))
 return {angles:[.789,-.256],move(t,f){
  const u=frac(t/7),state=thermistorState(u,f)
  target.position.x=-4.167-(f===1?.329:0)
  target.material.color.setHex(state.target?warm:steel)
  resistance.material.color.setHex(blue).lerp(new T.Color(red),state.tip)
  light(resistance,red,.37*state.tip)
  dots.forEach((m,k)=>{
   const p=frac(t*(f===1?.51:1.25)+k/3)
   m.visible=open&&!!state.target
   m.position.set(f===2?-3.31+p*.49:-3.978+.701*p,.218+d*.53*(f===2?1:p)+(f===2?.915*p:0),.123)
  })
 }}
}
models.infrared=(e,open)=>{
 const dx=open?.71+e*1.45:0
 const target=group(-3.982,0,0)
 const plate=mark(0,box(0,.61,0,.42,2.296,2.305,warm,0,.205,target))
 box(-.054,.61,0,.431,3.873,3.51,steel,0,.194,target)
 const tip=shaft(-.721,.619,0,.778,.926,blue,1)
 mark(1,shaft(-1.185,.619,0,.571,.117,navy,1))
 shaft(-1.253,.619,0,.386,.046,0x314e6a,1)
 const field=glass(shaft(-2.505,.619,0,1.013,2.476,cyan,0,assembly,.162),.156)
 for(let k=0;k<7;k++)between([-3.749,.619+cos(k*TAU/7)*.946,sin(k*TAU/7)*.946],[-1.25,.619,0],.012,cyan,0)
 const flecks=Array.from({length:6},()=>light(ball(0,0,0,.101,.101,.101,gold,0),gold))
 const block=box(-1.467,.619,0,.067,.85,.965,navy,1)
 const body=group(.932,0,0)
 box(.291,-1.103,0,1.301,3.236,1.285,blue,3,.37,body).rotation.z=.21
 box(-.331,-.557,0,.211,.589,.786,navy,3,.092,body).rotation.z=.21
 for(let s of [-1,1])box(.334,-1.54,s*.594,.689,1.637,.133,white,3,.063,body).rotation.z=.21
 const shell=box(.81+dx,.619,0,3.71,1.984,2.017,white,4,.441)
 if(open)glass(shell,.18)
 const sensor=mark(2,shaft(-.028+dx*.08,.619,0,.429,.542,metal,2))
 shaft(-.326+dx*.08,.619,0,.298,.06,ink,2)
 boardFront(.951+dx*.523,.583,.252,1.267,1.271,3,3)
 const display=group(2.808+dx,.614+e*.659,.0)
 display.rotation.y=PI/2
 box(0,0,0,1.871,1.741,.259,navy,4,.125,display)
 mark(4,traceCard(0,.072,.116,1.473,1.04,4,'IR · DEMO',[2],0,display))
 led(0,-.678,.147,.083,aqua,4,display)
 return {angles:[.247,-.606],move(t,f){
  target.position.y=f===1?-.98:0;block.visible=f===2
  flecks.forEach((m,k)=>{
   const u=frac(t*.974+k/6)
   m.position.set(-3.729+u*2.464,.619+(1-u)*cos(k*TAU/6)*.932,(1-u)*sin(k*TAU/6)*.932)
   m.visible=f!==2||u<.90
  })
  light(sensor,f===3?gold:cyan,.27+.21*sin(t))
 }}
}
