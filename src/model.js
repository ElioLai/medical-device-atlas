// Shared Three.js workbench. The poster path also supports browsers without WebGL2.
let T,Rounded,scene,camera,renderer,root,assembly,baseBox
let rx=0,ry=0,zoom=1,move=()=>{},ready=false,dirty=true
let viewer=document.querySelector('#scene'),drawScreens=[],anchors=[],focus=[],viewAngles=[]
const models={}
const white=0xe6eff9,snow=0xf8fbff,blue=0x1865be,navy=0x1a385d,metal=0x95abc1,steel=0x698199,
 green=0x117972,ink=0x12263b,red=0xff465a,purple=0x8759ff,cyan=0x21bae4,
 aqua=0x16bdac,gold=0xffad32,skin=0xf7b08b,warm=0xee856f,black=0x061424
function group(x=0,y=0,z=0,parent=assembly){
 const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g
}
function mesh(geo,c,x,y,z,i,parent=assembly){
 const metallic=c===metal||c===steel
 let m=new T.Mesh(geo,new T.MeshStandardMaterial({color:c,roughness:metallic?.33:.52,metalness:metallic?.39:.035}))
 m.position.set(x,y,z);m.userData.part=i;parent.add(m);focus.push(m)
 return m
}
function box(x,y,z,w,h,d,c,i,r=.08,p){
 const ge=r<=.008?new T.BoxGeometry(w,h,d):new Rounded(w,h,d,2,min(w/2,h/2,d/2,r))
 return mesh(ge,c,x,y,z,i,p)
}
function ball(x,y,z,w,h,d,c,i,p){
 let m=mesh(new T.SphereGeometry(1,32,20),c,x,y,z,i,p)
 m.scale.set(w/2,h/2,d/2);return m
}
function disk(x,y,z,r,h,c,i,p,rBottom=r){
 return mesh(new T.CylinderGeometry(r,rBottom,h,48),c,x,y,z,i,p)
}
function dial(x,y,z,r,d,c,i,p){const m=disk(x,y,z,r,d,c,i,p);m.rotation.x=PI/2;return m}
function shaft(x,y,z,r,w,c,i,p,rRight=r){
 const m=disk(x,y,z,r,w,c,i,p,rRight);m.rotation.z=PI/2;return m
}
function ring(x,y,z,r1,r2,depth,c,i,p,from=0,arc=TAU){
 let s=new T.Shape()
 s.absarc(0,0,r2,from,from+arc,false)
 if(arc<TAU-.001){
  s.lineTo(r1*cos(from+arc),r1*sin(from+arc));s.absarc(0,0,r1,from+arc,from,true);s.closePath()
 }else{
  const cut=new T.Path();cut.absarc(0,0,r1,0,TAU,true);s.holes.push(cut)
 }
 const g=new T.ExtrudeGeometry(s,{depth,curveSegments:48,bevelThickness:.023,bevelSize:.022,bevelSegments:2})
 g.translate(0,0,-depth/2)
 return mesh(g,c,x,y,z,i,p)
}
function wire(points,r,c,i,p){
 const path=new T.CatmullRomCurve3(points.map(a=>new T.Vector3(...a)))
 return mesh(new T.TubeGeometry(path,42,r,10),c,0,0,0,i,p)
}
function between(start,end,r,c,i,p){
 const a=new T.Vector3(...start),b=new T.Vector3(...end),mid=a.clone().lerp(b,.5)
 const line=disk(...mid.toArray(),r,a.distanceTo(b),c,i,p)
 line.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),b.sub(a).normalize())
 return line
}
function glass(m,opacity=.28){
 Object.assign(m.material,{transparent:true,opacity,depthWrite:false,side:T.DoubleSide,forceSinglePass:true})
 m.renderOrder=2
 return m
}
function light(m,c,power=.43){
 m.material.emissive.setHex(c).multiplyScalar(power);return m
}
function mark(i,m){m.userData.part=i;anchors[i]=m;return m}
function board(x,y,z,w,d,a=2,b=3,p=assembly){
 const g=group(x,y,z,p)
 const plate=box(0,0,0,w,.095,d,green,a,.045,g)
 for(let j=0;j<2;j++){
  let cx=(j-.5)*w*.44
  const k=j?b:a
  const chip=box(cx,.119,0,w*.26,.16,d*.42,ink,k,.036,g)
  if(!anchors[k])mark(k,chip)
  for(let n=-2;n<=2;n++)for(let s of [-1,1]){
   box(cx+n*w*.045,.081,s*d*.25,w*.017,.045,d*.1,metal,k,0,g)
   box(cx+n*w*.045,.05,s*d*.33,w*.006,.011,d*.105,0xd4b267,k,0,g)
  }
 }
 for(let k=-3;k<=3;k++)box(k*w*.124,.098,d*.433,w*.074,.085,d*.075,k%2?metal:0xf3c56a,a,.014,g)
 return g
}
function boardFront(x,y,z,w,h,a=2,b=3,p){const g=board(x,y,z,w,h,a,b,p);g.rotation.x=PI/2;return g}
function vents(x,y,z,n,len,step,i,p){
 for(let k=0;k<n;k++)box(x+(k-(n-1)*.5)*step,y,z,.042,len,.03,steel,i,.012,p)
}
function bolts(x,y,z,w,h,i,p){
 for(let a of [-1,1])for(let b of [-1,1]){
  dial(x+a*w/2,y+b*h/2,z,.064,.04,metal,i,p)
  box(x+a*w/2,y+b*h/2,z+.023,.075,.014,.012,navy,i,.004,p)
 }
}
function led(x,y,z,r,c,i,p){return light(dial(x,y,z,r,.052,c,i,p),c)}
function keyrow(x,y,z,n,i,p){
 for(let k=0;k<n;k++)box(x+.31*k,y,z,.215,.15,.065,k===0?blue:metal,i,.03,p)
}
function flatDisplay(x,y,z,w,h,i,draw,tilt=0,p=assembly){
 const g=group(x,y,z,p);g.rotation.x=tilt
 const c=document.createElement('canvas');c.width=448;c.height=clamp(Math.round(c.width*h/w),92,448)
 const ctx=c.getContext('2d'),texture=new T.CanvasTexture(c)
 texture.colorSpace=T.SRGBColorSpace;texture.minFilter=T.LinearFilter;texture.generateMipmaps=false
 box(0,0,0,w+.17,h+.17,.122,ink,i,.058,g)
 const face=mesh(new T.PlaneGeometry(w,h),snow,0,0,.064,i,g)
 face.material.dispose();face.material=new T.MeshBasicMaterial({map:texture})
 drawScreens.push((t,f)=>{draw(ctx,c.width,c.height,t,f);texture.needsUpdate=true})
 return face
}
function penTrace(ctx,values,x,y,w,amplitude,color,thickness=3){
 ctx.strokeStyle=color;ctx.lineWidth=thickness;ctx.beginPath();let start=true
 for(let j=0;j<values.length;j++){
  const v=values[j]
  if(!Number.isFinite(v)){start=true;continue}
  const px=x+w*j/(values.length-1),py=y-v*amplitude
  if(start)ctx.moveTo(px,py);else ctx.lineTo(px,py)
  start=false
 }
 ctx.stroke()
}
function scopeDraw(label,rows=[2]){
 return (ctx,w,h,t,f)=>{
  ctx.fillStyle='#091e34';ctx.fillRect(0,0,w,h)
  ctx.fillStyle='#a6e3ff';ctx.font='bold '+floor(min(33,h*.24))+'px Arial';ctx.fillText(label,16,min(37,h*.27))
  const gap=(h-min(42,h*.31))/rows.length
  rows.forEach((row,j)=>{
   const vals=Array.from({length:210},(_,k)=>wave(id,swept.has(id)?span[id]*k/209:t-span[id]+span[id]*k/209,f)[row])
   const y=h-gap*(rows.length-j-.5)
   penTrace(ctx,vals,16,y,w-32,gap*.43,['#43efc7','#67bcff','#f9cb65'][j],3.6)
  })
  if(swept.has(id)){
   ctx.fillStyle='#d7e7ff88';ctx.fillRect(16+frac(t/span[id])*(w-32),min(42,h*.31),2,h)
  }
 }
}
function imageDraw(key='right'){
 return (ctx,w,h,t,f)=>{
  ctx.fillStyle='#091e34';ctx.fillRect(0,0,w,h)
  const x=(w-h+12)/2,s=h-12
  ctx.drawImage(picture(id,f,key),x,6,s,s)
  ctx.fillStyle='#6ae2ff';ctx.font='bold 23px Arial';ctx.fillText(data[id].code,9,30)
  if(id==='ultrasound')ctx.fillRect(x+frac(t/4)*s,6,2,s)
 }
}
function traceCard(x,y,z,w,h,i,label,rows=[2],tilt=0,p){
 return flatDisplay(x,y,z,w,h,i,scopeDraw(label,rows),tilt,p)
}
function phase(id,t,f){
 const q=frac(t/span[id])
 switch(id){
 case 'pulse':return ['红光|Red','红外 · 伪色|IR · false color','关灯采样|Dark slot'][floor(t*2)%3]
 case 'probe':return q<.1?'初始|Initial':q<.46?'升温|Warming':'趋稳|Settling'
 case 'ultrasound':return '扫线|Scan line'
 case 'xray':return '剖面取样|Profile'
 case 'ct':return '旋转投影|Projection'
 case 'mri':return '频域采样|Sampling'
 case 'cuff':return '放气段|Deflation'
 case 'ventilator':return frac(t/4)<.5?'送气|Supply':'回气|Return'
 default:return data[id].faults[f]
 }
}
async function setup3D(){
 try{
  const canvas=document.createElement('canvas')
  const context=canvas.getContext('webgl2',{antialias:true,alpha:true})
  if(!context)throw Error('WebGL 2 unavailable')
  ;[T,Rounded]=await loadEngine()
  renderer=new T.WebGLRenderer({canvas,context,antialias:true,alpha:true})
  renderer.setPixelRatio(min(devicePixelRatio,2))
  renderer.setClearColor(0,0);viewer.replaceChildren(canvas)
  scene=new T.Scene();root=new T.Group();scene.add(root)
  camera=new T.OrthographicCamera(-6,6,4,-4,.1,100);camera.position.z=22
  scene.add(new T.HemisphereLight(0xfaffff,0xb0c6e3,1.63))
  for(let [x,y,z,p,c] of [[4,8,5,2.1,0xfffbf6],[-5,3,-4,1.55,0xe3f2ff],[-4,0,4,.46,0xf6fbff]]){
   const l=new T.DirectionalLight(c,p);l.position.set(x,y,z);scene.add(l)
  }
  enableRotation(canvas);ready=true
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();ready=false;posterOnly()})
 }catch(e){console.warn('Using illustrated view.',e.message);posterOnly()}
 new ResizeObserver(()=>{fit();dirty=true}).observe(viewer)
}
function posterOnly(){
 viewer.innerHTML='<img alt="" src="'+(thumbs[id]||'')+'">'
 document.body.classList.add('poster')
}
function create(){
 dirty=true
 if(!ready){posterOnly();return}
 root.traverse(m=>{if(m.isMesh){m.geometry.dispose();m.material.map?.dispose();m.material.dispose()}})
 root.clear();assembly=group(0,0,0,root);drawScreens=[];anchors=[];focus=[]
 let shape=models[id](mode===2?1:0,mode!==0)
 move=shape.move;viewAngles=shape.angles
 move(time,fault)
 const center=new T.Box3().setFromObject(assembly).getCenter(new T.Vector3())
 assembly.position.copy(center).multiplyScalar(-1)
 const previous=root.rotation.clone()
 root.rotation.set(...viewAngles,0,'YXZ')
 baseBox=new T.Box3().setFromObject(root,true)
 root.rotation.copy(previous)
 for(let k=0;k<5;k++)if(!anchors[k])anchors[k]=focus.find(m=>m.userData.part===k&&m.visible)
 fit();highlight()
}
function highlight(){
 if(!ready)return
 for(const m of focus){
  if(!m.material.emissive)continue
  if(!m.userData.rest)m.userData.rest=m.material.emissive.clone()
  m.material.emissive.copy(m.userData.rest)
  if(m.userData.part===part)m.material.emissive.add(new T.Color(0x1161ba).multiplyScalar(.58))
 }
 dirty=true
}
function fit(){
 if(!ready||!baseBox||viewer.clientWidth<1||viewer.clientHeight<1)return
 const w=viewer.clientWidth,h=viewer.clientHeight
 const size=baseBox.getSize(new T.Vector3()),center=baseBox.getCenter(new T.Vector3())
 const pad=h>365?160:h>275?127:107
 const scale=max(size.x/(w*.88),size.y/max(h-pad,115))/zoom
 camera.left=center.x-w*scale/2;camera.right=center.x+w*scale/2
 camera.top=center.y+h*scale/2+5*scale;camera.bottom=center.y-h*scale/2+5*scale
 camera.updateProjectionMatrix()
 const cv=renderer.domElement
 if(cv.clientWidth!==w||cv.clientHeight!==h)renderer.setSize(w,h)
 dirty=true
}
function resetView(){
 if(viewAngles.length)[rx,ry]=viewAngles
 zoom=1;fit()
}
function renderModel(){
 if(!ready)return
 root.rotation.set(rx,ry,0,'YXZ')
 move(time,fault)
 drawScreens.forEach(f=>f(time,fault))
 renderer.render(scene,camera)
 const pin=document.querySelector('#pin'),a=anchors[part]
 pin.hidden=part<0||!a
 if(part>=0&&a){
  const world=a.userData.local?a.localToWorld(new T.Vector3(...a.userData.local)):a.isMesh&&a.geometry.type==='TubeGeometry'?a.localToWorld(a.geometry.parameters.path.getPointAt(.34)):a.getWorldPosition(new T.Vector3())
  const v=world.project(camera)
  const x=(v.x+1)/2*viewer.clientWidth,y=(1-v.y)/2*viewer.clientHeight
  pin.classList.toggle('left',x>viewer.clientWidth*.56)
  pin.hidden=x<5||x>viewer.clientWidth-5||y<43||y>viewer.clientHeight-45
  pin.classList.toggle('below',y<83)
  pin.style.left=x+'px';pin.style.top=y+'px'
 }
}
function enableRotation(canvas){
 const pointers=new Map(),ray=new T.Raycaster()
 let start=null,pinch
 function pick(e){
  const b=canvas.getBoundingClientRect()
  ray.setFromCamera({x:2*(e.clientX-b.left)/b.width-1,y:1-2*(e.clientY-b.top)/b.height},camera)
  return ray.intersectObject(root).find(({object:m})=>{
   if(m.material.opacity<.22||m.userData.part==null)return false
   for(let g=m;g;g=g.parent)if(!g.visible)return false
   return true
  })
 }
 function distance(){const [a,b]=[...pointers.values()];return Math.hypot(a[0]-b[0],a[1]-b[1])}
 canvas.onpointerdown=e=>{
  if(e.button!==0)return
  pointers.set(e.pointerId,[e.clientX,e.clientY]);canvas.setPointerCapture(e.pointerId)
  if(pointers.size===2){pinch=[max(1,distance()),zoom];start=null}
  else start=[e.clientX,e.clientY,rx,ry]
 }
 canvas.onpointermove=e=>{
  if(!pointers.has(e.pointerId)){
   if(e.pointerType==='mouse'&&root)canvas.style.cursor=pick(e)?'pointer':'grab'
   return
  }
  pointers.set(e.pointerId,[e.clientX,e.clientY])
  if(pointers.size===2&&pinch){zoom=clamp(pinch[1]*distance()/pinch[0],.55,2.55);fit()}
  else if(start){
   ry=start[3]+(e.clientX-start[0])*.011;rx=clamp(start[2]+(e.clientY-start[1])*.011,-1.55,1.55)
   canvas.style.cursor='grabbing';dirty=true
  }
 }
 canvas.onpointercancel=e=>{pointers.delete(e.pointerId);start=null}
 canvas.onpointerup=e=>{
  pointers.delete(e.pointerId)
  if(start&&Math.hypot(e.clientX-start[0],e.clientY-start[1])<6){
   let hit=pick(e);if(hit)selectPart(hit.object.userData.part)
  }
  start=null;canvas.style.cursor='grab'
 }
 viewer.onkeydown=e=>{
  if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Home','+','-'].includes(e.key))return
  e.preventDefault()
  if(e.key==='Home')resetView()
  if(e.key==='+'||e.key==='-'){zoom=clamp(zoom*(e.key==='+'?1.18:1/1.18),.55,2.55);fit()}
  if(e.key==='ArrowLeft'||e.key==='ArrowRight')ry+=e.key==='ArrowLeft'?-.14:.14
  if(e.key==='ArrowUp'||e.key==='ArrowDown')rx=clamp(rx+(e.key==='ArrowUp'?-.14:.14),-1.55,1.55)
  dirty=true
 }
}
