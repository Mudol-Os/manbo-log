/* 만보장부 웹앱 오프라인 캐시 (v8.0.5). 만보장부 자기 캐시만 만들고 지웁니다. 판을 올릴 때 VER만 바꿉니다. */
var VER='8.0.5';
var PREFIX='manbo-jangbu|'+self.registration.scope+'|';
var CACHE=PREFIX+VER;
var FILES=['./','./index.html','./manifest.json','./icon.png'];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(FILES)}).then(function(){return self.skipWaiting()}));
});
self.addEventListener('activate',function(e){
  /* 같은 주소에 있는 다른 앱의 캐시는 건드리지 않음: 이 앱(같은 범위)의 옛 판 캐시와 시험판(manbo-v8.0.x) 이름만 지움 */
  e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return (k.indexOf(PREFIX)===0&&k!==CACHE)||/^manbo-v8\.0\.\d+$/.test(k)}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}));
});
/* 폰에 있는 판을 바로 보여 주고(현장에서 안 느리게), 인터넷이 되면 뒤에서 새 판을 받아 둠 → 다음에 열 때 새 판 */
self.addEventListener('fetch',function(e){
  var req=e.request;
  if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin)return;
  e.respondWith(caches.open(CACHE).then(function(c){
    var key=req.mode==='navigate'?'./index.html':req;
    return c.match(key,{ignoreSearch:true}).then(function(hit){
      var net=fetch(req).then(function(r){if(r&&r.ok&&r.type==='basic')c.put(key,r.clone());return r}).catch(function(){return hit});
      if(hit){e.waitUntil(net);return hit}
      return net;
    });
  }));
});
