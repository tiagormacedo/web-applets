// ============================================================================
// Service Worker
// ----------------------------------------------------------------------------
// This file must live in the project root, next to index.html: a service
// worker's default scope is the directory its own file is served from, so a
// root placement gives it control over every page on the site.
// This file must be served over HTTPS (or localhost) and called by an HTML
// page with `navigator.serviceWorker.register('./sw.js')`.
// ==========================================================================


// Release tag for this deploy. Changing it is what triggers the update flow.
// So: change it on every version change.
const VERSION = 'v1';

// Cache name derived from the version, which helps cleanup cache: activate
// deletes anything not matching this string.
const CACHE = `todo-list-pwa-${VERSION}`;

// The app shell: the minimum set of URLs needed to render the app offline.
const PRECACHE = [
  './index.html',
  './manifest.webmanifest',
  './assets/script.js',
  './assets/style.css',
  './assets/vue.global.prod.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png'
];

// This function runs once per version. It "installs" or "updates" the local
// offline app in the background by loading the whole app shell into a
// version-named cache, so the app can cold-boot with no network connectivity.
self.addEventListener('install', (event) => {
  // waitUntil makes sure this process completes without being interupted by
  // skipWaiting.
  event.waitUntil(
    // Create this version's cache.
    caches.open(CACHE)
      // Add every URL in the app shell.
      .then((cache) => cache.addAll(PRECACHE))
      // Log success.
      .then(() => console.info(`[SW] shell precached into ${CACHE}`))
      // And log errors.
      .catch((err) => {
        console.error('[SW] precache failed — install aborted:', err);
        throw err;
      })
  );
});

// This function activates a new version by deleting every cache belonging to
// an older version.
self.addEventListener('activate', (event) => {
  // waitUntil makes sure this process completes without being interupted by
  // skipWaiting.
  event.waitUntil(
    // List the cached keys that exists in this origin.
    caches.keys()
      // Delete every cache belonging to an older version of the app.
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
      )
      // Take control of the pages: first time or when user skips waiting.
      .then(() => self.clients.claim())
  );
});

// This function updates the app when the page sends a 'SKIP_WAITING' message.
self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});

// This function dirrects which requests are deal by the offline app and which
// are dealt with by the online app.
self.addEventListener('fetch', (event) => {
  const { request } = event;
  // If the request method isn't GET, do nothing.
  if (request.method !== 'GET') return;
  // If the request is for media (audio, video, pdf, ...), do nothing.
  if (request.headers.has('range')) return;
  // If the request origin is different (cross-origin), do nothing too.
  if (new URL(request.url).origin !== self.location.origin) return;

  // If the request comes from the address bar, links, reloads, ..., reach for
  // the network and check if its response is ok. If it is, update the cache
  // and searve the fresh page; otherwise, use the already cached page.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const url = new URL(request.url);
          if (response.ok &&
              (url.pathname.endsWith('/') || url.pathname.endsWith('/index.html'))) {
            const copy = response.clone();
            event.waitUntil(
              caches.open(CACHE).then((cache) => cache.put('./index.html', copy))
            );
          }
          return response;
        })
        .catch(() => caches.match('./index.html', { cacheName: CACHE }))
    );
    return;
  }

  // For every other same-origin GET request, reach for the cache. If the
  // content is cached, serve it. Otherwise, reach for the network and check
  // if the response is ok. If it is, cache it and serve the fresh page;
  // otherwise, throw a 'Service Unavailable' message.
  event.respondWith(
    caches.open(CACHE).then((cache) =>
      cache.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request)
          .then((response) => {
            if (response.ok) {
              const copy = response.clone();
              event.waitUntil(cache.put(request, copy));
            }
            return response;
          })
          .catch(() => new Response('Service offline', {
            status: 503,
            statusText: 'Service Unavailable',
            headers: { 'Content-Type': 'text/plain' }
          }));
      })
    )
  );
});
