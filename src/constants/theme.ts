// Colores fijos de la app (tema oscuro)
export const Colors = {
  background: "#0b0f19",
  card: "#1e293b",
  border: "#334155",
  text: "#f8fafc",
  muted: "#94a3b8",
  accent: "#38bdf8",
  primary: "#2563eb",
  danger: "#ef4444",
};

export type Severity = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";

// Nombre en español y color de cada nivel de gravedad
export const Severities: Record<Severity, { label: string; color: string }> = {
  LOW: { label: "Baja", color: "#22c55e" },
  MEDIUM: { label: "Media", color: "#eab308" },
  HIGH: { label: "Alta", color: "#f97316" },
  CRITICAL: { label: "Crítica", color: "#ef4444" },
};

export const SeverityLevels: Severity[] = ["LOW", "MEDIUM", "HIGH", "CRITICAL"];

export const Categories = [
  "Seguridad",
  "Infraestructura",
  "Red",
  "Equipo de cómputo",
  "Otro",
];
