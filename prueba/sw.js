/* Opos.Tributos · app instalable. Siempre intenta la versión nueva de internet; sin conexión, usa la última guardada. */
const C="opostributos-prueba-v1";
self.addEventListener("install",e=>{self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==C)await caches.delete(k);await self.clients.claim()})())});
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
  e.respondWith((async()=>{try{const n=await fetch(r,{cache:"no-cache"});if(n.ok){const c=await caches.open(C);c.put(r,n.clone())}return n}catch(_){const m=await caches.match(r,{ignoreSearch:r.mode==="navigate"});if(m)return m;throw _}})());
});
