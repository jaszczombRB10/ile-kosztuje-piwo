const CACHE_NAME = "poilepiwko-v198";

const STATIC_ASSETS = [
  "./",
  "./styles.css",
  "./moderation.js",
  "./app.js",
  "./config.js",
  "./manifest.json",
  "./vendor/leaflet/leaflet.css",
  "./vendor/leaflet/leaflet.js",
  "./vendor/leaflet/leaflet.markercluster.js",
  "./vendor/leaflet/MarkerCluster.css",
  "./vendor/leaflet/MarkerCluster.Default.css",
  "./vendor/supabase/supabase.min.js",
  "./icons/icon.svg",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/syrenka-hero.png"
];

// Install Event: Cache Core Shell safely without blocking on redirects and activate cleanly
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log("[SW] Pre-caching offline assets");
      return Promise.allSettled(
        STATIC_ASSETS.map((asset) =>
          fetch(asset, { cache: "no-cache" })
            .then((resp) => {
              if (resp && resp.status === 200 && !resp.redirected) {
                return cache.put(asset, resp);
              }
            })
            .catch(() => {})
        )
      );
    }).then(() => self.skipWaiting())
  );
});

// Activate Event: Clear Old Caches and claim clients cleanly inside waitUntil
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            console.log("[SW] Removing old cache:", key);
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch Event
self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);

  // Do not intercept sw.js, Supabase API calls, map tiles, serverless endpoints, or admin panel
  if (
    url.pathname.endsWith("/sw.js") ||
    url.origin.includes("supabase.co") ||
    url.origin.includes("cartocdn.com") ||
    url.pathname.startsWith("/rest/v1") ||
    url.pathname.startsWith("/api/") ||
    url.pathname.includes("admin")
  ) {
    return;
  }

  // 1. Navigation / HTML Document & Core App Code (CSS/JS): Network-First without reload loops
  const isNavigation =
    event.request.mode === "navigate" ||
    (event.request.method === "GET" &&
      event.request.headers.get("accept") &&
      event.request.headers.get("accept").includes("text/html"));

  const isCoreCodeAsset =
    event.request.method === "GET" &&
    !url.pathname.includes("/vendor/") &&
    (url.pathname.endsWith(".css") ||
      url.pathname.endsWith(".js") ||
      url.pathname.endsWith(".json"));

  if (isNavigation || isCoreCodeAsset) {
    event.respondWith(
      fetch(event.request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200 && !networkResponse.redirected) {
            const responseClone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, responseClone));
          }
          return networkResponse;
        })
        .catch(() => {
          return caches.match(event.request, { ignoreSearch: true }).then((cached) => {
            if (cached) return cached;
            return isNavigation ? caches.match("./", { ignoreSearch: true }) : undefined;
          });
        })
    );
    return;
  }

  // 2. Static Assets (Images, Vendor libs): Stale-While-Revalidate
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      const fetchPromise = fetch(event.request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200 && !networkResponse.redirected && event.request.method === "GET") {
            const responseClone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, responseClone);
            });
          }
          return networkResponse;
        })
        .catch(() => cachedResponse);

      return cachedResponse || fetchPromise;
    })
  );
});
