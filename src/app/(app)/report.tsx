import { router } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
} from "react-native";

import { ChipSelector } from "@/components/ChipSelector";
import {
  Categories,
  Colors,
  Severities,
  Severity,
  SeverityLevels,
} from "@/constants/theme";
import { createIncident } from "@/services/incidentService";

// Formulario para crear un reporte nuevo
export default function ReportScreen() {
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState(Categories[0]);
  const [severity, setSeverity] = useState<Severity>("MEDIUM");
  const [description, setDescription] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    setError("");

    if (!title.trim() || !location.trim() || !description.trim()) {
      setError("Llena el título, la ubicación y la descripción.");
      return;
    }

    setSaving(true);
    try {
      await createIncident({
        title: title.trim(),
        location: location.trim(),
        category,
        severity,
        description: description.trim(),
      });
      router.back(); // regresar al dashboard, ahí ya aparece el reporte
    } catch (err) {
      console.log("Error al guardar:", err);
      setError("No se pudo guardar el reporte. Revisa tu conexión.");
      setSaving(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>Título</Text>
      <TextInput
        style={styles.input}
        value={title}
        onChangeText={setTitle}
        placeholder="Ej. Puerta de emergencia bloqueada"
        placeholderTextColor={Colors.muted}
      />

      <Text style={styles.label}>Ubicación</Text>
      <TextInput
        style={styles.input}
        value={location}
        onChangeText={setLocation}
        placeholder="Ej. Edificio A, piso 2"
        placeholderTextColor={Colors.muted}
      />

      <Text style={styles.label}>Categoría</Text>
      <ChipSelector
        options={Categories.map((c) => ({ value: c, label: c }))}
        selected={category}
        onSelect={setCategory}
      />

      <Text style={styles.label}>Gravedad</Text>
      <ChipSelector
        options={SeverityLevels.map((level) => ({
          value: level,
          label: Severities[level].label,
          color: Severities[level].color,
        }))}
        selected={severity}
        onSelect={setSeverity}
      />

      <Text style={styles.label}>Descripción</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        value={description}
        onChangeText={setDescription}
        placeholder="¿Qué pasó?"
        placeholderTextColor={Colors.muted}
        multiline
        numberOfLines={4}
      />

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <Pressable
        style={[styles.button, saving && styles.buttonDisabled]}
        onPress={handleSubmit}
        disabled={saving}
      >
        {saving ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text style={styles.buttonText}>Enviar reporte</Text>
        )}
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    maxWidth: 800,
    marginHorizontal: "auto",
    padding: 16,
    gap: 8,
  },
  label: {
    color: Colors.text,
    fontWeight: "bold",
    marginTop: 8,
  },
  input: {
    backgroundColor: Colors.card,
    borderColor: Colors.border,
    borderWidth: 1,
    color: Colors.text,
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
  },
  textArea: {
    minHeight: 100,
    textAlignVertical: "top",
  },
  error: {
    color: Colors.danger,
    marginTop: 8,
  },
  button: {
    backgroundColor: Colors.primary,
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 16,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
});
