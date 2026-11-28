import { Link } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { SeverityBadge } from "@/components/SeverityBadge";
import { Colors, Severities } from "@/constants/theme";
import { formatDate, Incident } from "@/services/incidentService";

export function IncidentCard({ incident }: { incident: Incident }) {
  const color = Severities[incident.severity]?.color ?? Colors.border;

  return (
    <Link
      href={{ pathname: "/details/[id]", params: { id: incident.id } }}
      asChild
    >
      <Pressable
        style={StyleSheet.flatten([styles.card, { borderLeftColor: color }])}
      >
        <View style={styles.row}>
          <Text style={styles.title} numberOfLines={1}>
            {incident.title}
          </Text>
          <SeverityBadge severity={incident.severity} />
        </View>
        <Text style={styles.meta}>
          {incident.category} · {incident.location}
        </Text>
        <Text style={styles.meta}>
          {incident.inspectorEmail} · {formatDate(incident.createdAt)}
        </Text>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.card,
    borderColor: Colors.border,
    borderWidth: 1,
    borderLeftWidth: 5,
    borderRadius: 10,
    padding: 14,
    gap: 4,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
  },
  title: {
    flex: 1,
    color: Colors.text,
    fontSize: 16,
    fontWeight: "bold",
  },
  meta: {
    color: Colors.muted,
    fontSize: 12,
  },
});
