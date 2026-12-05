/* الشبكة أولًا حتى تظهر التحديثات فورًا، والنسخة المحفوظة عند انقطاع الإنترنت */
var C='fursan-site-v1';
self.addEventListener('install',function(){self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim());});
self.addEventListener('fetch',function(e){
  var u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||/nashr\.html$/.test(u.pathname)) return;
  var key=u.origin+u.pathname;
  e.respondWith(fetch(e.request).then(function(r){
    if(r.ok){var copy=r.clone(); caches.open(C).then(function(c){c.put(key,copy);});}
    return r;
  }).catch(function(){return caches.match(key).then(function(m){return m||Response.error();});}));
});
