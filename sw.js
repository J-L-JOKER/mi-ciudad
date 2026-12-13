importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
firebase.initializeApp({
  apiKey: "AIzaSyB6wUQyZTo1xoUQK7isFF7cO3cEnTMn0c0",
  authDomain: "mi-ciudad-12197.firebaseapp.com",
  projectId: "mi-ciudad-12197",
  storageBucket: "mi-ciudad-12197.firebasestorage.app",
  messagingSenderId: "1060951478523",
  appId: "1:1060951478523:web:124cb186fc8c08c5d7205e"
});
const messaging = firebase.messaging();
messaging.onBackgroundMessage((payload) => {
  const t = (payload.notification && payload.notification.title) || 'MI CIUDAD';
  const b = (payload.notification && payload.notification.body) || 'Te estás perdiendo de buenos productos cerca de ti';
  self.registration.showNotification(t, { body: b, icon: 'icon-192.png', badge: 'icon-192.png', data: { url: '/' } });
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
    for (const c of list) { if ('focus' in c) return c.focus(); }
    if (clients.openWindow) return clients.openWindow('/');
  }));
});
self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => { self.clients.claim(); });
self.addEventListener('fetch', e => { e.respondWith(fetch(e.request).catch(()=> caches.match(e.request))); });
