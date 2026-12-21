// Network first, falling back to the cached copy when there is no signal.
const C='whereabouts-v1';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json']))));
self.addEventListener('fetch',e=>e.respondWith(
  fetch(e.request).then(r=>{if(r.ok&&e.request.method==='GET'){const copy=r.clone();caches.open(C).then(c=>c.put(e.request,copy))}return r})
  .catch(()=>caches.match(e.request))));
