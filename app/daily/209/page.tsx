import type { Metadata } from "next";
import Daily209Client from "./daily209-client";

export const metadata: Metadata = {
  title: "Daily Backend - Día 209 (Definir el alcance de una primera versión)",
  description: "Delimita una primera versión con un piloto de reservas: objetivo, alcance, reglas esenciales del backend y evidencia técnica y de uso desde QA.",
};

export default function Daily209Page() {
  return <Daily209Client />;
}
