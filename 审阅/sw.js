// Optional localhost/HTTPS shell. The file:// editions do not use service workers.
const base=self.registration.scope
const prefix='device-atlas:'+base+':'
const current=prefix+'0894252fae16'
const url=s=>new URL(s,base).href
const pages=['index.html','设备总览.html','manifest.webmanifest','icon.svg'].map(url)
const direct=new Set(["设备/01 透射式脉搏血氧仪.html","设备/02 十二导联心电图机.html","设备/03 单导联心电采集器.html","设备/04 多参数监护仪.html","设备/05 示波法电子血压计.html","设备/06 接触式电子体温计.html","设备/07 非接触红外体温计.html","设备/08 超声成像仪.html","设备/09 数字 X 光摄影机.html","设备/10 X 射线计算机断层扫描仪.html","设备/11 磁共振成像仪.html","设备/12 生化分析仪 · 吸光度法.html","设备/13 电化学血糖仪.html","设备/14 血细胞分析仪 · 阻抗计数.html","设备/15 输注机构 · 蠕动泵头.html","设备/16 呼吸机 · 气路与反馈.html"].map(url))
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(current)
 await cache.addAll(pages.map(s=>new Request(s,{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(let key of await caches.keys())if(key.startsWith(prefix)&&key!==current)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return
 // A navigation Request may carry a fragment. Shell identity is the file path.
 const file=new URL(event.request.url);file.hash=''
 const target=file.href===base?pages[0]:file.href
 if(!pages.includes(target)&&!direct.has(target))return
 event.respondWith((async()=>{
  const cache=await caches.open(current),hit=await cache.match(target)
  if(hit)return hit
  const response=await fetch(event.request)
  if(response.ok&&direct.has(target))await cache.put(target,response.clone())
  return response
 })())
})