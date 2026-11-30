import type { Metadata } from "next";
import Daily215Client from "./daily215-client";

export const metadata: Metadata = {
  title: "Daily Backend - Día 215 (Nombres que evitan errores)",
  description: "Elige nombres que aclaren el significado y la escala de un dato. Ejemplo de descuentos en .NET con comprobaciones de QA.",
};

export default function Daily215Page() {
  return <Daily215Client />;
}
