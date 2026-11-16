import type { Metadata } from "next";
import Daily208Client from "./daily208-client";

export const metadata: Metadata = {
  title: "Daily Backend - Día 208 (Dividir una funcionalidad en entregas verticales)",
  description: "Divide una funcionalidad en capacidades utilizables que atraviesen interfaz, lógica y datos, con una exportación CSV en .NET y comprobaciones del recorrido completo desde QA.",
};

export default function Daily208Page() {
  return <Daily208Client />;
}
