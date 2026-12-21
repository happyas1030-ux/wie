// 오프라인용: 처음 열 때 모든 파일을 저장해 두고, 이후엔 저장본으로 실행
const CACHE = "wie-cheat-37a05f2803";
const FILES = ["1d5ff789dd788319d43d.wasm", "WIE_LICENSE.txt", "assets/css/mm.0ea3b833.css", "assets/css/style.d0601078.css", "assets/img/favicon.png", "assets/js/579.330ccca6.js", "assets/js/581.0bce1534.js", "assets/js/845.8ae11059.js", "assets/js/index.984c6ea7.js", "assets/js/index1.86edcc1e.js", "icon.png", "index.html", "spessasynth_processor.min.js", "./"];
const tell = m => self.clients.matchAll({ includeUncontrolled: true }).then(cs => cs.forEach(c => c.postMessage(m)));
self.addEventListener("install", e => { e.waitUntil((async () => {
  const c = await caches.open(CACHE); let done = 0;
  for (const f of FILES) {
    try {
      if (!(await c.match(f))) { const r = await fetch(new Request(f, { cache: "reload" })); if (!r.ok) throw new Error("HTTP " + r.status); await c.put(f, r); }
    } catch (err) { tell({ t: "sw-err", f, msg: String(err && (err.name + ": " + err.message) || err) }); throw err; }
    done++; tell({ t: "sw-prog", done, total: FILES.length });
  }
  await self.skipWaiting();
})()); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => { if (e.request.method !== "GET") return; e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request))); });
