import type { Metadata } from "next";
import Daily221Client from "./daily221-client";

export const metadata: Metadata = {
  title: "Daily Backend - Día 221 (Elegir una colección según la operación)",
  description: "Elige entre List, HashSet y Dictionary en .NET según necesites conservar el orden, comprobar pertenencia o buscar un valor por clave.",
};

export default function Daily221Page() {
  return <Daily221Client />;
}
