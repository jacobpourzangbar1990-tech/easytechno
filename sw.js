// Cache only public app shell, never Dropbox, tokens, or user data.
const CACHE='easytechno-shell-v301-biometric-preview1';
const ROOT=self.registration.scope;
const FILES=['index.html','manifest.webmanifest','icon-192.png','icon-512.png'].map(p=>new URL(p,ROOT).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('easytechno-shell-')&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=e.request.url;if(e.request.mode==='navigate'&&(u===ROOT||u===FILES[0])){e.respondWith((async()=>{try{const r=await fetch(e.request);if(r.ok){const c=await caches.open(CACHE);await c.put(FILES[0],r.clone());}return r}catch{return (await caches.match(FILES[0],{cacheName:CACHE}))||Response.error()}})());return;}if(FILES.includes(u)&&u!==FILES[0])e.respondWith((async()=>{try{return await fetch(e.request)}catch{return (await caches.match(u,{cacheName:CACHE}))||Response.error()}})())});
