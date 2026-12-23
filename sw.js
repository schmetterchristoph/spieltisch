// Spieltisch: Offline-Cache. Die App-Datei kommt frisch vom lokalen Server, wenn er läuft, sonst aus dem Cache.
const C='spieltisch-v3',FILES=['./Spieltisch.html','./manifest.json','./icon-192.png','./icon-512.png','./icon-maskable-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(u.origin!==location.origin||e.request.method!=='GET')return;
 const page=e.request.mode==='navigate';
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=page?'./Spieltisch.html':e.request;const cp=r.clone();caches.open(C).then(c=>c.put(k,cp))}return r})
  .catch(()=>caches.match(page?'./Spieltisch.html':e.request,{ignoreSearch:true})))});
