const C="paso-69b9fca7b",F=["./","manifest.webmanifest","icono-192.png","icono-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);if(r.method!="GET"||u.origin!=location.origin)return;
if(r.mode=="navigate")e.respondWith(fetch(r,{signal:AbortSignal.timeout(4000)}).then(x=>{if(x.type=="opaqueredirect")return x;if(!x.ok)throw 0;if(u.pathname!=new URL("./",location).pathname||!/html/.test(x.headers.get("content-type")||""))return x;const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put("./",y)));return x}).catch(()=>caches.match("./")));
else e.respondWith(caches.match(r).then(x=>x||fetch(r)))});
