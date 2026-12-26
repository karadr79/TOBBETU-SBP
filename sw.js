const prefix="sbp-tobbetu-v", version="sbp-tobbetu-vrelease-23542066f6f5080cff60";
const shell=["./","index.html","manifest.webmanifest","app-icon.svg","logo.png","icon-192.png","icon-512.png","maskable-512.png","apple-touch-icon.png","favicon-32.png"];
const integrity={"app-icon.svg":"sha256-tItdo62/0Tc3BdGFFppmHfdKacsoexR2+QeC/eq5oVU=","apple-touch-icon.png":"sha256-Z6mFrPdtmJZgpUJHKA3Brj26wNL4ApXBFaq4k5ec2l0=","favicon-32.png":"sha256-4X3qVhjhcDzEEqC3vgCbY9b75NbaqkmExruudrlwSeA=","icon-192.png":"sha256-Xh/vpa7MKy3w92rr81EfCVx3pkF9sXsy1hXe89ZOYyE=","icon-512.png":"sha256-W9tufSq8R/jUMs8O91LQW1h+OfieGVZtwmjtGtx2o2M=","index.html":"sha256-y8PIjPetv0ollNYYylhjwmKs7jQLIcLlATYmtJdOn7I=","logo.png":"sha256-Pe3WuCFHGx62u0NXbz68RcVIRlCGPhocBGoWw/EPl48=","manifest.webmanifest":"sha256-gAXKfCQz5J0bHVeAkRgSw3ABUXyzvwKSvi9bCGOEalY=","maskable-512.png":"sha256-Cu0H8ZNzwK/t/2XB3Fd4aIw/Xh/rEs+orZQ5H+5n8Ng="};
// Only this application's declared shell may enter its own cache.
const root = new URL('./', self.location.href);
const allowed = new Set(shell.filter(p=>p!=="./").map(p => new URL(p,root).href));
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(version).then(cache=>cache.addAll([...allowed].map(url=>new Request(url,{cache:'reload',redirect:'error',integrity:integrity[new URL(url).pathname.split('/').pop()]})))));
});
self.addEventListener('message',event=>{if(event.data==='skip')event.waitUntil(self.skipWaiting())});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const names=await caches.keys();
    await Promise.all(names.filter(n=>n.startsWith(prefix)&&n!==version).map(n=>caches.delete(n)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);
  url.search='';url.hash='';
  if(url.href===root.href)url.href=new URL('index.html',root).href;
  if(!allowed.has(url.href))return;
  const index=new URL('index.html',root).href;
  const nav=req.mode==='navigate'&&(url.href===root.href||url.href===index);
  event.respondWith((async()=>{
    const cache=await caches.open(version);
    // Serve HTML and its dependencies from one installed revision.
    if(nav)return (await cache.match(index))||fetch(req);
    return (await cache.match(url.href))||fetch(req);
  })());
});
