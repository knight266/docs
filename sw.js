self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',()=>{});
self.addEventListener('push',e=>{
  let d={}; try{d=e.data.json();}catch(_){}
  e.waitUntil(self.registration.showNotification(d.title||'New message',{
    body:d.body||'tap to open', tag:'m', renotify:true, data:d.url||'/docs/',
    icon:'/docs/icon192.png', badge:'/docs/icon192.png'}));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil(clients.matchAll({type:'window'}).then(l=>{
    for(const c of l) if(c.url.includes(e.notification.data)) return c.focus();
    return clients.openWindow(e.notification.data);
  }));
});
