const V="vitae-v2",F=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png"];
self.oninstall=e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(F)))};
self.onactivate=e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!=V).map(n=>caches.delete(n)))).then(()=>self.clients.claim()));
self.onfetch=e=>{if(e.request.method!="GET")return;e.respondWith(caches.match(e.request,{ignoreVary:true,ignoreSearch:e.request.mode=="navigate"}).then(r=>r||fetch(e.request)))};
