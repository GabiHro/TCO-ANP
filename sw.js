/* Păstrează aplicația în telefon, ca să meargă fără internet. Versiunea se schimbă la fiecare construire. */
const V = "concurs-anp-69fcba7c766d", LISTA = ["./", "index.html", "pct.html", "evid.html", "app.js", "psiho.js", "ui.css", "date/accente.js", "date/caiet.js", "date/comun.js", "date/estimare-proba.js", "date/evid/examen.js", "date/evid/grile.js", "date/evid/legi.js", "date/evid/post.js", "date/evid/sinteze.js", "date/evid/spete.js", "date/evid/stiai.js", "date/examen.js", "date/grile.js", "date/lectii.js", "date/legi.js", "date/pct/accente.js", "date/pct/caiet.js", "date/pct/examen.js", "date/pct/grile.js", "date/pct/lectii.js", "date/pct/legi.js", "date/pct/post.js", "date/pct/sinteze.js", "date/pct/spete.js", "date/pct/stiai.js", "date/post.js", "date/practic.js", "date/psiho-banca-frustrare.js", "date/psiho-banca-personalitate.js", "date/psiho-banca-situatii.js", "date/sinteze.js", "date/spete.js", "date/stiai.js", "date/subiecte-oficiale-text.js", "date/subiecte-oficiale.js", "icon-180.png", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "manifest.webmanifest"], FONTURI = "concurs-anp-fonturi";
self.addEventListener("install", e => e.waitUntil(caches.open(V).then(c => c.addAll(LISTA)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V && x !== FONTURI).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  if (u.origin === location.origin) {
    e.respondWith(caches.open(V).then(c => c.match(e.request, {ignoreSearch: true}).then(r => r || fetch(e.request).catch(() => c.match("index.html")))));
  } else if (/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) {
    e.respondWith(caches.open(FONTURI).then(c => c.match(e.request).then(r => {
      const net = fetch(e.request).then(x => { c.put(e.request, x.clone()); return x; }).catch(() => r);
      return r || net;
    })));
  }
});
