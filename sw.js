/* ’t Plannerke — service worker
   Strategie:
   - App-schil (HTML, manifest, iconen) wordt bij installatie gecachet → app werkt offline.
   - Zelfde-domein-verzoeken: cache eerst, netwerk als reserve (en cache verversen op de achtergrond).
   - Lettertypes (Google Fonts): opportunistisch cachen; zonder netwerk vallen ze terug op systeemfonts.
   - Bij een nieuwe versie: verhoog VERSIE hieronder; oude caches worden dan opgeruimd. */

const VERSIE = "plannerke-v1";
const SCHIL = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png"
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(VERSIE).then((c) => c.addAll(SCHIL)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((sleutels) => Promise.all(sleutels.filter((k) => k !== VERSIE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Navigaties: cache-eerst met netwerk-reserve, altijd terugvallen op index.html
  if (req.mode === "navigate") {
    e.respondWith(
      caches.match("./index.html").then((hit) =>
        hit || fetch(req).catch(() => caches.match("./index.html"))
      )
    );
    return;
  }

  // Eigen bestanden en lettertypes: cache-eerst, anders netwerk (en dan cachen)
  const cachebaar = url.origin === self.location.origin ||
                    url.hostname.endsWith("fonts.googleapis.com") ||
                    url.hostname.endsWith("fonts.gstatic.com");
  if (!cachebaar) return; // externe links (bronnen, kaart) gewoon naar het netwerk

  e.respondWith(
    caches.match(req).then((hit) => {
      if (hit) return hit;
      return fetch(req)
        .then((antw) => {
          if (antw && antw.status === 200) {
            const kopie = antw.clone();
            caches.open(VERSIE).then((c) => c.put(req, kopie));
          }
          return antw;
        })
        .catch(() => hit); // geen netwerk en geen cache: laat de browser het netjes melden
    })
  );
});
