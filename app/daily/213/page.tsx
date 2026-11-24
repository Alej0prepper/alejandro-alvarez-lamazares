import type { Metadata } from "next";
import Daily213Client from "./daily213-client";

export const metadata: Metadata = {
  title: "Daily Backend - Día 213 (Acordar qué significa «terminado»)",
  description: "Distingue los criterios de aceptación de las condiciones de cierre y reúne evidencia para verificar una entrega. Ejemplo de cancelación de reservas en .NET con mirada de QA.",
};

export default function Daily213Page() {
  return <Daily213Client />;
}
