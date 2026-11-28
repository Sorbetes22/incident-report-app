import AsyncStorage from "@react-native-async-storage/async-storage";
import { getApp, getApps, initializeApp } from "firebase/app";
import {
  Auth,
  getAuth,
  getReactNativePersistence,
  initializeAuth,
} from "firebase/auth";
import { Firestore, getFirestore } from "firebase/firestore";
import { Platform } from "react-native";

// 👇 Pega aquí la configuración de TU proyecto de Firebase
// (Consola de Firebase > Configuración del proyecto > Tus apps > App web)
const firebaseConfig = {
  apiKey: "TU_API_KEY",
  authDomain: "TU_PROYECTO.firebaseapp.com",
  projectId: "TU_PROYECTO",
  storageBucket: "TU_PROYECTO.firebasestorage.app",
  messagingSenderId: "TU_SENDER_ID",
  appId: "TU_APP_ID",
};

// Inicializar Firebase (solo una vez, aunque la app se recargue)
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

// Authentication con sesión persistente:
// - En el celular la sesión se guarda con AsyncStorage
// - En el navegador Firebase la guarda solo
let auth: Auth;
if (Platform.OS === "web") {
  auth = getAuth(app);
} else {
  try {
    auth = initializeAuth(app, {
      persistence: getReactNativePersistence(AsyncStorage),
    });
  } catch {
    // Si ya estaba inicializado (por ejemplo al recargar), se reutiliza
    auth = getAuth(app);
  }
}

// Base de datos NoSQL (Cloud Firestore)
const db: Firestore = getFirestore(app);

export { app, auth, db };
