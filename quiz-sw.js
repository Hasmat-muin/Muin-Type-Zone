/* কুইজ প্ল্যাটফর্ম — অফলাইনে পেজ খোলার জন্য সার্ভিস ওয়ার্কার।
   কুইজের তালিকা index.html নিজেই localStorage-এ ক্যাশ করে; এই ফাইল শুধু পেজটি অফলাইনে লোড করায়। */
var CACHE = 'qp-shell-v1';

self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });

self.addEventListener('fetch', function (e) {
  var req = e.request, u = new URL(req.url);
  // শুধু নিজের সাইটের GET রিকোয়েস্ট; Firebase/Google API সরাসরি নেটওয়ার্কে যাবে
  if (req.method !== 'GET' || u.origin !== self.location.origin) return;
  e.respondWith(
    fetch(req).then(function (res) {
      var copy = res.clone();
      caches.open(CACHE).then(function (c) { c.put(req, copy); });
      return res;
    }).catch(function () {
      return caches.match(req, { ignoreSearch: true }).then(function (m) {
        return m || caches.match('./', { ignoreSearch: true });
      });
    })
  );
});
