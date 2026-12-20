// 오프라인용: 처음 열 때 모든 파일을 저장해 두고, 이후엔 저장본으로 실행
const CACHE = "wie-cheat-ff2a699478";
const FILES = ["./", "1mgm.sf2.b64.txt", "1mgm.txt", "60137240d2c1d7987f0e.wasm", "WIE_LICENSE.txt", "assets/css/mm.c5400bc1.css", "assets/css/style.d0601078.css", "assets/font/neodgm.3a7207c2.ttf", "assets/img/favicon.png", "assets/js/307.3e8bb6cf.js", "assets/js/515.0f9411d7.js", "assets/js/579.c01a5a19.js", "assets/js/615.0230c01d.js", "assets/js/760.2a302e5c.js", "assets/js/845.8ae11059.js", "assets/js/index.3ae6b727.js", "icon.png", "index.html", "spessasynth_processor.min.js"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request)));
});
