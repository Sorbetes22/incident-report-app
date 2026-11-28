import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from "react-native";

import { SeverityBadge } from "@/components/SeverityBadge";
import { Colors } from "@/constants/theme";
import { formatDate, getIncident, Incident } from "@/services/incidentService";

// Detalles de un reporte: se lee de Firestore con el id de la ruta
export default function DetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [incident, setIncident] = useState<Incident | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    getIncident(id)
      .then(setIncident)
      .catch((err) => console.log("Error al leer el reporte:", err))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={Colors.accent} />
      </View>
    );
  }

  if (!incident) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>No se encontró el reporte.</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <SeverityBadge severity={incident.severity} />
      <Text style={styles.title}>{incident.title}</Text>

      <View style={styles.box}>
        <Row label="Categoría" value={incident.category} />
        <Row label="Ubicación" value={incident.location} />
        <Row label="Fecha" value={formatDate(incident.createdAt)} />
        <Row label="Reportado por" value={incident.inspectorEmail} />
      </View>

      <View style={styles.box}>
        <Text style={styles.label}>Descripción</Text>
        <Text style={styles.description}>{incident.description}</Text>
      </View>
    </ScrollView>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    maxWidth: 800,
    marginHorizontal: "auto",
    padding: 16,
    gap: 12,
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    color: Colors.accent,
    fontSize: 24,
    fontWeight: "bold",
  },
  box: {
    backgroundColor: Colors.card,
    borderColor: Colors.border,
    borderWidth: 1,
    borderRadius: 10,
    padding: 16,
    gap: 10,
  },
  row: {
    gap: 2,
  },
  label: {
    color: Colors.muted,
    fontSize: 12,
    fontWeight: "bold",
  },
  value: {
    color: Colors.text,
    fontSize: 15,
  },
  description: {
    color: Colors.text,
    fontSize: 15,
    lineHeight: 22,
  },
  error: {
    color: Colors.danger,
  },
});
