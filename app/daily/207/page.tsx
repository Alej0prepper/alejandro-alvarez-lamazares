import type { Metadata } from "next";
import Daily207Client from "./daily207-client";

export const metadata: Metadata = {
  title: "Daily Backend - Día 207 (Distinguir restricciones de preferencias)",
  description: "Distingue obligaciones, preferencias y propuestas por evaluar con una exportación CSV: evidencia, decisiones backend en .NET y comprobaciones concretas de QA.",
};

export default function Daily207Page() {
  return <Daily207Client />;
}
