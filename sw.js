"use strict";
const CACHE="arzda-site-v10-20261224";
const CORE=["./","./index.html","./Arzda.webp","./music.js","./favicon.svg","./manifest.webmanifest","./arzda-header.svg"];
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith("arzda-site-")&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{
 const request=event.request,url=new URL(request.url);
 if(request.method!=="GET"||url.origin!==self.location.origin)return;
 // Let the browser request audio directly so MP3 range requests and progressive playback stay native.
 if(request.destination==="audio"||/music\.mp3/i.test(url.pathname))return;
 if(request.mode==="navigate"){
  event.respondWith(fetch(request).then(response=>{if(response.ok)caches.open(CACHE).then(cache=>cache.put("./index.html",response.clone()));return response}).catch(()=>caches.match("./index.html")));
 }else{
  event.respondWith(caches.match(request).then(hit=>hit||fetch(request).then(response=>{if(response.ok)caches.open(CACHE).then(cache=>cache.put(request,response.clone()));return response})));
 }
});
