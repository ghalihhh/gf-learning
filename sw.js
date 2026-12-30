'use strict';
const PREFIX='gf-learning:'+new URL(self.registration.scope).pathname+':';
const CACHE=PREFIX+'v3.1';
const CORE=['./','./index.html','./manifest.webmanifest','./logo-gf.png','./icon-192.png','./icon-512.png'];
const SCOPE=new URL(self.registration.scope);
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const request=event.request,url=new URL(request.url);
 if(request.method!=='GET'||url.origin!==SCOPE.origin||!url.pathname.startsWith(SCOPE.pathname))return;
 if(request.mode==='navigate'&&(url.pathname===SCOPE.pathname||url.pathname===SCOPE.pathname+'index.html')){
   event.respondWith((async()=>{
      const cache=await caches.open(CACHE);
      try{const response=await fetch(request);if(!response.ok)throw new Error('Network response not OK');await cache.put('./index.html',response.clone());return response}
      catch(error){return await cache.match('./index.html')||await cache.match('./')||Response.error()}
   })());return
 }
 if(CORE.some(path=>new URL(path,SCOPE).pathname===url.pathname)){
    event.respondWith(caches.open(CACHE).then(async cache=>await cache.match(request,{ignoreSearch:true})||fetch(request))); 
 }
});
