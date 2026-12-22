const CACHE="omnikit-app-v3-edde8ee4caa91683",SHELL=["./","index.html","icon.svg","icon-192.png","icon-512.png","manifest.webmanifest","offline-manifest.json","assets/index-Dd0p7kkB.js","assets/index-BtrMIHe2.css"];const MODELS=['omnikit-models-v1','omnikit-ocr-v1'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('omnikit-')&&k!==CACHE&&!MODELS.includes(k)).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==self.location.origin||r.headers.has('range'))return;
if(u.pathname.includes('/models/')||u.pathname.includes('/ocr/')){e.respondWith((async()=>{for(const key of MODELS){const c=await caches.open(key),hit=await c.match(r);if(hit)return hit}return fetch(r)})());return;}
if(r.mode==='navigate'){e.respondWith(caches.open(CACHE).then(c=>c.match('index.html')));return;}
if(!/\/(assets|examples|pdf-assets)\//.test(u.pathname)&&!SHELL.some(f=>new URL(f,self.registration.scope).href===u.href))return;
e.respondWith(caches.open(CACHE).then(async c=>{const hit=await c.match(r);if(hit)return hit;const res=await fetch(r);if(res.ok)await c.put(r,res.clone());return res;}));});
