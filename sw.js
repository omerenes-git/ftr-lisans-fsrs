// Otomatik üretildi — FTR Lisans PWA Service Worker (istek-üzerine görsel/not önbelleği)
const CACHE_PREFIX = "ftr-lisans-pwa-";
const CACHE_NAME = CACHE_PREFIX + "f2b2a4cb364e";
const CORE_ASSETS = ["./","./apple-touch-icon.png","./assets/content-B1hpHb1q.js","./assets/index-BfSlBuGa.js","./assets/index-DkiVsGUE.css","./assets/plus-jakarta-sans-latin-ext-wght-italic-DJWiFoht.woff2","./assets/plus-jakarta-sans-latin-ext-wght-normal-DmpS2jIq.woff2","./assets/plus-jakarta-sans-latin-wght-italic-DnD1KgkH.woff2","./assets/plus-jakarta-sans-latin-wght-normal-eXO_dkmS.woff2","./assets/vendor-hIViRDeH.js","./icon-192.png","./icon-512.png","./icon.svg","./index.html","./manifest.webmanifest"];
const ATLAS_ASSETS = ["./atlas/gray/gray207-clean.jpg","./atlas/gray/gray207.jpg","./atlas/klinik/603_Anatomy_of_Long_Bone.jpg","./atlas/klinik/Blausen_0801_SkeletalMuscle.png","./atlas/klinik/Illu_muscle_structure.jpg"];
const NOTE_ASSETS = ["./data/notes/01_Lokomotor_Anatomi_ve_Doku_Biyomekanigi.json"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting()),
  );
});

async function cacheList(urls, notify, msgType = "ATLAS_PROGRESS") {
  const cache = await caches.open(CACHE_NAME);
  let cached = 0;
  const total = urls.length;
  const sendProgress = async (done) => {
    if (!notify) return;
    const clients = await self.clients.matchAll({ type: "window" });
    for (const c of clients) c.postMessage({ type: msgType, cached, total, done });
  };
  const missing = [];
  for (const url of urls) {
    const hit = await cache.match(url, { ignoreSearch: true });
    if (hit) cached++;
    else missing.push(url);
  }
  await sendProgress(missing.length === 0);
  const CONCURRENCY = 4;
  for (let i = 0; i < missing.length; i += CONCURRENCY) {
    const batch = missing.slice(i, i + CONCURRENCY);
    await Promise.allSettled(batch.map(async (url) => {
      try {
        const res = await fetch(url);
        if (res.ok) { await cache.put(url, res); cached++; }
      } catch { /* çevrimdışı */ }
    }));
    await sendProgress(i + CONCURRENCY >= missing.length);
  }
  await sendProgress(true);
}

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith(CACHE_PREFIX) && k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "CACHE_ATLAS") {
    event.waitUntil(cacheList([...ATLAS_ASSETS, ...NOTE_ASSETS], true, "ATLAS_PROGRESS"));
  } else if (event.data && event.data.type === "CACHE_ASSETS" && Array.isArray(event.data.urls)) {
    event.waitUntil(cacheList(event.data.urls, true, "ASSETS_PROGRESS"));
  }
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.includes("/api/")) return;

  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put("./index.html", copy));
          }
          return res;
        })
        .catch(() => caches.match("./index.html").then((r) => r || caches.match("./"))),
    );
    return;
  }

  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, copy));
        }
        return res;
      });
    }),
  );
});
