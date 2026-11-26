const C='courses-v40',F=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith((async()=>{const c=await caches.open(C);try{const r=await Promise.race([fetch(e.request),new Promise((_,j)=>setTimeout(j,4000))]);if(r&&r.ok)c.put(e.request,r.clone());return r}catch(_){return(await c.match(e.request,{ignoreSearch:true}))||(await c.match('./index.html'))||Response.error()}})())});
