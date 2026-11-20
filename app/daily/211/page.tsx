import type { Metadata } from "next";
import Daily211Client from "./daily211-client";

export const metadata: Metadata = {
  title: "Daily Backend - Día 211 (Investigar una incertidumbre con un spike)",
  description: "Acota una incertidumbre técnica con un spike: pregunta, experimento, límite de tiempo y conclusión para decidir cómo ejecutar una exportación de pedidos en .NET, con mirada de QA.",
};

export default function Daily211Page() {
  return <Daily211Client />;
}
