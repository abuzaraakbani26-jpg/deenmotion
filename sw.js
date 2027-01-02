// keeps the locked page on the phone, so it opens without internet. A new version is fetched in the background
const N='deenmotion-6',F=['./','app.bin','pics.bin','quran.gz','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>/^deenmotion-\d+$/.test(x)&&x!=N).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;e.respondWith((async()=>{const c=await caches.open(N),h=await c.match(e.request,{ignoreSearch:true});if(h&&u.pathname.includes('/reader/'))return h;const n=fetch(e.request,{cache:'no-cache'}).then(async r=>{if(r.ok&&r.status==200)await c.put(e.request,r.clone());return r});if(h){e.waitUntil(n.catch(()=>{}));return h}return n})())});
