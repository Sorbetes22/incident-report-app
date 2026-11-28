import {
  addDoc,
  collection,
  doc,
  getDoc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  Timestamp,
} from "firebase/firestore";

import type { Severity } from "@/constants/theme";
import { auth, db } from "@/firebaseConfig";

export interface Incident {
  id: string;
  title: string;
  severity: Severity;
  category: string;
  location: string;
  description: string;
  inspectorId: string;
  inspectorEmail: string;
  createdAt: Timestamp | null;
}

// Lo que llena el usuario en el formulario
export type NewIncident = Pick<
  Incident,
  "title" | "severity" | "category" | "location" | "description"
>;

const incidentsRef = collection(db, "incidents");

// Crear un reporte nuevo en Firestore
export async function createIncident(data: NewIncident) {
  const user = auth.currentUser;
  if (!user) throw new Error("Necesitas iniciar sesión para reportar.");

  return addDoc(incidentsRef, {
    ...data,
    inspectorId: user.uid,
    inspectorEmail: user.email ?? "",
    createdAt: serverTimestamp(),
  });
}

// Escuchar la lista de reportes en tiempo real (más recientes primero)
export function subscribeIncidents(
  onUpdate: (incidents: Incident[]) => void,
  onError: (error: Error) => void,
) {
  const q = query(incidentsRef, orderBy("createdAt", "desc"));

  return onSnapshot(
    q,
    (snapshot) => {
      const list = snapshot.docs.map((d) => ({
        id: d.id,
        ...(d.data({ serverTimestamps: "estimate" }) as Omit<Incident, "id">),
      }));
      onUpdate(list);
    },
    onError,
  );
}

// Leer un solo reporte por su id
export async function getIncident(id: string): Promise<Incident | null> {
  const snap = await getDoc(doc(db, "incidents", id));
  if (!snap.exists()) return null;

  return { id: snap.id, ...(snap.data() as Omit<Incident, "id">) };
}

// Fecha legible, por ejemplo "27 nov 2026, 10:30"
export function formatDate(date: Timestamp | null) {
  if (!date) return "Ahora";
  return date.toDate().toLocaleString("es-MX", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}
