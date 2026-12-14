const CACHE_NAME = "plan-paes-v1";
const ASSETS = [
  "./",
  "./index.html",
  "./lectora.html",
  "./matematica-1.html",
  "./matematica-2.html",
  "./historia.html",
  "./ciencias.html",
  "./privacidad.html",
  "./paes-auth.js",
  "./paes-practica.js",
  "./banco-cl.js",
  "./banco-m1.js",
  "./banco-m2.js",
  "./banco-his.js",
  "./banco-cie.js",
  "./manifest.json"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(ASSETS);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.filter(function (k) { return k !== CACHE_NAME; })
          .map(function (k) { return caches.delete(k); })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(req).then(function (res) {
      if (res && res.ok) {
        var copy = res.clone();
        caches.open(CACHE_NAME).then(function (cache) {
          cache.put(req, copy);
        });
      }
      return res;
    }).catch(function () {
      return caches.match(req, { ignoreSearch: true }).then(function (cached) {
        return cached || caches.match("./index.html");
      });
    })
  );
});
