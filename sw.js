const prefix = 'mr-mars-blood-'
// Bump this version when the offline bundle changes.
const cacheName = prefix + '4'
const root = self.registration.scope
const assets = new Set([
  './', '01-primer-programa.html', '02-valores-y-funciones.html',
  '03-condiciones-y-colecciones.html', '04-propiedad-de-la-memoria.html',
  '05-efectos-y-errores.html', '06-pruebas-y-proyecto.html', 'terminal.html', 'depurar.html',
  'curso.css', 'app.webmanifest', 'assets/install-app.js',
  'assets/blood-browser.mjs', 'assets/blood-worker.mjs', 'assets/terminal-web.mjs',
  'assets/Outfit.woff2', 'assets/Plex.woff2', 'assets/prism-core.min.js',
  'assets/prism-blood.js', 'assets/mars-192.png', 'assets/mars-512.png'
].map(path => new URL(path, root).href))

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName)
    await cache.addAll([...assets].map(url => new Request(url, {cache: 'reload'})))
    await self.skipWaiting()
  })())
})

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys()
    await Promise.all(keys.filter(key => key.startsWith(prefix) && key !== cacheName).map(key => caches.delete(key)))
    await self.clients.claim()
  })())
})

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return
  const url = new URL(event.request.url)
  url.search = ''
  if (url.href === new URL('index.html', root).href) url.href = root
  if (!assets.has(url.href)) return
  event.respondWith((async () => {
    const cache = await caches.open(cacheName)
    try {
      const response = await fetch(event.request)
      if (!response.ok) return (await cache.match(url.href)) ?? response
      if (response.type === 'basic') {
        try { await cache.put(url.href, response.clone()) } catch { /* La red sigue disponible. */ }
      }
      return response
    } catch (error) {
      const fallback = await cache.match(url.href)
      if (fallback) return fallback
      throw error
    }
  })())
})
