import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getMessaging, getToken, onMessage, isSupported } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging.js";

const firebaseConfig = {
  apiKey: "AIzaSyDd6-j-hqLkvyKPhPGWa2BdjONCY9Gl9LA",
  authDomain: "pwa-i20223tn059.firebaseapp.com",
  projectId: "pwa-i20223tn059",
  storageBucket: "pwa-i20223tn059.firebasestorage.app",
  messagingSenderId: "144356183647",
  appId: "1:144356183647:web:6948b1d582237675ba55ea"
};

const app = initializeApp(firebaseConfig);

const $ = (sel) => document.querySelector(sel);
const log = (msg) => {
  $("#log").textContent += ($("#log").textContent === "—" ? "" : "\n") + msg;
};

$("#perm").textContent = Notification.permission;

let swReg = null;
if ("serviceWorker" in navigator) {
  swReg = await navigator.serviceWorker.register("./firebase-messaging-sw.js");
  console.log("Service Worker registrado:", swReg.scope);
}

const supported = await isSupported();
let messaging = null;

if (supported) {
  messaging = getMessaging(app);
} else {
  log("Este navegador no soporta Firebase Cloud Messaging.");
}

const VAPID_KEY = "BKYTqRHOWAffls2WXE5hvHJ3qxU4Wkg8XN8YWjy5J8infmU7jvgJPbPNm4kbmpIwz0vstUHN9NC0WenYdH-OHTg";

async function requestPermissionAndGetToken() {
  try {
    const permission = await Notification.requestPermission();
    $("#perm").textContent = permission;

    if (permission !== "granted") {
      log("Permiso denegado por el usuario.");
      return;
    }

    const token = await getToken(messaging, {
      vapidKey: VAPID_KEY,
      serviceWorkerRegistration: swReg,
    });

    if (token) {
      $("#token").textContent = token;
      log("Token obtenido. Usa este token en Firebase Console → Cloud Messaging.");
    } else {
      log("No se pudo obtener el token.");
    }
  } catch (err) {
    console.error(err);
    log("Error al obtener token: " + err.message);
  }
}

if (messaging) {
  onMessage(messaging, (payload) => {
    log("Mensaje recibido en primer plano:\n" + JSON.stringify(payload, null, 2));
  });
}

$("#btn-permission").addEventListener("click", requestPermissionAndGetToken);
