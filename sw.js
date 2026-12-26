const prefix="sbp-tobbetu-v", version="sbp-tobbetu-v1.4.1-d47653b455-review-01";
const shell=["./","index.html","manifest.webmanifest","app-icon.svg","logo.png","icon-192.png","icon-512.png","maskable-512.png","apple-touch-icon.png","favicon-32.png"];
// Only this application's declared shell may enter its own cache.
const root = new URL('./', self.location.href);
const allowed = new Set(shell.map(p => new URL(p,root).href));
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(version).then(cache=>cache.addAll([...allowed].map(url=>new Request(url,{cache:'reload'})))));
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
  if(!allowed.has(url.href))return;
  const index=new URL('index.html',root).href;
  const nav=req.mode==='navigate'&&(url.href===root.href||url.href===index);
  event.respondWith((async()=>{
    const cache=await caches.open(version);
    if(nav){
      try{
        const response=await fetch(req,{cache:'no-store'});
        if(response.ok&&!response.redirected&&/text\/html/i.test(response.headers.get('content-type')||'')){
          if(!new URL(req.url).search)await cache.put(index,response.clone()).catch(()=>{});
          return response;
        }
        return (await cache.match(index))||response;
      }catch{return (await cache.match(index))||Response.error()}
    }
    return (await cache.match(url.href))||fetch(req);
  })());
});