const V = "todo-gluecksrad-0.2.0";
const FILES = ["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png", "icon-180.png", "fonts/lilita-one.woff2", "fonts/figtree.woff2"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
// Nur eigene alte Caches: alle Apps auf blkrk4000.github.io teilen sich denselben Speicher
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("todo-gluecksrad-") && k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then(r => {
      const c = r.clone();
      caches.open(V).then(ca => ca.put(e.request, c));
      return r;
    }).catch(() => caches.match(e.request))
  );
});
