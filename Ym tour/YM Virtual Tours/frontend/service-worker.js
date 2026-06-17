/**
 * Service Worker for PWA
 * YM College Virtual Tour
 */

const CACHE_NAME = 'ym-tour-v1';
const urlsToCache = [
  '/frontend/',
  '/frontend/index.html',
  '/frontend/about.html',
  '/frontend/blogs.html',
  '/frontend/virtual-tour.html',
  '/frontend/auth.html',
  '/frontend/student-login.html',
  '/frontend/student-dashboard-new.html',
  '/frontend/student-progress.html',
  '/frontend/css/style.css',
  '/frontend/css/responsive-system.css',
  '/frontend/css/progress-badges.css',
  '/frontend/css/blog-reactions.css',
  '/frontend/css/smart-search.css',
  '/frontend/js/progress-tracker.js',
  '/frontend/js/blog-reactions.js',
  '/frontend/js/smart-search.js',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css'
];

// Install event
self.addEventListener('install', (event) => {
  console.log('[Service Worker] Installing...');
  
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('[Service Worker] Caching app shell');
        return cache.addAll(urlsToCache);
      })
      .catch((error) => {
        console.error('[Service Worker] Cache failed:', error);
      })
  );
  
  self.skipWaiting();
});

// Activate event
self.addEventListener('activate', (event) => {
  console.log('[Service Worker] Activating...');
  
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('[Service Worker] Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  
  return self.clients.claim();
});

// Fetch event - Network First, then Cache
self.addEventListener('fetch', (event) => {
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        // Clone the response
        const responseClone = response.clone();
        
        // Cache the fetched response
        caches.open(CACHE_NAME).then((cache) => {
          cache.put(event.request, responseClone);
        });
        
        return response;
      })
      .catch(() => {
        // If network fails, try cache
        return caches.match(event.request).then((response) => {
          if (response) {
            return response;
          }
          
          // If not in cache, return offline page
          if (event.request.destination === 'document') {
            return caches.match('/frontend/offline.html');
          }
        });
      })
  );
});

// Background sync
self.addEventListener('sync', (event) => {
  console.log('[Service Worker] Background sync:', event.tag);
  
  if (event.tag === 'sync-data') {
    event.waitUntil(syncData());
  }
});

// Push notification
self.addEventListener('push', (event) => {
  console.log('[Service Worker] Push received');
  
  const options = {
    body: event.data ? event.data.text() : 'New notification from YM College',
    icon: '/frontend/images/icon-192x192.png',
    badge: '/frontend/images/badge-72x72.png',
    vibrate: [200, 100, 200],
    data: {
      dateOfArrival: Date.now(),
      primaryKey: 1
    },
    actions: [
      {
        action: 'explore',
        title: 'View',
        icon: '/frontend/images/checkmark.png'
      },
      {
        action: 'close',
        title: 'Close',
        icon: '/frontend/images/xmark.png'
      }
    ]
  };
  
  event.waitUntil(
    self.registration.showNotification('YM College Virtual Tour', options)
  );
});

// Notification click
self.addEventListener('notificationclick', (event) => {
  console.log('[Service Worker] Notification click:', event.action);
  
  event.notification.close();
  
  if (event.action === 'explore') {
    event.waitUntil(
      clients.openWindow('/frontend/virtual-tour.html')
    );
  }
});

// Sync data function
async function syncData() {
  try {
    // Sync progress data
    const progressData = await getLocalData('tour_progress');
    if (progressData) {
      await fetch('/backend/sync_progress.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(progressData)
      });
    }
    
    // Sync reactions
    const reactionsData = await getLocalData('blog_reactions');
    if (reactionsData) {
      await fetch('/backend/sync_reactions.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(reactionsData)
      });
    }
    
    console.log('[Service Worker] Data synced successfully');
  } catch (error) {
    console.error('[Service Worker] Sync failed:', error);
  }
}

// Get local data
function getLocalData(key) {
  return new Promise((resolve) => {
    // This is a placeholder - actual implementation would use IndexedDB
    resolve(null);
  });
}
