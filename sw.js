/* Service worker de cierre de la dirección interina de FunkMamma.
   La app vive en https://funkmamma.github.io/ : este SW limpia solo las
   cachés funkmamma-* de esta dirección, se desregistra y recarga las
   pestañas abiertas para que la redirección de index.html actúe. */
self.addEventListener("install", function (e) {
  self.skipWaiting();
});
self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (claves) {
      return Promise.all(claves.map(function (k) {
        return k.indexOf("funkmamma-") === 0 ? caches.delete(k) : null;
      }));
    }).then(function () {
      return self.registration.unregister();
    }).then(function () {
      return self.clients.matchAll({ type: "window" });
    }).then(function (clientes) {
      clientes.forEach(function (c) { c.navigate(c.url); });
    })
  );
});
