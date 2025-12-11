
const CACHE_NAME = 'iching-instant-v1';

// Install: Activate immediately to start controlling the page
self.addEventListener('install', (event) => {
  self.skipWaiting();
});

// Activate: Claim clients so the PWA works on the very first load
self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim());
});

// Fetch: Network First, Fallback to Cache
// This strategy is best for content that might change but needs to work offline.
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // 1. Ignore API calls (Gemini AI) - these must always be online
  //    and we don't want to cache stale AI responses.
  if (url.pathname.includes('generativelanguage')) {
    return;
  }

  // 2. Ignore non-GET requests (like POST)
  if (event.request.method !== 'GET') {
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        // If we got a valid response from the network, clone it and cache it
        if (!response || response.status !== 200 || response.type !== 'basic') {
          return response;
        }

        const responseClone = response.clone();
        caches.open(CACHE_NAME).then((cache) => {
          cache.put(event.request, responseClone);
        });

        return response;
      })
      .catch(() => {
        // Network failed (offline), try to serve from cache
        return caches.match(event.request);
      })
  );
});
