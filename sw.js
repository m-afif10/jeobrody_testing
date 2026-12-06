'use strict';
const CACHE='jeoBROdey-3.6.1-1';
const FILES=['./','./index.html','./style.css?v=3.6','./core.js?v=3.6','./audio.js?v=3.6','./themes.js?v=3.6','./game.js?v=3.6.1','./settings.js?v=3.6','./team-tools.js?v=3.6','./editor.js?v=3.6','./guide-images.js?v=3.6','./guide.js?v=3.6','./questions.json'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('jeoBROdey-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith(new URL(self.registration.scope).pathname))return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy)).catch(()=>{});}return r;}).catch(()=>caches.match(e.request).then(r=>r||(e.request.mode==='navigate'?caches.match('./index.html'):Response.error()))));});
