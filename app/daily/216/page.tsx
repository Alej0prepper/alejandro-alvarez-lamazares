import type { Metadata } from "next";
import Daily216Client from "./daily216-client";

export const metadata: Metadata = {
  title: "Daily Backend - Día 216 (Simplificar condiciones con cláusulas de guarda)",
  description: "Reduce el anidamiento con cláusulas de guarda y comprueba que el cálculo de descuentos en .NET conserva su comportamiento.",
};

export default function Daily216Page() {
  return <Daily216Client />;
}
