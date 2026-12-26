const CACHE="mr-x-pages-shell-v1";
const ROOT=new URL("./",self.location.href);
const FILES=["./","./index.html","./manifest.webmanifest","./icon.svg"].map(p=>new URL(p,ROOT).href);
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil(Promise.all([self.clients.claim(),caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("mr-x-pages-shell-")&&k!==CACHE).map(k=>caches.delete(k))))])));
self.addEventListener("fetch",event=>{
 if(event.request.method!=="GET")return;
 const url=new URL(event.request.url);
 if(url.origin!==ROOT.origin||!FILES.includes(url.href))return;
 event.respondWith(fetch(event.request).then(response=>{if(response.ok){const copy=response.clone();event.waitUntil(caches.open(CACHE).then(c=>c.put(event.request,copy)));}return response;}).catch(async()=>await caches.match(event.request)||Response.error()));
});
