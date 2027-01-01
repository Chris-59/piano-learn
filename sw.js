// Hors ligne : le réseau d'abord pour rester à jour, la copie locale en secours.
// Sons et polices ne changent pas : copie locale d'abord.
const CACHE = "piano-learn-5";
const SHELL = ["./", "index.html", "style.css?v=5", "manifest.webmanifest", "icons/icon.svg", ...["fingering", "songs", "lessons", "transcribe", "midi", "chords", "audio", "staff", "player", "edit", "app"].map((f) => f + ".js?v=5"), ...["figtree", "old-standard", "old-standard-bold", "bravura"].map((f) => "fonts/" + f + ".woff2")];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith("piano-learn-") && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  const save = (r) => { if (r.ok && r.status === 200) { const c = r.clone(); caches.open(CACHE).then((k) => k.put(e.request, c)); } return r; };
  if (/\/(samples|fonts|ia)\//.test(u.pathname)) e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request).then(save)));
  else e.respondWith(fetch(e.request).then(save).catch(() => caches.match(e.request).then((r) => r || caches.match("index.html"))));
});
