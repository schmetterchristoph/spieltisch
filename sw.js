// Spieltisch: Offline-Cache. Die App kommt immer frisch aus dem Internet (ohne Browser-Zwischenspeicher), ohne Internet aus dem Cache.
const C='spieltisch-v14',FILES=['./Spieltisch.html','./zeit/zeit.js?v=1','./manifest.json','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./flipper/flipper3d.js?v=3','./roulette/roulette3d.js?v=3','./automat/automat3d.js?v=2','./purzelwelt/purzelwelt.js?v=2','./nitro/nitro.js?v=1','./flug/flug.js?v=1'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(u.origin!==location.origin||e.request.method!=='GET')return;
 const page=e.request.mode==='navigate';
 e.respondWith(fetch(page?u.origin+u.pathname:e.request,{cache:'no-cache'}).then(r=>{const k=page?(u.pathname.endsWith('Spieltisch.html')?'./Spieltisch.html':null):e.request;if(r.ok&&k){const cp=r.clone();caches.open(C).then(c=>c.put(k,cp))}return r})
  .catch(()=>caches.match(page?'./Spieltisch.html':e.request,{ignoreSearch:true})))});
