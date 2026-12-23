// Modo sin señal: guarda la app completa en el equipo y la sirve desde ahí.
const CACHE = 'calicatas-0.10.0-dd33fd38d5', LISTA = ["./","app.css","app.js","distritos_gps.json","enketo.css","formulario.json","iconos/128.png","iconos/16.png","iconos/180.png","iconos/192.png","iconos/32.png","iconos/48.png","iconos/512.png","img/ang_angular.png","img/ang_redondeada.png","img/ang_subangular.png","img/ang_subredondeada.png","img/forma_alargada.png","img/forma_chata.png","img/forma_chata_alargada.png","img/forma_no.png","img/grad_bien.png","img/grad_discontinua.png","img/grad_uniforme.png","img/guia_porcentajes.png","index.html","letra/LICENCIA_IBM_Plex.txt","letra/ibm-plex-sans-latin-400-normal.woff2","letra/ibm-plex-sans-latin-600-normal.woff2","letra/ibm-plex-sans-latin-700-normal.woff2","manifest.webmanifest","ubigeo.json"];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(LISTA.map(u => new Request(u, { cache: 'reload' }))))));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('calicatas-') && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('message', e => { if (e.data === 'actualizar') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || (e.request.mode === 'navigate' ? caches.open(CACHE).then(c => c.match('./')) : fetch(e.request))));
});
