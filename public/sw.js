// Keep previously downloaded photos when the application shell updates.
const VERSION='lakbay-hostinger-v9-editorial-completion-p21-mobile1-share1-stays1-booking1-modern1',SHELL=VERSION+'-shell',PHOTOS='lakbay-v3-search-20261104-photos';
const SHELL_URLS=["/index.html","/style.css?rev=boracay4k1","/upgrade.css","/modern-ui.css","/homepage-catalog.js?rev=mobile1","/app.js?rev=share1","/api-client.js?rev=mobile1","/upgrades.js?rev=booking1","/offline.js?rev=mobile1","/auth-cloud.js?rev=share1","/planner-sharing.mjs","/itinerary-share.mjs","/supabase-config.js","/supabase-client.js","/manifest.webmanifest","/icons/icon-192.png","/icons/icon-512.png","/images/destination-placeholder.svg"];
const DETAIL_URLS=new Set(['/homepage-practical.json?rev=mobile1','/homepage-stays.js?rev=booking1']);
self.addEventListener('install',event=>event.waitUntil(caches.open(SHELL).then(cache=>cache.addAll(SHELL_URLS))));
self.addEventListener('activate',event=>event.waitUntil(Promise.all([caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('lakbay-')&&![SHELL,PHOTOS].includes(k)).map(k=>caches.delete(k)))),self.clients.claim()])));
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);
 if(event.request.method!=='GET'||url.origin!==self.location.origin||url.pathname.startsWith('/api/')||url.pathname.startsWith('/signin-')||url.pathname.startsWith('/signout-')||url.pathname.startsWith('/callback')||url.pathname==='/admin.html')return;
 if(url.pathname==='/'||url.pathname==='/index.html'){
  event.respondWith(fetch(event.request).catch(()=>caches.match('/index.html')));return;
 }
 const resource=url.pathname+url.search;
 if(DETAIL_URLS.has(resource)){
  event.respondWith((async()=>{
   const cache=await caches.open(SHELL), cached=await cache.match(event.request);
   if(cached)return cached;
   const response=await fetch(event.request);
   if(response.ok)await cache.put(event.request,response.clone());
   return response;
  })());return;
 }
 if(SHELL_URLS.includes(resource)||url.pathname.startsWith('/images/'))event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request)));
});
self.addEventListener('message',event=>{
 if(event.data?.type!=='CACHE_PLACES')return;
 event.waitUntil((async()=>{
  const cache=await caches.open(PHOTOS);let saved=0,failed=0;
  const shell=await caches.open(SHELL);
  try{
   await Promise.all([...DETAIL_URLS].map(async resource=>{
    if(!await shell.match(resource))await shell.add(resource);
   }));
  }catch{
   event.ports[0]?.postMessage({error:'Trip details could not be saved for offline use. Please try again.'});
   return;
  }
  for(const input of [...new Set(event.data.urls||[])].slice(0,600)){
   const url=new URL(input,self.location.origin);if(url.origin!==self.location.origin||!url.pathname.startsWith('/images/'))continue;
   try{const response=await fetch(url.href);if(!response.ok||!response.headers.get('content-type')?.startsWith('image/'))throw Error();await cache.put(url.href,response);saved++}catch{failed++}
  }
  event.ports[0]?.postMessage({saved,failed});
 })());
});

