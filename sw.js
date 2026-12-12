/* Service worker — Jom Kenal Buah!
   Naikkan VERSI setiap kali fail modul dikemas kini supaya murid menerima versi baharu. */
const VERSI = "jkb-app-v1";
const FAIL_TERAS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSI).then(c => c.addAll(FAIL_TERAS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  // Padam cache aplikasi versi lama. Cache audio ElevenLabs (jkb-tts-*) dikekalkan.
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith("jkb-app-") && k !== VERSI).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;   // API ElevenLabs terus ke rangkaian

  // Halaman: rangkaian dahulu (dapat versi terkini), cache jika luar talian
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req).then(res => { const s = res.clone(); caches.open(VERSI).then(c => c.put("./index.html", s)); return res; })
                .catch(() => caches.match("./index.html"))
    );
    return;
  }
  // Fail lain: cache dahulu, kemudian rangkaian
  e.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok) { const s = res.clone(); caches.open(VERSI).then(c => c.put(req, s)); }
      return res;
    }))
  );
});
