// Synthetic geometric test objects, never patient images.
// Indexing is row-major. The maps contain display gray levels in [0,1].
const SIDE=96,plane=()=>new Float64Array(SIDE*SIDE)
const targets=[ // x, y, radius in pixel units, added density
 [0,0,40,.27],[-13,-11,16,.46],[14,8,11,-.16],[16,-14,6,.61],[-16,17,5,.41],
 [-2,23,3,.45],[7,26,2,.47],[15,25,1.5,.48]
]
const imageCache=new Map()
function getImages(id,f){
 const key=id+f
 if(!imageCache.has(key))imageCache.set(key,({ultrasound:echoImage,xray:radiograph,ct:tomograph,mri:magnetic})[id](f))
 return imageCache.get(key)
}
function echoImage(f){
 const img=plane()
 for(let y=0;y<SIDE;y++)for(let x=0;x<SIDE;x++){
  const a=x/SIDE,b=y/SIDE/(f===3?1.19:1)
  const d1=Math.hypot(a-.32,b-.438),d2=Math.hypot(a-.689,b-.632)
  const speckle=frac(sin(x*13.48+y*78.15)*3093.52)
  const background=(b>.1?.081+speckle*.26:0)*(d1<.15?.07:d2<.11?1.48:1)
  const skins=.83*gauss(b-.09,.014)+.43*gauss(b-.154-.021*sin(7*a),.014)+.72*gauss(b-.794+.027*cos(7*a),.019)
  let v=background+skins+.59*gauss(d1-.15,.015)+.46*gauss(d2-.11,.012)+.53*gauss(b-.32,.014)*gauss(a-.69,.118)
  if(f===1&&abs(a-.325)<.133)v=v*.061+gauss(b-.072,.019)
  if(f===2)v=v*(b>.334?1-.93*exp(-(((a-.69)/.115)**6)):1)+.76*gauss(b-.321,.021)*gauss(a-.69,.128)
  img[y*SIDE+x]=clamp(v)
 }
 return {left:img,right:img}
}
function radiograph(f){
 const left=plane(),right=plane()
 // Simplified path integral through a stack of disks and a step pattern.
 function attenuation(x,y){
  let v=x*x+y*y<40*40?.21:0
  if((x+11)**2+(y+5)**2<20**2)v+=.57
  if((x-10)**2+(y+2)**2<18**2)v+=.85
  if(y>20&&y<28&&abs(x)<22)v+=.145*(1+floor((x+22)/8))
  return v
 }
 for(let j=0;j<SIDE;j++)for(let i=0;i<SIDE;i++){
  const x=i-47.5,y=j-47.5
  let v=0
  const n=f===1?9:1
  for(let m=0;m<n;m++)v+=exp(-attenuation(x+m-(n-1)*.5,y))/n
  if(f===2)v=(v+.39)/1.39
  if(f===3&&i===59)v*=.32
  left[j*SIDE+i]=clamp(v)
  right[j*SIDE+i]=clamp(-Math.log(v)/1.82)
 }
 return {left,right}
}
function tomograph(f){
 const N=SIDE,C=(N-1)/2,views=f===1?24:2*N
 const sino=new Float64Array(views*N),filtered=new Float64Array(views*N),left=plane(),right=plane()
 const h=new Float64Array(N)
 h[0]=.25
 for(let i=1;i<N;i+=2)h[i]=-1/(PI*i)**2
 for(let j=0;j<views;j++){
  const theta=TAU*j/views,a=cos(theta),b=sin(theta)
  const shift=f===2&&j>=views/2?6:0
  // Analytical chords in a set of homogeneous circular regions.
  for(let k=0;k<N;k++){
   let v=0
   for(const [x,y,r,mu] of targets){
    const d=k-C-(x+shift)*a-y*b
    v+=2*mu*sqrt(max(0,r*r-d*d))
   }
   if(f===3&&k===75)v+=9
   sino[j*N+k]=v
   if(views<=N||j%2===0)left[floor(j*N/views)*N+k]=clamp(v/40)
  }
  for(let k=0;k<N;k++){
   let v=0
   for(let n=0;n<N;n++)v+=sino[j*N+n]*h[abs(n-k)]
   filtered[j*N+k]=v
  }
  // Linear interpolation of the discrete ramp-filtered projections.
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){
   const p=C+(x-C)*a+(y-C)*b,k=floor(p),w=p-k
   if(k>=0&&k<N-1)right[y*N+x]+=filtered[j*N+k]*(1-w)+filtered[j*N+k+1]*w
  }
 }
 for(let i=0;i<right.length;i++)right[i]=Math.hypot(i%N-C,floor(i/N)-C)<C?clamp(right[i]*PI/views*1.07+.045):0
 return {left,right,views}
}
function dft2(real,imag,inverse){
 const n=SIDE,cs=plane(),sn=plane(),a=plane(),b=plane()
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  const phi=TAU*y*x/n
  cs[y*n+x]=cos(phi);sn[y*n+x]=sin(phi)*(inverse?1:-1)
 }
 // Two 1D passes with a transpose after each.
 function pass(re,im,dr,di){
  for(let row=0;row<n;row++)for(let k=0;k<n;k++){
   let u=0,v=0
   for(let x=0;x<n;x++){
    const c=cs[k*n+x],s=sn[k*n+x],r=re[row*n+x],i=im[row*n+x]
    u+=r*c-i*s;v+=r*s+i*c
   }
   dr[k*n+row]=inverse?u/n:u;di[k*n+row]=inverse?v/n:v
  }
 }
 pass(real,imag,a,b);pass(a,b,real,imag)
}
function magnetic(f){
 const real=plane(),im=plane(),left=plane(),right=plane(),N=SIDE
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){
  for(let [x,y,r,v] of targets)if((i-47.5-x)**2+(j-47.5-y)**2<r*r)real[j*N+i]+=v
 }
 dft2(real,im,false)
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){
  const k=y*N+x,kx=x<N/2?x:x-N,ky=y<N/2?y:y-N
  if(f===1){
   const attenuation=exp(-(kx*kx+ky*ky)/53)
   real[k]*=attenuation;im[k]*=attenuation
  }
  if(f===2&&(y%2)){
   // An alternate line comes from the same object shifted along x.
   const phi=-TAU*kx*9/N,a=real[k],b=im[k]
   real[k]=a*cos(phi)-b*sin(phi);im[k]=b*cos(phi)+a*sin(phi)
  }
  if(f===3&&kx===8&&ky===11)real[k]+=N*N*.172
  left[(ky+N/2)*N+kx+N/2]=clamp(Math.log1p(Math.hypot(real[k],im[k]))/5.25)
 }
 dft2(real,im,true)
 for(let k=0;k<real.length;k++)right[k]=clamp(Math.hypot(real[k],im[k])*1.1)
 return {left,right}
}
