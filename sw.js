const N='namaz-v1',F=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;e.respondWith(caches.open(N).then(async c=>{const old=await c.match(e.request),net=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});if(old){e.waitUntil(net.catch(()=>{}));return old}return net}))});
