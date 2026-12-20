const key='mi-compra-v1';
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll(['./','./index.html','./app.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{
 const c=await caches.open(key), k=e.request.mode==='navigate'?'./':e.request;
 try{const r=await fetch(e.request);if(r.ok){await c.put(k,r.clone());return r}return await c.match(k)||r}
 catch{return await c.match(k)||Response.error()}
 })())
});
