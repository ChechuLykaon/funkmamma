/* FunkMamma · Tu diario urbano — caché offline básica.
   Al publicar artículos nuevos, sube el número de versión (funkmamma-v3, v4…)
   para que los móviles instalados reciban la actualización. */
var CACHE = "funkmamma-v2";
var ARCHIVOS = [
  "./",
  "./index.html",
  "./articulos.js",
  "./manifest.webmanifest",
  "./assets/LOGO-A_FKM0418.png",
  "./assets/LOGO-B_FKM0418.png",
];

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) { return c.addAll(ARCHIVOS); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (claves) {
      return Promise.all(claves.map(function (k) {
        return k === CACHE ? null : caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then(function (res) {
      var copia = res.clone();
      caches.open(CACHE).then(function (c) { c.put(e.request, copia); });
      return res;
    }).catch(function () {
      return caches.match(e.request).then(function (cacheado) {
        return cacheado || caches.match("./index.html");
      });
    })
  );
});
