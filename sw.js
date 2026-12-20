const C='mystere-v3';
self.addEventListener('install',e=>{self.skipWaiting();});
self.addEventListener('activate',e=>{
  e.waitUntil(
    caches.keys()
      .then(ks=>Promise.all(ks.map(k=>k===C?null:caches.delete(k))))
      .then(()=>self.clients.claim())
  );
});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET') return;
  var u=new URL(r.url);
  if(u.origin!==self.location.origin) return;
  if(u.searchParams.has('ver')) return;
  if(r.mode==='navigate'){
    e.respondWith(
      fetch(r).then(res=>{
        try{const c=res.clone();caches.open(C).then(cc=>cc.put(r,c));}catch(_){}
        return res;
      }).catch(()=>caches.match(r)
        .then(h=>h||caches.match(self.registration.scope))
        .then(h=>h||new Response('',{status:503,statusText:'Hors ligne'})))
    );
    return;
  }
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
