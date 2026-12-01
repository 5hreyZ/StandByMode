var CACHE_NAME = 'standby-v1796111290';

self.addEventListener('install', function (e) {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(['./', './index.html', './images/manifest.json']).then(function () {
        return fetch('./images/manifest.json')
          .then(function (res) { return res.ok ? res.json() : []; })
          .then(function (list) {
            if (!Array.isArray(list) || !list.length) return;
            var urls = list.map(function (name) {
              return './images/' + encodeURIComponent(name);
            });
            return cache.addAll(urls);
          })
          .catch(function () {});
      });
    })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.map(function (key) {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', function (e) {
  e.respondWith(
    caches.match(e.request).then(function (response) {
      return response || fetch(e.request).then(function (netRes) {
        if (netRes && netRes.status === 200 && e.request.method === 'GET') {
          var copy = netRes.clone();
          caches.open(CACHE_NAME).then(function (cache) {
            cache.put(e.request, copy);
          });
        }
        return netRes;
      }).catch(function () {
        return caches.match('./index.html');
      });
    })
  );
});
