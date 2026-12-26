/* 터치라인 오프라인 실행 도우미
   한 번 열어 본 파일을 폰에 보관해 두고, 인터넷이 없으면 보관한 파일로 게임을 엽니다.
   인터넷이 있으면 항상 새 파일을 먼저 받아서 업데이트가 자동으로 적용됩니다. */
const VERSION = "touchline-202612260548";                                   // 파일을 고칠 때마다 이 값이 바뀌면 예전 보관분을 지운다
const FILES = ["./", "index.html", "data.js", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith("touchline-") && n !== VERSION).map(n => caches.delete(n)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const mine = new URL(e.request.url).origin === location.origin;
  const keep = r => { if (r && (r.ok || r.type === "opaque")) { const c = r.clone(); caches.open(VERSION).then(x => x.put(e.request, c)); } return r; };
  if (mine) e.respondWith(Promise.race([fetch(e.request).then(keep), new Promise((_, no) => setTimeout(no, 4000))]).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match("index.html"))));       // 게임 파일: 새 파일 우선, 4초 안에 안 오면 보관분
  else e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(keep)));                                                                                                                                          // 글꼴: 보관분 우선
});
