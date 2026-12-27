const bitmapCache=new Map(),valueCache=new Map()
function picture(kind,f,key='right'){
 const name=kind+'-'+f+key
 if(!bitmapCache.has(name)){
  const cv=document.createElement('canvas');cv.width=cv.height=SIDE
  const ctx=cv.getContext('2d'),pixels=ctx.createImageData(SIDE,SIDE)
  const map=getImages(kind,f)[key]
  for(let i=0;i<map.length;i++){
   const v=map[i]*242
   pixels.data.set([v*.956+6,v*.992+12,v+18,255],4*i)
  }
  ctx.putImageData(pixels,0,0);bitmapCache.set(name,cv)
 }
 return bitmapCache.get(name)
}
function samples(id,t,f){
 const key=id+f
 if(swept.has(id)&&valueCache.has(key))return valueCache.get(key)
 const result=[[],[],[]],n=id==='counter'?650:376
 for(let j=0;j<n;j++){
  const x=span[id]*j/(n-1)
  const values=wave(id,swept.has(id)?x:t+x-span[id],f)
  for(let k=0;k<3;k++)result[k].push(values[k])
 }
 if(swept.has(id))valueCache.set(key,result)
 return result
}
function graphGrid(ctx,x,y,w,h){
 ctx.beginPath();ctx.strokeStyle='#ebf1f8';ctx.lineWidth=.93
 for(let j=0;j<13;j++){
  const a=x+j*w/12;ctx.moveTo(a,y);ctx.lineTo(a,y+h)
 }
 for(let j=0;j<3;j++){
  const b=y+j*h/2;ctx.moveTo(x,b);ctx.lineTo(x+w,b)
 }
 ctx.stroke()
}
function dot2(ctx,x,y,r,c){
 ctx.beginPath();ctx.fillStyle=c;ctx.arc(x,y,r,0,TAU);ctx.fill()
}
function inkLabel(ctx,x,y,color,text,size,wide=600){
 ctx.font='500 '+size+'px "Segoe UI","Microsoft YaHei",sans-serif'
 ctx.fillStyle=color;ctx.fillText(text,x,y,wide)
}
function traces(ctx,w,h,big){
 const colors=id==='pulse'?['#e04456','#8453d8','#0877dd']:['#146edd','#8253d3','#008f85']
 const gap=h/3,sz=big?15:12.5,label=sz+6
 const rows=samples(id,time,fault),ref=compareBase&&fault?samples(id,time,0):null
 const col=swept.has(id)?frac(time/span[id]):1
 const amp=(gap-label-7)*.43,x0=4,dx=w-10
 for(let k=0;k<3;k++){
  const top=k*gap+label,mid=top+(gap-label-7)/2
  dot2(ctx,6,top-label/2,3,colors[k])
  inkLabel(ctx,15,top-5,'#39526c',tr(data[id].waves[k]),sz,w-22)
  graphGrid(ctx,x0,top,dx,gap-label-7)
  if(ref){ctx.setLineDash([4,4]);penTrace(ctx,ref[k],x0,mid,dx,amp,'#849bb4',1.58);ctx.setLineDash([])}
  penTrace(ctx,rows[k],x0,mid,dx,amp,colors[k],big?2.59:1.97)
  const x=x0+col*dx
  if(swept.has(id)){ctx.fillStyle='#366ca244';ctx.fillRect(x,top,1,gap-label-7)}
  const sample=rows[k][Math.round(col*(rows[k].length-1))]
  if(Number.isFinite(sample)){
   dot2(ctx,x,mid-amp*sample,big?4.3:3.35,'white')
   dot2(ctx,x,mid-amp*sample,big?3.5:2.74,colors[k])
  }else if(rows[k].every(n=>!Number.isFinite(n))){
   inkLabel(ctx,14,mid+4,'#98632d',tr('无有效信号|No valid signal'),sz,w-25)
  }
 }
}
function imagePlot(ctx,w,h,big){
 const d=data[id],u=frac(time/(id==='ultrasound'?4:id==='ct'?7:5))
 const s=min(w/2-9,h*.665),x1=(w/2-s)/2,x2=x1+w/2,y=big?32:23
 const sideBySide=fault&&compareBase
 const labels=sideBySide?['基准图像|Baseline',d.faults[fault]]:d.waves
 let k=floor(u*SIDE)
 if(id==='ct'&&fault===1)k=floor(k/4)*4
 const sz=big?15:12,axis=(k+.5)/SIDE
 for(let j=0;j<2;j++){
  const x=j?x2:x1
  inkLabel(ctx,x,y-7,'#3f566f',tr(labels[j]),sz,s)
  const echo=id==='ultrasound'&&!sideBySide&&!j
  const tex=picture(id,j||!sideBySide?fault:0,j||sideBySide?'right':'left')
  ctx.save()
  ctx.beginPath();ctx.roundRect(x,y,s,s,7);ctx.clip()
  ctx.fillStyle='#091f36';ctx.fillRect(x,y,s,s)
  if(echo){
   const a=getImages(id,fault).right
   ctx.beginPath();ctx.strokeStyle='#66e8d1';ctx.lineWidth=1.75
   for(let r=0;r<SIDE;r++)ctx.lineTo(x+9+a[r*SIDE+k]*(s-19),y+s*(r+.5)/SIDE)
   ctx.stroke()
  }else{
   ctx.imageSmoothingEnabled=id!=='ct'||!!j||sideBySide
   ctx.drawImage(tex,x,y,s,s)
   ctx.fillStyle='#28d9f0cd'
   if(id==='ultrasound')ctx.fillRect(x+axis*s,y,1.33,s)
   if(!j&&!sideBySide&&fault===3&&id==='mri'){
    ctx.strokeStyle='#ffbb50';ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(x+56.5*s/96,y+59.5*s/96,4,0,TAU);ctx.stroke()
   }
   if(id==='xray'||(!j&&!sideBySide&&['ct','mri'].includes(id)))ctx.fillRect(x,y+s*axis,s,1.23)
  }
  ctx.restore()
 }
 const top=y+s+24,space=h-top-5
 if(space<14)return
 inkLabel(ctx,3,top-6,'#39526c',tr(d.waves[2]),sz,w-4)
 graphGrid(ctx,4,top,w-8,space)
 for(const f of sideBySide?[0,fault]:[fault]){
  let r=getImages(id,f),vals=[]
  for(let i=0;i<SIDE;i++)vals.push(id==='ultrasound'?r.right[i*SIDE+k]:id==='xray'?r.right[k*SIDE+i]:r.left[k*SIDE+i])
  const dashed=sideBySide&&f===0
  if(dashed)ctx.setLineDash([4,4])
  penTrace(ctx,vals,5,top+space-2,w-10,space-4,dashed?'#889aae':'#116eca',dashed?1.6:1.95)
  ctx.setLineDash([])
 }
}
function paintPlot(cv,big=false){
 const w=cv.clientWidth,h=cv.clientHeight
 if(!w||!h)return
 const ratio=min(2,max(devicePixelRatio,1.4))
 const x=Math.round(w*ratio),y=Math.round(h*ratio)
 if(cv.width!==x||cv.height!==y){cv.width=x;cv.height=y}
 const ctx=cv.getContext('2d')
 ctx.setTransform(x/w,0,0,y/h,0,0);ctx.clearRect(0,0,w,h)
 if(data[id].group===1)imagePlot(ctx,w,h,big);else traces(ctx,w,h,big)
}
