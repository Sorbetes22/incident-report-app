import { Link } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { IncidentCard } from "@/components/IncidentCard";
import { Colors } from "@/constants/theme";
import { useAuth } from "@/context/AuthContext";
import { Incident, subscribeIncidents } from "@/services/incidentService";

// Dashboard: lista de reportes en tiempo real
export default function DashboardScreen() {
  const { user } = useAuth();
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const unsubscribe = subscribeIncidents(
      (list) => {
        setIncidents(list);
        setLoading(false);
      },
      (err) => {
        console.log("Error al leer incidentes:", err);
        setError(
          "No se pudieron cargar los reportes. Revisa las reglas de Firestore.",
        );
        setLoading(false);
      },
    );

    return unsubscribe;
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.top}>
        <View style={{ flex: 1 }}>
          <Text style={styles.hello}>Hola 👋</Text>
          <Text style={styles.email} numberOfLines={1}>
            {user?.email}
          </Text>
        </View>
        <Link href="/report" asChild>
          <Pressable style={styles.reportButton}>
            <Text style={styles.reportText}>+ Reportar</Text>
          </Pressable>
        </Link>
      </View>

      <View style={styles.summary}>
        <Text style={styles.summaryText}>
          {incidents.length} {incidents.length === 1 ? "reporte" : "reportes"}
        </Text>
      </View>

      {loading ? (
        <ActivityIndicator
          size="large"
          color={Colors.accent}
          style={{ marginTop: 40 }}
        />
      ) : error ? (
        <Text style={styles.error}>{error}</Text>
      ) : (
        <FlatList
          data={incidents}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <IncidentCard incident={item} />}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <Text style={styles.empty}>
              Aún no hay reportes. Toca “+ Reportar” para crear el primero.
            </Text>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    maxWidth: 800,
    marginHorizontal: "auto",
    padding: 16,
  },
  top: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  hello: {
    color: Colors.text,
    fontSize: 20,
    fontWeight: "bold",
  },
  email: {
    color: Colors.muted,
    fontSize: 13,
  },
  reportButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  reportText: {
    color: "white",
    fontWeight: "bold",
  },
  summary: {
    marginVertical: 16,
  },
  summaryText: {
    color: Colors.accent,
    fontWeight: "bold",
  },
  list: {
    gap: 10,
    paddingBottom: 24,
  },
  empty: {
    color: Colors.muted,
    textAlign: "center",
    marginTop: 40,
  },
  error: {
    color: Colors.danger,
    textAlign: "center",
    marginTop: 40,
  },
});
