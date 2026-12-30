importScripts('./version.js');

const CACHE = `vn-bhyt-cap-${RELEASE}`;
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './version.js',
  './locales.js',
  './calc-kit.js',
  './calc-descriptor.js',
  './calc.js',
  './app.js',
  './site.js',
  './download.js',
  './versions.js',
  './manifest.webmanifest',
  './offline.html',
  './LICENSE',
  './icons/app-180.png',
  './icons/app-192.png',
  './icons/app-512.png'
];

async function primeCache() {
  try {
    const cache = await caches.open(CACHE);
    await cache.addAll(ASSETS.map(url => new Request(url, { cache: 'reload' })));
    return true;
  } catch {
    return false;
  }
}

async function checkAndUpdate() {
  try {
    const res = await fetch('./version.js', { cache: 'no-store' });
    if (!res || !res.ok) return null;
    const match = /^const RELEASE = 'v(\d+)';$/.exec((await res.text()).trim());
    if (!match) return null;
    if (!(await primeCache())) return null;
    return Number(match[1]);
  } catch {
    return null;
  }
}

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('vn-bhyt-cap-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', event => {
  const port = event.ports && event.ports[0];
  if (event.data === 'SKIP_WAITING') {
    self.skipWaiting();
  } else if (event.data === 'prime-browser' || event.data === 'prime-installed') {
    event.waitUntil(primeCache().then(ok => { if (port) port.postMessage(Boolean(ok)); }));
  } else if (event.data === 'check-and-update' && port) {
    event.waitUntil(checkAndUpdate().then(v => port.postMessage(v), () => port.postMessage(null)));
  }
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.endsWith('/offline.html') || url.pathname.endsWith('/version.js')) return;
  event.respondWith(
    caches.open(CACHE).then(cache => cache.match(event.request)).then(hit => hit || fetch(event.request))
  );
});
