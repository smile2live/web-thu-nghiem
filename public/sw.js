const CACHE_NAME = "poraru-pwa-v15";

const PRECACHE_URLS = [
  "/",
  "/manifest.webmanifest",
  "/icon-192x192.png",
  "/icon-512x512.png",
  "/apple-touch-icon.png",
  "/icon.svg",
  "/favicon.ico",
  "/fonts/MarckScript-Cyrillic.woff2",
  "/fonts/MarckScript-Latin.woff2",
  "/images/propisi/01.svg",
  "/images/propisi/02.svg",
  "/images/propisi/03.svg",
  "/images/propisi/04.svg",
  "/images/propisi/05.svg",
  "/images/propisi/06.svg",
  "/images/propisi/07.svg",
  "/images/propisi/08.svg",
  "/images/propisi/09.svg",
  "/images/propisi/10.svg",
  "/images/propisi/11.svg",
  "/images/propisi/12.svg",
  "/images/propisi/13.svg",
  "/images/propisi/14.svg",
  "/images/propisi/15.svg",
  "/images/propisi/16.svg",
  "/images/propisi/17.svg",
  "/images/propisi/18.svg",
  "/images/propisi/19.svg",
  "/images/propisi/20.svg",
  "/images/propisi/21.svg",
  "/images/propisi/22.svg",
  "/images/propisi/23.svg",
  "/images/propisi/24.svg",
  "/images/propisi/25.svg",
  "/images/propisi/26.svg",
  "/images/propisi/27.svg",
  "/images/propisi/28.svg",
  "/images/propisi/29.svg",
  "/images/propisi/30.svg",
  "/images/propisi/31.svg",
  "/images/propisi/32.svg",
  "/images/propisi/33.svg",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) =>
        Promise.allSettled(
          PRECACHE_URLS.map((url) =>
            cache.add(new Request(url, { cache: "reload" }))
          )
        )
      )
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("message", (event) => {
  const data = event.data;
  if (!data || data.type !== "CACHE_URLS" || !Array.isArray(data.payload)) {
    return;
  }

  const sameOriginUrls = data.payload.filter((rawUrl) => {
    try {
      const parsed = new URL(rawUrl, self.location.origin);
      return parsed.origin === self.location.origin;
    } catch {
      return false;
    }
  });

  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(
        sameOriginUrls.map(async (url) => {
          const existing = await cache.match(url);
          if (!existing) {
            await cache.add(url);
          }
        })
      )
    )
  );
});

function isImmutableNextAsset(pathname) {
  return (
    pathname.startsWith("/_next/static/") &&
    /[.-][a-f0-9]{8,}\.(?:js|css)$/i.test(pathname)
  );
}

function isMediaOrManifestAsset(pathname) {
  return /\.(?:png|svg|ico|webp|woff2?|webmanifest)$/i.test(pathname);
}

async function networkFirstWithCache(request, fallbackUrl) {
  try {
    const response = await fetch(request);
    if (response && response.ok) {
      const copy = response.clone();
      const cache = await caches.open(CACHE_NAME);
      await cache.put(request, copy);
      if (fallbackUrl && new URL(request.url).pathname === fallbackUrl) {
        await cache.put(fallbackUrl, response.clone());
      }
    }
    return response;
  } catch {
    const cached = await caches.match(request);
    if (cached) return cached;
    if (fallbackUrl) {
      const fallback = await caches.match(fallbackUrl);
      if (fallback) return fallback;
    }
    return new Response("Offline", {
      status: 503,
      statusText: "Service Unavailable",
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }
}

async function cacheFirstWithNetwork(request) {
  const cached = await caches.match(request);
  if (cached) {
    return cached;
  }
  try {
    const response = await fetch(request);
    if (response && response.ok) {
      const copy = response.clone();
      const cache = await caches.open(CACHE_NAME);
      await cache.put(request, copy);
    }
    return response;
  } catch {
    return new Response("", { status: 504, statusText: "Gateway Timeout" });
  }
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") {
    return;
  }

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) {
    return;
  }

  // Page navigations: network-first, falling back to cached page or root shell
  if (request.mode === "navigate") {
    event.respondWith(networkFirstWithCache(request, "/"));
    return;
  }

  // Content-hashed Next.js static bundles & icons: cache-first
  if (isImmutableNextAsset(url.pathname) || isMediaOrManifestAsset(url.pathname)) {
    event.respondWith(cacheFirstWithNetwork(request));
    return;
  }

  // Unhashed assets (e.g., dev-mode /_next/static/css/app/layout.css) and RSC requests: network-first
  event.respondWith(networkFirstWithCache(request));
});
