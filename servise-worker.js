const CACHE = "zvezdochki-v1";
const FILES = [
    "/index.html",
    "/game.js",
    "/hero.png",
    "/star.png",
    "/background.png",
    "/style.css",
    "/manifest.json",
    "/icon-512.png",
    "/ofont.ru_Slimamif.ttf"
];

self.addEventListener("install", (e) => {
    e.waitUntil(
        caches.open(CACHE).then((cache) => cache.addAll(FILES))
    );
});

self.addEventListener("fetch", (e) => {
    e.respondWith(
        caches.match(e.request).then((resp) => resp || fetch(e.request))
    );
});