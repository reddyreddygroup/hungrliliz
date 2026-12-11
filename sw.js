// Offline support: app files + chart/firebase libraries are cached; data calls are never cached here.
const C='hz-v2';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(/firestore\.googleapis|identitytoolkit|securetoken/.test(u.hostname+u.pathname))return;
  const same=u.origin===location.origin;
  e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(r);
    const net=()=>fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque'))c.put(r,res.clone());return res;});
    if(same)return net().catch(()=>hit||Response.error());   // own files: newest first, cache when offline
    return hit||net();}));                                   // libraries/fonts: cache first
});
