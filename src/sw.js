// Optional localhost/HTTPS shell. The file:// editions do not use service workers.
const base=self.registration.scope
const prefix='device-atlas:'+base+':'
const current=prefix+'__KEY__'
const url=s=>new URL(s,base).href
const pages=['index.html','设备总览.html','manifest.webmanifest','icon.svg'].map(url)
const direct=new Set(__PAGES__.map(url))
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
