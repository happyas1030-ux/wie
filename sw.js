// 오프라인용: 처음 열 때 모든 파일을 저장해 두고, 이후엔 저장본으로 실행
const CACHE = "wie-cheat-0fc41b50fa";
const FILES = ["1mgm.sf2.b64.txt", "1mgm.txt", "WIE_LICENSE.txt", "assets/css/mm.24b84fdf.css", "assets/css/style.d0601078.css", "assets/font/neodgm.3a7207c2.ttf", "assets/img/favicon.png", "assets/js/307.3e8bb6cf.js", "assets/js/515.8131b27b.js", "assets/js/579.0c6d8724.js", "assets/js/615.696d65c6.js", "assets/js/760.2a302e5c.js", "assets/js/845.8ae11059.js", "assets/js/index.d10d57e5.js", "dabbe729ced764d56168.wasm", "icon.png", "index.html", "spessasynth_processor.min.js", "./"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => { if (e.request.method !== "GET") return; e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request))); });
