importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyDd6-j-hqLkvyKPhPGWa2BdjONCY9Gl9LA",
  authDomain: "pwa-i20223tn059.firebaseapp.com",
  projectId: "pwa-i20223tn059",
  storageBucket: "pwa-i20223tn059.firebasestorage.app",
  messagingSenderId: "144356183647",
  appId: "1:144356183647:web:6948b1d582237675ba55ea"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log("Mensaje recibido en background:", payload);
  const title = payload.notification?.title || "Notificación";
  const options = {
    body: payload.notification?.body || "",
    icon: "./icon-192.png"
  };
  self.registration.showNotification(title, options);
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(clients.openWindow("./index.html"));
});
