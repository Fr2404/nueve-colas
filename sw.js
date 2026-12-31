// Guarda el juego en el dispositivo para jugar sin conexión.
// Si cambia cualquier archivo, cambia VERSION (o TRAJE si cambia nivel.txt) para que llegue la actualización.
const VERSION='bathrooms-9fc5a52a', TRAJE='bathrooms-traje-20d51165';
const FILES=["./", "manifest.webmanifest", "icono.png", "icono-192.png", "apple-touch-icon.png", "lib/three.module.min.js", "lib/peerjs.min.js", "lib/loaders/GLTFLoader.js", "lib/utils/SkeletonUtils.js", "lib/utils/BufferGeometryUtils.js", "lib/vt323.woff2", "lib/special-elite.woff2", "lib/reenie-beanie.woff2", "lib/archivo.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'no-cache'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('bathrooms-')&&n!==VERSION&&n!==TRAJE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  const suit=new URL(e.request.url).pathname.endsWith('/nivel.txt'), key=e.request.mode==='navigate'?'./':e.request;
  e.respondWith(caches.open(suit?TRAJE:VERSION).then(async c=>{
    const hit=await c.match(key,{ignoreSearch:true}); if(hit)return hit;
    const res=await fetch(e.request); if(suit&&res.ok)e.waitUntil(c.put('nivel.txt',res.clone())); return res;
  }));
});
