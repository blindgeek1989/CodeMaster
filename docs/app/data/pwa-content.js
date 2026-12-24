'use strict';

const pwaModule = {
  id: 'pwa',
  title: 'Progressive Web Apps (PWA)',
  description: 'Progressive Web Apps use modern web technologies to deliver app-like experiences — offline support, home screen installation, push notifications, and fast loading on any device. They work like websites but feel like native apps.',
  objectives: [
    'Understand what a PWA is and how it differs from traditional websites and native apps',
    'Create a web app manifest that defines how the app appears when installed',
    'Write a service worker that intercepts network requests and caches assets',
    'Implement caching strategies including cache-first and network-first patterns',
    'Add push notifications and background sync using the Push and Sync APIs',
    'Enable home screen installation using the beforeinstallprompt event',
    'Audit a PWA with Lighthouse and understand what each criterion means',
  ],
  goals: [
    'Create a manifest.json file with the required fields and link it to your HTML',
    'Register a service worker from your main JavaScript file',
    'Cache a list of files during the service worker install event',
    'Return a cached response when the user is offline using a fetch event handler',
    'Request notification permission and display a simple notification',
    'Trigger the browser install prompt from a custom button in the UI',
    'Score 100 on the Lighthouse PWA audit for a simple app',
    'List the differences between standalone display mode and fullscreen display mode',
  ],
  lessons: [
    {
      id: 'pwa-1',
      title: 'Lesson 1: What Is a PWA?',
      content: `A Progressive Web App (PWA) is a website that uses modern browser APIs to behave like a native mobile or desktop app. Users can install it to their home screen, use it offline, receive push notifications, and experience fast load times — all without visiting an app store.

THE THREE PILLARS OF A PWA
  Reliable    — loads instantly, even on slow networks or offline
  Fast        — responds quickly to interactions; no jank
  Engaging    — feels like a native app with home screen icon, full-screen mode, and notifications

The word "progressive" means the app works for everyone on a basic level and progressively enhances for browsers and devices that support advanced features.

WHAT MAKES A WEBSITE A PWA?
Three technical requirements:
  1. Served over HTTPS (or localhost for development)
  2. Has a web app manifest (a JSON file describing the app)
  3. Has a registered service worker (a JavaScript file that runs in the background)

REAL-WORLD EXAMPLES
  Twitter Lite   — 70% reduction in data usage, 65% more pages per session
  Starbucks      — works offline for browsing the menu and building orders
  Pinterest      — 60% increase in core engagements after PWA launch
  Uber           — 50 KB core app that loads in 3 seconds on 2G

PWA VS NATIVE APP VS WEBSITE
  Website              — no install, no offline, no push notifications
  Native App           — full access to device APIs, requires app store distribution, expensive to build for each platform
  PWA                  — installable, offline-capable, push notifications, one codebase for all platforms, no app store required

LIGHTHOUSE PWA AUDIT
Lighthouse is built into Chrome DevTools (F12 → Lighthouse tab). It audits your app for performance, accessibility, SEO, and PWA compliance. A fully compliant PWA scores 100 on the PWA category. Key checks include HTTPS, a valid manifest, a registered service worker, and an offline fallback.

BROWSER SUPPORT
All major browsers (Chrome, Edge, Firefox, Safari) support the core PWA features. Safari on iOS has historically lagged on features like push notifications, but support has improved significantly since iOS 16.4.`,
      quiz: [
        {
          question: 'Which three technical requirements must a website meet to be considered a PWA?',
          options: [
            'TypeScript, React, and a backend API',
            'HTTPS, a web app manifest, and a registered service worker',
            'A mobile-responsive layout, an app store listing, and offline mode',
            'WebAssembly, IndexedDB, and a WebSocket connection',
          ],
          answer: 1,
        },
        {
          question: 'What tool in Chrome DevTools audits whether a site meets PWA criteria?',
          options: [
            'The Network tab',
            'The Application tab',
            'Lighthouse',
            'The Performance profiler',
          ],
          answer: 2,
        },
        {
          question: 'What does "progressive" mean in the context of Progressive Web Apps?',
          options: [
            'The app automatically updates itself with the latest JavaScript frameworks',
            'The app works for everyone at a basic level and enhances for more capable browsers',
            'The app loads progressively by lazy-loading each section of the page',
            'The app requires progressively more permissions the longer it is used',
          ],
          answer: 1,
        },
        {
          question: 'Which of the following is NOT a core advantage of PWAs over traditional native apps?',
          options: [
            'No app store required for distribution',
            'One codebase works across platforms',
            'Full unrestricted access to all device hardware APIs',
            'Smaller download size compared to native app binaries',
          ],
          answer: 2,
        },
      ],
      exercise: {
        prompt: 'Write the HTML link tag that tells the browser where to find the web app manifest. The manifest file is at /manifest.json. Also write the meta tag that sets the theme-color to #1a73e8 for the browser UI chrome.',
        starterCode: `<!-- Link the manifest file -->

<!-- Set the theme color to #1a73e8 -->`,
        solution: `<link rel="manifest" href="/manifest.json" />
<meta name="theme-color" content="#1a73e8" />`,
      },
    },
    {
      id: 'pwa-2',
      title: 'Lesson 2: Web App Manifest',
      content: `The web app manifest is a JSON file that tells the browser how to display your app when it is installed. It controls the name, icon, start URL, display mode, and colour scheme.

CREATING THE MANIFEST FILE
Save this as manifest.json in your project root:

  {
    "name": "My Notes App",
    "short_name": "Notes",
    "description": "A fast, offline-first note-taking app.",
    "start_url": "/",
    "scope": "/",
    "display": "standalone",
    "background_color": "#ffffff",
    "theme_color": "#1a73e8",
    "icons": [
      {
        "src": "/icons/icon-192.png",
        "sizes": "192x192",
        "type": "image/png"
      },
      {
        "src": "/icons/icon-512.png",
        "sizes": "512x512",
        "type": "image/png",
        "purpose": "any maskable"
      }
    ]
  }

LINKING THE MANIFEST
Add this tag to the <head> of your HTML:
  <link rel="manifest" href="/manifest.json" />

REQUIRED FIELDS
  name           — full app name, shown during installation
  short_name     — shorter name used on home screen where space is limited
  icons          — at least one 192x192 and one 512x512 icon are required
  start_url      — the URL that opens when the user launches the installed app
  display        — how the app chrome is shown

DISPLAY MODES
  browser        — opens in a regular browser tab with address bar
  minimal-ui     — small browser UI elements (back, reload) but no full address bar
  standalone     — looks like a native app — no browser UI, has its own window
  fullscreen     — covers the entire screen, no system UI at all

Most apps use standalone. Games often use fullscreen.

ICONS AND MASKABLE ICONS
Two icon sizes are required: 192x192 and 512x512. Browsers use them in different contexts:
  192x192   — Android home screen, app switcher
  512x512   — splash screen, app store listing

Maskable icons have extra padding so the operating system can safely clip them into any shape (circle, squircle, etc.) without cutting off the logo. Set purpose: "maskable" or "any maskable" on those icons.

OTHER USEFUL FIELDS
  orientation         — "portrait", "landscape", or "any"
  lang                — language of the app ("en")
  dir                 — text direction ("ltr" or "rtl")
  categories          — ["productivity", "utilities"] — used by app directories
  screenshots         — array of screenshots for richer app store listings
  shortcuts           — quick-action items in the app's long-press context menu`,
      quiz: [
        {
          question: 'Which manifest field controls whether the installed app shows browser navigation buttons?',
          options: [
            'theme_color',
            'orientation',
            'display',
            'scope',
          ],
          answer: 2,
        },
        {
          question: 'What is the minimum number of icon sizes you should include in your manifest for full PWA compliance?',
          options: [
            'One icon at any size',
            'At least 192x192 and 512x512',
            'Three icons: 48x48, 192x192, and 512x512',
            'Five icons covering all standard sizes',
          ],
          answer: 1,
        },
        {
          question: 'What does the "maskable" purpose on an icon indicate?',
          options: [
            'The icon should be hidden from screen readers',
            'The icon has safe padding so the OS can clip it into any shape without cutting the logo',
            'The icon is a placeholder and should be replaced before production',
            'The icon is used only on Android and ignored on iOS and desktop',
          ],
          answer: 1,
        },
        {
          question: 'Which display mode makes an installed PWA look most like a native application?',
          options: [
            'browser',
            'minimal-ui',
            'standalone',
            'fullscreen',
          ],
          answer: 2,
        },
      ],
      exercise: {
        prompt: 'Write a complete manifest.json for an app called "Weather Now" with short_name "Weather". Set start_url to "/", display to "standalone", background_color to "#0f172a", theme_color to "#6366f1". Include an icons array with one entry: a 192x192 PNG at /icons/icon-192.png.',
        starterCode: `{
  // name
  // short_name
  // start_url
  // display
  // background_color
  // theme_color
  // icons array with one 192x192 entry
}`,
        solution: `{
  "name": "Weather Now",
  "short_name": "Weather",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#0f172a",
  "theme_color": "#6366f1",
  "icons": [
    {
      "src": "/icons/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    }
  ]
}`,
      },
    },
    {
      id: 'pwa-3',
      title: 'Lesson 3: Service Workers',
      content: `A service worker is a JavaScript file that runs in the background, separate from your web page. It sits between your app and the network, intercepting requests and deciding whether to serve from cache, go to the network, or return a custom response.

WHAT CAN A SERVICE WORKER DO?
  Intercept and handle network requests (fetch events)
  Cache files and serve them offline
  Receive push notifications from your server
  Sync data in the background (Background Sync API)
  Perform work even when the app tab is closed

WHAT A SERVICE WORKER CANNOT DO
  Access the DOM directly (it runs in a separate thread)
  Use synchronous APIs (all APIs it uses are async)
  Run in private/incognito browsing (by default)

SERVICE WORKER LIFECYCLE
  1. Registration  — your page registers the service worker file
  2. Installation  — the browser downloads and installs the SW; install event fires
  3. Activation    — the SW takes control; activate event fires (clean up old caches here)
  4. Interception  — the SW intercepts fetch events for all pages in its scope

REGISTERING A SERVICE WORKER
In your main JavaScript file (not the service worker file):

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/service-worker.js')
      .then(registration => {
        console.log('Service worker registered:', registration.scope);
      })
      .catch(error => {
        console.error('Registration failed:', error);
      });
  }

The scope defaults to the directory the SW file is in. A SW at /service-worker.js controls all pages at /.

THE INSTALL EVENT
The install event fires when the browser installs a new service worker. Use it to cache the files your app needs:

  // service-worker.js
  const CACHE_NAME = 'my-app-v1';
  const FILES_TO_CACHE = ['/', '/index.html', '/styles.css', '/app.js'];

  self.addEventListener('install', event => {
    event.waitUntil(
      caches.open(CACHE_NAME).then(cache => cache.addAll(FILES_TO_CACHE))
    );
  });

event.waitUntil() tells the browser to wait until the promise resolves before considering the installation complete.

THE ACTIVATE EVENT
The activate event fires when the SW takes control. Clean up old caches here:

  self.addEventListener('activate', event => {
    event.waitUntil(
      caches.keys().then(keyList =>
        Promise.all(
          keyList
            .filter(key => key !== CACHE_NAME)
            .map(key => caches.delete(key))
        )
      )
    );
  });

DEBUGGING
In Chrome DevTools: Application tab → Service Workers. You can see registered SWs, force update them, and simulate offline mode. The Cache Storage section shows what is cached.`,
      quiz: [
        {
          question: 'Where do you call navigator.serviceWorker.register()?',
          options: [
            'Inside the service-worker.js file itself',
            'In your main application JavaScript file (e.g., app.js)',
            'In the web app manifest',
            'In the <head> of your HTML using a <script> tag with type="service-worker"',
          ],
          answer: 1,
        },
        {
          question: 'Which service worker event is the right place to cache your app\'s core files?',
          options: [
            'The fetch event',
            'The activate event',
            'The install event',
            'The push event',
          ],
          answer: 2,
        },
        {
          question: 'Why does a service worker use event.waitUntil(promise)?',
          options: [
            'To pause all network requests until the promise resolves',
            'To tell the browser to wait for the promise before completing the install or activate phase',
            'To delay the page from loading until the cache is ready',
            'To create a timeout that kills the service worker if it takes too long',
          ],
          answer: 1,
        },
        {
          question: 'Which of the following is NOT something a service worker can do?',
          options: [
            'Intercept network requests',
            'Cache files for offline use',
            'Directly manipulate the DOM of the current page',
            'Receive push notifications in the background',
          ],
          answer: 2,
        },
      ],
      exercise: {
        prompt: 'Write a service worker install event handler that opens a cache called "my-app-v1" and caches two files: "/" and "/app.js". Use caches.open and cache.addAll. Wrap the whole operation in event.waitUntil.',
        starterCode: `const CACHE_NAME = 'my-app-v1';

self.addEventListener('install', event => {
  // Use event.waitUntil
  // Open CACHE_NAME with caches.open
  // Cache '/' and '/app.js' with cache.addAll
});`,
        solution: `const CACHE_NAME = 'my-app-v1';

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(['/', '/app.js']))
  );
});`,
      },
    },
    {
      id: 'pwa-4',
      title: 'Lesson 4: Caching Strategies',
      content: `The fetch event in a service worker fires for every network request made by pages under the SW's scope. This is where you decide how to handle each request: serve from cache, fetch from network, or a combination.

THE CACHE STORAGE API
  caches.open(name)        — returns a cache object (creates it if it doesn't exist)
  cache.put(request, response)  — stores a request/response pair
  cache.match(request)     — returns the cached response or undefined
  cache.addAll([urls])     — fetches and caches multiple URLs in one call
  cache.delete(request)    — removes an entry
  caches.delete(name)      — deletes an entire cache

STRATEGY 1 — CACHE FIRST (offline-first)
Check the cache first. If found, return it. If not, fetch from network and cache the result.
Best for: static assets (images, fonts, CSS, JS) that rarely change.

  self.addEventListener('fetch', event => {
    event.respondWith(
      caches.match(event.request).then(cached => {
        if (cached) return cached;
        return fetch(event.request).then(response => {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
          return response;
        });
      })
    );
  });

You must clone the response because a Response can only be consumed once.

STRATEGY 2 — NETWORK FIRST (network-first)
Try the network first. If it fails (offline), fall back to the cache.
Best for: pages or API data that must be fresh when online.

  self.addEventListener('fetch', event => {
    event.respondWith(
      fetch(event.request)
        .then(response => {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
          return response;
        })
        .catch(() => caches.match(event.request))
    );
  });

STRATEGY 3 — STALE-WHILE-REVALIDATE
Return the cached version immediately (fast), then fetch a fresh version in the background and update the cache for next time.
Best for: content where slight staleness is acceptable (news feed, product listings).

  self.addEventListener('fetch', event => {
    event.respondWith(
      caches.open(CACHE_NAME).then(cache =>
        cache.match(event.request).then(cached => {
          const fetchPromise = fetch(event.request).then(response => {
            cache.put(event.request, response.clone());
            return response;
          });
          return cached || fetchPromise;
        })
      )
    );
  });

OFFLINE FALLBACK PAGE
Serve a custom offline.html when the user is offline and the page isn't cached:

  .catch(() => caches.match('/offline.html'))

Cache /offline.html during the install event so it is always available.

CHOOSING A STRATEGY
  Static assets (CSS, JS, fonts, images) → Cache First
  HTML pages                              → Network First or Stale-While-Revalidate
  API calls                               → Network First (or no caching for sensitive data)
  App shell (the outer layout HTML)       → Cache First`,
      quiz: [
        {
          question: 'You are caching an image file that never changes. Which caching strategy is most appropriate?',
          options: [
            'Network First — always check for a fresh image first',
            'Cache First — serve the cached image immediately if available',
            'Network Only — images are too large to cache',
            'Stale-While-Revalidate — only suitable for text content',
          ],
          answer: 1,
        },
        {
          question: 'Why must you clone a Response before caching it?',
          options: [
            'The browser refuses to store the original response in the cache',
            'A Response stream can only be consumed (read) once — cloning lets you use one and store the other',
            'Cloning adds the correct cache headers to the response automatically',
            'You only need to clone responses from third-party domains',
          ],
          answer: 1,
        },
        {
          question: 'Which strategy returns a cached version immediately AND updates the cache in the background?',
          options: [
            'Cache First',
            'Network First',
            'Stale-While-Revalidate',
            'Cache Only',
          ],
          answer: 2,
        },
        {
          question: 'What is event.respondWith() used for in a fetch event handler?',
          options: [
            'It sends a response back to the server to confirm the request was received',
            'It intercepts the request and provides a custom response (from cache or network)',
            'It logs the fetch request to the browser console',
            'It delays the fetch event until all caches are loaded',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write a service worker fetch event handler using the Network First strategy. Try to fetch the request from the network. If the fetch succeeds, return the response. If it fails (the user is offline), fall back to caches.match(event.request). Use event.respondWith.',
        starterCode: `self.addEventListener('fetch', event => {
  event.respondWith(
    // Try fetch first
    // If network fails (.catch), return caches.match(event.request)
  );
});`,
        solution: `self.addEventListener('fetch', event => {
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});`,
      },
    },
    {
      id: 'pwa-5',
      title: 'Lesson 5: Push Notifications and Background Sync',
      content: `Push notifications let your server send messages to users even when they don't have your app open. Background Sync lets the app defer actions (like sending a form) until the user has a reliable connection.

THE NOTIFICATIONS API
Show a simple notification from a page (requires permission):

  async function showNotification() {
    const permission = await Notification.requestPermission();
    if (permission === 'granted') {
      new Notification('Hello!', {
        body: 'You have a new message.',
        icon: '/icons/icon-192.png',
      });
    }
  }

Notifications from the page close when the tab closes. For persistent notifications shown even when the app is closed, use the Push API with a service worker.

THE PUSH API
The Push API works in three parts:
  1. Subscribe the user (browser → push service, get a PushSubscription)
  2. Send the subscription endpoint to your server
  3. Your server sends a push message to the push service, which wakes the SW

SUBSCRIBING
  const registration = await navigator.serviceWorker.ready;
  const subscription = await registration.pushManager.subscribe({
    userVisibleOnly: true,
    applicationServerKey: urlBase64ToUint8Array(PUBLIC_VAPID_KEY),
  });
  // Send subscription to your server
  await fetch('/api/subscribe', {
    method: 'POST',
    body: JSON.stringify(subscription),
    headers: { 'Content-Type': 'application/json' },
  });

VAPID keys are a public/private key pair used to identify your server to the push service. Generate them with the web-push npm package:
  npx web-push generate-vapid-keys

HANDLING PUSH IN THE SERVICE WORKER
  self.addEventListener('push', event => {
    const data = event.data ? event.data.json() : {};
    event.waitUntil(
      self.registration.showNotification(data.title || 'Notification', {
        body: data.body || '',
        icon: '/icons/icon-192.png',
      })
    );
  });

When the user clicks the notification:
  self.addEventListener('notificationclick', event => {
    event.notification.close();
    event.waitUntil(clients.openWindow('/'));
  });

BACKGROUND SYNC
Background Sync defers an action until the user has a stable connection:

  // In the page — register a sync tag
  const registration = await navigator.serviceWorker.ready;
  await registration.sync.register('send-message');

  // In the service worker — handle the sync
  self.addEventListener('sync', event => {
    if (event.tag === 'send-message') {
      event.waitUntil(sendQueuedMessages());
    }
  });

If the device is offline, the browser queues the sync and fires the event when connectivity is restored — even if the app was closed in the meantime.`,
      quiz: [
        {
          question: 'What must happen before you can show a notification from a web page?',
          options: [
            'The user must have installed the app to their home screen',
            'You must register a service worker first',
            'The user must grant notification permission via Notification.requestPermission()',
            'The page must be served over HTTP (not HTTPS)',
          ],
          answer: 2,
        },
        {
          question: 'What are VAPID keys used for in the Push API?',
          options: [
            'Encrypting the user\'s notification preferences in localStorage',
            'Identifying your server to the push notification service',
            'Generating the user\'s subscription endpoint URL',
            'Signing the manifest.json file to prove ownership',
          ],
          answer: 1,
        },
        {
          question: 'Which service worker event lets you show a notification when a push message arrives from your server?',
          options: [
            'The fetch event',
            'The install event',
            'The message event',
            'The push event',
          ],
          answer: 3,
        },
        {
          question: 'What problem does the Background Sync API solve?',
          options: [
            'It speeds up background fetch requests by parallelizing them',
            'It lets the app store data offline while the manifest loads',
            'It defers actions until the user has a reliable network connection, even if the app closes',
            'It syncs the cache with the server on a fixed schedule',
          ],
          answer: 2,
        },
      ],
      exercise: {
        prompt: 'Write a service worker push event handler that reads the pushed data as JSON (event.data.json()), then shows a notification using self.registration.showNotification. Use the data\'s title and body fields. Wrap in event.waitUntil.',
        starterCode: `self.addEventListener('push', event => {
  // Read event.data.json() into a variable called data
  event.waitUntil(
    // Call self.registration.showNotification with data.title and { body: data.body }
  );
});`,
        solution: `self.addEventListener('push', event => {
  const data = event.data.json();
  event.waitUntil(
    self.registration.showNotification(data.title, { body: data.body })
  );
});`,
      },
    },
    {
      id: 'pwa-6',
      title: 'Lesson 6: Installation and App Experience',
      content: `Getting users to install your PWA creates a persistent, app-like presence on their device. You can intercept the browser's install prompt, customise it, and trigger it at the right moment in your user flow.

THE INSTALL PROMPT
When the browser decides your PWA is installable (meets the manifest and SW requirements), it fires the beforeinstallprompt event. By default it shows a mini infobar. You can capture and defer it to show at a better moment:

  let deferredPrompt;

  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();         // suppress the automatic prompt
    deferredPrompt = event;         // save it for later
    showInstallButton();            // reveal your custom "Install" button
  });

  async function installApp() {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();        // show the browser's install dialog
    const { outcome } = await deferredPrompt.userChoice;
    console.log('User choice:', outcome);  // 'accepted' or 'dismissed'
    deferredPrompt = null;
    hideInstallButton();
  }

DETECTING INSTALLED STATE
  window.addEventListener('appinstalled', () => {
    console.log('App installed!');
    hideInstallButton();
  });

  // Check if already running as installed app
  if (window.matchMedia('(display-mode: standalone)').matches) {
    console.log('Running in standalone mode');
  }

APP SHORTCUTS
Shortcuts appear in the right-click / long-press context menu of the installed app icon. Define them in manifest.json:

  "shortcuts": [
    {
      "name": "New Note",
      "short_name": "New",
      "description": "Create a new note",
      "url": "/new",
      "icons": [{ "src": "/icons/new-96.png", "sizes": "96x96" }]
    }
  ]

SPLASH SCREEN
When the app launches, the OS briefly shows a splash screen. It is generated automatically from the manifest's name, background_color, and the 512x512 icon. No extra configuration is needed.

DISTRIBUTING YOUR PWA
  GitHub Pages / Netlify / Vercel  — host for free; HTTPS included
  Microsoft Store                  — submit with PWABuilder (pwabuilder.com) — generates a Store-ready package
  Google Play Store                — via Trusted Web Activity (TWA) using Bubblewrap CLI

WHAT MAKES A GREAT APP EXPERIENCE
  Fast first load     — under 3 seconds on a slow 3G connection
  Offline fallback    — always show something, never a blank page
  Smooth interactions — 60 fps, no layout shifts (good Core Web Vitals score)
  Accessible          — proper landmarks, keyboard operability, ARIA labels
  Installable         — a clear, timely install prompt shown at a moment of value

SCREEN ORIENTATION AND FULLSCREEN
  "orientation": "portrait"    — lock to portrait (useful for games)
  "display": "fullscreen"      — hide all system UI (clock, status bar)

Respect user preferences — most productivity apps should use "any" for orientation.`,
      quiz: [
        {
          question: 'Why do you call event.preventDefault() in the beforeinstallprompt handler?',
          options: [
            'To block the user from installing the app permanently',
            'To suppress the automatic mini infobar so you can show your own install button at a better moment',
            'To stop the manifest from loading until the user clicks install',
            'To prevent the service worker from registering until the app is installed',
          ],
          answer: 1,
        },
        {
          question: 'How do you check at runtime whether the app is running in installed standalone mode?',
          options: [
            'if (navigator.standalone === true)',
            'if (document.pwaMode === "standalone")',
            'if (window.matchMedia("(display-mode: standalone)").matches)',
            'if (window.isInstalled)',
          ],
          answer: 2,
        },
        {
          question: 'Which manifest field defines quick-action items in the installed app\'s long-press context menu?',
          options: [
            'actions',
            'shortcuts',
            'quick_links',
            'context_menu',
          ],
          answer: 1,
        },
        {
          question: 'Which service handles the automatic splash screen for an installed PWA?',
          options: [
            'The service worker generates it from the cache',
            'You must create a separate splash.html and register it in the manifest',
            'The operating system generates it automatically from the manifest name, background_color, and 512px icon',
            'Splash screens are only supported on iOS, not Android or desktop',
          ],
          answer: 2,
        },
      ],
      exercise: {
        prompt: 'Write the JavaScript to defer the beforeinstallprompt event. Listen for beforeinstallprompt, call event.preventDefault(), and save the event to a variable called deferredPrompt. Then write an installApp function that calls deferredPrompt.prompt() and awaits deferredPrompt.userChoice.',
        starterCode: `let deferredPrompt;

window.addEventListener('beforeinstallprompt', event => {
  // Prevent the automatic prompt
  // Save the event to deferredPrompt
});

async function installApp() {
  if (!deferredPrompt) return;
  // Show the prompt
  // Await the user choice
  deferredPrompt = null;
}`,
        solution: `let deferredPrompt;

window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  deferredPrompt = event;
});

async function installApp() {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  const { outcome } = await deferredPrompt.userChoice;
  deferredPrompt = null;
}`,
      },
    },
  ],
};

if (typeof module !== 'undefined') module.exports = pwaModule;
if (typeof window !== 'undefined') window.pwaModule = pwaModule;
