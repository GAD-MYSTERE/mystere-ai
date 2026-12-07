const C='mystere-v1';
self.addEventListener('install',e=>{self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim());});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET') return;
  if(new URL(r.url).origin!==self.location.origin) return;
  e.respondWith(
    caches.match(r).then(hit=>{
      const net=fetch(r).then(res=>{
        try{const c=res.clone();caches.open(C).then(cc=>cc.put(r,c));}catch(_){}
        return res;
      }).catch(()=>hit);
      return hit||net;
    })
  );
});
