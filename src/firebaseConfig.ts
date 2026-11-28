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
  apiKey: "AIzaSyDOimhif6WnQ8YTDmf3yvdgc7jhhSvmKwQ",
  authDomain: "incident-report-app-a9376.firebaseapp.com",
  projectId: "incident-report-app-a9376",
  storageBucket: "incident-report-app-a9376.firebasestorage.app",
  messagingSenderId: "1049507387869",
  appId: "1:1049507387869:web:ea26a165648b262c967e34",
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
