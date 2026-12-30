// Guarda só a casca da página (nenhum dado) para abrir rápido. A versão é carimbada pelo publicar.py.
const CACHE="ipe-20261230161817",CASCA=["./","manifest.webmanifest","icone-180.png","icone-192.png","icone-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CASCA.map(u=>new Request(u,{cache:"reload"})))));self.skipWaiting()});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("ipe-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
  const chave=e.request.mode==="navigate"?"./":e.request;
  e.respondWith(caches.open(CACHE).then(async c=>await c.match(chave)||fetch(e.request)));
});
// Sininho: aviso que chega com o aplicativo fechado. Só título e texto curto; o conteúdo é lido dentro do aplicativo.
self.addEventListener("push",e=>{let d={};try{d=e.data.json()}catch{}
  e.waitUntil(Promise.all([self.registration.showNotification(d.titulo||"Ipê do Praião",{body:d.texto||"Você tem um aviso novo.",icon:"icone-192.png",badge:"icone-192.png",tag:"ipe-"+(d.id||0),lang:"pt-BR"}),
    self.clients.matchAll({type:"window"}).then(cs=>cs.length||!self.navigator.setAppBadge?0:self.navigator.setAppBadge().catch(()=>{}))]))});
self.addEventListener("notificationclick",e=>{e.notification.close();
  e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(cs=>{const c=cs[0];if(c){c.postMessage("avisos");return c.focus()}return self.clients.openWindow("./#avisos")}))});
