import type { Metadata } from "next";
import Daily203Client from "./daily203-client";

export const metadata: Metadata = {
  title: "Daily Backend - Día 203 (Definir un caso de uso desde el objetivo del usuario)",
  description: "Define actor, objetivo, condiciones previas, flujo y resultado de un caso de uso con una consulta de pedidos, criterio backend en .NET y comprobaciones de QA.",
};

export default function Daily203Page() {
  return <Daily203Client />;
}
