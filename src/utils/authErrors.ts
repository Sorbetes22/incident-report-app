// Convierte los códigos de error de Firebase en mensajes en español
export function getAuthErrorMessage(error: unknown) {
  const code = (error as { code?: string })?.code ?? "";

  switch (code) {
    case "auth/invalid-email":
      return "El correo no es válido.";
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "Correo o contraseña incorrectos.";
    case "auth/email-already-in-use":
      return "Ya existe una cuenta con ese correo.";
    case "auth/weak-password":
      return "La contraseña debe tener al menos 6 caracteres.";
    case "auth/too-many-requests":
      return "Demasiados intentos. Espera un momento y vuelve a intentar.";
    case "auth/network-request-failed":
      return "No hay conexión a internet.";
    case "auth/operation-not-allowed":
      return "Activa Email/Password en Authentication de tu proyecto de Firebase.";
    case "auth/api-key-not-valid.-please-pass-a-valid-api-key.":
    case "auth/invalid-api-key":
      return "La API key no es válida. Revisa src/firebaseConfig.ts.";
    default:
      return "Ocurrió un error. Intenta de nuevo.";
  }
}
