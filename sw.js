// 오프라인용: 처음 열 때 모든 파일을 저장해 두고, 이후엔 저장본으로 실행
const CACHE = "wie-cheat-72f7522964";
const FILES = ["1mgm.sf2.b64.txt", "1mgm.txt", "WIE_LICENSE.txt", "assets/css/mm.1ae24e0e.css", "assets/css/style.d0601078.css", "assets/font/neodgm.3a7207c2.ttf", "assets/img/favicon.png", "assets/js/307.dbc01f95.js", "assets/js/515.edbd020d.js", "assets/js/579.d7e188fc.js", "assets/js/615.f9012830.js", "assets/js/760.0322ff9f.js", "assets/js/845.8ae11059.js", "assets/js/index.517c132d.js", "assets/js/index1.e49f4649.js", "fa81d890bf28b215c080.wasm", "icon.png", "index.html", "spessasynth_processor.min.js", "./"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => { if (e.request.method !== "GET") return; e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request))); });
