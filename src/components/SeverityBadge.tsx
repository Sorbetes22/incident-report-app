import { StyleSheet, Text } from "react-native";

import { Severities, Severity } from "@/constants/theme";

export function SeverityBadge({ severity }: { severity: Severity }) {
  const info = Severities[severity] ?? Severities.LOW;

  return (
    <Text style={[styles.badge, { backgroundColor: info.color }]}>
      {info.label}
    </Text>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: "flex-start",
    color: "#0b0f19",
    fontSize: 12,
    fontWeight: "bold",
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 10,
    overflow: "hidden",
  },
});
