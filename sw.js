// Guarda só a casca da página (nenhum dado) para abrir rápido. A versão é carimbada pelo publicar.py.
const CACHE="ipe-20261229154109",CASCA=["./","manifest.webmanifest","icone-180.png","icone-192.png","icone-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CASCA.map(u=>new Request(u,{cache:"reload"})))));self.skipWaiting()});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("ipe-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
  const chave=e.request.mode==="navigate"?"./":e.request;
  e.respondWith(caches.open(CACHE).then(async c=>await c.match(chave)||fetch(e.request)));
});
