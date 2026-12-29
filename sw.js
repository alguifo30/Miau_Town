const root=self.registration.scope, prefix='miau-town:'+root+'@',name=prefix+'2.3.0'
const url=f=>new URL(f,root).href
const files=['index.html','mia.png','manifest.webmanifest'].map(url)
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(name)
 await cache.addAll(files.map(f=>new Request(f,{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await self.clients.claim()
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==name)await caches.delete(key)
})()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return
 let u=new URL(e.request.url);u.search='';u.hash=''
 const file=u.href===root?files[0]:u.href
 if(!files.includes(file))return
 e.respondWith((async()=>await (await caches.open(name)).match(file)||fetch(e.request))())
})
