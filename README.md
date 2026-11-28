# Incident Report App

App para reportar incidentes hecha con React Native, Expo, TypeScript, Expo Router y Firebase.

## Qué hace

- **Login**: iniciar sesión o crear cuenta con correo y contraseña (Firebase Authentication).
- **Dashboard**: lista de reportes en tiempo real desde Cloud Firestore, con su gravedad por color.
- **Nuevo reporte**: formulario con título, ubicación, categoría, gravedad y descripción.
- **Detalles**: muestra toda la información de un reporte.
- **Cerrar sesión**: botón en el header del dashboard.
- **Sesión persistente**: si cierras y vuelves a abrir la app, sigues con tu sesión (AsyncStorage en el celular).
- Las pantallas de la app están protegidas: sin sesión siempre te manda al login.

## Estructura

```text
src/
  firebaseConfig.ts        # Configuración de Firebase (aquí va tu API key)
  app/
    _layout.tsx            # Decide si mostrar login o la app según la sesión
    (auth)/
      login.tsx            # Login y registro
    (app)/
      _layout.tsx          # Header y botón de cerrar sesión
      index.tsx            # Dashboard
      report.tsx           # Nuevo reporte
      details/[id].tsx     # Detalles de un reporte
  components/              # IncidentCard, SeverityBadge, ChipSelector
  constants/theme.ts       # Colores, gravedades y categorías
  context/AuthContext.tsx  # Usuario actual y estado de la sesión
  services/incidentService.ts  # Leer y guardar reportes en Firestore
  types/firebase.d.ts      # Tipo que le falta a Firebase para React Native
  utils/authErrors.ts      # Mensajes de error en español
```

## Configurar Firebase

1. En [console.firebase.google.com](https://console.firebase.google.com/) crea un proyecto.
2. **Authentication** > Comenzar > **Correo electrónico/contraseña** > Habilitar.
3. **Firestore Database** > Crear base de datos.
4. En **Reglas** de Firestore pega:

   ```text
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /incidents/{incidentId} {
         allow read: if request.auth != null;
         allow create: if request.auth != null
           && request.resource.data.inspectorId == request.auth.uid;
       }
     }
   }
   ```

5. Configuración del proyecto > Tus apps > agrega una **app web** y copia el `firebaseConfig` en `src/firebaseConfig.ts`.

## Cómo se creó

```bash
npx create-expo-app@latest incident-report-app
npm run reset-project
npx expo install firebase @react-native-async-storage/async-storage
```

## Cómo correrla

```bash
npm install
npm start
```

Para abrirla en el navegador:

```bash
npm run web
```
