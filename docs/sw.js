/* Despega · Service Worker
   Guarda la aplicación para que abra sin conexión (GitHub Pages / HTTPS).
   Precarga el caparazón + lectores (lectores.js / lectores-ocr.js).
   Bump CACHE cuando cambien index.html, app.js, styles.css o los lectores. */
const CACHE = 'despega-v1'
const SHELL = ['./', './index.html', './app.js', './styles.css', './lectores.js', './lectores-ocr.js', './manifest.webmanifest', './icon.svg']

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => Promise.all(SHELL.map(u => c.add(u).catch(() => null))))
      .then(() => self.skipWaiting())
  )
})

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  )
})

self.addEventListener('fetch', e => {
  const r = e.request
  if (r.method !== 'GET' || !r.url.startsWith(self.location.origin)) return
  e.respondWith(
    caches.match(r, { ignoreSearch: true }).then(hit => hit || fetch(r).then(res => {
      const copy = res.clone()
      caches.open(CACHE).then(c => c.put(r, copy)).catch(() => {})
      return res
    }).catch(() => r.mode === 'navigate' ? caches.match('./index.html') : Response.error()))
  )
})
