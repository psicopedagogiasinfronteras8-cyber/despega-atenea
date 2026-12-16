/* Despega · Service Worker
   Guarda la aplicación para que abra sin conexión (GitHub Pages / HTTPS).
   Precarga el caparazón + lectores (lectores.js / lectores-ocr.js) desde la
   red (ignorando la caché HTTP para no guardar versiones viejas).
   Bump CACHE cuando cambien index.html, app.js, styles.css o los lectores. */
const CACHE = 'despega-v3'
const SHELL = ['./', './index.html', './app.js', './styles.css', './lectores.js', './lectores-ocr.js', './manifest.webmanifest', './icon.svg']
let fueActualizacion = false

self.addEventListener('install', e => {
  fueActualizacion = !!self.registration.active
  e.waitUntil(
    caches.open(CACHE).then(c => Promise.all(SHELL.map(async u => {
      try {
        const r = await fetch(u, { cache: 'reload' })
        if (r.ok) { await c.put(u, r); return }
      } catch (_) {}
      try { await c.add(u) } catch (_) {}
    }))).then(() => self.skipWaiting())
  )
})

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  )
  if (fueActualizacion) {
    self.clients.matchAll({ type: 'window' })
      .then(cs => Promise.all(cs.map(c => Promise.resolve().then(() => c.navigate(c.url)).catch(() => null))))
      .catch(() => {})
  }
})

self.addEventListener('fetch', e => {
  const r = e.request
  if (r.method !== 'GET' || !r.url.startsWith(self.location.origin)) return
  e.respondWith(
    caches.open(CACHE).then(c => c.match(r, { ignoreSearch: true })).then(hit => hit || fetch(r).then(res => {
      const copy = res.clone()
      caches.open(CACHE).then(c => c.put(r, copy)).catch(() => {})
      return res
    }).catch(() => r.mode === 'navigate' ? caches.open(CACHE).then(c => c.match('./index.html')).then(x => x || Response.error()) : Response.error()))
  )
})
