import type { Metadata } from "next";
import Daily220Client from "./daily220-client";

export const metadata: Metadata = {
  title: "Daily Backend - Día 220 (Complejidad algorítmica con un problema cotidiano)",
  description: "Compara cómo crecen las búsquedas repetidas en una lista y en un conjunto con un ejemplo de códigos de entrada en .NET.",
};

export default function Daily220Page() {
  return <Daily220Client />;
}
