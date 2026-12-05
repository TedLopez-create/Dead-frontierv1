const CACHE_NAME = "df-companion-pro-v1";
const ARCHIVOS_A_CACHEAR = [
  "./index.html",
  "./data.js",
  "./app.js",
  "./manifest.webmanifest"
];

self.addEventListener("install", (evento) => {
  evento.waitUntil(
    caches.open(CACHE_NAME)
    .then((cache) => {
      return cache.addAll(ARCHIVOS_A_CACHEAR);
    })
  );
});

self.addEventListener("activate", (evento) => {
  evento.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (evento) => {
  evento.respondWith(
    caches.match(evento.request)
    .then((respuestaCache) => {
      return respuestaCache || fetch(evento.request);
    })
  );
});
