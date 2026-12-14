// Fa funzionare il gioco anche senza rete, dopo la prima apertura.
const CACHE = 'giochi-franci-v4';
const FILES = ["./", "index.html", "frutta.html", "mostro.html", "manifest.webmanifest", "assets/apple.png", "assets/apple_a.png", "assets/apple_b.png", "assets/background.jpg", "assets/banana.png", "assets/banana_a.png", "assets/banana_b.png", "assets/bomb.png", "assets/explosion.png", "assets/heart.png", "assets/icon-192.png", "assets/icon-512.png", "assets/icon-apple.png", "assets/icon-maskable.png", "assets/kiwi.png", "assets/kiwi_a.png", "assets/kiwi_b.png", "assets/mascotte.png", "assets/orange.png", "assets/orange_a.png", "assets/orange_b.png", "assets/pause.png", "assets/peach.png", "assets/peach_a.png", "assets/peach_b.png", "assets/pineapple.png", "assets/pineapple_a.png", "assets/pineapple_b.png", "assets/splash_green.png", "assets/splash_orange.png", "assets/splash_red.png", "assets/splash_yellow.png", "assets/star.png", "assets/strawberry.png", "assets/strawberry_a.png", "assets/strawberry_b.png", "assets/watermelon.png", "assets/watermelon_a.png", "assets/watermelon_b.png", "assets/home/mostro.jpg", "assets/home/sfondo.jpg", "assets/mostro/biscotto.png", "assets/mostro/broccolo.png", "assets/mostro/calzino.png", "assets/mostro/carota.png", "assets/mostro/ciambella.png", "assets/mostro/cucina.jpg", "assets/mostro/formaggio.png", "assets/mostro/gelato.png", "assets/mostro/mostro_bleah.png", "assets/mostro/mostro_bocca.png", "assets/mostro/mostro_felice.png", "assets/mostro/mostro_sorriso.png", "assets/mostro/panino.png", "assets/mostro/pizza.png", "assets/mostro/uovo.png"];

// All'installazione scarica subito tutti i file, così basta una sola apertura con la rete
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(c => Promise.all(FILES.map(f => c.add(f).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  event.respondWith(
    fetch(req)
      .then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }).then(hit => hit || Response.error()))
  );
});
