"use strict";
const SCOPE=new URL(self.registration.scope), PREFIX='gf-learning:'+SCOPE.pathname+':', CACHE=PREFIX+'v8.1';
const CORE=['./index.html','./workbook-803.html','./manifest.webmanifest','./logo-gf.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE.map(x=>new Request(new URL(x,SCOPE),{cache:'reload'}))))));
self.addEventListener('message',e=>{if(e.data?.type==='GF_ACTIVATE')e.waitUntil(self.skipWaiting())});
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(PREFIX)&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==SCOPE.origin||!u.pathname.startsWith(SCOPE.pathname))return;
 const nav=r.mode==='navigate'&&(u.pathname===SCOPE.pathname||u.pathname===SCOPE.pathname+'index.html');
 const asset=CORE.find(x=>new URL(x,SCOPE).pathname===u.pathname);
 if(!nav&&!asset)return;
 if(r.headers.has('range')||r.headers.has('authorization'))return;
 const canonical=new URL(nav?'./index.html':asset,SCOPE).href;
 e.respondWith((async()=>{try{const c=await caches.open(CACHE),hit=await c.match(canonical);if(hit)return hit}catch{}return fetch(r)})())
});
