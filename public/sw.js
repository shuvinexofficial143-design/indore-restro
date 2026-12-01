const CACHE="royal-offline-v2",OFFLINE="/offline.html";
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(c=>c.add(OFFLINE))));
self.addEventListener("message",event=>{if(event.data==="ACTIVATE_UPDATE")event.waitUntil(self.skipWaiting());});
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("royal-offline-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{const r=event.request;if(r.method!=="GET"||r.mode!=="navigate")return;const u=new URL(r.url);if(u.origin!==self.location.origin)return;event.respondWith(fetch(r).catch(()=>caches.match(OFFLINE).then(response=>response||Response.error())));});
