import type { Metadata } from "next";
import Daily206Client from "./daily206-client";

export const metadata: Metadata = {
  title: "Daily Backend - Día 206 (Convertir «rápido» en un requisito medible)",
  description: "Convierte una expectativa de rendimiento en un requisito verificable: operación, medición, carga, datos, umbral temporal y tasa de fallos, con criterio backend en .NET y QA.",
};

export default function Daily206Page() {
  return <Daily206Client />;
}
