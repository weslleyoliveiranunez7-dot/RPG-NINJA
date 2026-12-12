// rede primeiro; cache só para jogar offline
const C='rpgninja-2';
const BASE=['./','index.html','js/jogo.js','js/regras.js','js/combate.js','js/save.js','js/desenho.js','data/cenas/cap1.json','manifest.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(BASE)).then(()=>self.skipWaiting())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request)))});
