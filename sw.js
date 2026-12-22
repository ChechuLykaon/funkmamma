var CACHE="funkmamma-v160";
self.addEventListener("install",function(e){self.skipWaiting();});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x.indexOf("funkmamma-")===0&&x!==CACHE;}).map(function(x){return caches.delete(x);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener("fetch",function(e){
 if(e.request.method!=="GET")return;
 e.respondWith(fetch(e.request).then(function(r){
  /* Red primero; lo que carga bien y es de la propia app queda en caché
     para poder abrirla sin conexión. sw.js nunca se cachea. */
  try{
   var u=new URL(e.request.url);
   if(r&&r.ok&&u.origin===self.location.origin&&u.pathname.indexOf("sw.js")===-1){
    var copia=r.clone();
    caches.open(CACHE).then(function(c){c.put(e.request,copia);}).catch(function(){});
   }
  }catch(err){}
  return r;
 }).catch(function(){
  return caches.match(e.request).then(function(m){
   if(m)return m;
   if(e.request.mode==="navigate")return caches.match("./").then(function(m2){return m2||caches.match("index.html");});
   return m;
  });
 }));
});
