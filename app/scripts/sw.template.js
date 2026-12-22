// Cache hors connexion de Mathal (version web installée sur l'écran d'accueil).
// Généré à la compilation par vite.config.ts (version et liste des fichiers).
//
// Tous les fichiers de l'app sont mis en cache dès la première ouverture, puis servis
// depuis le cache même si le site ne répond plus (hors ligne, ou site retiré).
// Une nouvelle version publiée s'installe en arrière-plan et sert à l'ouverture suivante.
const CACHE = 'mathal-__VERSION__';
const PRECACHE = __PRECACHE__;

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('mathal-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  const key = req.mode === 'navigate' ? './index.html' : req;
  e.respondWith(
    caches.open(CACHE).then((c) => c.match(key, { ignoreSearch: true, ignoreVary: true }).then((hit) => hit || fetch(req))),
  );
});
