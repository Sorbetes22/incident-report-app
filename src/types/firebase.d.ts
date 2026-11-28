import { Persistence, ReactNativeAsyncStorage } from "firebase/auth";

// Firebase sí trae getReactNativePersistence para React Native,
// pero sus tipos de TypeScript no lo incluyen. Esto lo declara.
declare module "firebase/auth" {
  export declare function getReactNativePersistence(
    storage: ReactNativeAsyncStorage,
  ): Persistence;
}
