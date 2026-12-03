import type { Metadata } from "next";
import Daily218Client from "./daily218-client";

export const metadata: Metadata = {
  title: "Daily Backend - Día 218 (Mutabilidad y referencias compartidas)",
  description: "Reconoce referencias compartidas en C# y comprueba que una vista previa del carrito conserva el estado original.",
};

export default function Daily218Page() {
  return <Daily218Client />;
}
