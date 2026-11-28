import { Stack } from "expo-router";
import { signOut } from "firebase/auth";
import { Pressable, StyleSheet, Text } from "react-native";

import { Colors } from "@/constants/theme";
import { auth } from "@/firebaseConfig";

// Botón para cerrar sesión (al cerrar, el layout principal regresa al login)
function LogoutButton() {
  return (
    <Pressable style={styles.logout} onPress={() => signOut(auth)}>
      <Text style={styles.logoutText}>Cerrar sesión</Text>
    </Pressable>
  );
}

export default function AppLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: Colors.background },
        headerTintColor: Colors.accent,
        headerTitleStyle: { fontWeight: "bold" },
        contentStyle: { backgroundColor: Colors.background },
      }}
    >
      <Stack.Screen
        name="index"
        options={{ title: "Incidentes", headerRight: () => <LogoutButton /> }}
      />
      <Stack.Screen name="report" options={{ title: "Nuevo reporte" }} />
      <Stack.Screen name="details/[id]" options={{ title: "Detalles" }} />
    </Stack>
  );
}

const styles = StyleSheet.create({
  logout: {
    backgroundColor: "#7f1d1d",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  logoutText: {
    color: "#fecaca",
    fontWeight: "bold",
    fontSize: 13,
  },
});
