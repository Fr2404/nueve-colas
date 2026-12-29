// Guarda el juego entero en el dispositivo para jugar sin conexión.
// Al cambiar cualquier archivo del juego, cambia también VERSION para que todo el mundo reciba la actualización.
const VERSION='nuevecolas-add1d451';
const FILES=["./", "manifest.webmanifest", "logo.png", "marca.png", "potta.woff2", "zen500.woff2", "zen700.woff2", "potta-ja.woff2", "zen500-ja.woff2", "zen700-ja.woff2", "icono-192.png", "icono-512.png", "apple-touch-icon.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('nuevecolas-')&&n!==VERSION).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  const key=e.request.mode==='navigate'?'./':e.request;
  e.respondWith(caches.open(VERSION).then(c=>c.match(key,{ignoreSearch:true})).then(hit=>hit||fetch(e.request)));
});
