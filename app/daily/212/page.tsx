import type { Metadata } from "next";
import Daily212Client from "./daily212-client";

export const metadata: Metadata = {
  title: "Daily Backend - Día 212 (Estimar haciendo visibles los supuestos)",
  description: "Comunica una estimación como un rango con alcance, supuestos e incertidumbres. Ejemplo de cancelación de reservas en .NET, esfuerzo frente a entrega y mirada de QA.",
};

export default function Daily212Page() {
  return <Daily212Client />;
}
